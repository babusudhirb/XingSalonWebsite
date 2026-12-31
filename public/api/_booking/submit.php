<?php
declare(strict_types=1);

require_once __DIR__ . '/email.php';

/** Six letters and digits, without the ones easily misread over the phone (0/O, 1/I). */
function bookingCode(): string {
    $letters = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    $code = '';
    for ($i = 0; $i < 6; $i++) $code .= $letters[random_int(0, strlen($letters) - 1)];
    return $code;
}

/** A booking from the cart: check, save, email, answer. form-submit.php has already checked the method, origin and size. */
function handleBooking(array $input): never {
    date_default_timezone_set('Asia/Kolkata');
    $reject = fn (string $field) => respond(422, ['ok' => false, 'code' => 'invalid_request', 'field' => $field]);
    /** A string within its limits, with no control characters or tags. Too long is refused, not cut. */
    $text = function (string $field, int $min, int $max, string $allowed = '') use ($input, $reject): string {
        $value = $input[$field] ?? '';
        if (!is_string($value)) $reject($field);
        $value = trim(str_replace("\r\n", "\n", $value));
        $length = preg_match_all('/./us', $value);
        if ($length === false || $length < $min || $length > $max || preg_match('/[<>\x00-\x08\x0B-\x1F\x7F]/', $value) || ($allowed === '' && preg_match('/[\n\t]/', $value))) $reject($field);
        return $value;
    };

    // Browsers always name the page a POST came from. No Origin and no same-origin mark: not our form.
    if (($_SERVER['HTTP_ORIGIN'] ?? '') === '' && ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') !== 'same-origin') respond(403, ['ok' => false, 'code' => 'invalid_request']);
    if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) respond(415, ['ok' => false, 'code' => 'invalid_request']);
    if (strlen((string) json_encode($input)) > 8_000) respond(413, ['ok' => false, 'code' => 'payload_too_large']);

    try {
        $catalogue = bookingCatalogue();
        $key = $input['bookingKey'] ?? '';
        if (!is_string($key) || !preg_match('/^[a-f0-9-]{32,36}$/', $key)) $reject('bookingKey');
        $salon = $input['salonId'] ?? '';
        if (!is_string($salon) || !isset($catalogue['salons'][$salon], BOOKING_INBOXES[$salon])) $reject('salon');

        $items = $input['items'];
        if (!is_array($items) || !array_is_list($items) || !$items || count($items) > 40) $reject('items');
        $services = $offers = [];
        foreach (array_unique($items, SORT_REGULAR) as $id) {
            if (!is_string($id) || !isset($catalogue['items'][$id])) $reject('items');
            ['kind' => $kind, 'name' => $itemName, 'detail' => $itemDetail] = $catalogue['items'][$id];
            if ($kind === 'service') $services[] = $itemName;
            else $offers[] = $itemName . ($itemDetail === '' ? '' : ": $itemDetail");
        }

        $date = $input['date'] ?? '';
        $today = date('Y-m-d');
        if (!is_string($date) || !preg_match('/^(\d{4})-(\d\d)-(\d\d)$/D', $date, $d) || !checkdate((int) $d[2], (int) $d[3], (int) $d[1])
            || $date < $today || $date > date('Y-m-d', strtotime('+366 days'))) $reject('date');
        $time = $input['time'] ?? '';
        if (!is_string($time) || !in_array($time, $catalogue['salons'][$salon]['slots'], true)) $reject('time');
        if ($date === $today && (int) date('G', strtotime($time)) <= (int) date('G')) $reject('time');

        $name = $text('name', 2, 60);
        $note = $text('note', 0, 300, 'lines');
        $typed = is_string($input['phone'] ?? null) ? preg_replace('/[\s().-]/', '', $input['phone']) : '';
        if (!preg_match('/^(?:\+?91|0)?([6-9]\d{9})$/D', (string) $typed, $match)) $reject('phone');
        $phone = $match[1];

        $db = bookingDb();
        $booking = bookingLocked($db, function () use ($db, $key, $salon, $services, $offers, $date, $time, $name, $phone, $note): ?array {
            // The same request again (a double tap, or a retry after a lost answer): the booking it already made.
            $existing = bookingByKey($db, $key);
            if ($existing) return $existing;
            if (!bookingAllowed($db, 'ip ' . ($_SERVER['REMOTE_ADDR'] ?? ''), 20, 600) || !bookingAllowed($db, "phone $phone", 6, 3600)) return null;
            return bookingSave($db, [
                'id' => 'XB' . date('ymd') . '-' . bookingCode(),
                'request_key' => $key,
                'salon' => $salon,
                'services' => json_encode($services, JSON_UNESCAPED_UNICODE),
                'offer' => $offers ? json_encode($offers, JSON_UNESCAPED_UNICODE) : '',
                'date' => $date,
                'time' => $time,
                'name' => $name,
                'phone' => $phone,
                'note' => $note,
                'created_at' => date('Y-m-d H:i:s'),
            ]);
        });
    } catch (Throwable $error) {
        // Not saved, so not a success. The class name says what broke without repeating the request.
        bookingLog('not_saved_' . (preg_match('/^[a-z_]+$/', $error->getMessage()) ? $error->getMessage() : $error::class));
        respond(500, ['ok' => false, 'code' => 'not_saved']);
    }

    if (!$booking) respond(429, ['ok' => false, 'code' => 'too_many_requests']);

    // Saved. Whatever happens to the email, the customer's booking stands and the cron job retries.
    try {
        ignore_user_abort(true);
        bookingSendEmail($db, $booking);
    } catch (Throwable) {
        bookingLog('email_error', $booking['id']);
    }
    respond(200, ['ok' => true, 'bookingId' => $booking['id']]);
}
