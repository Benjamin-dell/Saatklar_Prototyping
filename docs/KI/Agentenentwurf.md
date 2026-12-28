# Saatklar · Entwurf für die Arbeit mit KI-Agenten

Stand 28.12.2026. Dieser Entwurf aus dem Dokumentationspaket beschreibt einen möglichen Arbeitsablauf. Im Projekt ist er als Dokumentation abgelegt. Zum [Projektüberblick](../../README.md).

## Auftrag

Saatklar ist ein benoteter Prototyp (Einzelarbeit, ZHAW-Modul Prototyping). Zielgruppe sind Hobbygärtner:innen mit wenig Platz. Hauptworkflow: **Pflanze finden → Saisonfenster prüfen → Termin planen → im Kalender verfolgen**. Dieser Ablauf muss nach jeder Änderung funktionieren.

Bewertet werden Code, Bedienbarkeit, Vorgehen, Evaluation und Dokumentation. Eine kleine, stabile und dokumentierte Änderung ist mehr wert als eine grosse, undokumentierte.

## Regeln ohne Ausnahme

1. **Nichts erfinden.** Keine Testpersonen, Beobachtungen, Zitate, Messwerte, Quellen, Daten oder Begründungen. Offene Angaben als solche kennzeichnen.
2. **Keine Geheimnisse.** `.env` und `DB_URI` nie ausgeben, committen oder in die Dokumentation übernehmen.
3. **Datenbank schützen.** Die lokale `DB_URI` kann auf die produktive Datenbank zeigen. Vor schreibenden Tests nachfragen, nur eigene Testdaten anlegen und danach nur diese löschen. Keine Collection leeren oder löschen.
4. **Kein Commit, Push oder Deployment ohne Auftrag.** Schlage stattdessen eine Commit-Nachricht vor.
5. **KI-Einsatz deklarieren.** Nach jeder Aufgabe einen Eintrag in `docs/KI/KI-Arbeitsprotokoll.md` ergänzen (Vorlage unten).

## Befehle

| Zweck | Befehl |
|---|---|
| Installieren | `npm ci` |
| Starten | `npm run dev` (braucht `.env` mit `DB_URI`, siehe `.env.example`) |
| Kalender und Ertragsrechnung prüfen | `npm test` |
| Typen prüfen | `npm run check` |
| Produktionsbuild | `npm run build` |
| Pflanzendaten prüfen, ohne Datenbank | `node data/plants/import-plants.mjs --dry-run` |



## Technik

SvelteKit 3, Svelte 5 (Runes), TypeScript strict, Vite, MongoDB Node.js Driver, Netlify-Adapter.

**Achtung, SvelteKit 3:** Viele Beispiele im Netz gelten für Version 2. Hier gilt:

- Importe aus `src/lib` laufen über `#lib/...` **mit Dateiendung**, nicht über `$lib`.
- Private Umgebungsvariablen sind in `src/env.js` deklariert und kommen aus `$app/env/private`.
- Der Adapter ist in `vite.config.ts` konfiguriert. Eine `svelte.config.js` gibt es nicht.
- Bei Unsicherheit zuerst die Typen in `node_modules/@sveltejs/kit` lesen. Keine API raten.

| Ort | Inhalt |
|---|---|
| `src/routes/+page.svelte` | Alle Hauptansichten, umgeschaltet über `?view=` (über 1000 Zeilen, nicht weiter vergrössern) |
| `src/routes/plants/new/` | Formular und Server-Action für eigene Pflanzen |
| `src/routes/api/` | Endpunkte für Kalender, Konto, Ertragsplanung, Pflanzen, Bilder |
| `src/lib/calendar.ts` | Saisonphasen, Folgetermine, Terminvalidierung (reine Funktionen) |
| `src/lib/yield-estimates.ts` | Ertragsrichtwerte und Berechnung (reine Funktionen) |
| `src/lib/server/` | Datenbank, Konto und Sitzung, Sichtbarkeit eigener Pflanzen |
| `src/hooks.server.ts` | Liest die Sitzung und setzt `locals.account` |

**Collections in `SaatklarDB`:** `plants`, `calendarEntries`, `yieldPlans`, `accounts`, `accountSessions`, `accountAttempts`.

## Regeln für den Code

- Fachlogik gehört als reine Funktion nach `src/lib`, Datenbankzugriff nach `src/lib/server`.
- Neue Oberflächen als eigene Komponente, bevorzugt als eigene Route.
- Jeder schreibende Endpunkt prüft Eingaben, Besitzer (`owner`) und `origin`, wie in `api/calendar/+server.ts`.
- Eigene Pflanzen sind privat. Abfragen auf `plants` immer mit `visiblePlants(owner)` einschränken.
- Jede Aktion zeigt Erfolg oder Fehler sichtbar an. Endgültiges Löschen braucht eine Bestätigung.
- Bedienbar mit Tastatur und bei 375 px Breite, Formularfelder mit Label.
- Oberfläche auf Deutsch, per Du, Schweizer Schreibweise (ss statt ß).
- Keine neue Abhängigkeit ohne kurze Begründung.

## Regeln für die README

- Kapitelreihenfolge, Nummern, Titel und Feldnamen stammen aus der Modulvorlage und bleiben unverändert.
- Erweiterungen gehören in Kap. 4 mit genau diesen Feldern: **Beschreibung & Nutzen**, **Abgrenzung zum Mindestumfang**, **Umsetzung**, **Nachweise**, **Bezug zur Evaluation**.
- Nur beschreiben, was im Code nachweisbar ist. Geplantes klar als geplant kennzeichnen.
- Jeder Entscheid braucht einen Grund, jede Erweiterung einen Screenshot (`docs/screenshots/`) und einen Verweis auf Datei und Funktion.
- Kap. 3.5 stützt sich ausschliesslich auf Material in `docs/evaluation/` oder auf Benjamins Angaben. Testpersonen heissen P1, P2 usw.

## Ablauf pro Aufgabe

1. Betroffene Dateien lesen und einen kurzen Plan zeigen. Bei grösseren Änderungen auf Freigabe warten.
2. In kleinen Schritten umsetzen. Bestehendes Verhalten nur ändern, wenn es zum Auftrag gehört.
3. Prüfen und das tatsächliche Ergebnis nennen, auch Fehlschläge und nicht Geprüftes.
4. README und Protokoll nachführen, Commit-Nachricht vorschlagen.

**Fertig heisst:** `npm run check` und `npm run build` ohne Fehler, Hauptworkflow im Browser bei 1280 und 375 px geprüft, README aktuell, Protokoll ergänzt.

**Commits:** ein Thema pro Commit, Format `feat|fix|docs|refactor|test|chore: was und warum`, mit Issue-Nummer, falls vorhanden. Beispiel: `fix: Zurück-Taste wechselt zwischen Ansichten (#4)`.

**Vorlage für das Arbeitsprotokoll:**

```md
## 6.4.x Datum – Titel
**Werkzeug:** Name und Modell, soweit bekannt
**Originalprompt von Benjamin:** > …
**Umsetzung:** Was hat die KI geändert, was hat Benjamin entschieden oder korrigiert?
**Prüfung:** Was wurde wie geprüft, mit welchem Ergebnis?
**Grenzen:** Was ist offen oder ungeprüft?
```

## Stand am 28. Dezember 2026

Die Hauptansichten erzeugen Verlaufseinträge. Pflanzendetails nutzen `?view=detail&plant=…`. Beim Löschen zwischen einem Termin und sämtlichen Terminen einer Pflanze unterscheiden. Die deutsche Fehlerseite und der Ertragsplan behandeln Datenbankausfälle. Zu den geprüften Fällen siehe [Prüfprotokoll](KI-Arbeitsprotokoll.md#6412-technische-prüfung-am-28122026).

## Offene Punkte

- Eigene Pflanzen lassen sich anlegen und löschen. Eine Bearbeitungsfunktion fehlt.
- Der Monatsfilter im Saatkalender umfasst mehrere Phasen. Die gezielte Suche nach Aussaat bleibt offen.
- Die Wirkung der Überarbeitung aus dem Dezember wurde noch nicht mit Testpersonen überprüft. Siehe [Evaluation](../../README.md#35-validate).
