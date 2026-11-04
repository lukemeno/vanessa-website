<?php
declare(strict_types=1);

const IG_IMAGE_TYPES = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'];
const IG_IMAGE_MAX_BYTES = 8 * 1024 * 1024;
const IG_DOWNLOAD_SECONDS = 30;

function igInside(string $path, string $root): bool
{
    return $path === $root || strpos($path, $root . DIRECTORY_SEPARATOR) === 0;
}

function igConfig(): ?array
{
    $publicRoot = realpath($_SERVER['DOCUMENT_ROOT'] ?? __DIR__) ?: __DIR__;
    $file = realpath(getenv('INSTAGRAM_CONFIG_FILE') ?: dirname(__DIR__) . '/vanessa-instagram/config.php');
    if (!$file || igInside($file, $publicRoot) || igInside($file, __DIR__)) return null;
    $config = require $file;
    if (!is_array($config)) return null;
    foreach (['app_id', 'app_secret', 'redirect_uri', 'expected_username', 'admin_password_hash', 'data_dir'] as $key) {
        if (empty($config[$key]) || !is_string($config[$key])) return null;
    }
    if (!preg_match('/^\d+$/', $config['app_id']) || !preg_match('/^[a-zA-Z0-9_.]{1,30}$/', $config['expected_username'])) return null;
    $callback = parse_url($config['redirect_uri']);
    if (!$callback || ($callback['scheme'] ?? '') !== 'https' || empty($callback['host'])
        || isset($callback['user']) || isset($callback['fragment'])
        || ($callback['query'] ?? '') !== 'action=callback') return null;
    $directory = realpath($config['data_dir']);
    if (!$directory || igInside($directory, $publicRoot) || igInside($directory, __DIR__) || !is_writable($directory)) return null;
    $config['data_dir'] = $directory;
    return $config;
}

function igRead(string $file): array
{
    if (!is_file($file)) return [];
    $data = json_decode((string) file_get_contents($file), true);
    return is_array($data) ? $data : [];
}

function igWriteFile(string $file, string $content): void
{
    $temporary = tempnam(dirname($file), '.ig-');
    if (!$temporary) throw new RuntimeException('storage');
    chmod($temporary, 0600);
    try {
        if (file_put_contents($temporary, $content, LOCK_EX) === false || !rename($temporary, $file)) {
            throw new RuntimeException('storage');
        }
    } finally {
        if (is_file($temporary)) unlink($temporary);
    }
}

function igWrite(string $file, array $data): void
{
    igWriteFile($file, json_encode($data, JSON_THROW_ON_ERROR));
}

function igLogin(array $config, string $password): string
{
    $lock = fopen($config['data_dir'] . '/login.lock', 'c');
    if (!$lock || !flock($lock, LOCK_EX)) throw new RuntimeException('storage');
    chmod($config['data_dir'] . '/login.lock', 0600);
    try {
        $file = $config['data_dir'] . '/login-attempts.json';
        $state = [];
        if (file_exists($file)) {
            $state = json_decode((string) @file_get_contents($file), true);
            if (!is_array($state)) throw new RuntimeException('storage');
        }
        $now = time();
        $client = hash_hmac('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''), $config['app_secret']);
        $clients = array_filter($state['clients'] ?? [], fn ($entry) => ($entry['last'] ?? 0) > $now - 86400);
        $failures = array_values(array_filter($state['failures'] ?? [], fn ($time) => $time > $now - 3600));
        $blockedUntil = (int) ($state['blocked_until'] ?? 0);
        if (max($blockedUntil, (int) ($clients[$client]['until'] ?? 0)) > $now) return 'locked';

        if (password_verify($password, $config['admin_password_hash'])) {
            unset($clients[$client]);
            igWrite($file, ['clients' => $clients, 'failures' => $failures, 'blocked_until' => $blockedUntil]);
            return 'ok';
        }

        $count = (int) ($clients[$client]['failures'] ?? 0) + 1;
        $clients[$client] = ['failures' => $count, 'last' => $now, 'until' => $count >= 5 ? $now + min(3600, 60 * 2 ** min($count - 5, 6)) : 0];
        $failures[] = $now;
        if (count($failures) >= 20) {
            $blockedUntil = $now + 900;
            $failures = [];
        }
        igWrite($file, ['clients' => $clients, 'failures' => $failures, 'blocked_until' => $blockedUntil]);
        if ($clients[$client]['until'] || $blockedUntil > $now) error_log('Instagram-Einrichtung: Anmeldung nach Fehlversuchen gesperrt.');
        return 'wrong';
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}

function igImageFile(array $config, string $id): ?string
{
    foreach (array_keys(IG_IMAGE_TYPES) as $extension) {
        $file = $config['data_dir'] . '/media/' . $id . '.' . $extension;
        if (is_file($file)) return $file;
    }
    return null;
}

function igStoreImage(array $config, string $id, string $url): bool
{
    $directory = $config['data_dir'] . '/media';
    if (!is_dir($directory) && !mkdir($directory, 0700) && !is_dir($directory)) return false;
    $body = '';
    $request = curl_init($url);
    curl_setopt_array($request, [
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_WRITEFUNCTION => function ($handle, string $chunk) use (&$body): int {
            if (strlen($body) + strlen($chunk) > IG_IMAGE_MAX_BYTES) return 0;
            $body .= $chunk;
            return strlen($chunk);
        },
    ]);
    $complete = curl_exec($request);
    $status = curl_getinfo($request, CURLINFO_HTTP_CODE);
    curl_close($request);
    if (!$complete || $status !== 200 || $body === '') return false;
    $info = @getimagesizefromstring($body);
    $extension = array_search($info['mime'] ?? '', IG_IMAGE_TYPES, true);
    if (!$extension) return false;
    try { igWriteFile($directory . '/' . $id . '.' . $extension, $body); }
    catch (Throwable $error) { return false; }
    return true;
}

function igRequest(string $url, array $parameters = [], bool $post = false, string $token = ''): array
{
    if (!function_exists('curl_init')) throw new RuntimeException('curl');
    if (!$post && $parameters) $url .= '?' . http_build_query($parameters);
    $request = curl_init($url);
    curl_setopt_array($request, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_HTTPHEADER => $token ? ['Authorization: Bearer ' . $token] : [],
    ]);
    if ($post) curl_setopt_array($request, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $parameters]);
    $body = curl_exec($request);
    $status = curl_getinfo($request, CURLINFO_HTTP_CODE);
    curl_close($request);
    $response = is_string($body) ? json_decode($body, true) : null;
    if ($status < 200 || $status >= 300 || !is_array($response) || isset($response['error'])) throw new RuntimeException('instagram');
    return $response;
}

function igRefresh(array $config, array $token): array
{
    if (empty($token['access_token']) || ($token['expires_at'] ?? 0) <= time()) throw new RuntimeException('expired');
    if (time() - ($token['refreshed_at'] ?? 0) < 7 * 86400) return $token;
    $response = igRequest('https://graph.instagram.com/refresh_access_token', [
        'grant_type' => 'ig_refresh_token', 'access_token' => $token['access_token'],
    ]);
    if (empty($response['access_token']) || empty($response['expires_in'])) throw new RuntimeException('token');
    $token['access_token'] = $response['access_token'];
    $token['expires_at'] = time() + (int) $response['expires_in'];
    $token['refreshed_at'] = time();
    igWrite($config['data_dir'] . '/token.json', $token);
    return $token;
}

function igFeed(array $config): array
{
    $cacheFile = $config['data_dir'] . '/feed.json';
    $tokenFile = $config['data_dir'] . '/token.json';
    $cache = igRead($cacheFile);
    if (($cache['updated_at'] ?? 0) > time() - 3600) return $cache;
    $token = igRead($tokenFile);
    if (!$token) return ['connected' => false, 'items' => []];
    $lock = fopen($config['data_dir'] . '/feed.lock', 'c');
    if (!$lock) throw new RuntimeException('storage');
    chmod($config['data_dir'] . '/feed.lock', 0600);
    if (!flock($lock, LOCK_EX | LOCK_NB)) {
        fclose($lock);
        return ($cache['updated_at'] ?? 0) > time() - 86400 ? $cache : ['connected' => true, 'items' => []];
    }
    try {
        try { $token = igRefresh($config, $token); }
        catch (Throwable $error) { if (($token['expires_at'] ?? 0) <= time()) throw $error; }
        $response = igRequest('https://graph.instagram.com/me/media', [
            'fields' => 'id,caption,media_type,media_url,thumbnail_url,permalink', 'limit' => 12,
        ], false, $token['access_token']);
        $items = [];
        $kept = [];
        $deadline = time() + IG_DOWNLOAD_SECONDS;
        foreach ($response['data'] ?? [] as $entry) {
            $src = ($entry['media_type'] ?? '') === 'VIDEO' ? ($entry['thumbnail_url'] ?? '') : ($entry['media_url'] ?? '');
            $host = parse_url($src, PHP_URL_HOST) ?: '';
            if (parse_url($src, PHP_URL_SCHEME) !== 'https' || !preg_match('/(^|\.)(cdninstagram\.com|fbcdn\.net)$/i', $host)) continue;
            if (!preg_match('~^https://(www\.)?instagram\.com/~i', $entry['permalink'] ?? '')) continue;
            $id = hash('sha256', (string) ($entry['id'] ?? $entry['permalink']));
            if (!igImageFile($config, $id) && (time() > $deadline || !igStoreImage($config, $id, $src))) continue;
            $kept[$id] = true;
            $items[] = ['src' => 'instagram.php?action=image&id=' . $id, 'permalink' => $entry['permalink'], 'caption' => (string) ($entry['caption'] ?? ''), 'type' => $entry['media_type'] ?? 'IMAGE'];
        }
        $feed = ['connected' => true, 'username' => $token['username'], 'updated_at' => time(), 'items' => $items];
        igWrite($cacheFile, $feed);
        foreach (glob($config['data_dir'] . '/media/*') ?: [] as $file) {
            if (!isset($kept[pathinfo($file, PATHINFO_FILENAME)])) unlink($file);
        }
        return $feed;
    } catch (Throwable $error) {
        return ($cache['updated_at'] ?? 0) > time() - 86400 ? $cache : ['connected' => true, 'username' => $token['username'] ?? '', 'items' => []];
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}

function igPage(string $title, string $message, string $form = '', int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: text/html; charset=UTF-8');
    $title = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
    $message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    echo '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>' . $title . '</title><link rel="stylesheet" href="styles.css"></head><body><main class="ig-connect"><p class="ig-connect-marke">Alte Hettner Fabrik</p><h1>' . $title . '</h1><p>' . $message . '</p>' . $form . '<a href="index.html#galerie">Zurück zur Website</a></main></body></html>';
    exit;
}

$config = igConfig();
if (PHP_SAPI === 'cli') {
    if (!$config) { fwrite(STDERR, "Instagram-Konfiguration fehlt.\n"); exit(1); }
    try { igRefresh($config, igRead($config['data_dir'] . '/token.json')); igFeed($config); echo "Instagram aktualisiert.\n"; }
    catch (Throwable $error) { fwrite(STDERR, "Instagram muss erneut verbunden werden.\n"); exit(1); }
    exit;
}

$action = $_GET['action'] ?? 'feed';
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
if ($action === 'feed') {
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: public, max-age=300');
    try { $feed = $config ? igFeed($config) : ['connected' => false, 'items' => []]; }
    catch (Throwable $error) { $feed = ['connected' => false, 'items' => []]; }
    echo json_encode($feed, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
if ($action === 'image') {
    $id = $_GET['id'] ?? '';
    $file = $config && is_string($id) && preg_match('/^[a-f0-9]{64}$/D', $id) ? igImageFile($config, $id) : null;
    if (!$file) { http_response_code(404); exit; }
    header('Content-Type: ' . IG_IMAGE_TYPES[pathinfo($file, PATHINFO_EXTENSION)]);
    header('Cache-Control: public, max-age=86400');
    header('Content-Length: ' . filesize($file));
    readfile($file);
    exit;
}

header('Cache-Control: no-store');
header('Content-Security-Policy: default-src \'self\'; style-src \'self\'; font-src \'self\'; form-action \'self\'; frame-ancestors \'none\'; base-uri \'none\'');
if (!in_array($action, ['connect', 'callback'], true)) igPage('Seite nicht gefunden', 'Dieser Link ist nicht gültig.', '', 404);
if (!$config) igPage('Instagram vorbereiten', 'Die Verbindung ist vorbereitet. Vor der Freigabe müssen noch die Instagram-App und die Website-Adresse auf dem Server hinterlegt werden.', '', 503);
if (empty($_SERVER['HTTPS']) || $_SERVER['HTTPS'] === 'off') igPage('Sichere Verbindung erforderlich', 'Bitte öffne diese Seite über die HTTPS-Adresse der Website.', '', 400);
session_set_cookie_params(['secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
session_start();

if ($action === 'callback') {
    $state = (string) ($_GET['state'] ?? '');
    $valid = isset($_SESSION['ig_state'], $_SESSION['ig_started']) && $state !== ''
        && hash_equals($_SESSION['ig_state'], $state) && time() - $_SESSION['ig_started'] < 600;
    unset($_SESSION['ig_state'], $_SESSION['ig_started']);
    if (!$valid) igPage('Verbindung erneut starten', 'Der Anmeldelink ist abgelaufen. Bitte starte die Verbindung erneut.', '', 400);
    if (isset($_GET['error']) || empty($_GET['code'])) igPage('Freigabe abgebrochen', 'Das Instagram-Konto wurde nicht verbunden. Du kannst die Freigabe später erneut starten.');
    try {
        $short = igRequest('https://api.instagram.com/oauth/access_token', [
            'client_id' => $config['app_id'], 'client_secret' => $config['app_secret'],
            'grant_type' => 'authorization_code', 'redirect_uri' => $config['redirect_uri'], 'code' => (string) $_GET['code'],
        ], true);
        if (empty($short['access_token'])) throw new RuntimeException('token');
        $long = igRequest('https://graph.instagram.com/access_token', [
            'grant_type' => 'ig_exchange_token', 'client_secret' => $config['app_secret'], 'access_token' => $short['access_token'],
        ]);
        if (empty($long['access_token']) || empty($long['expires_in'])) throw new RuntimeException('token');
        $profile = igRequest('https://graph.instagram.com/me', ['fields' => 'user_id,username'], false, $long['access_token']);
        if (strcasecmp($profile['username'] ?? '', $config['expected_username']) !== 0) {
            igPage('Anderes Konto ausgewählt', 'Bitte verbinde das für diese Website vorgesehene Instagram-Konto.', '', 400);
        }
        igWrite($config['data_dir'] . '/token.json', [
            'access_token' => $long['access_token'], 'username' => $profile['username'],
            'expires_at' => time() + (int) $long['expires_in'], 'refreshed_at' => time(),
        ]);
        $cacheFile = $config['data_dir'] . '/feed.json';
        if (is_file($cacheFile)) unlink($cacheFile);
        igFeed($config);
        igPage('Instagram ist verbunden', 'Die Website lädt eure aktuellen Beiträge jetzt automatisch.');
    } catch (Throwable $error) {
        igPage('Verbindung noch nicht möglich', 'Bitte prüfe die App-Einrichtung und starte die Verbindung erneut.', '', 502);
    }
}

$_SESSION['ig_form'] = $_SESSION['ig_form'] ?? bin2hex(random_bytes(32));
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $csrf = (string) ($_POST['csrf'] ?? '');
    if (!hash_equals($_SESSION['ig_form'], $csrf)) igPage('Bitte erneut versuchen', 'Die Anmeldung ist abgelaufen.', '', 400);
    try { $login = igLogin($config, (string) ($_POST['password'] ?? '')); }
    catch (Throwable $error) { igPage('Anmeldung gerade nicht möglich', 'Bitte versuche es später erneut.', '', 503); }
    if ($login === 'locked') igPage('Bitte kurz warten', 'Nach mehreren Fehlversuchen ist die Anmeldung vorübergehend gesperrt. Versuche es später erneut.', '', 429);
    if ($login !== 'ok') igPage('Anmeldung nicht möglich', 'Bitte prüfe dein Einrichtungspasswort.', '', 401);
    session_regenerate_id(true);
    $_SESSION['ig_state'] = bin2hex(random_bytes(32));
    $_SESSION['ig_started'] = time();
    $url = 'https://www.instagram.com/oauth/authorize?' . http_build_query([
        'client_id' => $config['app_id'], 'redirect_uri' => $config['redirect_uri'],
        'scope' => 'instagram_business_basic', 'response_type' => 'code',
        'state' => $_SESSION['ig_state'], 'enable_fb_login' => '0', 'force_authentication' => '1',
    ]);
    header('Location: ' . $url, true, 303);
    exit;
}

$csrf = htmlspecialchars($_SESSION['ig_form'], ENT_QUOTES, 'UTF-8');
igPage('Instagram verbinden', 'Melde dich mit dem Einrichtungspasswort an. Anschließend kannst du Instagram den Zugriff auf das Profil und die Beiträge erlauben.',
    '<form class="formular" method="post" action="instagram.php?action=connect"><input type="hidden" name="csrf" value="' . $csrf . '"><p class="feld"><label for="ig-password">Einrichtungspasswort</label><input id="ig-password" type="password" name="password" autocomplete="current-password" required></p><button class="knopf" type="submit">Weiter zu Instagram ↗</button></form>');
