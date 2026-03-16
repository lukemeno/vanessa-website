<?php

$recipient = 'vanessa@events-altehettnerfabrik.de';
$subject = 'Neue Anfrage ueber das Kontaktformular';

function wantsJsonResponse(): bool
{
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    return strpos($accept, 'application/json') !== false;
}

function sendResponse(bool $success, string $message, int $statusCode = 200): void
{
    http_response_code($statusCode);

    if (wantsJsonResponse()) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode([
            'success' => $success,
            'message' => $message,
        ]);
        exit;
    }

    header('Content-Type: text/html; charset=UTF-8');
    $title = $success ? 'Vielen Dank' : 'Fehler beim Versand';
    $safeMessage = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    echo '<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . $title . '</title></head><body style="font-family:Arial,sans-serif;padding:32px;line-height:1.5;"><h1>' . $title . '</h1><p>' . $safeMessage . '</p><p><a href="index.html#contact">Zurueck zur Website</a></p></body></html>';
    exit;
}

function cleanSingleLine(string $value): string
{
    $value = trim($value);
    $value = str_replace(["\r", "\n"], ' ', $value);
    return preg_replace('/\s+/', ' ', $value) ?? '';
}

function cleanMultiLine(string $value): string
{
    $value = trim($value);
    $value = str_replace("\r\n", "\n", $value);
    $value = str_replace("\r", "\n", $value);
    return preg_replace('/[^\P{C}\n\t]/u', '', $value) ?? '';
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    sendResponse(false, 'Ungueltige Anfrage.', 405);
}

// Honeypot: Bots fuellen oft versteckte Felder aus.
$honeypot = trim((string)($_POST['website'] ?? ''));
if ($honeypot !== '') {
    sendResponse(true, 'Vielen Dank fuer Ihre Nachricht.');
}

$vorname = cleanSingleLine((string)($_POST['vorname'] ?? ''));
$nachname = cleanSingleLine((string)($_POST['nachname'] ?? ''));
$email = cleanSingleLine((string)($_POST['email'] ?? ''));
$telefon = cleanSingleLine((string)($_POST['telefon'] ?? ''));
$datum = cleanSingleLine((string)($_POST['date'] ?? ''));
$budget = cleanSingleLine((string)($_POST['budget'] ?? ''));
$gaeste = cleanSingleLine((string)($_POST['guests'] ?? ''));
$nachricht = cleanMultiLine((string)($_POST['message'] ?? ''));
$guideRaw = $_POST['guide'] ?? [];

if ($vorname === '' || $nachname === '' || $email === '' || $telefon === '' || $gaeste === '') {
    sendResponse(false, 'Bitte fuellen Sie alle Pflichtfelder aus.', 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendResponse(false, 'Bitte geben Sie eine gueltige E-Mail-Adresse an.', 422);
}

$guideItems = [];
if (is_array($guideRaw)) {
    foreach ($guideRaw as $item) {
        if (!is_string($item)) {
            continue;
        }
        $cleanItem = cleanSingleLine($item);
        if ($cleanItem !== '') {
            $guideItems[] = $cleanItem;
        }
    }
}

$bodyLines = [
    'Neue Kontaktanfrage ueber die Website',
    '------------------------------------',
    'Vorname: ' . $vorname,
    'Nachname: ' . $nachname,
    'E-Mail: ' . $email,
    'Telefon: ' . $telefon,
    'Wunschdatum: ' . ($datum !== '' ? $datum : '-'),
    'Budget: ' . ($budget !== '' ? $budget : '-'),
    'Gaesteanzahl: ' . $gaeste,
    'Hochzeitsguide: ' . (!empty($guideItems) ? implode(', ', $guideItems) : '-'),
    '',
    'Nachricht:',
    ($nachricht !== '' ? $nachricht : '-'),
    '',
    'Gesendet am: ' . date('Y-m-d H:i:s'),
    'Quelle: ' . cleanSingleLine((string)($_POST['form_source'] ?? 'website')),
];

$mailBody = implode("\n", $bodyLines);

$headers = [
    'From: Website Kontakt <vanessa@events-altehettnerfabrik.de>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$mailSent = mail($recipient, $subject, $mailBody, implode("\r\n", $headers));

if (!$mailSent) {
    sendResponse(false, 'Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es spaeter erneut.', 500);
}

sendResponse(true, 'Vielen Dank fuer Ihre Nachricht. Wir melden uns schnellstmoeglich zurueck.');
