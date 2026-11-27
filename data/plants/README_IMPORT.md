# Saatklar – Pflanzen-Datenbasis

Enthält 100 strukturierte Pflanzen-Datensätze für `SaatklarDB.plants`: 50 Gemüse, 30 Obst-/Beerenpflanzen und 20 Kräuter. Der Export ist für Schweizer Mittelland-Freilandbedingungen gedacht. Saisonfenster sind Richtwerte, keine standortgenauen Termine.

## Felder
`slug`, `name`, `category`, `sunlight`, `watering`, `sowingIndoorMonths`, `directSowMonths`, `plantingMonths`, `plantingNote`, `harvestMonths`, `care`, `balcony`, `yieldEstimate`, `region`, `dataNote`. Monatszahlen sind 1–12. Ertragswerte sind bewusst `null`, bis sie für einzelne Pflanzen und Einheiten zuverlässig ergänzt sind.

## Import in dein bestehendes SvelteKit-Projekt
1. Der Datensatz und das Skript liegen in `data/plants/`.
2. Stelle sicher, dass `mongodb` installiert ist und `DB_URI` in der ignorierten lokalen `.env` steht.
3. Öffne das Terminal im Projektordner. Prüfe die Importdatei mit `node data/plants/import-plants.mjs --dry-run`. Für den Import starte `node --env-file=.env data/plants/import-plants.mjs`.
4. Das Skript verbindet sich mit `SaatklarDB.plants` und fügt fehlende Datensätze hinzu. Ein vorhandener Datensatz mit gleichem `name` (zum Beispiel Tomate) wird aktualisiert statt doppelt angelegt. Es löscht keine anderen Dokumente.

Die `.env` niemals in dieses Paket kopieren oder veröffentlichen. Vor dem Import in einer wichtigen produktiven Datenbank zuerst eine Sicherung anlegen.
