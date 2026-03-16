# Webspace Explorer: Anleitung zum Löschen und Hochladen

Diese Anleitung erklärt, wie Sie Ordner im Webspace Explorer löschen und neue Dateien hochladen können.

## ⚠️ WICHTIG: Assets und Texte laden nicht?

**Schnell-Checkliste:**
1. ✅ Liegt `index.html` im **Root-Verzeichnis** (`/`), nicht in einem Unterordner?
2. ✅ Existiert der Ordner `assets/images/` (alles **klein geschrieben**)?
3. ✅ Sind alle 50 Bilddateien im `assets/images/` Ordner vorhanden?
4. ✅ Liegen `styles.css` und `script.js` im **gleichen Verzeichnis** wie `index.html`?
5. ✅ Haben Sie den Browser-Cache geleert? (`Strg + F5` oder `Cmd + Shift + R`)

**Wenn etwas fehlt:** Siehe Abschnitt [Problem: "Assets und Texte laden nicht"](#problem-assets-und-texte-laden-nicht-kritisch) weiter unten.

## Inhaltsverzeichnis

1. [Vorbereitung und Checkliste](#vorbereitung-und-checkliste)
2. [Ordner löschen](#ordner-löschen)
3. [Neue Dateien hochladen](#neue-dateien-hochladen)
4. [Erwartete Ordnerstruktur](#erwartete-ordnerstruktur)
5. [Troubleshooting](#troubleshooting)

---

## Vorbereitung und Checkliste

### ⚠️ WICHTIG: Vor dem Löschen

Bevor Sie Ordner löschen, sollten Sie folgende Punkte beachten:

#### Checkliste vor dem Löschen:

- [ ] **Backup erstellen**: Laden Sie alle wichtigen Dateien lokal herunter
- [ ] **Wichtige Dateien identifizieren**: 
  - Konfigurationsdateien (z.B. `.htaccess`, `config.php`)
  - Datenbank-Backups
  - Alte Versionen, die Sie behalten möchten
- [ ] **Ordner prüfen**: Überprüfen Sie, welche Ordner wirklich gelöscht werden müssen
- [ ] **Website offline nehmen** (optional): Bei größeren Änderungen kann es sinnvoll sein, eine Wartungsseite anzuzeigen

#### Welche Ordner/Dateien müssen bleiben:

- Systemordner (falls vorhanden): `logs`, `.htaccess`, Konfigurationsdateien
- Wichtige Backups oder Datenbank-Dateien
- `.htaccess` Dateien (für URL-Rewriting und Sicherheit)

#### Welche Ordner können gelöscht werden:

- Alte `assets` Ordner mit veralteten Bildern
- Veraltete HTML/CSS/JS Dateien (wenn neue Versionen hochgeladen werden)
- Temporäre Dateien oder Cache-Ordner

---

## Ordner löschen

### Schritt-für-Schritt-Anleitung

#### 1. Navigation im Webspace Explorer

1. Öffnen Sie den **Webspace Explorer** in Ihrem Hosting-Control-Panel
2. Navigieren Sie zum gewünschten Verzeichnis:
   - Im **linken Bereich** (Dateibaum) sehen Sie die Ordnerstruktur
   - Klicken Sie auf einen Ordner, um ihn zu öffnen
   - Der **rechte Bereich** zeigt den Inhalt des ausgewählten Ordners

#### 2. Ordner auswählen

1. Im **linken Dateibaum**:
   - Navigieren Sie zum Ordner, den Sie löschen möchten
   - Klicken Sie auf den Ordner, um ihn zu markieren

2. Oder im **rechten Dateilisten-Bereich**:
   - Suchen Sie den Ordner in der Liste
   - Aktivieren Sie das Kontrollkästchen neben dem Ordner

#### 3. Löschen starten

1. Klicken Sie auf die Schaltfläche **"Löschen"** in der Aktionsleiste
2. Es erscheint ein Bestätigungsdialog

#### 4. Bestätigungsdialog verstehen

Der Bestätigungsdialog zeigt:

- **Titel**: "Löschen [Ordnername]" (z.B. "Löschen Assets")
- **Warnung**: Ein rotes Warnsymbol
- **Information**: 
  - "Das folgende Objekt wird gelöscht aus [Pfad]"
  - Liste der zu löschenden Objekte (z.B. "• Assets")

**WICHTIG**: Überprüfen Sie genau, was gelöscht wird!

#### 5. Löschen bestätigen oder abbrechen

- **"Löschen"** (blauer Button): Bestätigt die Löschung - **ACHTUNG: Diese Aktion kann nicht rückgängig gemacht werden!**
- **"Abbrechen"** (weißer Button): Bricht die Löschung ab

#### 6. Löschung durchführen

1. Wenn Sie sicher sind, klicken Sie auf **"Löschen"**
2. Der Ordner wird sofort gelöscht
3. Die Dateiliste aktualisiert sich automatisch

### Sicherheitshinweise

- ⚠️ **Löschungen sind endgültig**: Gelöschte Ordner können nicht wiederhergestellt werden (außer über Backups)
- ⚠️ **Prüfen Sie den Pfad**: Stellen Sie sicher, dass Sie im richtigen Verzeichnis sind
- ⚠️ **Einzelne Dateien prüfen**: Bei wichtigen Ordnern sollten Sie vorher den Inhalt prüfen
- 💡 **Tipp**: Löschen Sie zunächst einen Testordner, um sich mit dem Prozess vertraut zu machen

---

## Neue Dateien hochladen

### Schritt-für-Schritt-Anleitung

#### 1. Navigation zum Zielordner

1. Navigieren Sie im **linken Dateibaum** zum Ordner, in den Sie Dateien hochladen möchten
2. Oder verwenden Sie die **Pfad-Anzeige** oben, um zum gewünschten Verzeichnis zu wechseln

#### 2. Neue Ordner erstellen (falls nötig)

Falls Sie einen neuen Ordner benötigen:

1. Klicken Sie auf **"+ Neuer Ordner"** in der Aktionsleiste
2. Geben Sie den Ordnernamen ein (z.B. `assets`)
3. Bestätigen Sie die Erstellung
4. Der neue Ordner erscheint in der Liste

#### 3. Dateien hochladen

**Option A: Einzelne Dateien hochladen**

1. Klicken Sie auf **"↑ Hochladen"** in der Aktionsleiste
2. Wählen Sie im Datei-Dialog die Datei(en) aus, die Sie hochladen möchten
3. Bestätigen Sie die Auswahl
4. Die Dateien werden hochgeladen und erscheinen in der Liste

**Option B: Mehrere Dateien hochladen**

1. Klicken Sie auf **"↑ Hochladen"**
2. Halten Sie `Strg` (Windows) oder `Cmd` (Mac) gedrückt, um mehrere Dateien auszuwählen
3. Wählen Sie alle gewünschten Dateien aus
4. Bestätigen Sie die Auswahl
5. Alle Dateien werden nacheinander hochgeladen

**Option C: Ordnerstruktur hochladen**

Für komplexe Ordnerstrukturen:

1. Erstellen Sie zunächst die Ordnerstruktur manuell (siehe Schritt 2)
2. Navigieren Sie in jeden Ordner und laden Sie die entsprechenden Dateien hoch
3. Oder verwenden Sie ein FTP-Programm (siehe Alternative Methoden)

#### 4. Ordnerstruktur beibehalten

Um die lokale Ordnerstruktur auf dem Server zu replizieren:

1. **Erstellen Sie die Ordnerstruktur zuerst**:
   ```
   / (Root)
   ├── assets/
   │   └── images/
   ├── index.html
   ├── styles.css
   └── script.js
   ```

2. **Laden Sie dann die Dateien in die entsprechenden Ordner hoch**:
   - Navigieren Sie zu `assets/images/`
   - Laden Sie alle Bilddateien hoch
   - Gehen Sie zurück zum Root-Verzeichnis
   - Laden Sie `index.html`, `styles.css`, `script.js` hoch

#### 5. Dateiberechtigungen prüfen

Nach dem Hochladen sollten Sie die Dateiberechtigungen überprüfen:

- **Ordner**: Normalerweise `755` oder `705`
- **Dateien**: Normalerweise `644` oder `604`
- **Ausführbare Dateien**: `755`

Die Berechtigungen werden in der Spalte **"ZUGRIF..."** (Zugriff) angezeigt.

**Berechtigungen ändern** (falls nötig):
1. Klicken Sie auf die Datei/den Ordner
2. Wählen Sie "Berechtigungen" oder "Eigenschaften"
3. Setzen Sie die entsprechenden Berechtigungen
4. Speichern Sie die Änderungen

---

## Erwartete Ordnerstruktur

### Projektstruktur auf dem Server

Nach dem vollständigen Upload sollte Ihre Website folgende Struktur haben:

```
/ (Root-Verzeichnis)
│
├── index.html                 # Haupt-HTML-Datei
├── styles.css                 # Stylesheet
├── script.js                  # JavaScript-Datei
│
└── assets/
    └── images/
        ├── 2026-01-16_gallery-01.jpeg
        ├── 2026-01-16_gallery-02.jpeg
        ├── 2026-01-16_gallery-03.jpeg
        ├── ... (weitere Galerie-Bilder)
        ├── 2026-01-16_hero-alt.jpeg
        ├── 2026-01-16_hero-fabrik.jpeg
        ├── 2026-01-16_image-01.jpeg
        ├── 2026-01-16_image-02.jpeg
        ├── 2026-01-16_image-03.jpeg
        └── ... (weitere WhatsApp-Bilder)
```

### Wichtige Dateien

- **`index.html`**: Muss im Root-Verzeichnis liegen
- **`styles.css`**: Muss im Root-Verzeichnis liegen (wird von `index.html` referenziert)
- **`script.js`**: Muss im Root-Verzeichnis liegen (wird von `index.html` referenziert)
- **`assets/images/`**: Alle Bilddateien müssen in diesem Ordner liegen

### Upload-Reihenfolge (Empfehlung)

1. **Ordnerstruktur erstellen**:
   - Erstellen Sie `assets` Ordner
   - Erstellen Sie `assets/images` Ordner

2. **Bilder hochladen**:
   - Navigieren Sie zu `assets/images/`
   - Laden Sie alle Bilddateien hoch

3. **Hauptdateien hochladen**:
   - Gehen Sie zurück zum Root-Verzeichnis (`/`)
   - Laden Sie `index.html`, `styles.css`, `script.js` hoch

---

## Troubleshooting

### Häufige Probleme beim Löschen

#### Problem: "Ordner kann nicht gelöscht werden"

**Lösungen:**
- Prüfen Sie, ob der Ordner noch geöffnet ist
- Stellen Sie sicher, dass keine Dateien im Ordner geöffnet/gesperrt sind
- Prüfen Sie die Dateiberechtigungen
- Versuchen Sie es nach einigen Sekunden erneut

#### Problem: "Zugriff verweigert"

**Lösungen:**
- Prüfen Sie Ihre Berechtigungen im Hosting-Control-Panel
- Kontaktieren Sie den Hosting-Support, falls nötig
- Verwenden Sie ein FTP-Programm als Alternative

#### Problem: "Ordner erscheint nach dem Löschen noch"

**Lösungen:**
- Aktualisieren Sie die Seite (F5 oder Strg+R)
- Navigieren Sie zu einem anderen Ordner und zurück
- Leeren Sie den Browser-Cache

### Upload-Fehler beheben

#### Problem: "Datei zu groß"

**Lösungen:**
- Prüfen Sie die maximale Upload-Größe in Ihren Hosting-Einstellungen
- Komprimieren Sie große Bilder vor dem Upload
- Verwenden Sie ein FTP-Programm für große Dateien

#### Problem: "Upload schlägt fehl"

**Lösungen:**
- Prüfen Sie Ihre Internetverbindung
- Versuchen Sie es mit einer kleineren Datei
- Laden Sie Dateien einzeln statt in großen Mengen hoch
- Prüfen Sie, ob genug Speicherplatz verfügbar ist

#### Problem: "Dateien werden nicht angezeigt"

**Lösungen:**
- Prüfen Sie die Dateinamen (keine Sonderzeichen, korrekte Endungen)
- Prüfen Sie, ob die Dateien im richtigen Ordner sind
- Aktualisieren Sie die Dateiliste
- Prüfen Sie die Dateiberechtigungen (sollten `644` für Dateien sein)

#### Problem: "Bilder werden auf der Website nicht angezeigt"

**Lösungen:**
- Prüfen Sie die Pfade in `index.html` (müssen relativ zum Root sein)
- Stellen Sie sicher, dass die Dateinamen exakt übereinstimmen (Groß-/Kleinschreibung beachten)
- Prüfen Sie die Dateiberechtigungen (`644` für Bilder)
- Leeren Sie den Browser-Cache

#### Problem: "Assets und Texte laden nicht" (KRITISCH)

Dies ist ein häufiges Problem nach dem Upload. Gehen Sie Schritt für Schritt vor:

**1. Prüfen Sie die Ordnerstruktur auf dem Server:**

Im Webspace Explorer sollte folgende Struktur sichtbar sein:
```
/ (Root-Verzeichnis)
├── index.html
├── styles.css
├── script.js
└── assets/
    └── images/
        ├── 2026-01-16_gallery-01.jpeg
        ├── 2026-01-16_gallery-02.jpeg
        └── ... (alle anderen Bilder)
```

**2. Häufigste Ursachen und Lösungen:**

**Problem A: Falsche Groß-/Kleinschreibung**
- ❌ Falsch: `Assets/images/` oder `ASSETS/images/`
- ✅ Richtig: `assets/images/` (alles klein geschrieben)
- **Lösung**: Benennen Sie den Ordner um oder erstellen Sie ihn neu mit exakt `assets` (klein)

**Problem B: Bilder fehlen im Ordner**
- **Lösung**: 
  1. Navigieren Sie zu `assets/images/` im Webspace Explorer
  2. Prüfen Sie, ob alle 50 Bilddateien vorhanden sind
  3. Falls nicht: Laden Sie alle fehlenden Bilder nach

**Problem C: Falscher Pfad (index.html liegt in Unterordner)**
- Wenn `index.html` z.B. in `/_ProviderRestore/` liegt, müssen die Pfade angepasst werden
- **Lösung**: 
  - Entweder: Verschieben Sie `index.html`, `styles.css`, `script.js` ins Root-Verzeichnis (`/`)
  - Oder: Passen Sie die Pfade in `index.html` an (z.B. `../assets/images/...`)

**Problem D: CSS/JavaScript wird nicht geladen**
- **Prüfen Sie im Browser (F12 → Console)**:
  - Gibt es Fehler wie "404 Not Found" für `styles.css` oder `script.js`?
  - Falls ja: Prüfen Sie, ob diese Dateien im gleichen Verzeichnis wie `index.html` liegen

**Problem E: Browser-Cache**
- **Lösung**: 
  1. Drücken Sie `Strg + F5` (Windows) oder `Cmd + Shift + R` (Mac) für Hard Refresh
  2. Oder: Öffnen Sie die Seite im Inkognito-Modus

**3. Schritt-für-Schritt-Diagnose:**

**Schritt 1: Ordnerstruktur prüfen**
1. Öffnen Sie den Webspace Explorer
2. Gehen Sie zum Root-Verzeichnis (`/`)
3. Prüfen Sie, ob folgende Dateien vorhanden sind:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `assets/` (Ordner)

**Schritt 2: Assets-Ordner prüfen**
1. Klicken Sie auf den `assets` Ordner
2. Prüfen Sie, ob der `images` Ordner vorhanden ist
3. Klicken Sie auf `images`
4. Zählen Sie die Bilddateien (sollten 50 sein)

**Schritt 3: Dateinamen prüfen**
1. Öffnen Sie `index.html` im Webspace Explorer (Rechtsklick → Bearbeiten)
2. Suchen Sie nach `assets/images/2026-01-16_gallery-01.jpeg`
3. Prüfen Sie, ob dieser Dateiname exakt im `assets/images/` Ordner existiert
4. **Wichtig**: Groß-/Kleinschreibung muss exakt übereinstimmen!

**Schritt 4: Browser-Console prüfen**
1. Öffnen Sie Ihre Website im Browser
2. Drücken Sie `F12` (Entwicklertools öffnen)
3. Gehen Sie zum Tab "Console"
4. Suchen Sie nach roten Fehlermeldungen:
   - `404 Not Found` = Datei fehlt oder falscher Pfad
   - `Failed to load resource` = Datei kann nicht geladen werden

**Schritt 5: Netzwerk-Tab prüfen**
1. In den Entwicklertools: Gehen Sie zum Tab "Network" (Netzwerk)
2. Laden Sie die Seite neu (`F5`)
3. Suchen Sie nach fehlgeschlagenen Anfragen (rot markiert)
4. Klicken Sie auf eine fehlgeschlagene Anfrage
5. Prüfen Sie die URL - stimmt sie mit dem tatsächlichen Pfad überein?

**4. Schnelle Lösung - Alles neu hochladen:**

Falls nichts hilft, laden Sie alles neu hoch:

1. **Löschen Sie die alte Struktur** (siehe Abschnitt "Ordner löschen")
2. **Erstellen Sie die Ordnerstruktur neu**:
   - Root: `/`
   - Erstellen: `assets`
   - In `assets` erstellen: `images`
3. **Laden Sie die Dateien in der richtigen Reihenfolge hoch**:
   - Zuerst: Alle Bilder in `assets/images/`
   - Dann: `index.html`, `styles.css`, `script.js` ins Root
4. **Prüfen Sie die Berechtigungen**:
   - Ordner: `755`
   - Dateien: `644`
5. **Testen Sie die Website** im Browser

**5. Alternative: Pfade anpassen**

Falls Ihre `index.html` in einem Unterordner liegt (z.B. `/_ProviderRestore/`), müssen Sie die Pfade anpassen:

**Aktuell in index.html:**
```html
<img src="assets/images/2026-01-16_gallery-01.jpeg">
<link rel="stylesheet" href="styles.css">
```

**Wenn index.html in Unterordner liegt, ändern zu:**
```html
<img src="../assets/images/2026-01-16_gallery-01.jpeg">
<link rel="stylesheet" href="../styles.css">
```

**Oder besser: Verschieben Sie alle Dateien ins Root-Verzeichnis!**

### Dateiberechtigungen setzen

#### Standard-Berechtigungen

- **Ordner**: `755` (rwxr-xr-x)
- **Dateien**: `644` (rw-r--r--)
- **Ausführbare Dateien**: `755` (rwxr-xr-x)

#### Berechtigungen im Webspace Explorer ändern

1. Klicken Sie auf die Datei oder den Ordner
2. Wählen Sie "Eigenschaften" oder "Berechtigungen"
3. Setzen Sie die Berechtigungen:
   - **Eigentümer**: Lesen, Schreiben, Ausführen (für Ordner)
   - **Gruppe**: Lesen, Ausführen
   - **Andere**: Lesen, Ausführen
4. Speichern Sie die Änderungen

#### Berechtigungen über FTP setzen

Falls der Webspace Explorer Probleme macht, können Sie ein FTP-Programm verwenden:
- FileZilla (kostenlos)
- WinSCP (Windows)
- Cyberduck (Mac/Windows)

### Alternative: FTP-Programm verwenden

Für größere Uploads oder komplexe Ordnerstrukturen ist ein FTP-Programm oft einfacher:

1. **FTP-Zugangsdaten besorgen**:
   - FTP-Server-Adresse
   - Benutzername
   - Passwort
   - Port (meist 21 für FTP, 22 für SFTP)

2. **FTP-Programm einrichten**:
   - Verbindung zum Server herstellen
   - Lokale Dateien (links) und Server-Dateien (rechts) sehen

3. **Dateien hochladen**:
   - Drag & Drop von lokalem Ordner zu Server-Ordner
   - Ordnerstruktur wird automatisch beibehalten

4. **Vorteile**:
   - Schneller bei vielen Dateien
   - Bessere Übersicht
   - Resumable Uploads
   - Automatische Berechtigungen

---

## Zusätzliche Tipps

### Best Practices

1. **Immer ein Backup erstellen** vor größeren Änderungen
2. **Testen Sie lokal** bevor Sie auf den Server hochladen
3. **Laden Sie Dateien in kleinen Batches hoch** bei vielen Dateien
4. **Prüfen Sie die Website** nach dem Upload im Browser
5. **Verwenden Sie aussagekräftige Dateinamen** ohne Sonderzeichen

### Sicherheit

- Verwenden Sie starke Passwörter für den Webspace Explorer
- Melden Sie sich nach der Arbeit ab
- Teilen Sie Ihre Zugangsdaten nicht
- Prüfen Sie regelmäßig, ob unbekannte Dateien vorhanden sind

### Performance

- Komprimieren Sie Bilder vor dem Upload (z.B. mit TinyPNG)
- Verwenden Sie moderne Bildformate (WebP, wenn möglich)
- Minimieren Sie CSS und JavaScript-Dateien für die Produktion

---

## Support

Falls Sie auf Probleme stoßen, die in dieser Anleitung nicht beschrieben sind:

1. Prüfen Sie die Fehlermeldungen genau
2. Kontaktieren Sie Ihren Hosting-Provider
3. Dokumentieren Sie die Schritte, die zum Problem geführt haben

---

**Viel Erfolg beim Upload Ihrer Website!** 🚀
