# PROGRESS

**Ziel:** Design-Verbesserungen nach der UX-Bewertung (27.10.2026): Hero-Button, Instagram-Raster, Eckdaten-Block.

## Entscheidungen
- Hero-Button „Besichtigung anfragen“ (`.btn-secondary.hero-cta`) in `.hero-copy`; wird per Klasse `copy-hidden` unsichtbar und nicht mehr fokussierbar, sobald der Hero-Text ausgeblendet ist.
- Instagram-Raster: 6 eigene Fotos als Grundbefüllung (`*-sq.webp`, 720 px quadratisch). Ein verbundener Feed ersetzt sie; bei Fehler oder leerem Feed bleiben die Fotos. Statuszeile „in Kürze“ entfernt.

## Erledigt
- Hero-Button und Instagram-Grundbefüllung umgesetzt, E2E geprüft (1440/390 px, reduzierte Bewegung, Tab-Reihenfolge, Feed-Fehler- und Erfolgsfall). Screenshots: `.playwright-mcp/e2e/`.

- Instagram abgesichert (04.11.2026): Login-Sperre serverseitig in `data_dir/login-attempts.json` (IP und global), Bilder lädt der Server selbst nach `data_dir/media` und liefert sie über `instagram.php?action=image` aus. Besucher haben keinen Kontakt zu Meta. E2E gegen lokale Meta-Attrappe: `.playwright-mcp/e2e/instagram-sicherheit/`.

## Offen
- Eckdaten-Block: wartet auf bestätigte Zahlen von Vanessa (Gästezahl, Fläche, Parken, Übernachtung, Außenfläche, Preis ja/nein). Danach `llms.txt` und Schema angleichen.
- Sitzplan-Foto gallery-13: Gäste-Vornamen sind lesbar, das Original liegt seit dem ersten Commit im öffentlichen Repo auf `main`. Freigeben, tauschen oder Repo privat stellen.
- Instagram vor dem Livegang: echte Verbindung auf dem Webspace testen, Meta-Nutzungsbedingungen zum Speichern der Bilder prüfen.
- `datenschutz.html` nennt „Systemschriftarten“, die Seite hostet aber eigene Schriften.
- `design-gates`-Lauf steht aus.
- Prüfen, ob `instagram.php` schon auf dem Server liegt; falls ja, bis zum Upload dieser Korrektur offline nehmen.

## Nächster Schritt
Vanessas Zahlen einholen; Entscheidung zum Sitzplan-Foto treffen.
