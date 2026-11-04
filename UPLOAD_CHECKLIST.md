# Upload-Checkliste für IONOS

## Dateien die hochgeladen werden müssen

### Hauptdateien (Root-Verzeichnis)
- ✅ `index.html` - Haupt-HTML-Datei
- ✅ `styles.css` - Stylesheet (AKTUALISIERT)
- ✅ `script.js` - JavaScript-Datei (AKTUALISIERT)

### Ordnerstruktur
- ✅ `assets/` - Ordner für Assets
  - ✅ `assets/images/` - Ordner für alle Bilder
    - Alle 50 Bilddateien (2026-01-16_gallery-*.jpeg, 2026-01-16_hero-*.jpeg, etc.)

## Wichtige Änderungen in dieser Version

### styles.css
- ✅ Scroll- und Sichtbarkeitsprobleme behoben
- ✅ Header-Overlay-Problem behoben (Padding angepasst)
- ✅ Vanessa-Sektion bleibt jetzt sichtbar beim Scrollen
- ✅ Schriftgrößen angepasst:
  - "Hochzeitslocation" = normale Serif-Font (Cormorant Garamond)
  - "Alte Hettner Fabrik" = Script-Font (Great Vibes), größer (6rem)

### script.js
- ✅ Fade-in Animationen angepasst, damit Elemente nach dem Erscheinen sichtbar bleiben

## Upload-Reihenfolge (Empfehlung)

1. **Ordnerstruktur erstellen** (falls noch nicht vorhanden):
   - Erstellen Sie `assets` Ordner
   - Erstellen Sie `assets/images` Ordner

2. **Bilder hochladen**:
   - Navigieren Sie zu `assets/images/`
   - Laden Sie alle 50 Bilddateien hoch

3. **Hauptdateien hochladen**:
   - Gehen Sie zurück zum Root-Verzeichnis (`/`)
   - Laden Sie `index.html`, `styles.css`, `script.js` hoch
   - **WICHTIG**: Überschreiben Sie die alten Dateien!

## Nach dem Upload

1. ✅ Browser-Cache leeren (`Strg + F5` oder `Cmd + Shift + R`)
2. ✅ Website testen:
   - Prüfen Sie, ob alle Bilder geladen werden
   - Prüfen Sie, ob die Vanessa-Sektion beim Scrollen sichtbar bleibt
   - Prüfen Sie, ob der Text nicht mehr hinter dem Header verschwindet
   - Prüfen Sie die Schriftgrößen im Hero-Bereich

## Dateiberechtigungen

Nach dem Upload sollten die Berechtigungen sein:
- **Ordner**: `755`
- **Dateien**: `644`

## Troubleshooting

Falls etwas nicht funktioniert, siehe `DEPLOYMENT_GUIDE.md` für detaillierte Anleitung.

## Instagram-Anbindung

Zusätzlich `instagram.php` hochladen. Die ausgefüllte Instagram-Konfiguration und der Token-Ordner müssen außerhalb des öffentlichen Website-Ordners liegen; sie erhalten restriktivere Rechte als normale Website-Dateien. Siehe [INSTAGRAM_SETUP.md](INSTAGRAM_SETUP.md) für Meta-App, Rücksprungadresse, Freigabe und Cron-Aufruf.
