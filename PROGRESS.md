# PROGRESS

**Ziel:** Design-Verbesserungen nach der UX-Bewertung (27.10.2026): Hero-Button, Instagram-Raster, Eckdaten-Block.

## Entscheidungen
- Hero-Button „Besichtigung anfragen“ (`.btn-secondary.hero-cta`) in `.hero-copy`; wird per Klasse `copy-hidden` unsichtbar und nicht mehr fokussierbar, sobald der Hero-Text ausgeblendet ist.
- Instagram-Raster: 6 eigene Fotos als Grundbefüllung (`*-sq.webp`, 720 px quadratisch). Ein verbundener Feed ersetzt sie; bei Fehler oder leerem Feed bleiben die Fotos. Statuszeile „in Kürze“ entfernt.

## Erledigt
- Hero-Button und Instagram-Grundbefüllung umgesetzt, E2E geprüft (1440/390 px, reduzierte Bewegung, Tab-Reihenfolge, Feed-Fehler- und Erfolgsfall). Screenshots: `.playwright-mcp/e2e/`.

## Offen
- Eckdaten-Block: wartet auf bestätigte Zahlen von Vanessa (Gästezahl, Fläche, Parken, Übernachtung, Außenfläche, Preis ja/nein). Danach `llms.txt` und Schema angleichen.
- Klären: Foto gallery-13 zeigt einen Sitzplan mit Gäste-Vornamen.
- INSTAGRAM_SETUP.md erwähnt noch „neutrale Platzhalter“.

## Nächster Schritt
Vanessas Zahlen einholen; Sitzplan-Foto freigeben lassen oder tauschen.
