<?php
declare(strict_types=1);

// One same-origin endpoint for every Xing form. The SMTP password is kept outside public_html in a file created
// by the deployment workflow; it is never committed, shipped to a browser or exposed by this endpoint.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, ['ok' => false, 'code' => 'method_not_allowed']);

$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
$isUat = $host === 'uat.xingsalons.com';
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = ['https://xingsalons.com', 'https://www.xingsalons.com'];
if ($isUat) $allowedOrigins[] = 'https://uat.xingsalons.com';
if (PHP_SAPI === 'cli-server') $allowedOrigins[] = 'http://' . $host; // PHP's own test server, never used on the hosting.
if ($origin !== '' && !in_array($origin, $allowedOrigins, true)) respond(403, ['ok' => false, 'code' => 'invalid_origin']);

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 32_000) respond(413, ['ok' => false, 'code' => 'payload_too_large']);
$lead = json_decode($raw, true);
if (!is_array($lead)) respond(400, ['ok' => false, 'code' => 'invalid_json']);
if (!empty($lead['company_website'])) respond(200, ['ok' => true, 'leadId' => 'XG-' . date('ymd') . '-OK']); // Honeypot.

// The booking cart names its services by id. (The short callback forms also send `appointment`, without `items`, and
// carry on below as before.)
if (($lead['type'] ?? '') === 'appointment' && array_key_exists('items', $lead)) {
    require __DIR__ . '/_booking/submit.php';
    handleBooking($lead);
}

// uat.xingsalons.com is served from public_html/uat, one level deeper than
// production. Its configuration lives outside public_html beside production's
// credentials, and is deliberately separate from live form delivery.
$config = dirname(__DIR__, $isUat ? 3 : 2) . '/.xing-private/' . ($isUat ? 'uat-mail.php' : 'mail.php');
if (!is_file($config)) respond(503, ['ok' => false, 'code' => 'mail_not_configured']);
$mail = require $config;
if (!is_array($mail) || empty($mail['smtp_password_b64'])) respond(503, ['ok' => false, 'code' => 'mail_not_configured']);

require_once __DIR__ . '/_booking/mailer.php';

function clean(mixed $value, int $limit = 500): string {
    return substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string) $value) ?? ''), 0, $limit);
}
function valueAt(array $source, string $path): string {
    foreach (explode('.', $path) as $key) {
        if (!is_array($source) || !array_key_exists($key, $source)) return '';
        $source = $source[$key];
    }
    return is_array($source) ? implode(', ', array_map(fn ($item) => clean($item), $source)) : clean($source);
}

$type = clean($lead['type'] ?? '', 30);
if (!in_array($type, ['appointment', 'gift', 'membership', 'corporate', 'referral'], true)) respond(422, ['ok' => false, 'code' => 'invalid_type']);
$name = clean($lead['name'] ?? '', 60);
$phone = preg_replace('/\D+/', '', clean($lead['phone'] ?? '', 20));
if (strlen($name) < 2 || !preg_match('/^(?:91)?[6-9]\d{9}$/', $phone)) respond(422, ['ok' => false, 'code' => 'invalid_contact']);

$salonInput = clean($lead['salon'] ?? ($lead['location'] ?? ''), 80);
$salonKey = str_contains(strtolower($salonInput), 'sarjapur') || $salonInput === 'sarjapur' ? 'sarjapur'
    : (str_contains(strtolower($salonInput), 'hsr') || $salonInput === 'hsr' ? 'hsr' : (str_contains(strtolower($salonInput), 'brookfield') || $salonInput === 'brookfield' ? 'brookfield' : ''));
if ($salonKey === '') respond(422, ['ok' => false, 'code' => 'invalid_salon']);

$referredName = clean($lead['referredName'] ?? '', 60);
$referredPhone = preg_replace('/\D+/', '', clean($lead['referredPhone'] ?? '', 20));
$referredSalonInput = clean($lead['referredSalon'] ?? '', 80);
$referredSalonKey = str_contains(strtolower($referredSalonInput), 'sarjapur') || $referredSalonInput === 'sarjapur' ? 'sarjapur'
    : (str_contains(strtolower($referredSalonInput), 'hsr') || $referredSalonInput === 'hsr' ? 'hsr' : (str_contains(strtolower($referredSalonInput), 'brookfield') || $referredSalonInput === 'brookfield' ? 'brookfield' : ''));
if ($type === 'referral' && (strlen($referredName) < 2 || !preg_match('/^(?:91)?[6-9]\d{9}$/', $referredPhone) || $referredSalonKey === '')) respond(422, ['ok' => false, 'code' => 'invalid_referral']);

$recipients = [
    'sarjapur' => 'xing.sarjapura@gmail.com',
    'hsr' => 'hsrxing@gmail.com',
    'brookfield' => 'xing.aecs@gmail.com',
];
$typeLabel = ucfirst($type);
$leadId = 'XG-' . date('ymd') . '-' . strtoupper(substr(bin2hex(random_bytes(4)), 0, 6));
$fields = [
    'Reference' => $leadId,
    'Request type' => $typeLabel,
    'Name' => $name,
    'Phone' => $phone,
    'Email' => clean($lead['email'] ?? '', 120),
    'Salon' => $salonInput,
    'Service / product' => clean($lead['service'] ?? ($lead['product'] ?? ''), 120),
    'Preferred date' => clean($lead['date'] ?? '', 20),
    'Preferred time' => clean($lead['time'] ?? '', 30),
    'Offer' => clean($lead['offer'] ?? '', 160),
    'Referred customer' => $referredName,
    'Referred customer phone' => $referredPhone,
    'Referred customer salon' => $referredSalonInput,
    'Gift recipient' => valueAt($lead, 'gift.recipientName'),
    'Gift message' => valueAt($lead, 'gift.message'),
    'Membership services' => valueAt($lead, 'membership.services'),
    'Company' => valueAt($lead, 'corporate.company'),
];
$rows = '';
foreach ($fields as $label => $value) if ($value !== '') $rows .= '<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #eee">' . htmlspecialchars($label, ENT_QUOTES, 'UTF-8') . '</th><td style="padding:8px;border-bottom:1px solid #eee">' . nl2br(htmlspecialchars($value, ENT_QUOTES, 'UTF-8')) . '</td></tr>';
$html = '<!doctype html><html><body style="font-family:Arial,sans-serif;color:#27151C"><h2>New Xing ' . htmlspecialchars($typeLabel, ENT_QUOTES, 'UTF-8') . ' request</h2><table style="border-collapse:collapse;width:100%;max-width:680px">' . $rows . '</table></body></html>';

try {
    // A referral needs visibility across every outlet, while other lead types stay with their selected salon.
    $targets = $type === 'referral'
        ? array_values(array_unique([...array_values($recipients), $mail['central_recipient'], $mail['copy_recipient']]))
        : ($isUat
            ? array_values(array_unique([$mail['central_recipient'], $mail['copy_recipient']]))
            : array_values(array_unique([$recipients[$salonKey], $mail['central_recipient'], $mail['copy_recipient']])));
    $subject = ($isUat ? '[UAT TEST] ' : '') . "New Xing {$typeLabel} request — " . ($type === 'referral' ? 'All outlets' : $salonInput);
    sendMail($mail, $targets, $subject, $html, clean($lead['email'] ?? '', 120));
    respond(200, ['ok' => true, 'leadId' => $leadId]);
} catch (Throwable $error) {
    error_log('Xing form email failed: ' . $error->getMessage());
    respond(502, ['ok' => false, 'code' => $error->getMessage()]);
}
