<?php
declare(strict_types=1);

const CONTACT_EMAIL = 'sharma.parag6162@gmail.com';
const MIN_FILL_MS = 2500;
const MAX_TOKEN_AGE_SEC = 7200;
const MAX_BODY_BYTES = 12288;
const LEAD_CSV_HEADERS = [
    'received_at',
    'name',
    'email',
    'phone',
    'company',
    'need',
    'timeline',
    'preferred_contact',
    'message',
    'email_status',
    'ip',
    'page',
];
const NEED_OPTIONS = [
    'Technical leadership',
    'PHP and Laravel',
    'React and full-stack',
    'API and system design',
    'AI product engineering',
    'Cloud and delivery',
    'Other',
];
const TIMELINE_OPTIONS = ['ASAP', 'Within 1 month', '1–3 months', 'Exploring'];
const PREFERRED_CONTACT_OPTIONS = ['Email', 'Phone', 'WhatsApp'];
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW = 900;
const DUPLICATE_WINDOW = 120;
const HONEYPOT_FIELDS = ['ps_hp_url', 'ps_hp_fax'];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');

$origin = allowed_origin();
if ($origin !== '') {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code($origin !== '' || same_host_request() ? 204 : 403);
    exit;
}

if (!same_host_request() && $origin === '') {
    respond(403, ['ok' => false, 'message' => 'Request blocked.']);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $issuedAt = time();
    $nonce = bin2hex(random_bytes(16));
    respond(200, [
        'ok' => true,
        'token' => make_token($issuedAt, $nonce),
        'issuedAt' => $issuedAt,
        'nonce' => $nonce,
        'minFillMs' => MIN_FILL_MS,
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'message' => 'Method not allowed']);
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > MAX_BODY_BYTES) {
    respond(413, ['ok' => false, 'message' => 'Message is too large.']);
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1) ?: '';
if (strlen($raw) > MAX_BODY_BYTES) {
    respond(413, ['ok' => false, 'message' => 'Message is too large.']);
}

$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? ''));
$json = null;
if (str_contains($contentType, 'application/json')) {
    $json = json_decode($raw, true);
}
$data = is_array($json) ? $json : $_POST;

$name = clean_text((string) ($data['name'] ?? ''), 100);
$email = clean_text((string) ($data['email'] ?? ''), 150);
$phone = clean_text((string) ($data['phone'] ?? ''), 20);
$company = clean_text((string) ($data['company'] ?? ''), 120);
$need = clean_choice((string) ($data['need'] ?? ''), NEED_OPTIONS);
$timeline = clean_choice((string) ($data['timeline'] ?? ''), TIMELINE_OPTIONS);
$preferredContact = clean_choice((string) ($data['preferredContact'] ?? ''), PREFERRED_CONTACT_OPTIONS);
$message = clean_message((string) ($data['message'] ?? ''), 2000);
$token = trim((string) ($data['token'] ?? ''));
$issuedAt = (int) ($data['issuedAt'] ?? 0);
$nonce = trim((string) ($data['nonce'] ?? ''));
$formStartedAt = (int) ($data['formStartedAt'] ?? 0);

if (honeypot_tripped($data)) {
    fake_success();
}

$nowMs = (int) floor(microtime(true) * 1000);
if ($formStartedAt > 0 && ($nowMs - $formStartedAt) < MIN_FILL_MS) {
    fake_success();
}

if (!valid_token($token, $issuedAt, $nonce)) {
    respond(400, ['ok' => false, 'message' => 'Your session expired. Please refresh the page and try again.']);
}

if ($name === '' || $email === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['ok' => false, 'message' => 'Please fill in a valid name, email, and message.']);
}

if ($phone !== '' && !valid_phone($phone)) {
    respond(400, ['ok' => false, 'message' => 'Please enter a valid phone number, or leave it blank.']);
}

if (has_header_injection($name) || has_header_injection($email) || has_header_injection($phone) || looks_like_spam($name, $message) || looks_like_spam($company, $message)) {
    respond(400, ['ok' => false, 'message' => 'Please fill in a valid name, email, and message.']);
}

$fingerprint = submission_fingerprint($name, $email, $phone, $company, $message);
if (is_duplicate_submission($fingerprint)) {
    respond(200, ['ok' => true, 'message' => 'Thanks. Your message has been sent.']);
}

if (!consume_nonce($nonce)) {
    respond(200, ['ok' => true, 'message' => 'Thanks. Your message has been sent.']);
}

if (!rate_limit_ok()) {
    release_nonce($nonce);
    respond(429, ['ok' => false, 'message' => 'Too many messages. Please wait a few minutes and try again.']);
}

$pageUrl = formsubmit_origin();
$receivedAt = date('d M Y, h:i A') . ' IST';
$lead = [
    'received_at' => date('c'),
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'company' => $company,
    'need' => $need,
    'timeline' => $timeline,
    'preferred_contact' => $preferredContact,
    'message' => $message,
    'email_status' => 'pending',
    'ip' => client_ip(),
    'page' => $pageUrl,
];

if (!append_lead_csv($lead)) {
    release_nonce($nonce);
    respond(500, ['ok' => false, 'message' => 'Could not save the inquiry. Please try again.']);
}

$payload = http_build_query([
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'company' => $company,
    'need' => $need,
    'timeline' => $timeline,
    'preferred_contact' => $preferredContact,
    'message' => $message,
    'Received' => $receivedAt,
    'Page' => $pageUrl,
    '_subject' => 'Portfolio inquiry from ' . $name,
    '_replyto' => $email,
    '_template' => 'box',
    '_captcha' => 'false',
    '_url' => $pageUrl,
]);

$ok = false;
$remoteMessage = '';
$needsActivation = false;

if (function_exists('curl_init')) {
    $ch = curl_init('https://formsubmit.co/ajax/' . CONTACT_EMAIL);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/x-www-form-urlencoded',
            'Accept: application/json',
            'Origin: ' . $pageUrl,
            'Referer: ' . $pageUrl . '/contact',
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
    $ok = send_html_mail($lead, $receivedAt);
}

update_last_lead_email_status($ok ? 'sent' : ($needsActivation ? 'needs_activation' : 'failed'));
remember_submission($fingerprint);

respond(200, ['ok' => true, 'message' => 'Thanks. Your message has been sent.']);

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

function fake_success(): void
{
    respond(200, ['ok' => true, 'message' => 'Thanks. Your message has been sent.']);
}

function storage_dir(): string
{
    $dir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage';
    if (!is_dir($dir)) {
        mkdir($dir, 0775, true);
    }
    return $dir;
}

function contact_secret(): string
{
    $file = storage_dir() . DIRECTORY_SEPARATOR . '.contact-secret';
    if (!is_file($file)) {
        file_put_contents($file, bin2hex(random_bytes(32)), LOCK_EX);
    }
    $secret = trim((string) file_get_contents($file));
    return $secret !== '' ? $secret : hash('sha256', __FILE__ . php_uname('n'));
}

function make_token(int $issuedAt, string $nonce): string
{
    return hash_hmac('sha256', 'contact|' . $issuedAt . '|' . $nonce, contact_secret());
}

function valid_token(string $token, int $issuedAt, string $nonce): bool
{
    if ($token === '' || $nonce === '' || $issuedAt < 1) {
        return false;
    }
    $age = time() - $issuedAt;
    if ($age < 0 || $age > MAX_TOKEN_AGE_SEC) {
        return false;
    }
    return hash_equals(make_token($issuedAt, $nonce), $token);
}

function submission_fingerprint(string $name, string $email, string $phone, string $company, string $message): string
{
    return hash_hmac('sha256', $name . '|' . $email . '|' . $phone . '|' . $company . '|' . $message, contact_secret());
}

function csv_safe(string $value): string
{
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    if ($value !== '' && preg_match('/^[=+\-@]/', $value)) {
        $value = "'" . $value;
    }
    return $value;
}

function lead_csv_path(): string
{
    return storage_dir() . DIRECTORY_SEPARATOR . 'leads.csv';
}

function append_lead_csv(array $lead): bool
{
    $file = lead_csv_path();
    $isNew = !is_file($file) || filesize($file) === 0;
    $handle = fopen($file, 'ab');
    if ($handle === false) {
        return false;
    }
    flock($handle, LOCK_EX);
    if ($isNew) {
        fwrite($handle, "\xEF\xBB\xBF");
        fputcsv($handle, LEAD_CSV_HEADERS);
    }
    $row = [];
    foreach (LEAD_CSV_HEADERS as $header) {
        $row[] = csv_safe((string) ($lead[$header] ?? ''));
    }
    $ok = fputcsv($handle, $row) !== false;
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return $ok;
}

function update_last_lead_email_status(string $status): void
{
    $file = lead_csv_path();
    if (!is_file($file)) {
        return;
    }
    $handle = fopen($file, 'c+');
    if ($handle === false) {
        return;
    }
    flock($handle, LOCK_EX);
    $rows = [];
    $bom = fread($handle, 3);
    if ($bom !== "\xEF\xBB\xBF") {
        rewind($handle);
    }
    while (($row = fgetcsv($handle)) !== false) {
        $rows[] = $row;
    }
    if (count($rows) > 1) {
        $statusIndex = array_search('email_status', $rows[0], true);
        if ($statusIndex !== false) {
            $rows[count($rows) - 1][$statusIndex] = $status;
        }
        rewind($handle);
        ftruncate($handle, 0);
        fwrite($handle, "\xEF\xBB\xBF");
        foreach ($rows as $row) {
            fputcsv($handle, $row);
        }
        fflush($handle);
    }
    flock($handle, LOCK_UN);
    fclose($handle);
}

function submission_store_path(): string
{
    return storage_dir() . DIRECTORY_SEPARATOR . 'contact-submissions.json';
}

function read_submission_store(): array
{
    $file = submission_store_path();
    if (!is_file($file)) {
        return ['nonces' => [], 'fingerprints' => []];
    }
    $decoded = json_decode((string) file_get_contents($file), true);
    if (!is_array($decoded)) {
        return ['nonces' => [], 'fingerprints' => []];
    }
    return [
        'nonces' => is_array($decoded['nonces'] ?? null) ? $decoded['nonces'] : [],
        'fingerprints' => is_array($decoded['fingerprints'] ?? null) ? $decoded['fingerprints'] : [],
    ];
}

function write_submission_store(array $store): void
{
    file_put_contents(submission_store_path(), json_encode($store), LOCK_EX);
}

function prune_submission_store(array $store): array
{
    $now = time();
    foreach ($store['nonces'] as $key => $stamp) {
        if (($now - (int) $stamp) > MAX_TOKEN_AGE_SEC) {
            unset($store['nonces'][$key]);
        }
    }
    foreach ($store['fingerprints'] as $key => $stamp) {
        if (($now - (int) $stamp) > DUPLICATE_WINDOW) {
            unset($store['fingerprints'][$key]);
        }
    }
    return $store;
}

function consume_nonce(string $nonce): bool
{
    $store = prune_submission_store(read_submission_store());
    if (isset($store['nonces'][$nonce])) {
        write_submission_store($store);
        return false;
    }
    $store['nonces'][$nonce] = time();
    write_submission_store($store);
    return true;
}

function release_nonce(string $nonce): void
{
    $store = prune_submission_store(read_submission_store());
    unset($store['nonces'][$nonce]);
    write_submission_store($store);
}

function is_duplicate_submission(string $fingerprint): bool
{
    $store = prune_submission_store(read_submission_store());
    write_submission_store($store);
    return isset($store['fingerprints'][$fingerprint]);
}

function remember_submission(string $fingerprint): void
{
    $store = prune_submission_store(read_submission_store());
    $store['fingerprints'][$fingerprint] = time();
    write_submission_store($store);
}

function formsubmit_origin(): string
{
    $origin = allowed_origin();
    if ($origin !== '') {
        return rtrim($origin, '/');
    }
    $host = request_host();
    $https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    return ($https ? 'https://' : 'http://') . ($host !== '' ? $host : 'localhost');
}

function send_html_mail(array $lead, string $receivedAt): bool
{
    $name = (string) $lead['name'];
    $email = (string) $lead['email'];
    $phone = (string) $lead['phone'];
    $company = (string) $lead['company'];
    $need = (string) $lead['need'];
    $timeline = (string) $lead['timeline'];
    $preferredContact = (string) $lead['preferred_contact'];
    $message = (string) $lead['message'];
    $pageUrl = (string) $lead['page'];
    $safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeEmail = htmlspecialchars($email, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safePhone = htmlspecialchars($phone !== '' ? $phone : '—', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeCompany = htmlspecialchars($company !== '' ? $company : '—', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeNeed = htmlspecialchars($need !== '' ? $need : '—', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeTimeline = htmlspecialchars($timeline !== '' ? $timeline : '—', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safePreferred = htmlspecialchars($preferredContact !== '' ? $preferredContact : '—', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));
    $safeReceived = htmlspecialchars($receivedAt, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safePage = htmlspecialchars($pageUrl, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $boundary = 'ps_' . bin2hex(random_bytes(12));

    $text = "New portfolio inquiry\n\nName: {$name}\nEmail: {$email}\nPhone: {$phone}\nCompany: {$company}\nNeed: {$need}\nTimeline: {$timeline}\nPreferred contact: {$preferredContact}\nReceived: {$receivedAt}\nPage: {$pageUrl}\n\nMessage:\n{$message}\n";
    $html = '<!DOCTYPE html><html><body style="margin:0;padding:0;background:#0b1020;">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b1020;padding:28px 12px;">'
        . '<tr><td align="center">'
        . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#12182b;border-radius:18px;overflow:hidden;font-family:Segoe UI,Arial,sans-serif;color:#e8eefc;">'
        . '<tr><td style="padding:28px 32px;background:#16213d;">'
        . '<div style="font-size:12px;letter-spacing:.16em;color:#7dd3fc;text-transform:uppercase;">Portfolio inquiry</div>'
        . '<h1 style="margin:10px 0 0;font-size:24px;line-height:1.3;color:#ffffff;">New message from ' . $safeName . '</h1>'
        . '</td></tr>'
        . '<tr><td style="padding:28px 32px;">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px;background:#0f172c;border-radius:12px;">'
        . '<tr><td style="padding:16px 18px;border-bottom:1px solid #243049;"><div style="font-size:12px;color:#93a4c7;">Name</div><div style="margin-top:4px;font-size:16px;color:#ffffff;">' . $safeName . '</div></td></tr>'
        . '<tr><td style="padding:16px 18px;border-bottom:1px solid #243049;"><div style="font-size:12px;color:#93a4c7;">Email</div><div style="margin-top:4px;font-size:16px;"><a href="mailto:' . $safeEmail . '" style="color:#7dd3fc;text-decoration:none;">' . $safeEmail . '</a></div></td></tr>'
        . '<tr><td style="padding:16px 18px;border-bottom:1px solid #243049;"><div style="font-size:12px;color:#93a4c7;">Phone</div><div style="margin-top:4px;font-size:16px;color:#ffffff;">' . $safePhone . '</div></td></tr>'
        . '<tr><td style="padding:16px 18px;border-bottom:1px solid #243049;"><div style="font-size:12px;color:#93a4c7;">Company</div><div style="margin-top:4px;font-size:16px;color:#ffffff;">' . $safeCompany . '</div></td></tr>'
        . '<tr><td style="padding:16px 18px;border-bottom:1px solid #243049;"><div style="font-size:12px;color:#93a4c7;">Need</div><div style="margin-top:4px;font-size:16px;color:#ffffff;">' . $safeNeed . '</div></td></tr>'
        . '<tr><td style="padding:16px 18px;border-bottom:1px solid #243049;"><div style="font-size:12px;color:#93a4c7;">Timeline</div><div style="margin-top:4px;font-size:16px;color:#ffffff;">' . $safeTimeline . '</div></td></tr>'
        . '<tr><td style="padding:16px 18px;border-bottom:1px solid #243049;"><div style="font-size:12px;color:#93a4c7;">Preferred contact</div><div style="margin-top:4px;font-size:16px;color:#ffffff;">' . $safePreferred . '</div></td></tr>'
        . '<tr><td style="padding:16px 18px;"><div style="font-size:12px;color:#93a4c7;">Received</div><div style="margin-top:4px;font-size:15px;color:#dbe7ff;">' . $safeReceived . '</div></td></tr>'
        . '</table>'
        . '<div style="font-size:12px;color:#93a4c7;margin:0 0 8px;">Message</div>'
        . '<div style="padding:16px 18px;background:#0f172c;border-radius:12px;font-size:15px;line-height:1.6;color:#e8eefc;">' . $safeMessage . '</div>'
        . '<div style="margin-top:24px;"><a href="mailto:' . $safeEmail . '?subject=' . rawurlencode('Re: Portfolio inquiry') . '" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#3b82f6;color:#ffffff;text-decoration:none;font-weight:600;">Reply to ' . $safeName . '</a></div>'
        . '<p style="margin:22px 0 0;font-size:12px;color:#93a4c7;">Sent from ' . $safePage . '</p>'
        . '</td></tr></table></td></tr></table></body></html>';

    $headers = [
        'MIME-Version: 1.0',
        'From: Portfolio Contact <noreply@localhost>',
        'Reply-To: ' . $email,
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    ];
    $body = "--{$boundary}\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n{$text}\r\n"
        . "--{$boundary}\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n{$html}\r\n"
        . "--{$boundary}--";

    return @mail(CONTACT_EMAIL, 'Portfolio inquiry from ' . $name, $body, implode("\r\n", $headers));
}

function honeypot_tripped(array $data): bool
{
    foreach (HONEYPOT_FIELDS as $field) {
        if (trim((string) ($data[$field] ?? '')) !== '') {
            return true;
        }
    }
    return trim((string) ($data['website'] ?? '')) !== '';
}

function clean_text(string $value, int $max): string
{
    $value = str_replace("\0", '', $value);
    $value = trim(strip_tags($value));
    $value = preg_replace('/\s+/u', ' ', $value) ?? $value;
    return substr($value, 0, $max);
}

function clean_message(string $value, int $max): string
{
    $value = str_replace("\0", '', $value);
    $value = trim(strip_tags($value));
    $value = preg_replace("/\r\n?/", "\n", $value) ?? $value;
    return substr($value, 0, $max);
}

function clean_choice(string $value, array $allowed): string
{
    $value = clean_text($value, 80);
    return in_array($value, $allowed, true) ? $value : '';
}

function valid_phone(string $phone): bool
{
    return (bool) preg_match('/^[0-9+\-\s()]{7,20}$/', $phone);
}

function has_header_injection(string $value): bool
{
    return (bool) preg_match('/[\r\n]/', $value);
}

function looks_like_spam(string $name, string $message): bool
{
    if (preg_match('/https?:\/\/|www\./i', $name)) {
        return true;
    }
    preg_match_all('/https?:\/\/|www\./i', $message, $matches);
    return count($matches[0]) > 4;
}

function client_ip(): string
{
    return (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
}

function rate_limit_ok(): bool
{
    $file = storage_dir() . DIRECTORY_SEPARATOR . 'contact-rate.json';
    $ip = client_ip();
    $now = time();
    $handle = fopen($file, 'c+');
    if ($handle === false) {
        return true;
    }

    flock($handle, LOCK_EX);
    $raw = stream_get_contents($handle);
    $store = json_decode((string) $raw, true);
    if (!is_array($store)) {
        $store = [];
    }

    foreach ($store as $key => $stamps) {
        if (!is_array($stamps)) {
            unset($store[$key]);
            continue;
        }
        $store[$key] = array_values(array_filter($stamps, static fn($stamp) => ($now - (int) $stamp) < RATE_LIMIT_WINDOW));
        if ($store[$key] === []) {
            unset($store[$key]);
        }
    }

    $hits = $store[$ip] ?? [];
    if (count($hits) >= RATE_LIMIT_MAX) {
        flock($handle, LOCK_UN);
        fclose($handle);
        return false;
    }

    $hits[] = $now;
    $store[$ip] = $hits;
    rewind($handle);
    ftruncate($handle, 0);
    fwrite($handle, json_encode($store));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return true;
}

function request_host(): string
{
    return strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
}

function url_host(string $url): string
{
    $host = parse_url($url, PHP_URL_HOST);
    $port = parse_url($url, PHP_URL_PORT);
    if (!is_string($host) || $host === '') {
        return '';
    }
    return strtolower($port ? $host . ':' . $port : $host);
}

function hosts_match(string $left, string $right): bool
{
    if ($left === '' || $right === '') {
        return false;
    }
    if ($left === $right) {
        return true;
    }
    $strip = static fn(string $host): string => explode(':', $host)[0];
    $a = $strip($left);
    $b = $strip($right);
    $local = ['localhost', '127.0.0.1', '::1'];
    return in_array($a, $local, true) && in_array($b, $local, true);
}

function allowed_origin(): string
{
    $origin = trim((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
    if ($origin !== '' && hosts_match(url_host($origin), request_host())) {
        return $origin;
    }
    return '';
}

function same_host_request(): bool
{
    $host = request_host();
    $origin = allowed_origin();
    if ($origin !== '') {
        return true;
    }
    $fetchSite = strtolower((string) ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? ''));
    if (in_array($fetchSite, ['same-origin', 'same-site'], true)) {
        return true;
    }
    $referer = trim((string) ($_SERVER['HTTP_REFERER'] ?? ''));
    return $referer !== '' && hosts_match(url_host($referer), $host);
}
