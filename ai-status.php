<?php
header('Content-Type: application/json');
header('Cache-Control: no-store');

$remote = 'http://127.0.0.1:7860/sdapi/v1/options';
$ch = curl_init($remote);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 1,
    CURLOPT_TIMEOUT => 2,
]);
$response = curl_exec($ch);
$error = curl_error($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response !== false && $code >= 200 && $code < 300) {
    echo json_encode(['ok' => true, 'url' => 'http://127.0.0.1:7860']);
    exit;
}

echo json_encode(['ok' => false, 'error' => $error ?: 'Local AI server is not running on 127.0.0.1:7860']);
