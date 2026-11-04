# SEO-Arbeitsstand · 26. Oktober 2026

## Auftrag
Bestehende Website für Hochzeitslocation/Eventlocation Eifel und Bad Münstereifel verbessern. Aussage, persönliche Ansprache und bestehende Gestaltung erhalten. Kein Deployment beauftragt; vorhandene uncommittete Änderungen erhalten.

## Erledigt
- Vier angeforderte Skills gelesen, ergänzend schema-markup.
- Lokale Startseite, Rechtsseiten, Sitemap, robots.txt, Apache-Konfiguration und sichtbares Browser-DOM geprüft.
- Google Search Central, Google Business Profile und OpenAI-Crawler-Dokumentation recherchiert; regionale Suchergebnisse und öffentliche Unternehmensinformationen verglichen.
- Live: HTTP, HTTPS und www liefern 200; robots.txt liefert 404. Lokale Dateien sind also nicht der veröffentlichte Stand.
- Keine Marketing-Kontextdatei vorhanden. Lokale Angaben sind Inhaltsgrundlage. Öffentliche Verzeichnisse enthalten widersprüchliche Adressen/Kapazitäten; nicht übernehmen.

## Umsetzung abgeschlossen
- Regionale Einordnung, Metadaten, statisch lesbare Inhalte und sechs FAQ-Antworten verbessert; bestehende Bedeutung erhalten.
- Schema mit sichtbarem Text abgeglichen, Canonical-Weiterleitungen und Sitemap aktualisiert.
- WebP-/AVIF-Bilder und Favicon ergänzt, Fonts vorgeladen, WebGL-Initialisierung bis zum sichtbaren Abschnitt verzögert.
- Browserprüfung bei 320/390/1440 Pixeln, No-JS, interne Ressourcen, Schema, JS-Syntax und Apache-Weiterleitungen erfolgreich.
- Abschlussmessung Lighthouse mobil auf lokalem Apache: Performance 85, Accessibility 100, Best Practices 100, SEO 100. LCP 4,1 s, CLS 0, TBT 0 ms. LCP bleibt ein offener Optimierungspunkt; keine Feldwerte/Rankingprognose.
- Bericht mit Suchintentionen, Quellen, Prüfgrenzen und Veröffentlichungsplan: SEO-AUDIT.md.

## Grenzen / nicht wiederholen
- GrokBot-Authentifizierungsformat ist nicht eingerichtet; keine Anfrage gesendet. Offizielle Webquellen direkt nutzen.
- Browser: Playwright aus gebündeltem Node-Modulverzeichnis mit installiertem Google Chrome funktioniert. Baseline /tmp/hettner-before.png.
- Keine Search-Console-, Analytics- oder Business-Profile-Daten verfügbar; keine Rangpositionen oder Suchvolumina behaupten.

## Nächste Schritte außerhalb der lokalen Umsetzung
Änderungen sichten und veröffentlichen; danach echte Domain mit Search Console/PageSpeed prüfen. Unternehmensprofil und Adress-/Kapazitätsangaben bestätigen. Keine Veröffentlichung, kein Commit, keine externen Profiländerungen vorgenommen.

## Performance-Nacharbeit · 26. Oktober 2026
- Mobiler Hero nutzt einen vorberechneten, mittigen Ausschnitt und lädt die drei im statischen Layout nicht sichtbaren Kartenbilder nicht. Bei Rückwechsel zu Desktop oder Änderung der Bewegungspräferenz bleibt die aktive Karte geladen; Desktop-Kartenanimation bleibt erhalten.
- Vier Leistungskarten nutzen bedarfsgerechte 720-Pixel-WebP-Versionen, größere Displays erhalten bei Bedarf weiterhin die vorhandenen hochauflösenden Bilder.
- Apache komprimiert nun auch `text/javascript`: lokaler Test `script.js` 36.275 → 8.961 Bytes, `history-scene.js` 11.018 → 3.632 Bytes. Hoster-Konfiguration nach Upload prüfen.
- Browsermessung bei 390 × 844 Pixeln auf lokalem Apache: anfängliche Antworten insgesamt ca. 746.235 → 220.216 Bytes. Dies ist keine Feldmessung und keine Zeitgarantie.
- Aktuelle Lighthouse-Mobilmessung mit Chromium 158 und Lighthouse 13.5: Performance 96, Accessibility 100, Best Practices 100, SEO 100; LCP 2,6 s, CLS 0, TBT 0 ms. Der vorangehende 85er-Test nutzte einen anderen Browser-Build; Labortests schwanken.
- WebKit-Prüfung: Kartenstapel und Tastatur, Umschaltung Desktop/Mobil und reduzierte Bewegung, FAQ/Team ohne JavaScript, WebP-Fallback und responsive Leistungskarten. WebGL: am Hero und Footer 0 Frames, im sichtbaren Geschichtsabschnitt 15 Frames / 250 ms; keine laufenden CSS-Animationen außerhalb der Ansicht in den Stichproben. Desktop-Hero im Vorher-Nachher-Screenshot pixelgleich, mobiler Ausschnitt visuell geprüft.
- Bei Austausch des Hero- oder Kartenmotivs auch die mobilen/720-Pixel-Varianten aus dem Originalbild erneuern. Für den Upload alle neuen Varianten aus `assets/images` und die aktualisierte `.htaccess` berücksichtigen. Keine Veröffentlichung vorgenommen.

## Dateien dieser SEO-Runde
index.html, styles.css, script.js, history-scene.js, .htaccess, robots.txt, sitemap.xml, llms.txt, assets/favicon.svg, neue AVIF-/WebP-Varianten in assets/images, SEO-AUDIT.md, SEO-STATUS.md. Bereits vorhandene Instagram-, README- und Upload-Änderungen gehören zum vorherigen Arbeitsstand.
