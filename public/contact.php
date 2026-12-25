<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Access-Control-Allow-Methods: POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input') ?: '';
$json = json_decode($raw, true);
$data = is_array($json) ? $json : $_POST;

$name = trim((string) ($data['name'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));
$honey = trim((string) ($data['website'] ?? ''));

if ($honey !== '') {
    echo json_encode(['ok' => true, 'message' => 'Thanks. Your message has been sent.']);
    exit;
}

if ($name === '' || $email === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Please fill in a valid name, email, and message.']);
    exit;
}

if (strlen($name) > 100 || strlen($email) > 150 || strlen($message) > 2000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'One of the fields is too long.']);
    exit;
}

$storageDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage';
if (!is_dir($storageDir)) {
    mkdir($storageDir, 0775, true);
}

$entry = [
    'receivedAt' => date('c'),
    'name' => $name,
    'email' => $email,
    'message' => $message,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
];

$logFile = $storageDir . DIRECTORY_SEPARATOR . 'messages.json';
$existing = [];
if (is_file($logFile)) {
    $decoded = json_decode((string) file_get_contents($logFile), true);
    if (is_array($decoded)) {
        $existing = $decoded;
    }
}
$existing[] = $entry;
file_put_contents($logFile, json_encode($existing, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);

$pageUrl = (string) ($_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? 'http://localhost/');
$payload = json_encode([
    'name' => $name,
    'email' => $email,
    'message' => $message,
    '_subject' => 'Portfolio enquiry from ' . $name,
    '_replyto' => $email,
    '_template' => 'table',
    '_captcha' => 'false',
    '_url' => $pageUrl,
]);

$ok = false;
$remoteMessage = '';
$needsActivation = false;

if (function_exists('curl_init')) {
    $ch = curl_init('https://formsubmit.co/ajax/sharma.parag6162@gmail.com');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Accept: application/json',
            'Origin: ' . rtrim($pageUrl, '/'),
            'Referer: ' . $pageUrl,
        ],
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 20,
    ]);
    $response = curl_exec($ch);
    curl_close($ch);

    $decoded = json_decode((string) $response, true);
    $remoteMessage = is_array($decoded) ? (string) ($decoded['message'] ?? '') : '';
    $ok = is_array($decoded) && (string) ($decoded['success'] ?? '') === 'true';
    $needsActivation = stripos($remoteMessage, 'activation') !== false;
}

if (!$ok && !$needsActivation) {
    $headers = [
        'From: Portfolio Contact <noreply@localhost>',
        'Reply-To: ' . $email,
        'Content-Type: text/plain; charset=UTF-8',
    ];
    $body = $message . "\n\n---\nFrom: {$name} ({$email})";
    $ok = @mail('sharma.parag6162@gmail.com', 'Portfolio enquiry from ' . $name, $body, implode("\r\n", $headers));
}

if ($ok) {
    echo json_encode(['ok' => true, 'message' => 'Thanks. Your message has been sent.']);
    exit;
}

http_response_code($needsActivation ? 409 : 502);
echo json_encode([
    'ok' => false,
    'needsActivation' => $needsActivation,
    'message' => $needsActivation
        ? 'Form delivery needs a one-time activation. Please open the Activate Form email sent to sharma.parag6162@gmail.com, then submit again.'
        : ($remoteMessage !== '' ? $remoteMessage : 'Could not send the message. Please try email or WhatsApp.'),
]);
