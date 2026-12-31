<?php
declare(strict_types=1);

// Where the booking data lives, and who is told. Everything private is in .xing-private, beside public_html and so
// outside every web address; the deployment creates that folder and the mail settings in it.

const BOOKING_MAX_ATTEMPTS = 6; // The first send, then five retries.

/** The salons' own inboxes. The browser only ever names a salon. */
const BOOKING_INBOXES = [
    'sarjapur-road' => 'xing.sarjapura@gmail.com',
    'hsr-layout' => 'hsrxing@gmail.com',
    'brookfield' => 'xing.aecs@gmail.com',
];

/** The website's folder: public_html, or public_html/uat for the test site. */
function bookingSiteRoot(): string {
    return dirname(__DIR__, 2);
}

/** uat.xingsalons.com is served from public_html/uat. Its bookings and mail never mix with the live site's. */
function bookingIsUat(): bool {
    return basename(bookingSiteRoot()) === 'uat';
}

function bookingPrivateDir(): string {
    // Set only by local tests, on the server's side.
    $override = getenv('XING_PRIVATE_DIR');
    return $override !== false && $override !== '' ? $override : dirname(bookingSiteRoot(), bookingIsUat() ? 2 : 1) . '/.xing-private';
}

/** bookings/ or uat-bookings/, readable by the hosting account only. */
function bookingDataDir(): string {
    $dir = bookingPrivateDir() . '/' . (bookingIsUat() ? 'uat-bookings' : 'bookings');
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) throw new RuntimeException('data_folder_unavailable');
    return $dir;
}

/** The mailbox settings, or null before the owner has set them up. */
function bookingMailConfig(): ?array {
    $file = bookingPrivateDir() . '/' . (bookingIsUat() ? 'uat-mail.php' : 'mail.php');
    $mail = is_file($file) ? require $file : null;
    return is_array($mail) && !empty($mail['smtp_password_b64']) ? $mail : null;
}

/** The services, offers and salons the site shows, written by its build. */
function bookingCatalogue(): array {
    $data = json_decode((string) @file_get_contents(__DIR__ . '/catalogue.json'), true);
    if (!is_array($data) || empty($data['items']) || empty($data['salons'])) throw new RuntimeException('catalogue_missing');
    return $data;
}

/** One line in the private log: an event and a booking ID, never a customer's details. */
function bookingLog(string $event, string $id = ''): void {
    $line = date('Y-m-d H:i:s') . " $event" . ($id === '' ? '' : " $id") . "\n";
    try {
        $file = bookingDataDir() . '/booking.log';
        if (@file_put_contents($file, $line, FILE_APPEND | LOCK_EX) !== false) {
            @chmod($file, 0600);
            return;
        }
    } catch (Throwable) {
        // Falls through to PHP's own log.
    }
    error_log('Xing booking: ' . trim($line));
}
