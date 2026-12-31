<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

// The bookings database: one SQLite file in the private folder. Every query is a prepared statement.

function bookingDb(): PDO {
    static $db = null;
    if ($db) return $db;
    $file = bookingDataDir() . '/bookings.sqlite';
    $db = new PDO('sqlite:' . $file, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
    $db->exec('PRAGMA busy_timeout = 8000');
    $db->exec("CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        request_key TEXT NOT NULL UNIQUE,
        salon TEXT NOT NULL,
        services TEXT NOT NULL,
        offer TEXT NOT NULL DEFAULT '',
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        note TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'requested',
        email_status TEXT NOT NULL DEFAULT 'email_pending',
        attempts INTEGER NOT NULL DEFAULT 0,
        email_claimed_at INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
    )");
    $db->exec('CREATE INDEX IF NOT EXISTS bookings_email ON bookings (email_status)');
    $db->exec('CREATE TABLE IF NOT EXISTS rate_limits (who TEXT NOT NULL, at INTEGER NOT NULL)');
    $db->exec('CREATE INDEX IF NOT EXISTS rate_limits_who ON rate_limits (who, at)');
    @chmod($file, 0600);
    return $db;
}

/**
 * The rows of a query, read to the end. A half-read query keeps a lock on the file, and with two customers booking at
 * once SQLite then refuses the next write straight away instead of waiting its turn.
 */
function bookingRows(PDO $db, string $sql, array $values = []): array {
    $query = $db->prepare($sql);
    $query->execute($values);
    $rows = $query->fetchAll();
    $query->closeCursor();
    return $rows;
}

/** Runs $work as the only writer; anyone else waits (busy_timeout). */
function bookingLocked(PDO $db, callable $work): mixed {
    $db->exec('BEGIN IMMEDIATE');
    try {
        $result = $work();
        $db->exec('COMMIT');
        return $result;
    } catch (Throwable $error) {
        $db->exec('ROLLBACK');
        throw $error;
    }
}

/** False once $who (kept only as a hash) has made $limit requests in $seconds; otherwise counts this one. */
function bookingAllowed(PDO $db, string $who, int $limit, int $seconds): bool {
    $key = hash('sha256', $who . '|' . bookingDataDir());
    $db->prepare('DELETE FROM rate_limits WHERE at < ?')->execute([time() - 86400]);
    if ((int) bookingRows($db, 'SELECT COUNT(*) AS used FROM rate_limits WHERE who = ? AND at > ?', [$key, time() - $seconds])[0]['used'] >= $limit) return false;
    $db->prepare('INSERT INTO rate_limits (who, at) VALUES (?, ?)')->execute([$key, time()]);
    return true;
}

function bookingByKey(PDO $db, string $key): ?array {
    return bookingRows($db, 'SELECT * FROM bookings WHERE request_key = ?', [$key])[0] ?? null;
}

/** Saves a booking. If the same request arrived at the same moment, returns the one already saved. */
function bookingSave(PDO $db, array $booking): array {
    $columns = ['id', 'request_key', 'salon', 'services', 'offer', 'date', 'time', 'name', 'phone', 'note', 'created_at'];
    try {
        $db->prepare('INSERT INTO bookings (' . implode(', ', $columns) . ') VALUES (' . implode(', ', array_fill(0, count($columns), '?')) . ')')
            ->execute(array_map(fn ($column) => $booking[$column], $columns));
    } catch (PDOException $error) {
        $existing = bookingByKey($db, $booking['request_key']);
        if ($existing) return $existing;
        throw $error;
    }
    return bookingByKey($db, $booking['request_key']);
}

/** Takes a booking's email for sending. Only one process can, so the page and the cron job never both send it. */
function bookingClaimEmail(PDO $db, string $id): bool {
    $claim = $db->prepare("UPDATE bookings SET email_status = 'email_sending', attempts = attempts + 1, email_claimed_at = ? WHERE id = ? AND email_status = 'email_pending' AND attempts < ?");
    $claim->execute([time(), $id, BOOKING_MAX_ATTEMPTS]);
    return $claim->rowCount() === 1;
}

function bookingEmailResult(PDO $db, string $id, bool $sent): string {
    $db->prepare("UPDATE bookings SET email_status = CASE WHEN ? THEN 'email_sent' WHEN attempts >= ? THEN 'email_failed' ELSE 'email_pending' END WHERE id = ?")
        ->execute([$sent ? 1 : 0, BOOKING_MAX_ATTEMPTS, $id]);
    return (string) bookingRows($db, 'SELECT email_status FROM bookings WHERE id = ?', [$id])[0]['email_status'];
}
