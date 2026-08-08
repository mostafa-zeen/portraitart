<?php
header('Content-Type: application/json; charset=utf-8');

$remote = $_SERVER['REMOTE_ADDR'] ?? '';
if (!in_array($remote, ['127.0.0.1', '::1'], true)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Localhost only.']);
    exit;
}

$saveDir = __DIR__ . DIRECTORY_SEPARATOR . 'saved-images';
$images = [];
if (is_dir($saveDir)) {
    foreach (glob($saveDir . DIRECTORY_SEPARATOR . '*.png') ?: [] as $file) {
        $name = basename($file);
        $size = @getimagesize($file);
        $images[] = [
            'name' => $name,
            'url' => 'saved-images/' . rawurlencode($name),
            'bytes' => filesize($file),
            'modified' => date('Y-m-d H:i:s', filemtime($file)),
            'width' => $size ? $size[0] : null,
            'height' => $size ? $size[1] : null,
        ];
    }
}

usort($images, function ($a, $b) {
    return strcmp($b['modified'], $a['modified']);
});

echo json_encode(['ok' => true, 'images' => $images]);
