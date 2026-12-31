<?php
declare(strict_types=1);

// Every 10 minutes: sends booking emails that failed. Commands and set-up: BACKUP.md in the project.
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
require_once __DIR__ . '/email.php';
date_default_timezone_set('Asia/Kolkata');

$db = bookingDb();
// A send cut off half way (the server restarted) goes back in the queue, or is given up if it was the last try.
$db->prepare("UPDATE bookings SET email_status = CASE WHEN attempts >= ? THEN 'email_failed' ELSE 'email_pending' END WHERE email_status = 'email_sending' AND email_claimed_at < ?")
    ->execute([BOOKING_MAX_ATTEMPTS, time() - 900]);
// A booking under two minutes old may still be on its first try from the website.
$due = $db->prepare("SELECT * FROM bookings WHERE email_status = 'email_pending' AND created_at <= ? ORDER BY created_at LIMIT 25");
$due->execute([date('Y-m-d H:i:s', time() - (int) (getenv('XING_RETRY_AFTER') !== false ? getenv('XING_RETRY_AFTER') : 120))]);
$results = [];
foreach ($due->fetchAll() as $booking) {
    $status = bookingSendEmail($db, $booking);
    $results[$status] = ($results[$status] ?? 0) + 1;
}
echo date('Y-m-d H:i:s') . ' ' . ($results ? json_encode($results) : 'nothing to send') . "\n";
