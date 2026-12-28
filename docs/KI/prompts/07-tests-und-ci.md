# 07 – Automatisierte Tests und Prüfung auf GitHub

```text
Ergänze eine kleine, sinnvolle Testabdeckung und eine automatische Prüfung.

1. Richte Vitest ein, passend zur installierten Vite-Version. Teste nur reine Funktionen: followingWindows, calendarProgress und validAppointment in src/lib/calendar.ts sowie estimateYield in src/lib/yield-estimates.ts.
   Wichtige Fälle: Jahreswechsel, ungültiges Datum (2027-02-30), überschneidende Phasen, abgeschlossene Ernte, Fläche gegen Anzahl, 0, negative und nicht ganzzahlige Mengen.
2. Ergänze npm test und einen GitHub-Actions-Workflow, der bei jedem Push npm ci, npm run check, npm test und npm run build ausführt. Keine echte DB_URI verwenden, nur einen Platzhalter, falls der Build einen braucht.
3. Findet ein Test einen Fehler im Code, passe nicht den Test an, sondern zeige mir den Fehler.
4. Dokumentiere das als Erweiterung in README Kap. 4.2 mit Nutzen, Abgrenzung und Screenshot des erfolgreichen Laufs, sobald er vorliegt. Aktualisiere die Befehle in AGENTS.md.
```
