<?php
declare(strict_types=1);

// Daily: a compressed copy of the bookings and the booking code, kept for 30 days outside public_html. If the owner
// has set up off-server storage (offsite.php, see BACKUP.md), the copy goes there too.
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
require_once __DIR__ . '/store.php';
date_default_timezone_set('Asia/Kolkata');
umask(0077);

const KEEP_DAYS = 30;

try {
    $dir = bookingDataDir() . '/backups';
    if (!is_dir($dir) && !mkdir($dir, 0700, true)) throw new RuntimeException('backup_folder_unavailable');
    $name = 'xing-bookings-' . date('Ymd-His');
    $copy = "$dir/$name.sqlite";
    // A complete, consistent copy even while bookings arrive.
    bookingDb()->exec('VACUUM INTO ' . bookingDb()->quote($copy));
    $check = new PDO('sqlite:' . $copy);
    if ($check->query('PRAGMA integrity_check')->fetchColumn() !== 'ok') throw new RuntimeException('backup_damaged');
    $count = (int) $check->query('SELECT COUNT(*) FROM bookings')->fetchColumn();
    $check = null;

    $tar = new PharData("$dir/$name.tar");
    $tar->addFile($copy, 'bookings.sqlite');
    // The code, for a full restore. The mailbox password is not here: the deployment writes it again.
    $tar->addFile(dirname(__DIR__) . '/form-submit.php', 'api/form-submit.php');
    foreach (array_filter(scandir(__DIR__), fn ($file) => is_file(__DIR__ . "/$file")) as $file) $tar->addFile(__DIR__ . "/$file", "api/_booking/$file");
    $tar->compress(Phar::GZ);
    unset($tar);
    PharData::unlinkArchive("$dir/$name.tar");
    unlink($copy);
    $archive = "$dir/$name.tar.gz";
    chmod($archive, 0600);

    // Only this script's own files, by their exact name.
    foreach (glob("$dir/xing-bookings-*.tar.gz") ?: [] as $file) {
        if (preg_match('/^xing-bookings-(\d{8})-\d{6}\.tar\.gz$/', basename($file), $m) && $m[1] < date('Ymd', strtotime('-' . KEEP_DAYS . ' days'))) unlink($file);
    }

    $offsite = 'not set up';
    $settings = bookingPrivateDir() . '/offsite.php';
    if (is_file($settings)) {
        $command = (require $settings)['command'] ?? '';
        $code = 1; // Stays 1 if the host does not allow exec().
        if ($command !== '' && function_exists('exec')) exec(str_replace('{file}', escapeshellarg($archive), $command), $output, $code);
        $offsite = $code === 0 ? 'copied' : 'FAILED';
        if ($code !== 0) bookingLog('offsite_copy_failed');
    }
    echo date('Y-m-d H:i:s') . " saved $name.tar.gz ($count bookings), off-server: $offsite\n";
} catch (Throwable $error) {
    bookingLog('backup_failed');
    fwrite(STDERR, date('Y-m-d H:i:s') . ' BACKUP FAILED: ' . $error->getMessage() . "\n");
    exit(1);
}
