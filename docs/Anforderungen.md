# Vom Nutzungsszenario zum Prüfkriterium

Diese nachträgliche Zuordnung vom 28.12.2026 beruht auf [Ideenfindung](artefakte/Ideenfindung_Saatkalender_kleine_Gaerten.pdf), [Proto-Personas](artefakte/01-personas.png), [SOLL-Journey](artefakte/05-journey.png) und [Testplan v3](evaluation/Saatklar_Testplan_v3.pdf). Die Priorität richtet sich nach den Abhängigkeiten im Szenario. Sie beschreibt eine fachliche Einschätzung von Codex, keine gemessene Häufigkeit.

| Priorität | User Story | Überprüfbares Kriterium | Nachweis oder offene Prüfung |
|---|---|---|---|
| Muss | Als Einsteigerin wie Lara möchte ich im April mit der Aussaat beginnen. | Im Saatkalender lassen sich zwei Gemüse mit Vorzucht oder Direktsaat im April bestimmen. Ein reiner Erntemonat zählt nicht. | [Saatkalender](screenshots/04-saatkalender.png), A1 |
| Muss | Als Gärtnerin wie Monika möchte ich die Auswahl für mein kleines Beet begründen. | Für beide Kandidaten lassen sich Standort und Pflege aufrufen. Nach dem Vergleich kann eine Person ein konkretes Kriterium nennen. | [Details](screenshots/03-pflanzendetail.png), A2 |
| Muss | Als Einsteigerin möchte ich ein Essen zur ersten Ernte planen. | Die Person nennt den ersten angezeigten Erntemonat und zeigt, wo sie ihn abgelesen hat. Das Saisonfenster ist keine Garantie für eine konkrete Aussaat. | [A3 · P2 fand keinen eindeutigen Erntemonat](evaluation/SW14-P2.md) |
| Soll | Als Gärtnerin möchte ich den Effekt eines zweiten Beets abschätzen. | Bei gleicher Kultur verdoppelt sich für die doppelte Fläche die ungerundete Unter- und Obergrenze. | A4–A5, [Rechentest](../tests/planning.test.mjs) |
| Soll | Als Einsteigerin möchte ich einen falschen Termin korrigieren. | Nach Abbruch bleiben beide Termine erhalten. Nach Bestätigung entfällt nur der gewählte Termin, auch nach Neuladen. | [Kalender-API](../src/routes/api/calendar/+server.ts), [Browsertest mit simulierten Daten](KI/KI-Arbeitsprotokoll.md#6412-technische-prüfung-am-28122026) |

## Konsequenz für die Prüfung

Die Gemüsewahl ist Voraussetzung für Erntezeit und Ertragsvergleich. P2 konnte die Wahl in A2 wegen des fehlenden Filters in A1 nicht begründen. Bei einer Wiederholung sollte im Protokoll stehen, ob und mit welchem Hinweis eine Sorte für A2 vorgegeben wurde. So bleibt sichtbar, welche späteren Aufgaben selbstständig gelöst wurden. Der Testplan enthält keine Terminänderung. Deshalb wird die Kalenderprüfung separat geführt.

## Rückverfolgbarkeit nach dem Review

Die User Stories folgen der in Vorlesung 12 «Weitere Tools und Methoden» besprochenen Form. Die folgende Matrix ergänzt sie um den Weg vom Befund über die Umsetzung bis zu einem reproduzierbaren Prüfentscheid. Die Einträge sind eine nachträgliche Analyse. Die erneute Prüfung mit Personen steht aus.

| Bezug | Umsetzung und Beleg | Abnahmekriterium für den nächsten Test |
|---|---|---|
| [P2, A1](evaluation/SW14-P2.md) | [Monatsfilter](screenshots/04-saatkalender.png) und [sowingRows](../src/routes/+page.svelte) kombinieren Monat und Tätigkeit. Der Direktsaatfilter berücksichtigt auch alternative Zeitfenster. | Zwei im April aussäbare Kulturen nennen und je die passende Phase zeigen. Eine reine Erntezeile als Gegenbeispiel vorlegen. |
| P2, A2 | [Details](screenshots/03-pflanzendetail.png) zeigen Gefässbedarf und Standort. | Bei vorgegebenen Kandidaten die Wahl anhand eines Merkmals begründen. Festhalten, ob die Vorgabe nach A1 nötig war. |
| P2, A3 | [Folgeschritte](screenshots/15-folgeschritte.png) unterscheiden feste Termine von ungefähren Zeitfenstern. | Beim Tomatenbeispiel Juli als frühesten angezeigten Erntemonat erkennen und vom Auspflanztermin im Mai unterscheiden. |
| P2, A4–A5 | [Rechner](screenshots/06-ertragsrechner.png) und [Test zur Verdopplung](../tests/planning.test.mjs). | Bei Radieschen beide Grenzen für 20 und 40 Pflanzen nennen und die Differenz zwischen Einzelwert und Summe erklären. |
| [P1, R3](evaluation/SW14-P1.md) | [Registrierung](screenshots/08-konto.png) erklärt die Übernahme der Gastdaten. | Vor der Registrierung beschreiben, welche Daten auf einem zweiten Gerät erreichbar sein werden. |

**Konsequenz für die Reihenfolge.** A1 und A2 werden zunächst zusammen geprüft. Falls die Suche scheitert, erlauben vorgegebene Kandidaten einen zweiten, getrennt protokollierten Versuch von A2. So lässt sich ein Problem beim Filtern von einem Problem beim Vergleichen unterscheiden.

## Ergänzung zum Flächenbedarf

P1 konnte für 20 und 40 Radieschen die Ertragsspannen angeben, war aber beim Flächenbedarf unsicher ([Abschlussgespräch](evaluation/SW14-P1.md), [I8](evaluation/SW14-Issue-Map.md)). Der vereinfachte Rechner akzeptiert Fläche oder Anzahl und zeigt die Erntespanne. Der Platzbedarf für eine vorgegebene Pflanzenzahl bleibt eine offene Anforderung. In [Runde 2](evaluation/Testprotokoll-Vorlage.md) wird die Anzahl manuell geändert.
