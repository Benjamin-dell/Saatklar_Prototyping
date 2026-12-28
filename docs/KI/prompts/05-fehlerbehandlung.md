# 05 – Verständliche Fehlerseiten

```text
Verbessere das Verhalten bei Fehlern. Bei einer unbekannten Adresse und bei Datenbankausfall erscheint heute die englische Standardseite («404 Not Found», «500 Internal Error»).

1. Ergänze eine deutsche Fehlerseite (+error.svelte) im Design der App mit Erklärung und Weg zurück zur Übersicht.
2. Fange Datenbankfehler in src/routes/+page.server.ts und src/routes/api/yield-plan/+server.ts ab und antworte mit 503 und einer verständlichen Meldung, wie in api/calendar.
3. Gib keine technischen Details oder Verbindungsdaten aus.

Prüfe 404 mit einer erfundenen Adresse. Prüfe den Ausfall lokal mit einer absichtlich falschen DB_URI nur für diesen Prozess, ohne die .env zu ändern. Danach npm run check und npm run build.
```
