# Saatklar · Nachweise zu den Bewertungskriterien

Stand 30. Dezember 2026 · [Projektdokumentation](../README.md) · [Abgabe und Video](Abgabe.md)

Die Gewichtung folgt Kapitel 4 von «PT Projekt – Anforderungen und Bewertung». Die Zahlen nennen die maximal möglichen Punkte. Die Zuordnung zeigt, wo sich die Leistung prüfen lässt. Sie ist keine Selbstbenotung.

## A · Mindestumfang (60 Punkte)

| Kriterium | Konkreter Prüfweg | Belege und Grenzen |
|---|---|---|
| Kernfunktionalität und technische Qualität · 15 | Als Gast Radieschen öffnen, einen Termin anlegen, verschieben, abschliessen und wieder öffnen. Nach dem Löschen bleibt die übrige Planung erhalten. Eine eigene Pflanze anlegen, umbenennen und den bestehenden Termin kontrollieren. | [Oberfläche und Datenmodell](../README.md#34-prototype), [Formularaktion](../src/routes/plants/new/+page.server.ts), [Kalender-API](../src/routes/api/calendar/+server.ts), [Browserprüfung](Pruefbericht.md#browser-und-datenbank). Die Kontenübernahme benötigt eine MongoDB-Installation mit Transaktionen. |
| Nutzerzentrierung und Bedienbarkeit · 15 | [Mockup](mockup/01-uebersicht.png) und [Übersicht](screenshots/01-uebersicht.png) vergleichen. Für den Monatsvergleich den Saatkalender öffnen. Für eine verbindliche Aufgabe in «Mein Kalender» wechseln. | [Begründung der Navigation](../README.md#33-decide), [gefilterte Suche](screenshots/16-mobil-aussaat.png), [Rückweg](screenshots/17-mobil-ernte.png), [Rückmeldung nach dem Löschen](screenshots/11-termin-geloescht.png). Ob die Änderungen die Orientierung verbessern, ist mit Personen noch offen. |
| Vorgehen · 15 | Aus dem knappen Platz der Balkon-Persona folgt die Frage nach dem passenden Gefäss. Der Einwand zum Kartoffelanbau führte zur konkreten Literangabe. | [Personas](artefakte/01-personas.png) → [Varianten](artefakte/02-crazy-8s.png) → [Rückmeldung](artefakte/03-feedback.png) → [Handkonzept](artefakte/04-handkonzept.png) → [Journey](artefakte/05-journey.png) → [Entscheid und Umsetzung](../README.md#33-decide). Eine Punkteverteilung der Varianten ist nicht überliefert. |
| Evaluation · 10 | Fünf Aufgaben mit zwei Personen. P2 fand ohne Monatsfilter keine begründete Auswahl. Im neuen Ablauf lassen sich Gemüse, April und Direktsaat kombinieren. Der Folgetest prüft, ob die Auswahl ohne Hinweis gelingt. | [Testplan](evaluation/Saatklar_Testplan_v3.pdf), [P1](evaluation/SW14-P1.md), [P2](evaluation/SW14-P2.md), [Prioritäten](evaluation/SW14-Issue-Map.md), [Auswertung](../README.md#35-validate). Keine gemessenen Zeiten oder protokollierten Hilfestufen in Runde 1. Die [Rekonstruktion](https://saatklar.netlify.app/review-717a0247/) verwendet separate Testdaten. |
| Dokumentation und Video · 5 | Den Weg von der Übersicht bis zum Löschen mit den erläuterten Aufnahmen und dem Video abgleichen. Die Arbeitsaufteilung zwischen Mensch und KI ist in Kapitel 6 beschrieben. | [Aufnahmen](../README.md#34-prototype), [KI-Deklaration](../README.md#6-ki-deklaration), [Arbeitsprotokoll](KI/KI-Arbeitsprotokoll.md), [Aufnahmeplan](Abgabe.md). Eine separate MOV-Datei liegt vor. [Zeitmarken und Prüfgrenzen](Abgabe.md#aufnahmekontrolle-vom-30-dezember-2026) dokumentieren die Stichproben. |

## B · Erweiterungen (40 Punkte)

| Kriterium | Abgrenzung und Nachweis |
|---|---|
| Hohe Qualität im Mindestumfang · 10 | [Prüfbericht](Pruefbericht.md) mit Grenzfällen, Profiltrennung, Tastaturprüfung und Browserbreiten. Beispiel für die Fehlerbehandlung sind die [unbekannte Adresse](screenshots/13-fehlerseite.png) und der [simulierte Datenbankausfall](screenshots/14-datenbankausfall.png). Der automatisierte Test deckt einen Teil der Barrierefreiheit ab. |
| Produkt- und Funktionserweiterungen · 15 | [Kapitel 4.1](../README.md#41-software-erweiterungen) dokumentiert sieben Erweiterungen. Der Grundablauf besteht aus Erfassen, Speichern und Bearbeiten. Über diesen Ablauf hinaus kann die App etwa für eine Tomate [vorgemerkte und noch ungeplante Schritte](screenshots/15-folgeschritte.png) unterscheiden. |
| Zusätzliche Methoden und Artefakte · 10 | Die [Anforderungsmatrix](Anforderungen.md) verknüpft Befunde mit Abnahmekriterien. Der [Katalogabgleich](Pruefbericht.md#abdeckung-der-saisonfenster) misst Informationsverlust. Der [Walkthrough](evaluation/Walkthrough.md) prüft die Zuordnung von Aktionen zu Zielen. Diese nachträglichen Analysen sind von den Antworten der zwei Testpersonen getrennt. |
| Projektorganisation · 5 | [Kapitel 4.2.4](../README.md#424-github-issues-und-kontinuierliche-integration) und [Kapitel 5](../README.md#5-projektorganisation-optional) verknüpfen Issues, Änderungen und CI. Beispiel für die Entwicklung der Anforderungen ist der [Änderungsverlauf](../CHANGELOG.md) zum Mengenvergleich. Frühe Commits waren überwiegend nach Datum benannt. |

## Welcher Stand wurde getestet?

Die [README vom 30. November](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/717a0247c9d9bbf80ab3f85d061166aafc902db7/README.md) nennt unter «Aktuelle App» die Adresse `saatklar.netlify.app`. Das Feld «Getestete Version» war leer. Bis zum Review am 16. Dezember gab es auf `main` keinen weiteren Commit. In den 15 README-Ständen bis einschliesslich `0817cd1` war keine weitere Netlify-Adresse enthalten. GitHub führte bei der Prüfung nur `main` und keine Tags.

Der [Quellcode als ZIP](https://github.com/Benjamin-dell/Saatklar_Prototyping/archive/717a0247c9d9bbf80ab3f85d061166aafc902db7.zip) ermöglicht die Einsicht in die damalige Implementierung. Der Git-Verlauf allein belegt nicht, welche Version Netlify am Testtag ausgeliefert hat.

## Vor der Abgabe

1. Die [Archivfassung](https://saatklar.netlify.app/review-717a0247/) über den grünen Hinweis von der aktuellen App unterscheiden. Der [Commit vom 30. November](https://github.com/Benjamin-dell/Saatklar_Prototyping/tree/717a0247) und die [rekonstruierten Bilder](evaluation/version-2026-11-30) belegen den Quellstand. Die aktuelle App zeigt die spätere Überarbeitung.
2. Die Nutzungsbedingungen der eingesetzten Materialien berücksichtigen. Die [KI-Deklaration](../README.md#6-ki-deklaration) trennt die verwendeten Werkzeuge vom eigenen Beitrag. [Quellen und Annahmen](../data/plants/QUELLEN.md) erläutern die Unsicherheit der Richtwerte.
3. Die Aufnahme anhand der [Checkliste](Abgabe.md) prüfen. Erst nach der letzten Veröffentlichung die passende GitHub-ZIP herunterladen. Die Repository-URL gehört in die Moodle-Texteingabe.
