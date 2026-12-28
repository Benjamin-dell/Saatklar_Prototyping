# 06 – Grosse Datei aufteilen

**Nur starten, wenn 01 bis 05 erledigt und committet sind.** Das ist die riskanteste Änderung im Paket.

```text
src/routes/+page.svelte hat über 1000 Zeilen und enthält alle Hauptansichten. Teile sie auf, ohne Verhalten oder Aussehen zu ändern. Zeige zuerst einen Plan mit Komponenten, Props und gemeinsamem Zustand und warte auf meine Freigabe.

Vorschlag: je eine Komponente für Übersicht, Bibliothek, Details, Saatkalender, Mein Kalender, Ertragsrechner und Terminformular. Reine Funktionen wie seasonSegments, monthRanges und formatYield nach src/lib.

Gehe eine Ansicht nach der anderen an. Nach jedem Schritt npm run check und eine kurze Browserprüfung, danach schlägst du einen Commit vor. Wenn ein Schritt nicht sauber gelingt, stoppe und melde es.

Entferne am Schluss nachweislich ungenutzten Code und ungenutzte Abhängigkeiten. Prüfe zum Beispiel @sveltejs/adapter-auto und src/lib/index.ts. Aktualisiere «Struktur & Komponenten» in README 3.4.2 und alle Codeverweise in Kap. 4.
```
