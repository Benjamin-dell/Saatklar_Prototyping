# Quellen und Einordnung

Die Monatsfenster wurden als anfängliche Richtwerte für das Schweizer Mittelland aus Schweizer Saatkalendern abgeleitet. Die Kalender selbst bezeichnen ihre Angaben als ungefähre Angaben; sie unterscheiden Vorkultur, Direktsaat und Ernte. Für Obstgehölze und Beeren sind die Erntefenster allgemeine Niedrigland-Richtwerte und hängen besonders von Sorte und Lage ab.

- LANDI, Aussaatkalender Gemüse & Salat: https://www.landi.ch/media/353dbfeb-d9c1-4e97-a9c2-7ea702933679/3m1-AQ/Bilder/Laden/Aktuell/Themen/Monatliche%20Gartenarbeit/Aussaatkalender_Gemuese_Salat.pdf
- LANDI, Aussaatkalender Kräuter: https://www.landi.ch/media/f52dd1e6-4f5c-4a47-9135-f76632e74bee/busgFA/Bilder/Laden/Aktuell/Themen/Monatliche%20Gartenarbeit/Aussaatkalender_Kraeuter.pdf
- LANDI/UFA, Saatkalender Gemüse und Kräuter 2026: https://www.landi.ch/media/ba5241f1-08a8-4345-8f42-d0f382641b88/fF43QA/PDF/Laden/Aktuell/Themenprospekte/Samenkatalog_UFA_2026_DE.pdf
- Schweizer Pflanzkalender Mittelland/Ostschweiz, zur Einordnung von Höhenlage und regionalen Zeitverschiebungen: https://www.subgrow.ch/wissen/pflanzkalender

## Wichtig für die Weiterentwicklung
Die Datensätze sind eine Startbasis für Prototyp und Import, keine vollständig geprüfte gärtnerische Fachredaktion. `yieldEstimate.value` bleibt absichtlich leer: Ertrag hängt stark von Sorte, Topf/Fläche, Standort und Kulturführung ab. Vor Veröffentlichung sollten konkrete Pflege- und Ertragswerte pflanzenweise geprüft und Quellen ergänzt werden.

## Automatische Ertragsschätzung in Saatklar

Die Rechnerwerte in `src/lib/yield-estimates.ts` sind gerundete Planungsannahmen. Für ähnliche Kulturen ohne Einzelwerte werden gemeinsame Spannen angesetzt. Die verlinkten Hausgarten- und Anbautabellen dienen zur Einordnung der Grössenordnungen. Die Spannen sind keine direkt übernommenen Messwerte und wurden für die Schweiz bisher nicht pflanzenweise validiert.

- [University of California, Approximate Yields](https://www.ucanr.edu/program/uc-master-gardener-program/approximate-yields)
- [University of Minnesota, Crop and field planning tools](https://extension.umn.edu/vegetable-growing-guides-farmers/crop-and-field-planning-tools-vegetable-farmers)
- [University of Missouri, Fruit Cultivars for Home Plantings](https://extension.missouri.edu/publications/g6005)

Der Rechner multipliziert den Ertrag pro Pflanze mit der Anzahl Pflanzen. Bei einer Flächeneingabe rechnet er mit einem angenommenen Platzbedarf pro Pflanze. Bei Bäumen und Sträuchern sind Sorte, Unterlage, Alter und Platz besonders relevant.
