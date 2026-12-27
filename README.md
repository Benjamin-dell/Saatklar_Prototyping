# Projektdokumentation - Saatklar

## Lokal starten

Im Ordner `Saatklar_Prototyping` mit `npm run dev` starten und die URL aus dem Terminal öffnen. Der Server verwendet die bestehende private MongoDB-Konfiguration.

- **Pflanzenbibliothek → Pflanze hinzufügen** öffnet das Formular. Die Suche lässt sich mit Gemüse, Kräutern, Obst, Beeren und Früchten kombinieren. Neu angelegte Pflanzen kannst du als Gast im selben Browserprofil oder nach der Registrierung über dein Konto löschen. «Nur eigene Pflanzen» zeigt deine privaten Einträge. Ältere Pflanzen ohne Besitzerzuordnung bleiben ausgeblendet. Importierte Pflanzen sind geschützt. Bestehende Kalendertermine bleiben dabei erhalten.
- **Pflanzendetails → Saisonablauf** zeigt ungefähre Monatsfenster. Darunter eine Tätigkeit und ein konkretes Datum für den Saatkalender wählen.
- **Mein Kalender** kombiniert Jahresübersicht und konkrete Monatstermine. Einzelne Termine lassen sich bearbeiten. Über das rote × in der Pflanzenübersicht des Kalenders entfernst du sämtliche Termine dieser Pflanze aus deinem Kalender. Die Kalenderauswahl enthält nur eingeplante Pflanzen. Markiere Termine als erledigt oder öffne sie wieder. Saatklar zeigt die nächsten Schritte aus den Saisonfenstern und die konkreten Daten bereits gebuchter Folgetermine. Über **Browsertermine übernehmen** ist ein einmaliger Import der bisherigen lokalen Termine möglich. Die Browserkopie bleibt erhalten.
- Pflanzen liegen in `SaatklarDB.plants`, die Termine in `SaatklarDB.calendarEntries`. Die Ertragsplanung liegt in `SaatklarDB.yieldPlans`.
- **Anmelden → Neues Konto erstellen** findest du auf jeder Seite unten links. Wähle einen Benutzernamen und ein Passwort mit mindestens zwölf Zeichen. Bei der Registrierung werden Gasttermine, Ertragsplanung und die Verwaltung deiner Pflanzen aus diesem Browser übernommen. Eigene Pflanzen und Fotos sind privat. Die 100 Katalogpflanzen sind für alle verfügbar. Beim Anmelden in ein bestehendes Konto bleiben die Gastdaten getrennt.
- **Abmelden** erreichst du über deinen Benutzernamen. Nach 30 Tagen endet die Sitzung. Melde dich auch Monate später mit denselben Zugangsdaten an, um deine gespeicherten Daten wieder aufzurufen. Eine Passwortwiederherstellung ist derzeit nicht verfügbar.

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Saatklar |
| Verfasser/in | Benjamin Anderegg, WIN.25HS.VZBISa |
| GitHub-Repository | [Saatklar_Prototyping](https://github.com/Benjamin-dell/Saatklar_Prototyping) |
| Aktuelle App | [Saatklar auf Netlify](https://saatklar.netlify.app) |
| Getestete Version | |
| Testzugänge | Gastzugang oder selbst erstelltes Testkonto |
| Figma / Referenz-Mockup | [Saatklar in Figma](https://www.figma.com/proto/HskTMztm0GelmL4kAHky9R/Saatklar?node-id=3-55&t=rugLDNkTIpfgkwZH-1) |
| Weitere Artefakte [Optional] | Ideenfindung, Proto-Personas, Crazy-8s-Skizzen, User Journey Map und Happy Path. Siehe Kapitel 3. |

> **Zugriff:** Stellt sicher, dass alle Dozierenden auf das Repository, die App und die verlinkten Artefakte zugreifen können.

> **Testzugänge:** Verwendet eigens eingerichtete Testkonten mit unkritischen Daten. Bei einem öffentlichen Repository gebt ihr hier nur den vereinbarten Bereitstellungsweg an. Persönliche Passwörter, API-Schlüssel und andere Geheimnisse dürfen nicht im Repository stehen.

<!-- Zentrale Projektlinks ausschliesslich in der Projektübersicht pflegen. Spezifische Nachweise wie Codestellen oder Testprotokolle direkt im jeweiligen Fachkapitel verlinken. -->

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
    1. [KI-Tools](#61-ki-tools)
    2. [Vorgehen mit KI](#62-vorgehen-mit-ki)
    3. [Reflexion](#63-reflexion)
    4. [Arbeitsprotokoll und Prompts](#64-arbeitsprotokoll-und-prompts)
7. [Anhang [Optional]](#7-anhang-optional)

> **Hinweis:** Massgeblich sind die im **Unterricht** und auf **Moodle** kommunizierten Anforderungen.

<!-- Diese Vorlage ist für eine README.md im Repository gedacht. -->

<!-- WICHTIG: Reihenfolge, Nummerierung und Benennung der vorgegebenen Kapitel beibehalten. Als [Optional] gekennzeichnete Abschnitte dürfen entfallen, sofern in den Übungen nichts anderes verlangt wird. Ohne KI-Einsatz dürfen zudem die Unterkapitel 6.1–6.3 entfallen; die ausdrückliche Angabe dazu in Kap. 6 bleibt verpflichtend. Die in Kap. 4 vorgesehenen Einträge für einzelne Erweiterungen sind entsprechend zu ergänzen. -->

## 1. Ausgangslage
Kurz beschreiben, welches Problem adressiert wird und welches Ergebnis angestrebt ist. Wem nützt die Lösung, wer ist beteiligt oder betroffen?
- **Problem:** Wer auf einem kleinen Balkon, in Kübeln oder in einem kleinen Beet gärtnert, muss mit wenig Platz und mehreren Pflanzterminen planen. Hinweise zu Aussaat, Pflanzung, Pflege und Platzbedarf sind oft verstreut. Der passende Zeitpunkt und der mögliche Ertrag hängen zudem von Pflanze, Standort und Witterung ab.
- **Ziele:** Passende Pflanzen leichter finden, Anbauhinweise verständlich darstellen und die Schritte von der Vorzucht oder Direktsaat bis zur Ernte im eigenen Kalender planen. Eine grobe Ertragsspanne soll beim Planen der Fläche oder Pflanzenanzahl helfen.
- **Primäre Zielgruppe:** Hobbygärtner:innen mit einem Balkon, Pflanzgefässen, Hochbeet oder kleinen Garten. Die App richtet sich an Einsteiger:innen ebenso wie an Personen mit Gartenerfahrung und wenig Anbaufläche.
- **Weitere Stakeholder [Optional]:**


## 2. Lösungsidee
Beschreibt die Lösungsidee.
- **Kernfunktionalität:** Pflanzen in einer Bibliothek mit 100 importierten Datensätzen suchen und nach Kategorie filtern, Pflanzendetails ansehen und eigene Pflanzen ergänzen. Im Kalender konkrete Termine planen, bearbeiten und als erledigt markieren. Der Kalender zeigt die nächsten passenden Schritte aus den Saisonfenstern. Der Ertragsrechner schätzt den Ertrag nach Fläche oder Pflanzenanzahl und summiert mehrere Einträge.
- **Annahmen [Optional]:** Aus der Ideenfindung: Einsteiger:innen profitieren von gebündelten Informationen und einer klaren Abfolge der Arbeitsschritte. Eine Ertragsspanne ist für die Planung voraussichtlich verständlicher als eine einzelne präzise Zahl. Beide Annahmen bleiben in einer Nutzerevaluation zu prüfen.
- **Abgrenzung [Optional]:** Der aktuelle Prototyp arbeitet mit Richtwerten für das Schweizer Mittelland. Push-Erinnerungen und eine wetterabhängige Terminberechnung sind nicht umgesetzt.

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

### 3.1 Understand & Define
- **Zielgruppenverständnis:** Die Ideenfindung untersucht kleine Anbauflächen, saisonale Planung, Klimaeinflüsse und den Bedarf an verständlichem Pflanzenwissen. Die Proto-Persona Lara steht für eine Gartenanfängerin mit Stadtbalkon. Monika steht für eine erfahrene Hobbygärtnerin mit kleinem Gemüsebeet, die robuste Kulturen und den möglichen Ertrag einschätzen möchte.
- **Wesentliche Erkenntnisse:** Für Lara sind klare Zeitfenster und Angaben zu passenden Gefässen zentral. Für Monika sind der Vergleich von Anbauhinweisen und die Orientierung zum Ertrag wichtig. Die Konzeptrecherche zu Gesal, Fryd, Gartentakt, Agroscope und FiBL zeigt, dass Aussaatmethode, Witterung und Standort bei Anbauhinweisen eine Rolle spielen. Die Recherche ist in «Ideenfindung_Saatkalender_kleine_Gaerten.pdf» dokumentiert.

### 3.2 Sketch
- **Variantenüberblick:** Die Crazy-8s-Skizzen erkunden verschiedene Schwerpunkte: einen Aussaatkalender mit Zeitbalken, situationsbezogene Erinnerungen, Pflanzen- und Düngehinweise, eine wetterbezogene Pflanzenauswahl und einen Rechner für Fläche und Ertrag. Die ausgearbeitete Variante verbindet Kalender, filterbare Pflanzendaten und Ertragsrechner. Erinnerungen sind darin als Konzeptbestandteil vorgesehen.
- **Skizzen:** Die Crazy-8s-Skizzen und das ausgearbeitete Handkonzept stehen auf den Seiten 2 und 4 von «Abgabe_Prototyping_Saat-und-Ernteplaner_aktualisiert.pdf».

### 3.3 Decide
- **Gewählte Variante & Begründung:** Gewählt wurde ein persönlicher Saat- und Erntekalender mit Pflanzenbibliothek und Pflegehinweisen. So lassen sich Pflanzenauswahl und Zeitplanung direkt verbinden. Eine Rückmeldung zur Eignung von Balkonkästen für Kartoffeln führte zur Entscheidung, die Kübeleignung und den Gefässbedarf bei den Pflanzen sichtbar zu machen.
- **End-to-End-Ablauf:** Die SOLL-Journey führt von der Pflanzensuche über Details und Pflanzenauswahl zur persönlichen Terminplanung. Danach können Nutzende den Kalender prüfen und optional den Ertrag schätzen. Anmeldung und Push-Erinnerungen sind in der SOLL-Journey vorgesehen. Im aktuellen Prototyp beginnt die Planung direkt über «Mein Garten». Journey Map und Happy Path sind in «Abgabe_Prototyping_Saat-und-Ernteplaner_aktualisiert.pdf» dokumentiert.
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Das Mockup zeigt Gartenübersicht, Pflanzenbibliothek, Pflanzendetails und Saatkalender.

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
Beschreibt die Gestaltung und Interaktion.
> **Hinweis:** Hier wird der **Prototyp** beschrieben, nicht das **Mockup**.
- **Informationsarchitektur:** Die Hauptnavigation führt zu «Übersicht», «Saatkalender», «Pflanzenbibliothek», «Mein Kalender» und «Ertragsrechner». In der Pflanzenbibliothek öffnen Nutzende die Details oder das Formular für eine eigene Pflanze. In den Details sehen sie Saisonfenster und können direkt einen Termin planen.
- **Webseitenübersicht:** Die [Draw.io-Datei](docs/Saatklar-Webseitenuebersicht.drawio) zeigt die Hauptnavigation und die Inhalte der Ansichten. Auf dem zweiten Blatt sind konkrete Nutzungsmöglichkeiten für Pflanzenbibliothek, Saatkalender und Ertragsrechner dokumentiert.
- **User Interface Design:** «Mein Garten» zeigt Kennzahlen und offene Aufgaben. Die Bibliothek verwendet Suchfeld, Kategoriefilter und Karten mit Pflanzen-Emojis. In den Details stehen Standort, Bewässerung, Balkon-Eignung und Pflege über dem Saisonraster. Der Kalender zeigt alle geplanten Pflanzen mit Status und nächstem Schritt. Der Ertragsrechner stellt Eingaben und Schätzung nebeneinander. Auf kleinen Bildschirmen stehen die Bereiche untereinander.
- **Designentscheidungen:** Die grüne Farbwelt, klare Karten und die gemeinsame Navigation sind an das Figma-Mockup angelehnt. Saisonfenster werden als Monatsbalken gezeigt. Konkrete Termine und der Status «Offen» oder «Erledigt» erscheinen separat. Der Ertragsrechner zeigt eine Spanne, um die Schätzung verständlich zu machen.

#### 3.4.2. Umsetzung (Technik)
Fasst die technische Realisierung zusammen.
- **Technologie-Stack:** SvelteKit 3, Svelte 5, TypeScript, CSS, Vite, npm und der MongoDB-Node.js-Treiber für MongoDB Atlas.
- **Tooling:** Visual Studio Code, Git und GitHub. Für technische Prüfungen wurden `svelte-check`, der Vite-Build und isolierte Browsertests mit Testdaten eingesetzt. Der KI-Einsatz ist in Kapitel 6 beschrieben.
- **Vorgehen bei der Implementierung:** Zuerst entstanden Pflanzenübersicht und MongoDB-Katalog, danach Pflanzendetails, Kalender und Ertragsrechner. Der Kalender wurde von Browser-Speicherung auf MongoDB erweitert. Anschliessend kamen Pflanzenformular, Phasenstatus und die Übersicht der eingeplanten Pflanzen hinzu. Technische Browserprüfungen deckten unter anderem Suche, Terminplanung und Ertragsschätzung ab.
- **Struktur & Komponenten:** Die Hauptansichten liegen in [`src/routes/+page.svelte`](src/routes/+page.svelte). [`Shell.svelte`](src/lib/Shell.svelte) bündelt die Navigation, [`SeasonTable.svelte`](src/lib/SeasonTable.svelte) das Monatsraster. Das Formular zum Hinzufügen liegt unter [`src/routes/plants/new`](src/routes/plants/new). Die Phasen- und Ertragslogik liegen in [`calendar.ts`](src/lib/calendar.ts) und [`yield-estimates.ts`](src/lib/yield-estimates.ts).
- **Daten & Schnittstellen:** Der Server liest die Pflanzen aus `SaatklarDB.plants`. Die [Kalender-API](src/routes/api/calendar/+server.ts) speichert Termine und ihren Status in `SaatklarDB.calendarEntries`. Gastdaten sind über Cookies dem Browserprofil zugeordnet. Bei angemeldeten Personen ermittelt der Server das Konto über die Sitzung. Der MongoDB-Zugang wird serverseitig aus der lokalen Umgebung gelesen. Der Importdatensatz und seine Dokumentation liegen unter [`data/plants`](data/plants).
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** Die App ist direkt nutzbar. Mit einem Konto ist der Kalender geräteübergreifend verfügbar. Alte Browsertermine können ausdrücklich übernommen werden. Eigene Pflanzen lassen sich aus dem Katalog entfernen. Importierte Pflanzen sind gegen Löschen geschützt. Ertragsrichtwerte sind für den importierten Katalog hinterlegt.

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:**
- **Ziele der Prüfung:** Aus der Journey Map ergeben sich als Prüfziele eine verständliche Pflanzenauswahl für kleine Flächen, eine klare Terminplanung und eine richtig verstandene Ertragsspanne.
- **Vorgehen:**
- **Stichprobe:**
- **Aufgaben/Szenarien:** Vorgeschlagenes Testszenario: Eine geeignete Pflanze für einen Balkon finden, die Vorzucht planen, den Folgeschritt im Kalender aufrufen und für drei Pflanzen eine Ertragsschätzung erstellen.
- **Kennzahlen & Beobachtungen:**
- **Nachweise:**
- **Zusammenfassung der Resultate:**
- **Abgeleitete Verbesserungen:**

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

> **Hinweis zur Bewertung:** Nur dokumentierte Erweiterungen werden bewertet. Für nicht dokumentierte Erweiterungen oder Erweiterungen, deren Beschreibung bzw. Nachweise die folgenden Vorgaben nicht erfüllen, werden keine Punkte vergeben.

> **Verbindliche Struktur:** Jede Erweiterung muss vollständig und exakt nach dem Schema des jeweiligen Unterkapitels beschrieben werden. Alle Felder sind mit unveränderten Bezeichnungen und in der vorgegebenen Reihenfolge auszufüllen. Wiederholt das Schema für jede weitere Erweiterung und nummeriert die Einträge fortlaufend (4.1.2, 4.1.3 bzw. 4.2.2, 4.2.3). Zusätzliche Erläuterungen innerhalb der Felder sind möglich.

> **Erforderliche Nachweise:** Fügt zu jeder Erweiterung nach Möglichkeit mindestens einen aussagekräftigen Screenshot mit kurzer Erläuterung ein. Falls ein Screenshot nicht sinnvoll möglich ist, begründet dies kurz im Feld «Nachweise» und gebt einen anderen geeigneten Nachweis an. Bei Erweiterungen mit Code sind zusätzlich die relevanten Codestellen zu referenzieren, beispielsweise durch Links auf Dateien und die betreffenden Funktionen oder Zeilenbereiche.

### 4.1 Software-Erweiterungen
Hierzu gehören zusätzliche Funktionen und technische Verbesserungen am Prototyp.

#### 4.1.1 Ertragsrechner und Ertragsplanung
- **Beschreibung & Nutzen:** Der Ertragsrechner schätzt die saisonale Ernte für eine ausgewählte Pflanze. Als Eingabe dienen die Fläche oder die Pflanzenanzahl. Mehrere Schätzungen können zu einer Ertragsplanung mit Gesamtertrag zusammengestellt werden.
- **Abgrenzung zum Mindestumfang:** Im Saatklar-Konzept ist der Rechner als optionale Ergänzung zum Kernablauf der Pflanzen- und Terminplanung vorgesehen.
- **Umsetzung:** Richtwerte je Pflanze werden auf die eingegebene Anbaufläche oder Pflanzenanzahl umgerechnet. Bei Flächeneingaben verwendet Saatklar einen angenommenen Platzbedarf. Die Ertragsplanung summiert Unter- und Obergrenzen über alle hinzugefügten Einträge.
- **Nachweise:** Rechenlogik in [`yield-estimates.ts`](src/lib/yield-estimates.ts), Oberfläche in [`+page.svelte`](src/routes/+page.svelte) sowie Annahmen und Quellen in [`QUELLEN.md`](data/plants/QUELLEN.md).
- **Bezug zur Evaluation:** Nein. Die Funktion stammt aus dem Projektkonzept.

### 4.2 Weitere Erweiterungen
Hierzu gehören beispielsweise zusätzliche Methoden, Planungs- und Analyseartefakte, Verbesserungen der Projektorganisation oder Anpassungen eines KI-Agenten-Workflows.

#### 4.2.1 [Titel der Erweiterung]
- **Beschreibung & Nutzen:**
- **Abgrenzung zum Mindestumfang:**
- **Umsetzung:**
- **Nachweise:**
- **Bezug zur Evaluation:**

## 5. Projektorganisation [Optional]

> **Hinweis:** Verbesserungen der Projektorganisation, für die Erweiterungspunkte beansprucht werden, müssen nach dem Schema in Kap. 4.2 dokumentiert werden. Verweist dort bei Bedarf auf die Beschreibung in diesem Kapitel, um Wiederholungen zu vermeiden.

Beispiele:
- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). `src/routes` enthält Ansichten, Serveraktionen und APIs, `src/lib` Komponenten und Fachlogik, `data/plants` den Import und Quellenhinweise.
- **Issue-Management:**
- **Commit-Praxis:** Die Entwicklung wird mit Git versioniert.

## 6. KI-Deklaration

**Stand 27. Dezember 2026.** Die Abschnitte 6.1 bis 6.3 beschreiben die Aufgabenverteilung und die Erfahrungen mit KI.

### 6.1 KI-Tools
- **Eingesetzte Tools:** ChatGPT für Ideenfindung und Projektunterlagen sowie OpenAI Codex für Agentic Coding, technische Tests und Dokumentation. Die frühere Deklaration nennt für ChatGPT «GPT-6.1 laut PDFs». Die genaue Modellversion liess sich bei der Aufarbeitung nicht unabhängig bestätigen.
- **Zweck & Umfang:** Codex analysierte und änderte den SvelteKit-Code, ergänzte Datenbankzugriffe, Pflanzenformular, Kalender und Ertragsrechner und erstellte 100 SVG-Illustrationen programmatisch. Codex führte technische Prüfungen durch, verglich den Projektstand mit den Bewertungskriterien und formulierte Teile der README einschliesslich dieser Deklaration und des Arbeitsprotokolls.
- **Eigene Leistung (Abgrenzung):** Benjamin Anderegg stellte Konzept, Unterlagen und Designreferenzen bereit, bestimmte die Anforderungen und priorisierte Änderungen. Er beurteilte die Kalenderentwürfe und entschied sich für einen einzigen übersichtlichen Ablauf je Pflanze. Codex wählte technische Details wie die Aufteilung überlappender Monate. Die Verantwortung für fachliche Korrektheit und die Verwendung der Inhalte liegt bei Benjamin.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Benjamin beschrieb gewünschte Funktionen und gab Rückmeldungen zu Zwischenständen. Codex untersuchte die betroffenen Dateien, implementierte Änderungen direkt im Projekt und prüfte ausgewählte Abläufe. Beim Saatkalender führten mehrere Rückmeldungen zur Vereinfachung der Zeitachse.
- **Prompt-Vorgehen & Kontext:** Die Aufträge beschrieben konkrete Nutzungssituationen, etwa eine eigene Pflanze mit Bild anzulegen und ihren Ertrag später zu berechnen. Als Kontext dienten das bestehende Repository, PDF-Unterlagen und gemäss früherer Deklaration Figma, ein Konzeptvideo und Screenshots. Das Arbeitsprotokoll kennzeichnet wörtliche Auszüge und sinngemässe Zusammenfassungen.
- **Konfiguration & Werkzeuge:** Codex arbeitete im lokalen Projekt mit Dateizugriff, Terminal und Git-Historie. Für die technischen Browserprüfungen im Dezember steuerte Codex Chrome über Playwright in einem separaten Testprofil. Die temporären Testskripte und Bildschirmaufnahmen sind im geprüften Git-Stand nicht enthalten.
- **Prüfung & Überarbeitung:** Codex führte `npm run check`, `npm run build` und ausgewählte Browserabläufe aus. Ein Test zeigte, dass die Bildauswahl zuvor ausgefüllte Felder leerte. Nach einer Korrektur der Feldbindungen gelang der Speichervorgang. Die Berechnung für vier Pflanzen und für 1 m² lieferte bei identischen Annahmen jeweils 2–4,8 kg. Weitere Beispiele und Grenzen stehen im Arbeitsprotokoll.

### 6.3 Reflexion

Der Saatkalender zeigt, wie eine technisch vollständige Darstellung die Orientierung erschweren kann. Bei mehreren Tätigkeiten pro Monat wechselten die Farben so häufig, dass die einzelnen Phasen schwer zu verfolgen waren. Auf Benjamins Rückmeldung hin zeigt die Übersicht einen möglichen Ablauf. Wer eine alternative Aussaatzeit sucht, findet die vollständigen Zeitfenster in den Pflanzendetails.

Der Fehler beim Bild-Upload wurde erst beim Ausfüllen des Formulars in Chrome sichtbar. Für vergleichbare Änderungen ist es deshalb sinnvoll, auch die Kombination mehrerer Eingaben und den Zustand nach dem Neuladen zu prüfen. Die Rechentests belegen die Umrechnung der hinterlegten Werte. Die [Ertragsannahmen](data/plants/QUELLEN.md) erfordern weiterhin eine fachliche Prüfung. Wie verständlich die Oberfläche für Gartenanfängerinnen und Gartenanfänger ist, bleibt durch eine Nutzerevaluation zu klären.

### 6.4 Arbeitsprotokoll und Prompts

Das [KI-Arbeitsprotokoll](docs/KI/KI-Arbeitsprotokoll.md) enthält die Chronologie der Entwicklung, Originalprompts, Entscheidungen, Fehlerkorrekturen und Testergebnisse. Weitere KI-gestützte Arbeiten werden dort dokumentiert.

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten. Diese Angaben sind verpflichtend, auch wenn der Anhang weggelassen wird. Sie können alternativ an den betreffenden Stellen der Dokumentation oder in einer verlinkten Quellenübersicht im Repository stehen. Erforderliche Hinweise direkt im Code oder bei verwendeten Inhalten bleiben zusätzlich bestehen.

Beispiele:
- **Quellen:** Pflanzendaten und Ertragsannahmen siehe [`QUELLEN.md`](data/plants/QUELLEN.md). Die Quellen der frühen Konzeptrecherche sind in «Ideenfindung_Saatkalender_kleine_Gaerten.pdf» aufgeführt.
- **Testskript & Materialien:**
- **Rohdaten/Auswertung:**
