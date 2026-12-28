# Saatklar – Pflanzen-Datenbasis

Enthält 100 strukturierte Pflanzen-Datensätze für `SaatklarDB.plants`: 50 Gemüse, 30 Obst-/Beerenpflanzen und 20 Kräuter. Der Export ist für Schweizer Mittelland-Freilandbedingungen gedacht. Saisonfenster sind Richtwerte, keine standortgenauen Termine.

## Felder
`slug`, `name`, `category`, `sunlight`, `watering`, `sowingIndoorMonths`, `directSowMonths`, `plantingMonths`, `plantingNote`, `harvestMonths`, `care`, `balcony`, `yieldEstimate`, `region`, `dataNote`. Monatszahlen sind 1–12. Das Importfeld `yieldEstimate` enthält keine Berechnungswerte. Für Katalogpflanzen verwendet die App die über den Slug zugeordneten [Ertragsprofile](../../src/lib/yield-estimates.ts). Eigene Pflanzen können ein separates `yieldProfile` enthalten. Die [Quellen und Annahmen](QUELLEN.md) erläutern die Grenzen der Schätzung.

## Import in dein bestehendes SvelteKit-Projekt
1. Der Datensatz und das Skript liegen in `data/plants/`.
2. Stelle sicher, dass `mongodb` installiert ist und `DB_URI` in der ignorierten lokalen `.env` steht.
3. Öffne das Terminal im Projektordner. Prüfe die Importdatei mit `node data/plants/import-plants.mjs --dry-run`. Für den Import starte `node --env-file=.env data/plants/import-plants.mjs`.
4. Das Skript verbindet sich mit `SaatklarDB.plants` und fügt fehlende Datensätze hinzu. Ein vorhandener Datensatz mit gleichem `name` (zum Beispiel Tomate) wird aktualisiert statt doppelt angelegt. Der Filter des [Importskripts](import-plants.mjs) prüft nur den Namen. Vor einem erneuten Import in eine befüllte Datenbank auch gleichnamige private Einträge prüfen, da der Filter keine Besitzerkennung berücksichtigt.

Die `.env` niemals in dieses Paket kopieren oder veröffentlichen. Vor dem Import in einer wichtigen produktiven Datenbank zuerst eine Sicherung anlegen.
