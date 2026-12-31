<?php
declare(strict_types=1);

require_once __DIR__ . '/store.php';
require_once __DIR__ . '/mailer.php';

/** Subject, HTML and plain text for the salon. */
function bookingEmail(array $booking): array {
    $e = fn (string $value) => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $catalogue = bookingCatalogue();
    $salon = $catalogue['salons'][$booking['salon']]['name'] ?? $booking['salon'];
    $day = (new DateTimeImmutable($booking['date']))->format('l, j F Y');
    $services = json_decode($booking['services'], true) ?: [];
    $offers = $booking['offer'] === '' ? [] : (json_decode($booking['offer'], true) ?: []);
    $tel = '+91' . $booking['phone'];
    $shown = '+91 ' . substr($booking['phone'], 0, 5) . ' ' . substr($booking['phone'], 5);
    $whatsapp = 'https://wa.me/91' . $booking['phone'];
    $submitted = (new DateTimeImmutable($booking['created_at']))->format('j M Y, g:i A') . ' IST';
    $prefix = bookingIsUat() ? '[UAT TEST] ' : '';
    $subject = "{$prefix}New Booking #{$booking['id']} | {$booking['name']} | " . (new DateTimeImmutable($booking['date']))->format('j M Y') . ", {$booking['time']} | $salon";

    $text = "NEW BOOKING #{$booking['id']}\n\nName: {$booking['name']}\nMobile: $shown\nSalon: $salon\nDate: $day\nTime: {$booking['time']}\n";
    if ($services) $text .= "\nServices:\n" . implode("\n", array_map(fn ($name) => "- $name", $services)) . "\n";
    if ($offers) $text .= "\nOffer / combo:\n" . implode("\n", array_map(fn ($name) => "- $name", $offers)) . "\n";
    if ($booking['note'] !== '') $text .= "\nNote: {$booking['note']}\n";
    $text .= "\nCall: tel:$tel\nWhatsApp: $whatsapp\n\nSubmitted: $submitted\nPlease contact the customer to confirm the slot.\n";

    $row = fn (string $label, string $value) => '<tr><td style="padding:6px 12px 6px 0;color:#6B5B5E;vertical-align:top">' . $label . '</td><td style="padding:6px 0;font-weight:bold">' . $value . '</td></tr>';
    $list = fn (string $title, array $names) => $names ? '<h2 style="font-size:16px;margin:20px 0 6px">' . $title . '</h2><ul style="margin:0;padding-left:20px">' . implode('', array_map(fn ($name) => '<li style="padding:3px 0">' . $e($name) . '</li>', $names)) . '</ul>' : '';
    $button = fn (string $href, string $label, string $colour) => '<a href="' . $e($href) . '" style="display:block;margin:10px 0;padding:14px;border-radius:26px;background:' . $colour . ';color:#ffffff;text-align:center;text-decoration:none;font-weight:bold">' . $label . '</a>';
    $html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>'
        . '<body style="margin:0;padding:16px;background:#FFF9F8;font-family:Arial,sans-serif;font-size:16px;line-height:1.45;color:#27151C"><div style="max-width:520px;margin:0 auto">'
        . '<h1 style="font-size:20px;margin:0 0 12px;color:#87244A">New booking #' . $e($booking['id']) . '</h1>'
        . '<table style="border-collapse:collapse;font-size:16px">' . $row('Name', $e($booking['name'])) . $row('Mobile', $e($shown)) . $row('Salon', $e($salon)) . $row('Date', $e($day)) . $row('Time', $e($booking['time'])) . '</table>'
        . $list('Services', $services) . $list('Offer / combo', $offers)
        . ($booking['note'] !== '' ? '<h2 style="font-size:16px;margin:20px 0 6px">Note</h2><p style="margin:0">' . nl2br($e($booking['note'])) . '</p>' : '')
        . '<div style="margin-top:22px">' . $button("tel:$tel", 'Call ' . $e($booking['name']), '#A8325E') . $button($whatsapp, 'WhatsApp customer', '#187A3E') . '</div>'
        . '<p style="margin-top:18px;font-size:14px;color:#6B5B5E">Submitted ' . $e($submitted) . '. Please contact the customer to confirm the slot.</p></div></body></html>';
    return [$subject, $html, $text];
}

/** Sends a saved booking to its own salon (the test site: to the test inboxes only) and records the result. */
function bookingSendEmail(PDO $db, array $booking): string {
    if (!bookingClaimEmail($db, $booking['id'])) return $booking['email_status'];
    $sent = false;
    try {
        $mail = bookingMailConfig() ?? throw new RuntimeException('mail_not_configured');
        $to = bookingIsUat() ? array_values(array_unique(array_filter([$mail['central_recipient'] ?? '', $mail['copy_recipient'] ?? '']))) : [BOOKING_INBOXES[$booking['salon']]];
        [$subject, $html, $text] = bookingEmail($booking);
        sendMail($mail, $to, $subject, $html, '', $text, 'booking-' . $booking['id']);
        $sent = true;
    } catch (Throwable $error) {
        // Our own codes only (smtp_…); any other error could repeat what the customer typed.
        bookingLog($error instanceof RuntimeException && preg_match('/^[a-z0-9_]+$/', $error->getMessage()) ? $error->getMessage() : 'email_error', $booking['id']);
    }
    $status = bookingEmailResult($db, $booking['id'], $sent);
    if ($status === 'email_failed') bookingLog('email_given_up', $booking['id']);
    return $status;
}
