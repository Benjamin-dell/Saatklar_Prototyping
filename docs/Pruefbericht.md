# Technischer Prüfbericht · 30. Dezember 2026

Die Prüfungen verwenden den Projektkatalog und eigene Testdaten. Sie beantworten technische Fragen aus dem [Review](evaluation/SW14-Issue-Map.md). Wie gut Gartenanfänger die überarbeiteten Ansichten verstehen, muss eine weitere Nutzungsbeobachtung zeigen.

## Abschlussprüfung am 30. Dezember 2026

Geprüfter [Anwendungsstand 49a1971](https://github.com/Benjamin-dell/Saatklar_Prototyping/tree/49a1971). Die anschliessenden Anpassungen betreffen die Dokumentation.

| Prüfung | Ergebnis |
|---|---|
| Lokale Fachtests und Build | 100 Pflanzen im Trockenlauf, 15 von 15 Tests erfolgreich, keine Fehler oder Warnungen bei der Typprüfung. Netlify-Build erfolgreich. |
| Chrome und temporäre MongoDB | Termin anlegen, abschliessen, wieder öffnen, verschieben und löschen erfolgreich. Fotoaustausch, Umbenennung, Profiltrennung, Gastübernahme und erneutes Anmelden erfolgreich. |
| Automatisierte Barrierefreiheitsprüfung | axe meldete in 13 geprüften Zuständen keine Verstösse im gewählten Regelumfang. |
| Live-App bei 375 und 1440 Pixeln | Formulardarstellung, fünf gleich hohe Filterfelder, Direktsaat im April, Erntebeginn im Juni, Rückweg, Terminvorschlag und 300–700 g für 20 Radieschen bestätigt. Keine Testdaten in der Produktivdatenbank gespeichert. |
| Archiv und Zugang | Archivtest erfolgreich einschliesslich getrennter Tab-Daten. Die unten erläuterte Konsolenmeldung der Netlify-Werkzeugleiste trat erneut auf. Das Repository war öffentlich. |

## Abdeckung der Saisonfenster

**Frage.** Wie viele der hinterlegten Aussaatmöglichkeiten sind über den Kalender auffindbar? Eine Beobachtungseinheit ist eine Kombination aus Pflanze, Monat und Tätigkeit. Der Test prüft für 100 Pflanzen × 12 Monate × 4 Tätigkeiten sowohl belegte als auch unbelegte Monate. Als Referenz dienen die einzelnen Monatslisten des [Katalogs](../data/plants/Saatklar_Pflanzen_100.json).

| Tätigkeit | Hinterlegte Kombinationen | Im Beispielablauf sichtbar | Mit Tätigkeitsfilter sichtbar |
|---|---:|---:|---:|
| Vorzucht | 165 | 132 | 165 |
| Direktsaat | 227 | 61 | 227 |
| Auspflanzen | 343 | 168 | 343 |
| Ernte | 519 | 427 | 519 |
| **Summe** | **1’254** | **788** | **1’254** |

**Entscheid.** Die Jahresübersicht wählt einen möglichen Ablauf, bevorzugt Vorzucht und verteilt Überlappungen auf benachbarte Monate. So bleibt jede Zeile lesbar. Als Grundlage für die gezielte Suche würde sie 166 Direktsaat-Kombinationen auslassen. Deshalb heisst diese Ansicht «Beispielablauf». Eine ausgewählte Tätigkeit verwendet stattdessen die vollständigen Monatslisten, einschliesslich getrennter Zeitfenster. Der [Katalogtest](../tests/catalog.test.mjs) prüft, dass im Filter jede hinterlegte Kombination genau einmal und keine weitere angezeigt wird. Er prüft die Übereinstimmung mit den Daten, keine agronomische Richtigkeit.

## Browser und Datenbank

Chrome mit Playwright, Datumsbeispiel 12. April 2027, lokale MongoDB 7.0.24 als temporäres Replica Set. Die [Prüfroutine](../tests/browser.cjs) importiert 100 Pflanzen in eine frische Datenbank. Die Beispielbilder für die eigene Pflanze stammen aus den Projektillustrationen. Der Test beendet den Server und die Datenbank nach dem Durchlauf.

| Prüfung | Ergebnis |
|---|---|
| [April und Direktsaat](screenshots/04-saatkalender.png) | Karotten und Radieschen gefunden. Der Pflanzenname öffnet die Details, der Balken übernimmt Direktsaat in die Terminplanung. |
| [375 Pixel](screenshots/16-mobil-aussaat.png), [820 Pixel](screenshots/tablet.png) und 1440 Pixel | Kalender ohne Überbreite der Gesamtseite. September rückt bei schmalem Fenster in den sichtbaren Bereich. Die Zeitleiste bleibt horizontal scrollbar. |
| [Erntebeginn](screenshots/17-mobil-ernte.png) | Für Radieschen erscheint Juni. Die Tomatendetails bleiben nach Neuladen erhalten. |
| [Terminplanung](screenshots/23-terminvorschlag.png) | Bei gefilterten Radieschen erscheint im April Direktsaat. Der Test speichert einen Termin, schliesst ihn ab, öffnet ihn wieder, verschiebt ihn vom 12. auf den 13. April und löscht ihn einzeln. |
| [Einzelschätzung](screenshots/18-mobil-ertrag.png) | 20 Radieschen ergeben 300–700 g ohne zusätzliche Vergleichskarte. Bei 40 erscheinen 0.6–1.4 kg. Für 1.5 Pflanzen blockiert die Oberfläche das Speichern und die API antwortet mit HTTP 400. Nach Hinzufügen der 20 Pflanzen und Neuladen ist genau eine Position gespeichert. |
| [Bearbeiten](screenshots/20-pflanze-bearbeiten.png) | Ein doppelter Name ergibt HTTP 409. Nach Umbenennen bleiben Kennung, Bild und Termin erhalten. Ein Ersatzbild erhält eine neue Bildkennung. Leere Ertragsfelder entfernen das alte Profil. |
| Zugriff und Konto | Ein zweites Gastprofil erhält beim Aufruf des privaten Formulars und Bilds HTTP 404. Registrierung übernimmt Pflanze, Termin und Ertragsplan. Nach Abmeldung fehlt der Zugriff. Nach erneutem Login sind Termin und Planung wieder sichtbar. Die Kontoschritte laufen über die API. |

## Wiederholung

Im Projektstamm mit Node.js 24 und installiertem Chrome ausführen. Die optionalen Testwerkzeuge liegen ausserhalb der App. Beim ersten Start lädt das Testwerkzeug MongoDB herunter. Port 5187 muss frei sein.

```sh
npm ci
npm test
node data/plants/import-plants.mjs --dry-run
npm run check
DB_URI=mongodb://127.0.0.1:27017 npm run build
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" --ignore-scripts playwright-core@1.66.1 mongodb-memory-server-core@10.4.3 axe-core@4.14.1
NODE_PATH="$tools_dir/node_modules" AXE=1 SHOT_DIR="$tools_dir/screenshots" node tests/browser.cjs
```

Der [GitHub-Workflow](../.github/workflows/quality.yml) führt Katalogprüfung, Fachtests, Typprüfung und Build aus. Der Chrome-Test mit eigener Datenbank läuft separat.

## Tastatur und automatisierte Barrierefreiheitsprüfung

Der erste Lauf mit axe-core 4.14.1 meldete in der gefilterten Tabelle 29 Schaltflächen, deren zugänglicher Name den sichtbaren Text unvollständig wiedergab. Ausserdem war das horizontal scrollbare Saisonraster auf kleinen Bildschirmen mit der Tastatur nicht erreichbar. Die Schaltflächen verwenden jetzt ihren sichtbaren Namen mit einem Zusatz für Screenreader. Das Saisonraster wird bei Überbreite fokussierbar. Die lokale Ausnahme von der Svelte-Warnung zu tabindex ist direkt am scrollbaren Bereich begründet. Der Browserlauf prüft das Scrollen mit der rechten Pfeiltaste.

Nach der Korrektur meldete axe in 13 dargestellten Zuständen mit den Regeln für WCAG 2.0 und 2.1 A/AA keine automatisiert erkennbaren Verstösse. Die Auswahl umfasst drei Saatkalenderbreiten, zwei Terminformulare, zwei Pflanzendetails, zwei Rechneransichten, Anmeldung, Pflanzenerfassung, Bearbeitung und die aktualisierte eigene Pflanze. Eine vollständige Konformitätsprüfung oder ein Test mit Screenreader steht aus.

Der Browserlauf prüft bei 375, 820 und 1440 Pixeln die gleiche Höhe aller fünf Such- und Filterfelder im Saatkalender. Die Prüfung der April-Auswahl nach der Rückkehr aus den Details ist im [Walkthrough](evaluation/Walkthrough.md) beschrieben.

Im Pflanzenformular prüft Chrome die vier Saisonphasen bei 1440 und 1280 Pixeln in einer Reihe, bei 1024 Pixeln in zwei Reihen und bei 375 Pixeln untereinander. Alle 48 Monatsbeschriftungen passen in ihre Felder.

## Rekonstruktion des Review-Stands

Die [Archivfassung](https://saatklar.netlify.app/review-717a0247/) ist eine eigenständige statische Anwendung unter einem eigenen Pfad desselben Netlify-Projekts. Der ursprüngliche öffentliche Deploy vom November ist unbekannt. Die Archivfassung wurde am 28. Dezember 2026 für den Vergleich mit dem Onsite-Review erstellt.

- **Quelle.** Das [Buildskript](../tools/review/build.mjs) liest über Git die damaligen Svelte-Komponenten, CSS, den Katalog sowie die Kalender- und Ertragslogik aus [717a0247](https://github.com/Benjamin-dell/Saatklar_Prototyping/tree/717a0247c9d9bbf80ab3f85d061166aafc902db7). Die Kompilierung nutzt die aktuell installierten Projektwerkzeuge.
- **Unterschiede.** Navigation und Formularversand sind für den eigenen Pfad angepasst. Ein Archivhinweis wurde ergänzt. Der [lokale Speicheradapter](../tools/review/local.js) verwendet `sessionStorage` für Termine und eigene Pflanzen. Nach einem Neuladen im selben Tab bleiben diese Daten erhalten. Historische Servervalidierung, MongoDB, Gäste-Cookies, Import und damalige Nutzerdaten werden nicht reproduziert. Der Katalog liefert die Startdaten. Das Datum richtet sich nach dem Browser.
- **Prüfung.** Der [Chrome-Test](../tests/review.cjs) prüft 100 Pflanzen, die Direktsaat im April bei Karotte und Radieschen, den 8-Liter-Hinweis, den ersten Erntemonat Juni, eine Terminbuchung mit Neuladen, beide Ertragswerte und eine eigene Pflanze. Er kontrolliert den Speicher in einem neuen Tab und prüft, dass beim Ablauf nur GET-Anfragen unter dem Archivpfad sowie das von Netlify eingefügte Skript für die Werkzeugleiste (`/.netlify/scripts/hud?variant=public`) angefordert werden. Die Inhaltsrichtlinie des Archivs blockiert Inline-Skripte der Leiste. Das kann die Browserkonsole melden. Die App-API wird im Archiv nicht verwendet. Das ist eine technische Prüfung.

Zum Wiederholen im Projektstamm mit den optionalen Werkzeugen aus [Wiederholung](#wiederholung) ausführen. Das fertige Archiv liegt in `static/review-717a0247`. Für einen Neubau mit `node tools/review/build.mjs` benötigt man einen Git-Klon mit der November-Historie. Der normale App-Build verwendet direkt die ausgelieferten Dateien.

```sh
NODE_PATH="$tools_dir/node_modules" node tests/review.cjs https://saatklar.netlify.app
```
