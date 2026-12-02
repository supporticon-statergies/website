<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid JSON']);
    exit;
}

foreach (['essential', 'functional', 'analytics', 'marketing'] as $category) {
    if (!array_key_exists($category, $data) || !is_bool($data[$category])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid cookie preferences']);
        exit;
    }
}

if ($data['essential'] !== true) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Essential cookies cannot be disabled']);
    exit;
}

$visitorId = is_string($data['visitorId'] ?? null)
    ? trim($data['visitorId'])
    : '';
if ($visitorId === '' || strlen($visitorId) > 128) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid visitor identifier']);
    exit;
}

$record = [
    'visitorId' => $visitorId,
    'essential' => true,
    'functional' => $data['functional'],
    'analytics' => $data['analytics'],
    'marketing' => $data['marketing'],
    'updatedAt' => date('c'),
];

$directory = dirname(__DIR__) . '/cookie-preferences-data';
if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not prepare preference storage']);
    exit;
}

$file = $directory . '/cookie-preferences.json';
$handle = fopen($file, 'c+');
if (!$handle) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not open preference storage']);
    exit;
}

if (!flock($handle, LOCK_EX)) {
    fclose($handle);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not lock preference storage']);
    exit;
}

$existingContent = stream_get_contents($handle);
$records = $existingContent !== '' ? json_decode($existingContent, true) : [];
if (!is_array($records)) {
    $records = [];
}

$records = array_values(array_filter(
    $records,
    static function ($item) use ($visitorId) {
        return !is_array($item) || ($item['visitorId'] ?? null) !== $visitorId;
    }
));
$records[] = $record;

rewind($handle);
ftruncate($handle, 0);
if (fwrite($handle, json_encode($records, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)) === false) {
    flock($handle, LOCK_UN);
    fclose($handle);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not save preferences']);
    exit;
}

flock($handle, LOCK_UN);
fclose($handle);

echo json_encode(['success' => true, 'message' => 'Cookie preferences saved']);
