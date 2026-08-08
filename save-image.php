<?php
header('Content-Type: application/json; charset=utf-8');

$remote = $_SERVER['REMOTE_ADDR'] ?? '';
if (!in_array($remote, ['127.0.0.1', '::1'], true)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Localhost only.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'POST required.']);
    exit;
}

$payload = json_decode(file_get_contents('php://input'), true);
if (!is_array($payload) || empty($payload['image'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Missing image data.']);
    exit;
}

$image = $payload['image'];
if (!preg_match('/^data:image\/png;base64,([A-Za-z0-9+\/=]+)$/', $image, $matches)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Only PNG data URLs are accepted.']);
    exit;
}

$binary = base64_decode($matches[1], true);
if ($binary === false || strlen($binary) < 10) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid image data.']);
    exit;
}

$saveDir = __DIR__ . DIRECTORY_SEPARATOR . 'saved-images';
if (!is_dir($saveDir) && !mkdir($saveDir, 0775, true)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not create saved-images folder.']);
    exit;
}

$style = preg_replace('/[^a-z0-9]+/i', '-', $payload['style'] ?? 'portraitart');
$style = trim(strtolower($style), '-') ?: 'portraitart';
$size = preg_replace('/[^a-z0-9-]+/i', '-', $payload['size'] ?? 'print');
$size = trim(strtolower($size), '-') ?: 'print';
$fileName = sprintf('portraitart-%s-%s-%s.png', $style, $size, date('Ymd-His'));
$target = $saveDir . DIRECTORY_SEPARATOR . $fileName;

if (file_put_contents($target, $binary, LOCK_EX) === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not write image file.']);
    exit;
}

echo json_encode([
    'ok' => true,
    'fileName' => $fileName,
    'relativePath' => 'saved-images/' . $fileName,
    'bytes' => filesize($target),
]);

