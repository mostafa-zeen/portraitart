<?php
header('Content-Type: application/json');
header('Cache-Control: no-store');

$remote = 'http://127.0.0.1:7860/sdapi/v1/img2img';
$raw = file_get_contents('php://input');
$input = json_decode($raw, true);
if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request JSON']);
    exit;
}

$image = $input['image'] ?? '';
if (!preg_match('/^data:image\/(png|jpeg|jpg|webp);base64,/', $image)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Missing image data']);
    exit;
}

$base64 = preg_replace('/^data:image\/[a-zA-Z0-9.+-]+;base64,/', '', $image);
$prompt = trim((string)($input['prompt'] ?? 'portrait artwork'));
$negative = trim((string)($input['negative_prompt'] ?? 'low quality, blurry, distorted face, extra fingers, text, watermark, logo'));
$steps = max(8, min(35, (int)($input['steps'] ?? 18)));
$denoise = max(0.2, min(0.85, (float)($input['denoising_strength'] ?? 0.55)));

$payload = [
    'init_images' => [$base64],
    'prompt' => $prompt,
    'negative_prompt' => $negative,
    'steps' => $steps,
    'cfg_scale' => 7,
    'denoising_strength' => $denoise,
    'sampler_name' => 'Euler a',
    'width' => 768,
    'height' => 768,
    'restore_faces' => true,
    'send_images' => true,
    'save_images' => false,
];

$ch = curl_init($remote);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode($payload),
    CURLOPT_CONNECTTIMEOUT => 2,
    CURLOPT_TIMEOUT => 900,
]);
$response = curl_exec($ch);
$error = curl_error($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false || $code < 200 || $code >= 300) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => $error ?: "Local AI server returned HTTP $code"]);
    exit;
}

$result = json_decode($response, true);
if (!isset($result['images'][0])) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Local AI server did not return an image']);
    exit;
}

echo json_encode(['ok' => true, 'image' => 'data:image/png;base64,' . $result['images'][0]]);
