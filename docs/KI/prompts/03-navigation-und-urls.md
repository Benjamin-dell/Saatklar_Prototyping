# 03 – Zurück-Taste und eigene URL für Pflanzen

```text
Behebe zwei Navigationsprobleme in src/routes/+page.svelte. Zeige mir zuerst einen kurzen Plan.

Problem 1, reproduzieren: Startseite öffnen, auf Saatkalender, dann auf Pflanzenbibliothek klicken, dann die Zurück-Taste des Browsers drücken.
Ist: Die App wird verlassen. Ursache ist vermutlich goto(..., { replace: true }) in navigate().
Soll: Der Saatkalender erscheint. Vorwärts funktioniert ebenfalls.

Problem 2, reproduzieren: Pflanzenbibliothek öffnen, Tomate öffnen, Seite neu laden.
Ist: Die Bibliothek erscheint.
Soll: Die Pflanze hat eine eigene URL und bleibt nach dem Neuladen, beim Teilen des Links und mit der Zurück-Taste erreichbar. Eine unbekannte oder fremde private Pflanze zeigt eine verständliche Meldung.

Bevorzuge die kleinste saubere Lösung. Prüfe die goto-Optionen in den Typen der installierten SvelteKit-Version. Fokus auf der Überschrift, Meldungen und der Ablauf «Termin bearbeiten» müssen weiter funktionieren.

Prüfe danach beide Szenarien im Browser bei 1280 und 375 px, dazu npm run check und npm run build. Aktualisiere «Bekannte Grenzen» in README 3.4.2, die Schwachstellen in AGENTS.md und das Protokoll.
```
