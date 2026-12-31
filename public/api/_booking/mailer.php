<?php
declare(strict_types=1);

// The site's SMTP client, used by every form and by the booking retry job. The mailbox and its password come from the
// private folder outside public_html (see config.php). Errors carry a code only, never a customer's details.

function smtpRead($socket): string {
    $message = '';
    while (($line = fgets($socket, 515)) !== false) {
        $message .= $line;
        if (preg_match('/^\d{3} /', $line)) break;
    }
    return $message;
}

function smtpCommand($socket, string $command, array $expected): void {
    fwrite($socket, $command . "\r\n");
    $reply = smtpRead($socket);
    $status = (int) substr($reply, 0, 3);
    if ($reply === '') throw new RuntimeException('smtp_no_reply');
    if (!in_array($status, $expected, true)) throw new RuntimeException('smtp_rejected_' . $status);
}

/** Sends one HTML email; with $text, a plain-text version travels beside it. */
function sendMail(array $mail, array $to, string $subject, string $html, string $replyTo = '', string $text = '', string $messageId = ''): void {
    $socket = @stream_socket_client(($mail['smtp_transport'] ?? 'tls') . '://' . $mail['smtp_host'] . ':' . $mail['smtp_port'], $errno, $error, 20, STREAM_CLIENT_CONNECT);
    if (!$socket) throw new RuntimeException('smtp_connect_failed_' . $errno);
    stream_set_timeout($socket, 20);
    try {
        $welcome = smtpRead($socket);
        if ((int) substr($welcome, 0, 3) !== 220) throw new RuntimeException('smtp_unavailable');
        smtpCommand($socket, 'EHLO xingsalons.com', [250]);
        smtpCommand($socket, 'AUTH LOGIN', [334]);
        smtpCommand($socket, base64_encode($mail['smtp_user']), [334]);
        // SMTP AUTH LOGIN expects the Base64 token itself; the deployment already stores the password encoded.
        smtpCommand($socket, $mail['smtp_password_b64'], [235]);
        smtpCommand($socket, 'MAIL FROM:<' . $mail['smtp_user'] . '>', [250]);
        foreach ($to as $recipient) smtpCommand($socket, 'RCPT TO:<' . $recipient . '>', [250, 251]);
        smtpCommand($socket, 'DATA', [354]);
        $headers = [
            'Date: ' . date(DATE_RFC2822),
            'From: Xing Salon Appointments <' . $mail['smtp_user'] . '>',
            'To: ' . implode(', ', $to),
            'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
            'MIME-Version: 1.0',
        ];
        if ($messageId !== '') $headers[] = 'Message-ID: <' . $messageId . '@xingsalons.com>';
        if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = 'Reply-To: ' . $replyTo;
        // Base64 keeps every line short and needs no escaping of leading dots.
        $part = fn (string $type, string $body) => "Content-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($body));
        if ($text === '') {
            $body = implode("\r\n", $headers) . "\r\n" . $part('text/html', $html);
        } else {
            $boundary = 'xing-' . bin2hex(random_bytes(12));
            $headers[] = 'Content-Type: multipart/alternative; boundary="' . $boundary . '"';
            $body = implode("\r\n", $headers) . "\r\n\r\n--$boundary\r\n" . $part('text/plain', $text) . "--$boundary\r\n" . $part('text/html', $html) . "--$boundary--\r\n";
        }
        fwrite($socket, $body . ".\r\n");
        $accepted = smtpRead($socket);
        if ((int) substr($accepted, 0, 3) !== 250) throw new RuntimeException('smtp_message_refused');
    } finally {
        // The message is already accepted (or lost) here, so a slow goodbye must not count as a failure.
        @fwrite($socket, "QUIT\r\n");
        fclose($socket);
    }
}
