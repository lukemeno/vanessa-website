# Instagram verbinden

## Vorbereitet

- Die zusätzliche Galerie-Vorschau ist entfernt.
- Der Filmstreifen „Die Halle“ zeigt nach der Verbindung bis zu zwölf aktuelle Instagram-Beiträge. Bilder, Karussells und Reel-Vorschaubilder verlinken auf den jeweiligen Beitrag.
- Vor der Verbindung zeigt der Filmstreifen sieben eigene Fotos. Sie bleiben auch stehen, wenn der Feed leer oder nicht erreichbar ist.
- `instagram.php` übernimmt Anmeldung, Token-Austausch, Feed-Cache und Token-Erneuerung. Zugangsdaten und Token bleiben ausschließlich auf dem Server, außerhalb des öffentlichen Website-Ordners.

## Noch erforderlich

Die Freigabe allein reicht erst, wenn die folgenden Einstellungen auf dem echten Webspace hinterlegt sind. In diesem Repository sind noch keine App-Zugangsdaten vorhanden.

1. **Instagram-Konto:** Business- oder Creator-Konto. Für diese Anbindung reicht die Leseberechtigung `instagram_business_basic`; Nachrichten, Kommentare und Veröffentlichungen werden nicht angefordert.
2. **Meta-App:** Im Meta-App-Dashboard die Einrichtung „Instagram API with Instagram Login“ aktivieren. Instagram-App-ID und Instagram-App-Secret verwenden. Bei einer App im Entwicklungsmodus das betreffende Konto als Tester hinzufügen und die Einladung akzeptieren; für weitere Konten die von Meta geforderten Freigaben abschließen.
3. **Rücksprungadresse:** Die endgültige HTTPS-Adresse festlegen und exakt im App-Dashboard eintragen, beispielsweise `https://events-altehettnerfabrik.de/instagram.php?action=callback`. Die Domain stammt aus der bisherigen Website-Konfiguration und muss vor der Einrichtung bestätigt werden.
4. **Webspace:** PHP 8 oder neuer, cURL, funktionierende PHP-Sessions und ein beschreibbarer Ordner außerhalb des öffentlichen Website-Verzeichnisses.

## Einmalige Einrichtung auf dem Server

Beispielstruktur:

```text
/webspace/
  vanessa-instagram/
    config.php
    data/
  website/
    index.html
    instagram.php
    script.js
    styles.css
    assets/
```

`instagram-config.example.php` als `config.php` in den privaten Ordner kopieren und dort ausfüllen:

- `app_id`: Instagram-App-ID.
- `app_secret`: Instagram-App-Secret.
- `redirect_uri`: oben registrierte Rücksprungadresse.
- `expected_username`: vorgesehenes Instagram-Konto ohne `@`.
- `admin_password_hash`: Hash eines separaten Einrichtungspassworts.
- `data_dir`: absoluter Pfad zu `vanessa-instagram/data`.

Das Einrichtungspasswort muss ein langes Zufallspasswort sein, zum Beispiel aus `openssl rand -base64 24`. Passworthash auf dem Server mit `password_hash($passwort, PASSWORD_DEFAULT)` erzeugen. Passwort und App-Secret nicht in Git oder in öffentlich erreichbaren Dateien speichern. Private Ordner nur für den Website-Prozess zugänglich machen, beispielsweise Modus `0700`, Konfiguration `0600`.

Standardmäßig sucht die Website die Konfiguration unter `../vanessa-instagram/config.php`. Für einen anderen privaten Speicherort kann der Hoster `INSTAGRAM_CONFIG_FILE` als Server-Umgebungsvariable setzen. Die Anwendung lehnt Speicherorte innerhalb des öffentlichen Website-Ordners ab.

## Freigabe durch die Inhaberin

1. `https://DEINE-DOMAIN/instagram.php?action=connect` öffnen.
2. Mit dem Einrichtungspasswort anmelden.
3. Das vorgesehene Instagram-Konto auswählen und den Zugriff auf Profil und Beiträge erlauben.
4. Nach der Rückkehr erscheint die Bestätigung. Die Website lädt die Beiträge automatisch.

Die Verbindung ist auf das konfigurierte Konto begrenzt. Abbruch oder abgelaufene Anmeldelinks verändern eine vorhandene Verbindung nicht. Nach einem Fehler erneut die Verbindungsseite öffnen.

Fehlversuche zählt der Server in `data_dir/login-attempts.json`. Nach fünf Fehlversuchen wird die IP-Adresse eine Minute gesperrt, jeder weitere Fehlversuch verdoppelt die Sperre bis auf eine Stunde. Nach 20 Fehlversuchen innerhalb einer Stunde ist die Anmeldung für alle 15 Minuten gesperrt. IP-Adressen werden nur als Hash gespeichert und beim nächsten Anmeldeversuch nach 24 Stunden entfernt. Ist die Datei beschädigt, bleibt die Anmeldung gesperrt, bis sie vom Server gelöscht wird; das setzt auch alle Zähler zurück.

## Laufender Betrieb

Der Feed wird höchstens einmal pro Stunde bei einem Website-Aufruf aktualisiert. Eine noch gültige ältere Kopie bleibt bei API-Fehlern für maximal 24 Stunden verfügbar. Der Server lädt die Bilder selbst und speichert sie in `data_dir/media`; die Website liefert sie über `instagram.php?action=image` aus. Besucher haben dadurch keine Verbindung zu Meta, und es wird kein Instagram-Skript eingebettet. Bilder entfernter Beiträge werden bei der nächsten Aktualisierung gelöscht. Ältere Beiträge sind über den Profil-Link erreichbar.

Der langlebige Token wird frühestens nach sieben Tagen erneuert. Zusätzlich täglich einen Cron-Aufruf einrichten, damit die Verbindung auch ohne Website-Besuche erhalten bleibt:

```sh
php /ABSOLUTER/PFAD/ZUR/website/instagram.php
```

Nach einem Widerruf oder Ablauf ist eine neue Freigabe erforderlich. Die lokale Vorschau unter Port 4174 läuft über einen statischen Server: Sie zeigt den vorbereiteten Filmstreifen, führt aber kein PHP und keinen Instagram-Login aus. Die vollständige Freigabe muss auf dem HTTPS-Webspace geprüft werden.

## Referenz

[Offizielle Meta-Dokumentation: Instagram API with Instagram Login](https://www.postman.com/meta/instagram/folder/6raa77c/instagram-api-with-instagram-login)
