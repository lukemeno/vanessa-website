# PROGRESS

**Ziel:** Variante B (Kino) wird die neue Basis der Website (`design/variante-b-final`, 04.11.2026). Die Arbeit aus `design/ruhigere-farben` wird übernommen, deren Design bleibt dort erhalten.

## Entscheidungen
- Hero-Button „Besichtigung anfragen“ (`.btn-secondary.hero-cta`) in `.hero-copy`; wird per Klasse `copy-hidden` unsichtbar und nicht mehr fokussierbar, sobald der Hero-Text ausgeblendet ist.
- Instagram-Raster: 6 eigene Fotos als Grundbefüllung (`*-sq.webp`, 720 px quadratisch). Ein verbundener Feed ersetzt sie; bei Fehler oder leerem Feed bleiben die Fotos. Statuszeile „in Kürze“ entfernt.

- Variante B ist ein Neubau, deshalb kein Merge: Branch von `variante-b`, Nicht-Design-Dateien übernommen, Hero-Button, SEO und Instagram im Design von B neu eingebaut.
- Instagram-Feed füllt den Filmstreifen statt eines eigenen Rasters; eigene Fotos bleiben die Rückfallebene.
- Sitzplan-Foto gallery-13 aus Vorspann und Filmstreifen entfernt (ersetzt durch gallery-06 und gallery-05).

## Erledigt
- Hero-Button und Instagram-Grundbefüllung umgesetzt, E2E geprüft (1440/390 px, reduzierte Bewegung, Tab-Reihenfolge, Feed-Fehler- und Erfolgsfall). Screenshots: `.playwright-mcp/e2e/`.

- Instagram abgesichert (04.11.2026): Login-Sperre serverseitig in `data_dir/login-attempts.json` (IP und global), Bilder lädt der Server selbst nach `data_dir/media` und liefert sie über `instagram.php?action=image` aus. Besucher haben keinen Kontakt zu Meta. E2E gegen lokale Meta-Attrappe: `.playwright-mcp/e2e/instagram-sicherheit/`.

- Variante B eingebaut (04.11.2026): Hero-Button, SEO-Kopf und Schema, sechs sichtbare FAQ, Telefonnummer, Instagram im Filmstreifen, abgesicherte Anmeldeseite im Design von B. Instagram-E2E 37/37, design-gates ohne offene Pflicht-Gates (Ausnahme Honeypot `#website`). Belege: `.playwright-mcp/e2e/variante-b-final/`.

- Leistungen als vier Vollbild-Szenen (04.11.2026): CSS-only mit `position: sticky`, jede Szene gleitet über die vorige. Auf dem Handy und bei reduzierter Bewegung ohne Stapeleffekt. Der alte Bildwechsel per `data-bild` ist entfernt. Bildausschnitte so gewählt, dass weder die Person in gallery-11 noch die Tischnummern auf breiten Bildschirmen zu sehen sind. Noch nicht committet.

- Unterseiten (Impressum, Datenschutz, AGB) im Design von Variante B (04.11.2026): gemeinsamer Stil in `styles.css`, Kopf- und Fußzeile, Texte maschinell als unverändert geprüft. Noch nicht committet.

- Datenschutz (09.11.2026): Absatz zu Schriftarten korrigiert, die Schriften liegen auf dem eigenen Server.

## Offen
- Eckdaten-Block: wartet auf bestätigte Zahlen von Vanessa (Gästezahl, Fläche, Parken, Übernachtung, Außenfläche, Preis ja/nein). Danach `llms.txt` und Schema angleichen.
- Sitzplan-Foto gallery-13: nicht mehr sichtbar, die Datei liegt aber weiter im öffentlichen Repo, auch in der Historie. Repo privat stellen oder Freigabe holen.
- Foto gallery-15 im Filmstreifen zeigt persönliche Daten eines Paares (Verliebt, Verlobt, Verheiratet mit Datum): freigeben oder tauschen.
- Instagram vor dem Livegang: echte Verbindung auf dem Webspace testen, Meta-Nutzungsbedingungen zum Speichern der Bilder prüfen.
- Datenschutz beim Verbinden des Instagram-Feeds ergänzen: Absatz zu Instagram-Links und zum serverseitigen Abruf der Beiträge (Entwurf im Chat vom 09.11.2026, rechtlich noch prüfen lassen).
- Prüfen, ob `instagram.php` schon auf dem Server liegt; falls ja, bis zum Upload dieser Korrektur offline nehmen.

## Nächster Schritt
Vanessas Zahlen einholen; Entscheidung zum Sitzplan-Foto treffen.
