# SEO-Audit und Umsetzung · Alte Hettner Fabrik

Stand: 26. Oktober 2026. Arbeitsordner: `vanessa-farbgestaltung`.
Lokale Umsetzung, kein Upload, keine Kontenänderung und keine Rankinggarantie.

## Wichtigste Ergebnisse

Die bestehende Website beschreibt eine Hochzeits- und Eventlocation mit Industrial-Charakter und persönlicher Begleitung durch Vanessa. Die lokale Version hatte bereits Canonicals, FAQ-Markup und eine Sitemap. Die veröffentlichte Version ist älter: Sie hat einen allgemeineren Titel; `robots.txt` und `sitemap.xml` liefern HTTP 404. HTTP, HTTPS, www und non-www liefern die Startseite jeweils direkt mit 200 aus. Diese Befunde stammen aus HTTP-Prüfungen, nicht aus der Search Console.

Die Optimierung schärft die bestehende Seite für die tatsächliche Location und regionale Suchintention. Die persönlichen Texte, Leistungen und Geschichte bleiben inhaltlich erhalten. Keine erfundenen Bewertungen, Preise, Kapazitäten, Öffnungszeiten, standesamtlichen Trauungen oder Fahrzeiten.

## Prioritäten und Umsetzung

| Priorität | Befund und Nachweis | Umsetzung / verbleibende Maßnahme |
|---|---|---|
| P1 | Öffentliche robots.txt und Sitemap: 404 | Lokale Dateien vorbereitet; nach Upload müssen beide 200 liefern. Sitemap anschließend in Search Console einreichen. |
| P1 | HTTP und www jeweils 200; Canonical allein konsolidiert Varianten nicht zuverlässig | Apache-301 auf HTTPS ohne www und `/index.html` → `/`; Pfad und Query bleiben erhalten. Lokal mit Apache geprüft. |
| P1 | Historien-Shader kompiliert bereits beim Start, Lighthouse zeigt ca. 4,3 s Skriptausführung in dieser Datei | WebGL initialisiert erst nahe dem sichtbaren Geschichtsabschnitt; Effekt und CSS-Fallback bleiben erhalten. |
| P2 | Titel/Hero nannten die Eifel bzw. Hochzeitsnutzung nicht zusammenhängend | Titel, sichtbare H1-Ergänzung, lokale Einleitung, Meta Description und Social-Vorschau abgestimmt. |
| P2 | Wesentliche Informationen erst in aufklappbarer Biografie; Fade-in standardmäßig unsichtbar | Kurze sichtbare Einordnung, sechs statische FAQ-Antworten, progressive Fade-in-Logik und No-JS-Fallback. |
| P2 | Schema nicht exakt mit FAQ-Wortlaut synchronisiert | WebSite, WebPage, LocalBusiness, EventVenue und FAQPage verknüpft. Sechs Antworten mit DOM-Text abgeglichen. |
| P2 | Große JPEGs im Einstieg und bei Leistungen/Team | AVIF für die vier Einstiegsbilder, WebP-Fallbacks und WebP für Leistungen/Team. Bildabmessungen und Ladeprioritäten ergänzt. Originale erhalten. |
| P2 | Telefonnummer nur im Impressum, Social-Links führen auf `#` | Bestehende Telefonnummer auch im Kontaktbereich; leere Social-Links durch hilfreiche interne Links ersetzt. |
| P3 | Sitemap-Daten pauschal alt | Startseite auf tatsächlichen Änderungstag gesetzt, unbestätigte Daten der unveränderten Rechtsseiten entfernt; keine künstlichen Aktualisierungsdaten. |
| P3 | Caching/Kompression lokal nicht eingerichtet | Apache-Regeln für Assets und Gzip ergänzt; keine Langzeit-Caches auf HTML oder dynamischen Formular-/Instagram-Antworten. |

## Keyword-Zuordnung und Suchintention

| Ziel | Suchbegriffe | Zielbereich |
|---|---|---|
| Hauptthema | Hochzeitslocation Eifel, Hochzeitslocation Bad Münstereifel | `/`, Hero und Location-Einleitung |
| Ergänzendes Angebot | Eventlocation Eifel, Eventlocation Bad Münstereifel, private Feier Location Eifel | `/`, Einleitung und FAQ |
| Konkreter Anlass | freie Trauung Bad Münstereifel, Hochzeit Industrial Style Eifel | FAQ und bestehende Leistungen |
| Begleitung | Hochzeitsplanung Alte Hettner Fabrik | Leistungen und Vanessa-Biografie |
| Marke | Alte Hettner Fabrik, Hettnerhalle Hochzeit | Startseite, Geschichte und Kontakt |

Die allgemeinen Begriffe „Events“ oder „Hochzeit“ sind nicht präzise genug: Sie umfassen Veranstaltungskalender, Inspiration und viele andere Suchabsichten. Fokus sind Anfragen von Paaren und Veranstaltern, die tatsächlich eine Location suchen. Keine Suchvolumina oder aktuellen Rangpositionen behauptet; hierfür fehlen Kontodaten.

## Recherche und Wettbewerb

Abfragen u. a.: „Hochzeitslocation Eifel Bad Münstereifel Alte Hettner Fabrik“, „Eventlocation Eifel Hochzeit Fabrik“, „Hochzeitslocation Eifel freie Trauung“, „Eventlocation Bad Münstereifel Hochzeit“.

In der Suchstichprobe erscheinen Feuerhalle Euskirchen, Strumpffabrik, Burg Kirspenich, Wassermühle Birgel, Waldhotel und Steinsmühle sowie Location-Verzeichnisse. Das ist keine neutrale Google-Rangliste und kein Nachweis für AI-Overview-Präsenz. Die Anbieter beantworten konkrete Fragen zu Anlass, Räumen, Kapazitäten und Betreuung. Darin liegt die nächste inhaltliche Chance für die Alte Hettner Fabrik, sobald die Fakten bestätigt sind.

- [Feuerhalle: Hochzeiten](https://www.feuerhalle.eu/anlaesse/hochzeit/)
- [Strumpffabrik](https://www.die-strumpffabrik.de/)
- [Burg Kirspenich](https://www.lemonpie.de/eventlocations/eifel/burg-kirspenich)
- [Waldhotel: Eventlocation](https://waldhotel-badmuenstereifel.de/eventlocation/)
- [Bridebook-Suchergebnisse Bad Münstereifel](https://bridebook.com/de/search/wedding-venues/bad-m%C3%BCnstereifel--de)

Ein auffindbarer Bridebook-Eintrag enthält eine andere Adressschreibweise und widersprüchliche Kapazitätsangaben inklusive Platzhaltertext. Deshalb keine dieser Zahlen in die Website übernommen. Bisherige Website-/Impressumsadresse bleibt erhalten und muss vor Veröffentlichung mit tatsächlicher Besucheradresse und Unternehmensprofil abgeglichen werden.

## Programmatic SEO: bewusst kein Ortsseiten-Generator

Eine einzelne Location rechtfertigt keine Reihe nahezu identischer Seiten für Köln, Bonn, Euskirchen und weitere Städte. Das würde Suchintentionen vermischen und kann als Doorway-Ansatz problematisch sein. In dieser Runde bleibt `/` die zentrale Seite; alle wichtigen Abschnitte sind intern erreichbar. Keine dünnen neuen URLs in der Sitemap.

Sinnvolle spätere Erweiterung nach Faktenklärung:

1. `/hochzeiten/`: eigenständige Planungsinformationen, tatsächliche Raumvarianten, Gästezahlen, freie Trauung, Wetteralternativen, reale Bilder und Ablaufbeispiele.
2. `/events/`: nur wenn konkrete Eventarten samt Ausstattung, Raumplänen und Ansprechpartnern bestätigt sind; eigenständiger Mehrwert gegenüber der Hochzeitsseite.
3. Echte Veranstaltungsberichte nur mit Freigabe und belegbaren Details. Keine erfundenen Erfolgsgeschichten.

Jede künftige Seite braucht eigene Suchintention, Titel, Beschreibung, selbstreferenzierenden Canonical, Verlinkung von der Startseite, passenden Breadcrumb und Sitemap-Eintrag. Erst veröffentlichen, wenn sie eine Frage deutlich besser beantwortet als der vorhandene Abschnitt.

## KI-Suche und strukturierte Daten

- Statischer, lesbarer Text mit eigenständig verständlichen Antworten ist die Grundlage.
- `OAI-SearchBot` explizit ergänzt; er war über die Wildcard bereits erlaubt. GPTBot betrifft Modelltraining und ist kein Ersatz für den Suchcrawler. Bestehende Trainingseinstellungen nicht geändert.
- `llms.txt` aktualisiert: kompakter Überblick mit echten Links. Optionales Hilfsformat, kein Google-Rankingfaktor und kein Ersatz für HTML, Indexierung oder Sitemap.
- FAQPage beschreibt sichtbare Fragen. Google hat FAQ-Rich-Results 2026 eingestellt; es werden keine FAQ-Erweiterungen versprochen.
- Business und Veranstaltungsort sind getrennte, verknüpfte Entitäten. Telefonnummer und Anschrift stammen aus dem bestehenden Impressum; keine Koordinaten oder Öffnungszeiten erfunden.
- JSON-LD im gerenderten Browser vorhanden und parsebar. Alle FAQ-Antworten stimmen mit dem sichtbaren Inhalt überein. Keine behauptete erfolgreiche Google-Rich-Results-Prüfung; extern nach Veröffentlichung durchführen.

## Prüfungen

- Browser bei 320, 390 und 1440 Pixeln: keine horizontalen Überläufe; eine H1, keine defekten Sprungziele, Bilder geladen.
- Ressourcen und Canonicals der Startseite, Impressum, Datenschutz und AGB geprüft.
- JavaScript-Syntax und Git-Whitespace-Prüfung erfolgreich.
- No-JS: Einleitung, FAQ sowie Biografie und Fortsetzung bleiben lesbar.
- Historien-Canvas startet nicht im Hero, wird bei Annäherung aktiv; reduzierte Bewegung behält den statischen Fallback.
- Lokaler Apache: Startseite 200, www/index.html und HTTP/Unterseiten korrekt auf kanonische HTTPS-Adressen umgeleitet, Query-Parameter erhalten; Cache-Control und Gzip nachgewiesen.
- Lighthouse mobil: erster Diagnoselauf 39 Performance / 100 SEO / 100 Accessibility / 96 Best Practices. Nach Optimierung 81 / 100 / 100 / 100; TBT 130 ms statt 1.570 ms, CLS 0,001. LCP in diesem Lauf 4,1 s: noch oberhalb des Zielwerts 2,5 s. Runs unterscheiden sich auch beim lokalen Server (anfangs einfacher statischer Server, zuletzt Apache mit Kompression/Cache), daher kein isolierter Kausalnachweis und keine Feldmessung. Abschlussmessung siehe SEO-STATUS.md.
- WebP-Versionen der acht verwendeten Fotos: 1.926.554 statt 3.015.745 Bytes, rund 36 % weniger. Vier Hero-AVIFs zusammen 573.300 statt 1.622.665 JPEG-Bytes, rund 65 % weniger. Das ist Bilddateigröße, nicht die Gesamtladezeit.

## Vor Veröffentlichung und danach

1. Besucheradresse, Kapazität sitzend/stehend, Parken, Barrierefreiheit, Trauungsorte, Schlechtwetterlösung, Preise/Mindestmiete, Sperrstunde und Catering verbindlich mit Vanessa klären. Unbestätigte Angaben bleiben draußen.
2. Bestehende Projektänderungen gemeinsam sichten: Kontakt- und Instagram-Arbeiten waren vor diesem SEO-Auftrag bereits vorhanden. Deployment ist keine reine Metadatenänderung.
3. Startseite, CSS, beide JS-Dateien, `.htaccess`, robots.txt, sitemap.xml, llms.txt, Favicon und neue Bilddateien hochladen. Bestehende Originalbilder für Social-Vorschauen erhalten. SEO-Arbeitsdokumente nicht als Websiteinhalt veröffentlichen. Keine Secrets/Instagram-Konfiguration hochladen.
4. Weiterleitungen mit Host/HTTPS-Konfiguration des realen Hosters prüfen (insbesondere falls ein Proxy TLS terminiert); keine Schleifen. Unbekannte Seiten müssen 404 liefern. Asset-Dateien und Rechtsseiten müssen 200 liefern.
5. Search Console: Domain-Property verifizieren, Sitemap einreichen, URL-Prüfung für `/`, Canonical und Indexierungsstatus kontrollieren. Keine neuen Property-Zugänge oder Einreichungen in diesem Auftrag vorgenommen.
6. Google-Unternehmensprofil: vorhandenes Profil verifizieren, passende verfügbare Kategorie wählen, Name/Adresse/Telefon/Website vereinheitlichen, echte Bilder und Leistungsinformationen ergänzen. Echte Kunden um ehrliche Bewertungen bitten, keine gekauften Bewertungen. Keine Profiländerungen vorgenommen.
7. Öffentliche Branchen-/Hochzeitsverzeichnisse und regionale Partner auf korrekte Daten prüfen. Relevante redaktionelle Erwähnungen und echte Zusammenarbeit statt Linkkauf.
8. Nach Veröffentlichung PageSpeed Insights und Search Console Core Web Vitals auswerten. Bei Bedarf CSS bereinigen und Bildgrößen nach realem Besucherverhalten weiter optimieren. Keine INP-Aussage aus dem Lighthouse-TBT ableiten.
9. Nach 28 und 90 Tagen Suchanfragen, Impressionen, Klicks, CTR, Zielseiten und qualifizierte Anfragen vergleichen. Ungebrandete regionale Anfragen getrennt von Markensuchen betrachten. KI-Nennungen separat stichprobenartig prüfen; kein automatischer Monitor eingerichtet.

## Verwendete Primärquellen

- [Google: hilfreiche Inhalte](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: Spamrichtlinien, Doorway- und skalierte Inhalte](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google: KI-Funktionen und Websites](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: aktuelle Dokumentationsänderungen, FAQ/llms.txt](https://developers.google.com/search/updates)
- [Google: lokale Rankings](https://support.google.com/business/answer/7091)
- [OpenAI: Crawler und Trennung von Suche/Training](https://developers.openai.com/api/docs/bots)

Skills genutzt: seo-audit, programmatic-seo, ai-seo, copywriting und schema-markup. Pauschale Sichtbarkeitsprozente und veraltete Bot-/Rich-Result-Aussagen aus Skill-Texten nicht als gesicherte Ergebnisse übernommen; aktuelle Primärquellen haben Vorrang. GrokBot konnte mangels bestätigter Authentifizierung nicht verwendet werden.
