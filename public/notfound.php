<?php
declare(strict_types=1);

http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, follow');

$page = __DIR__ . '/404.html';
if (is_file($page)) {
    readfile($page);
    exit;
}

echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page not found | Parag Sharma</title><meta name="robots" content="noindex, follow"></head><body><h1>Page not found</h1><p><a href="./">Back to home</a></p></body></html>';
