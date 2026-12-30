# Projektdokumentation - Saatklar

Saatklar hilft bei drei Fragen im kleinen Garten. Was kann ich jetzt anbauen? Wann ist der nächste Schritt fällig? Wie viel könnte ich ernten?

**Stand 30. Dezember 2026.** Die [Nutzerevaluation](#35-validate) fand am 16. Dezember mit zwei Personen am Stand vom 30. November statt. Die [aktuellen Aufnahmen](docs/screenshots) zeigen die überarbeitete App. Die [technische Abschlussprüfung](docs/Pruefbericht.md#abschlussprüfung-am-30-dezember-2026) umfasst die lokale Testdatenbank, die Live-App und das Archiv.

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Saatklar |
| Verfasser/in | Benjamin Anderegg, WIN.25HS.VZBISa |
| GitHub-Repository | [Saatklar_Prototyping](https://github.com/Benjamin-dell/Saatklar_Prototyping) |
| Aktuelle App | [Saatklar auf Netlify](https://saatklar.netlify.app) |
| Getestete Version | [Rekonstruktion öffnen](https://saatklar.netlify.app/review-717a0247/) · Onsite-Review vom 16.12.2026 (SW 14) · [Commit `717a0247`](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/717a0247c9d9bbf80ab3f85d061166aafc902db7) · [Screenshots des Teststands](docs/evaluation/version-2026-11-30) |
| Testzugänge | Nicht erforderlich. Gastzugang oder selbst erstelltes Testkonto. |
| Figma / Referenz-Mockup | [Saatklar in Figma](https://www.figma.com/proto/HskTMztm0GelmL4kAHky9R/Saatklar?node-id=3-55&t=rugLDNkTIpfgkwZH-1) |
| Weitere Artefakte [Optional] | [Ideenfindung](docs/artefakte/Ideenfindung_Saatkalender_kleine_Gaerten.pdf) · [Konzept mit Crazy 8s und Journey Map](docs/artefakte/Abgabe_Prototyping_Saat-und-Ernteplaner_aktualisiert.pdf) · [Webseitenübersicht](docs/Saatklar-Webseitenuebersicht.drawio) · [User Stories](docs/Anforderungen.md) · [Testplan](docs/evaluation/Saatklar_Testplan_v3.pdf) |

[Nachweise zu den neun Bewertungskriterien](docs/Bewertungsnachweise.md) · [Prüfbericht](docs/Pruefbericht.md) · [Videoablauf und Abgabe](docs/Abgabe.md)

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
7. [Anhang [Optional]](#7-anhang-optional)

[Einrichtung, Bedienung und technische Prüfungen](#7-anhang-optional)

## 1. Ausgangslage
- **Problem:** Wer auf einem kleinen Balkon, in Kübeln oder in einem kleinen Beet gärtnert, muss mit wenig Platz und mehreren Pflanzterminen planen. Hinweise zu Aussaat, Pflanzung, Pflege und Platzbedarf sind oft verstreut. Der passende Zeitpunkt und der mögliche Ertrag hängen zudem von Pflanze, Standort und Witterung ab.
- **Ziele:** Passende Pflanzen leichter finden, Anbauhinweise verständlich darstellen und die Schritte von der Vorzucht oder Direktsaat bis zur Ernte im eigenen Kalender planen. Eine grobe Ertragsspanne soll beim Planen der Fläche oder Pflanzenanzahl helfen.
- **Primäre Zielgruppe:** Hobbygärtner:innen mit einem Balkon, Pflanzgefässen, Hochbeet oder kleinen Garten. Die App richtet sich an Einsteiger:innen ebenso wie an Personen mit Gartenerfahrung und wenig Anbaufläche.


## 2. Lösungsidee
- **Kernfunktionalität:** Pflanzen in einer Bibliothek mit 100 importierten Datensätzen suchen und nach Kategorie filtern, Pflanzendetails ansehen und eigene Pflanzen anlegen und bearbeiten. Im Saatkalender die Saisonfenster mehrerer Kulturen vergleichen. In «Mein Kalender» konkrete Termine planen, bearbeiten, abschliessen, wieder öffnen oder einzeln löschen. Der Kalender zeigt die nächsten passenden Schritte aus den Saisonfenstern. Der Ertragsrechner schätzt den Ertrag nach Fläche oder Pflanzenanzahl und summiert mehrere Einträge.
- **Annahmen [Optional]:** Aus der Ideenfindung: Einsteiger:innen profitieren von gebündelten Informationen und einer klaren Abfolge der Arbeitsschritte. Eine Ertragsspanne ist für die Planung voraussichtlich verständlicher als eine einzelne präzise Zahl. Die Rückmeldungen in Kapitel 3.5 geben erste Hinweise zur Orientierung. Ein direkter Vergleich zwischen Spanne und Einzelwert steht aus.
- **Abgrenzung [Optional]:** Der aktuelle Prototyp arbeitet mit Richtwerten für das Schweizer Mittelland. Push-Erinnerungen und eine wetterabhängige Terminberechnung sind nicht umgesetzt.

## 3. Vorgehen & Artefakte
Das Projekt folgt den fünf Phasen aus der Aufgabenstellung. Die Methoden je Phase:

```mermaid
flowchart LR
  U["Understand & Define<br/>Ideenfindung, Proto-Personas"] --> S["Sketch<br/>Crazy 8s, Handkonzept"]
  S --> D["Decide<br/>Journey Map, Happy Path, Figma"]
  D --> P["Prototype<br/>SvelteKit, MongoDB, Netlify"]
  P --> V["Validate<br/>Usability-Test"]
  V -. Verbesserungen .-> P
```

### 3.1 Understand & Define
- **Zielgruppenverständnis:** Die Ideenfindung untersucht kleine Anbauflächen, saisonale Planung, Klimaeinflüsse und den Bedarf an verständlichem Pflanzenwissen. Die Proto-Persona Lara steht für eine Gartenanfängerin mit Stadtbalkon. Monika steht für eine erfahrene Hobbygärtnerin mit kleinem Gemüsebeet, die robuste Kulturen und den möglichen Ertrag einschätzen möchte.
- **Wesentliche Erkenntnisse:** Für Lara sind klare Zeitfenster und Angaben zu passenden Gefässen zentral. Für Monika sind der Vergleich von Anbauhinweisen und die Orientierung zum Ertrag wichtig. Die Konzeptrecherche zu Gesal, Fryd, Gartentakt, Agroscope und FiBL zeigt, dass Aussaatmethode, Witterung und Standort bei Anbauhinweisen eine Rolle spielen. Die Recherche ist in «Ideenfindung_Saatkalender_kleine_Gaerten.pdf» dokumentiert.
- **Artefakte:** [Ideenfindung mit den drei Leitfragen auf Seite 2](docs/artefakte/Ideenfindung_Saatkalender_kleine_Gaerten.pdf). Wie können Hobbygärtnerinnen und Hobbygärtner auf kleiner Fläche Aussaat, Pflanzung und Ernte planen? Welche Informationen helfen bei der Kulturwahl? Wie lässt sich eine realistische Ertragsspanne für die verfügbare Fläche darstellen?

Die [Konzeptdokumentation im Original](docs/artefakte/Abgabe_Prototyping_Saat-und-Ernteplaner_aktualisiert.pdf) enthält sechs Seiten. Die Proto-Personas auf Seite 1 beschreiben angenommene Bedürfnisse. Die beiden Personen im [Onsite-Review](#35-validate) sind davon unabhängig.

![Lara plant auf einem Stadtbalkon, Monika bewirtschaftet ein kleines Gemüsebeet](docs/artefakte/01-personas.png)

### 3.2 Sketch

- **Variantenüberblick:** Die Crazy-8s-Übung führten wir gemeinsam im Unterricht durch. Für die acht Skizzen hatten wir nur wenig Zeit. Die Skizzen zeigen verschiedene Einstiege in die Gartenplanung. Der Kalender beginnt mit der Frage, wann eine Tätigkeit ansteht. Die Pflanzeninformation beginnt mit der Kultur und ihren Bedürfnissen. Der Ertragsrechner geht von einer verfügbaren Fläche aus. Weitere Entwürfe zeigen Erinnerungen, Wetterbezug und Düngehinweise.

- **Skizzen:** Die acht Entwürfe auf Seite 2 zeigen die unterschiedlichen Einstiege.

![Originalskizzen der Crazy-8s-Übung mit acht Ideen für Saatklar](docs/artefakte/02-crazy-8s.png)

### 3.3 Decide

- **Gewählte Variante & Begründung:** Die Varianten lassen sich anhand dreier Fragen vergleichen. Kann Lara die Eignung für ihren Balkon einschätzen? Kann Monika mehrere Kulturen zeitlich vergleichen? Lässt sich die Entscheidung in eine konkrete Aufgabe übertragen? Die Pflanzenkarte beantwortet die erste Frage, der Zeitstrahl die zweite. Der persönliche Kalender ergänzt beide um den verbindlichen Termin. Diese Zuordnung rekonstruiert die Entscheidung anhand der Skizzen und der Journey. Eine Abstimmung ist nicht dokumentiert.

Die Wahl fiel auf einen persönlichen Saatkalender mit Pflanzenübersicht, Pflegehinweisen und Erinnerungen. So können Hobbygärtnerinnen und Hobbygärtner zuerst die Eignung einer Pflanze für ihre Fläche prüfen und anschliessend Aussaat und Pflege planen. Die Ertragsschätzung ergänzt diesen Ablauf optional.

**Einfluss des Feedbacks.** In der Ideenbesprechung kam der Einwand «Es ist schwierig, Kartoffeln in Balkonkästchen zu pflanzen.» Die Grundidee blieb bestehen. Hinzu kam die Anforderung, das passende Gefäss anzugeben. Für Kartoffeln hinterlegt der [Pflanzenkatalog](data/plants/Saatklar_Pflanzen_100.json) einen Mindestwert von 30 Litern. Die Funktion `balconyHint` in der [Pflanzenansicht](src/routes/+page.svelte) zeigt dafür «Kübel ab 30 l» an.

[Entscheidungsreflexion im Original ansehen](docs/artefakte/03-feedback.png)

**Ausgearbeitete Skizze · Seite 4.** Die Handzeichnung verbindet die Zeitbalken des Kalenders mit filterbaren Pflanzeninformationen, dem Ertragsrechner und persönlichen Erinnerungen.

![Handkonzept mit Aussaatkalender, Pflanzendaten, Ertragsrechner und Erinnerungen](docs/artefakte/04-handkonzept.png)

- **End-to-End-Ablauf:** Die vier Phasen zeigen mögliche Hürden vom Einstieg bis zur Ernteplanung. Die Journey nennt etwa das Risiko, dass nach der Auswahl unklar bleibt, ob eine Pflanze übernommen wurde. Im Prototyp ist der gespeicherte Termin im persönlichen Kalender sichtbar.

![SOLL-Journey mit Zielen, Aktionen, Kontaktpunkten, Gefühlen, Risiken und Lösungsideen](docs/artefakte/05-journey.png)

**Happy Path · Seite 6.** Der ursprüngliche Ablauf beginnt mit der Registrierung und endet mit einer Push-Erinnerung. Heute kann die Planung direkt als Gast beginnen. Die Übersicht zeigt anstehende Aufgaben in der App. Push-Mitteilungen und ein persönliches Standortprofil sind weiterhin Konzeptideen.

![Sieben Schritte des ursprünglichen Happy Paths mit handgezeichneter Vorlage](docs/artefakte/06-happy-path.png)

**Umgesetzter Hauptablauf**

  ```mermaid
  flowchart LR
    A[Pflanze finden] --> B[Details und Saisonfenster prüfen] --> C[Tätigkeit und Datum wählen] --> E[Termin im Kalender] --> F[Als erledigt markieren] --> G[Nächster Schritt wird vorgeschlagen]
    G -.-> C
  ```
- **Mockup:** Ich habe die Workflows eigenständig erarbeitet und das Mockup in Figma selbst gestaltet. Für beide Schritte habe ich keine KI eingesetzt. Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Am 28. Dezember 2026 liess sich der Figma-Prototyp in Chrome ohne Anmeldung öffnen. «Pflanzen entdecken» führte von der Übersicht zur Pflanzenbibliothek. Über «Kalender» in der Seitenleiste liess sich anschliessend der Kalender öffnen. Eine separate Detailansicht konnte ich bei der Prüfung der Pflanzenkarten nicht bestätigen.

| [Übersicht im Mockup](docs/mockup/01-uebersicht.png) | [Kalender im Mockup](docs/mockup/03-kalender.png) |
|---|---|
| ![Gartenplan mit Einstieg in die Pflanzensuche](docs/mockup/01-uebersicht.png) | ![Monat, Aufgabe und Einstieg in die Ertragsplanung](docs/mockup/03-kalender.png) |
| Die wichtigste Aktion führt direkt zur Pflanzenwahl. | Die Kalenderansicht verbindet Termine, Pflanzenauswahl und Ertragsplanung. |

**Vom Entwurf zur App.** Die Seitenleiste und die Aufteilung in Karten sind erhalten geblieben. In der App öffnet «Details ansehen» eine eigene Ansicht mit Standort, Kübelgrösse und Saisonfenstern. Damit lässt sich die Eignung einer Kultur vor dem Eintragen beurteilen.

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:** Die Hauptnavigation führt zu «Übersicht», «Saatkalender», «Pflanzenbibliothek», «Mein Kalender» und «Ertragsrechner». In der Pflanzenbibliothek öffnen Nutzende die Details oder das Formular für eine eigene Pflanze. In den Details sehen sie Saisonfenster und können direkt einen Termin planen.
- **Webseitenübersicht:** Die [Draw.io-Datei](docs/Saatklar-Webseitenuebersicht.drawio) zeigt die Hauptnavigation und die Inhalte der Ansichten. Auf dem zweiten Blatt sind konkrete Nutzungsmöglichkeiten für Pflanzenbibliothek, Saatkalender und Ertragsrechner dokumentiert.
- **User Interface Design:** «Mein Garten» zeigt Kennzahlen und offene Aufgaben. Die Bibliothek verwendet Suchfeld, Kategoriefilter und Karten mit individuellen Illustrationen oder eigenen Fotos. Fehlt ein Bild, zeigt die Karte ein Symbol. In den Details stehen Standort, Bewässerung, Balkon-Eignung und Pflege über dem Saisonraster. Der Kalender zeigt alle geplanten Pflanzen mit Status und nächstem Schritt. Der Ertragsrechner stellt Eingaben und Schätzung nebeneinander. Auf kleinen Bildschirmen stehen die Bereiche untereinander.

  Die folgenden Aufnahmen entstanden am 28. Dezember 2026 in Chrome mit dem Projektkatalog und simulierten Gastdaten. Für das April-Szenario aus dem Testplan zeigt die App den 12. April 2027. Die Desktopansichten sind 1440 Pixel breit, die mobilen Ansichten 375 Pixel.

  **Übersicht «Mein Garten».** Kennzahlen, nächste Aufgaben und saisonale Vorschläge. Aufgaben lassen sich direkt als erledigt markieren.

  ![Übersicht «Mein Garten»](docs/screenshots/01-uebersicht.png)

  **Pflanzenbibliothek.** Suche und Kategoriefilter über 100 Katalogpflanzen. Die Karten zeigen Standort, Bewässerung und Kübelgrösse.

  ![Pflanzenbibliothek](docs/screenshots/02-pflanzenbibliothek.png)

  **Pflanzendetails.** Anbauangaben, Saisonfenster je Phase und Terminplanung auf einer Seite.

  ![Pflanzendetails](docs/screenshots/03-pflanzendetail.png)

  **Saatkalender.** Suchfeld und vier gleich hohe Auswahlfelder stehen über der Direktsaat im April für Gemüse. Der Pflanzenname öffnet die Details. Ein Balken startet die Terminplanung für die entsprechende Tätigkeit.

  ![Saatkalender](docs/screenshots/04-saatkalender.png)

  **Mein Kalender.** Bei aktivem Pflanzenfilter übernimmt «Termin hinzufügen» die gewählte Kultur. Für Radieschen im April schlägt die App [Direktsaat](docs/screenshots/23-terminvorschlag.png) vor. In der [mobilen Ansicht](docs/screenshots/24-mobil-termin.png) stehen Tätigkeit und Datum untereinander.

  Die drei Apriltermine lassen sich einzeln bearbeiten, abschliessen oder löschen.

  ![Mein Kalender](docs/screenshots/05-mein-kalender.png)

  **Ertragsrechner.** Direkt unter «Geschätzte Ernte» steht die Spanne von 300–700 g für 20 Radieschen. Die Zeile darunter nennt Saison und Pflanze.

  ![Ertragsrechner](docs/screenshots/06-ertragsrechner.png)

  **Pflanze hinzufügen.** Im breiten Formular stehen Vorzucht, Direktsaat, Auspflanzen und Ernte in einer Zeile. Bei [375 Pixeln](docs/screenshots/22-mobil-saison.png) stehen die vier Monatsgruppen untereinander.

  ![Pflanze hinzufügen](docs/screenshots/07-pflanze-hinzufuegen.png)

  **Konto erstellen.** Der Dialog erklärt, welche Gastdaten übernommen werden.

  ![Konto erstellen](docs/screenshots/08-konto.png)

  **Mobile Ansicht in Chrome (375 px).** Navigation und Inhalte stehen untereinander.

  <img src="docs/screenshots/09-mobil-uebersicht.png" alt="Übersicht auf dem Smartphone" width="260"> <img src="docs/screenshots/10-mobil-kalender.png" alt="Kalender auf dem Smartphone" width="260">

- **Designentscheidungen:** Die grüne Farbwelt, klare Karten und die gemeinsame Navigation sind an das Figma-Mockup angelehnt. Saisonfenster werden als Monatsbalken gezeigt. Konkrete Termine und der Status «Offen» oder «Erledigt» erscheinen separat. Der Ertragsrechner zeigt eine Spanne, um die Schätzung verständlich zu machen.
- **Abweichungen vom Mockup:** Das Mockup hat drei Menüpunkte (Übersicht, Pflanzen, Kalender), der Prototyp fünf. Der Saatkalender mit allgemeinen Saisonzeiten und «Mein Kalender» mit persönlichen Terminen sind getrennt, der Ertragsrechner ist ein eigener Bereich. Damit können Nutzende das allgemeine Saisonfenster einer Kultur nachschlagen, ohne dafür einen persönlichen Termin anzulegen.

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3, Svelte 5, TypeScript, CSS, Vite, npm der MongoDB-Node.js-Treiber für MongoDB Atlas, jpeg-js zur Bildverarbeitung und der Netlify-Adapter. Die [Paketliste](package.json) nennt die verwendeten Bibliotheken.
- **Tooling:** Visual Studio Code, Git und GitHub. Für technische Prüfungen wurden `svelte-check`, der Vite-Build und isolierte Browsertests mit Testdaten eingesetzt. Der KI-Einsatz ist in Kapitel 6 beschrieben.
- **Vorgehen bei der Implementierung:** Zuerst entstanden Pflanzenübersicht und MongoDB-Katalog, danach Pflanzendetails, Kalender und Ertragsrechner. Der Kalender wurde von Browser-Speicherung auf MongoDB erweitert. Anschliessend kamen Pflanzenformular, Phasenstatus und die Übersicht der eingeplanten Pflanzen hinzu. Benjamin bestimmte die Abläufe und prüfte Zwischenstände. Codex setzte Änderungen um und testete sie lokal. So führte Benjamins Rückmeldung zum Ertragsvergleich zu einer einzelnen Ergebniskarte. Der [Browsertest](tests/browser.cjs) prüft die Einzelschätzung und die gespeicherte Position. Die Aufgabenverteilung ist in [Kapitel 6](#6-ki-deklaration) dokumentiert.
- **Struktur & Komponenten:** Die Hauptansichten liegen in [`src/routes/+page.svelte`](src/routes/+page.svelte). [`Shell.svelte`](src/lib/Shell.svelte) bündelt die Navigation, [`SeasonTable.svelte`](src/lib/SeasonTable.svelte) das Monatsraster. [SowingTable](src/lib/SowingTable.svelte) stellt die Jahresansicht dar. Das gemeinsame Formular zum Hinzufügen und Bearbeiten liegt unter [`src/routes/plants/new`](src/routes/plants/new). Die Phasen- und Ertragslogik liegen in [`calendar.ts`](src/lib/calendar.ts) und [`yield-estimates.ts`](src/lib/yield-estimates.ts).
- **Daten & Schnittstellen:** Der Server liest die Pflanzen aus `SaatklarDB.plants`. Die [Kalender-API](src/routes/api/calendar/+server.ts) speichert Termine und ihren Status in `SaatklarDB.calendarEntries`. Gastdaten sind über Cookies dem Browserprofil zugeordnet. Bei angemeldeten Personen ermittelt der Server das Konto über die Sitzung. Der MongoDB-Zugang wird serverseitig aus der lokalen Umgebung gelesen. Der Importdatensatz und seine Dokumentation liegen unter [`data/plants`](data/plants).

  ```mermaid
  erDiagram
    accounts ||--o{ accountSessions : "owner"
    accounts |o--o{ calendarEntries : "owner"
    accounts |o--o| yieldPlans : "owner"
    accounts |o--o{ plants : "createdBy (nur eigene Pflanzen)"
    plants |o--o{ calendarEntries : "plantId"
    plants {
      id _id
      string name
      string slug "nur Katalogpflanzen"
      string createdBy "nur eigene Pflanzen"
      array harvestMonths "ebenso Vorzucht, Direktsaat, Auspflanzen"
      object yieldProfile "optional"
    }
    calendarEntries {
      string _id
      string owner
      string plantId
      string date
      string activity
      boolean completed
    }
    yieldPlans {
      string _id "entspricht owner"
      array lines
    }
  ```

  Gastdaten liegen in MongoDB. Eine zufällige Kennung im Cookie ordnet sie dem Browserprofil zu. Ohne dieses Cookie fehlt der Zugriff auf die bisherigen Gastdaten. Ein Termin kann nach dem Löschen der eigenen Pflanze erhalten bleiben. `accountAttempts` begrenzt zusätzlich die Zahl der Anmeldeversuche.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** Die App ist direkt nutzbar. Mit einem Konto ist der Kalender geräteübergreifend verfügbar. Alte Browsertermine können ausdrücklich übernommen werden. Eigene Pflanzen lassen sich aus dem Katalog entfernen. Importierte Pflanzen sind gegen Löschen geschützt. Ertragsrichtwerte sind für den importierten Katalog hinterlegt.
- **Navigation und Korrekturen:** Jede Pflanze erhält eine Adresse mit `view=detail&plant=…`. Private Einträge bleiben auf das berechtigte Profil beschränkt. Die Browserhistorie enthält die Hauptansichten. «Löschen» in der Terminliste entfernt nach Bestätigung nur den ausgewählten Termin.
- **Bekannte Grenzen:** Die Detailadresse speichert keinen offenen Bearbeitungsentwurf. Bereits gespeicherte Ertragspositionen halten die damalige Schätzung fest. Neue Richtwerte einer eigenen Pflanze gelten für künftige Berechnungen.

### 3.5 Validate

- **Getestete Version:** [Commit 717a0247 vom 30. November 2026](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/717a0247c9d9bbf80ab3f85d061166aafc902db7). Die [Screenshots](docs/evaluation/version-2026-11-30) wurden nachträglich aus diesem Stand erstellt. Die [separat aufrufbare Rekonstruktion](https://saatklar.netlify.app/review-717a0247/) zeigt die damalige Oberfläche mit dem Katalog und der Fachlogik aus dem Commit. Der grüne Hinweis kennzeichnet die Archivfassung. Kalender und eigene Pflanzen bleiben im jeweiligen Tab. Die ursprüngliche MongoDB und die damalige Deployment-Adresse sind darin nicht enthalten. [Technische Abgrenzung und Prüfweg](docs/Pruefbericht.md#rekonstruktion-des-review-stands).
- **Ziele der Prüfung:** Können Einsteiger selbstständig eine Kultur auswählen (F1), den frühesten Erntemonat finden (F2) und den Ertrag bei doppelter Anbaumenge einschätzen (F3)?
- **Vorgehen:** Am 16. Dezember 2026 (SW 14) moderierte ich das Review vor Ort. Ich bat beide Teilnehmer, während der Bedienung laut zu denken, und hielt ihre Eindrücke fest.
- **Stichprobe:** Zwei Mitstudenten. P1 beantwortete alle fünf Aufgaben und die drei Abschlussfragen und gab sechs weitere Rückmeldungen. Die Gartenerfahrung von P1 ist unbekannt. P2 bezeichnete sich als Laie und beantwortete alle fünf Aufgaben samt Nachfragen.
- **Aufgaben/Szenarien:** Anfang April steht ein kleines Beet im Gemeinschaftsgarten für den ersten Gemüseanbau zur Verfügung. Die fünf Aufgaben folgen Seite 2 des [Testplans](docs/evaluation/Saatklar_Testplan_v3.pdf).

| ID | Aufgabe | Fragestellung |
|---|---|---|
| A1 | Am Wochenende möchtest du Saatgut kaufen. Welche zwei Gemüsesorten könntest du laut Saatklar im April aussäen? | F1 · Wie gelingt die Gemüsewahl? |
| A2 | Dein Beet reicht nur für eine Sorte. Welche der beiden passt besser zu deinem Beet und warum? | F1 · Welche Information bestimmt die Wahl? |
| A3 | Du möchtest mit Freunden etwas aus deiner ersten Ernte kochen. In welchem Monat könntest du frühestens dazu einladen? | F2 · Wie wird der früheste Erntemonat bestimmt? |
| A4 | Du entscheidest selbst, wie viel du anbaust. Mit welcher Erntemenge kannst du laut Saatklar ungefähr rechnen? | F3 · Welche Anbaumenge liegt der Schätzung zugrunde? |
| A5 | Du bekommst ein zweites, gleich grosses Beet und baust insgesamt doppelt so viel an. Wie viel könntest du jetzt insgesamt ernten? | F3 · Wie werden die Schätzungen verglichen? |

- **Kennzahlen & Beobachtungen:** Für beide Personen liegen Antworten zu allen fünf Aufgaben vor. Eine von zwei Personen nannte zwei passende Aprilkulturen und einen frühesten Erntemonat. Beide gaben eine Ertragsspanne für die Ausgangsmenge an. Nur P1 nannte auch die zweite Spanne. Zeiten und Hilfestellungen sind nicht dokumentiert, daher lässt sich keine Quote selbstständig gelöster Aufgaben bestimmen.

| Aufgabe | P1 | P2 |
|---|---|---|
| A1 · Saatgut | Karotten und Radieschen für April genannt. | Monatsfilter vermisst. Der Termin liess sich speichern, zwei Kulturen wurden nicht genannt. |
| A2 · Auswahl | Radieschen wegen des geringen Platzbedarfs gewählt. | Ohne Monatsfilter wäre die Entscheidung geraten gewesen. |
| A3 · Erntezeit | In den Pflanzendetails Juni als frühesten Monat gefunden. | Termin verschoben, Saisonbalken erst bei einzelnen Pflanzen gefunden. Kein Monat genannt. |
| A4 · Ertrag | 20 Radieschenpflanzen ergeben etwa 300–700 g. | 1 m² ergibt etwa 2–4 kg pro Saison. Die Kultur ist unbekannt. |
| A5 · Verdopplung | 40 Pflanzen ergeben etwa 600–1’400 g. | Eingabe von 1 auf 2 m² erhöht und Ergebnisse verglichen. Verdopplung vermutet, zweite Spanne nicht angegeben. |

- **Nachweise:** [P1 · Kurzreview, Abschlussfragen und sechs weitere Eindrücke](docs/evaluation/SW14-P1.md), [P2 · Aufgaben, Nachfragen und Gesamteindruck](docs/evaluation/SW14-P2.md) und [Issue Map mit Prioritäten](docs/evaluation/SW14-Issue-Map.md).
- **Zusammenfassung der Resultate:** Beide beschrieben die App insgesamt als übersichtlich. P1 fand die Navigation und Pflanzensuche einfach, während P2 ohne Monatsfilter keine begründete Auswahl traf und beim Erntezeitpunkt unsicher blieb (F1–F2). P1 bewertete den Rechner als besonders hilfreich und gab für die doppelte Pflanzenzahl die passende Spanne an, während P2 die Fläche verdoppelte und beim Vergleich unsicher blieb (F3). P1 wünschte sich konkrete Rechenbeispiele, um die benötigte Anbaufläche besser einzuschätzen.

- **Abgeleitete Verbesserungen:** Die Priorität richtet sich danach, wie viele weitere Entscheidungen von einer Hürde abhängen. Aufgrund des Feedbacks habe ich den Saatkalender integriert, die Pflanzenbilder überarbeitet und die Darstellung vereinfacht. Kapitel 4 dokumentiert die Änderungen. Ob die beiden Mitstudenten die Aufgaben damit leichter lösen, wurde bisher nicht nachgeprüft.

| Priorität | Anforderung und Begründung | Stand und nächste Prüfung |
|---|---|---|
| Hoch · A1–A2 | Im April gezielt Gemüse mit Vorzucht oder Direktsaat finden. Davon hängt die gesamte Beetwahl ab. | § 4.1.4 kombiniert den Monat mit Vorzucht oder Direktsaat. Im nächsten Nutzertest A1 mit dem neuen Filter wiederholen. |
| Hoch · A3, R1, R2, R5 | Von der Übersicht zum Kalender führen und den ersten Erntemonat beim geplanten Gemüse sichtbar machen. P2 musste einzelne Pflanzen öffnen. | Die Details heben den frühesten Erntemonat hervor. §§ 4.1.4–4.1.6 zeigen Saisonfenster und Folgeschritte. Prüfen, ob der erste Erntemonat ohne Umweg auffindbar ist. Mit P1 klären, welche Daten hervorgehoben werden sollen. |
| Mittel · A4–A5 | P1 wünschte Beispiele zum Flächenbedarf. | Die Fläche kann direkt eingegeben werden. Eine Umrechnung in Stückzahlen bleibt offen. |
| Mittel · A4–A5 | Die Wirkung einer Mengenänderung verstehen. | Der vereinfachte Rechner zeigt jeweils eine Spanne. Im Folgetest die Menge manuell ändern lassen. |
| Mittel · R3–R4 | Gast- und Kontospeicherung erklären und «Auspflanzen» mit «vorgezogene Pflanze ins Freie setzen» erläutern. Beide Begriffe beeinflussen die Planung. | Der Anmeldedialog erklärt den Gastzugriff, die Pflanzendetails erläutern das Auspflanzen. Verständlichkeit von Hinweisen und Begriffen erneut prüfen. |
| Niedrig · R6 | Bilder zur Wiedererkennung einsetzen. Für eine konkrete Aufgabe ist keine Blockade durch fehlende Bilder belegt. | § 4.1.3 und die Bibliothek zeigen Fotos bzw. Illustrationen. Den gewünschten Einsatzort mit P1 klären. |

Der [kognitive Walkthrough](docs/evaluation/Walkthrough.md) ergänzt das Review durch eine KI-gestützte Prüfung der fünf Aufgaben. Das [Protokoll für Runde 2](docs/evaluation/Testprotokoll-Vorlage.md) enthält Erfolgskriterien und abgestufte Hilfen.

## 4. Erweiterungen [Optional]
Übung 11 verlangt einen vollständigen Hauptablauf, eine datenbankgestützte Übersicht und eine Ansicht zur Erfassung oder Bearbeitung. In Saatklar führt dieser Ablauf von der Pflanzenbibliothek über die Terminplanung bis zum abgeschlossenen Termin in «Mein Kalender». SvelteKit-Komponenten, MongoDB, GitHub und Deployment sind Teil der technischen Basis.

**Überarbeitung nach dem Review vom 16. Dezember**

[Die rekonstruierte Bibliothek](docs/screenshots/27-review.png) zeigt die Suche und die Kategorien vor Einführung des Monatsfilters. In den [Radieschendetails bei 375 Pixeln](docs/screenshots/28-review-mobil.png) lässt sich die Ernte am Monatsraster ablesen. Die Aufnahmen entstanden am 28. Dezember mit der Archivfassung. Die folgende Tabelle verknüpft die Rückmeldungen mit den späteren Änderungen.

| Rückmeldung | Änderung gegenüber dem Teststand | Nachweis |
|---|---|---|
| P2 vermisste einen Monatsfilter und fand die Saisonbalken erst in den Pflanzendetails (A1–A3). | Der neue Saatkalender zeigt mehrere Kulturen im Jahresverlauf. Der gewählte Monat wird hervorgehoben. Die persönliche Terminplanung bleibt unter «Mein Kalender» erreichbar. | [23.12. · 6f91fb0](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/6f91fb046a4c21493e66898c6f822e70e40c9644) · [Pflanzendetail im Test](docs/evaluation/version-2026-11-30/03-pflanzendetail.png) · [Neue Jahresansicht](docs/screenshots/04-saatkalender.png) |
| P1 regte Bilder an (R6). | Ich habe für die 100 Katalogpflanzen individuelle Illustrationen eingefügt, damit sich die Kulturen in der Bibliothek leichter unterscheiden lassen. | [23.12. · 6f91fb0](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/6f91fb046a4c21493e66898c6f822e70e40c9644) · [Bibliothek vorher](docs/evaluation/version-2026-11-30/02-pflanzen.png) · [nachher](docs/screenshots/02-pflanzenbibliothek.png) |
| P1 wünschte mehr Übersicht und fragte nach dem Bezug zwischen Plan und Kalender (R1, R5). | Die Startseite bündelt Aufgaben und saisonale Vorschläge. «Alle im Saatkalender ansehen» öffnet die Jahresansicht mit dem passenden Monat. Die Pflanzenliste im persönlichen Kalender lässt sich einklappen. | [27.12. · 64bfbd7](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/64bfbd765613999a10142c20a28bf702a87b8194) · [Übersicht vorher](docs/evaluation/version-2026-11-30/05-start-mit-aufgaben.png) · [nachher](docs/screenshots/01-uebersicht.png) |

Die sieben Software-Erweiterungen betreffen die Bedienung und Verarbeitung der Gartendaten. Die fünf weiteren Erweiterungen dokumentieren Analyse, Tests und Organisation. Die Zeilenlinks beziehen sich auf den geprüften [Anwendungsstand 0817cd1](https://github.com/Benjamin-dell/Saatklar_Prototyping/tree/0817cd1). Die relativen Dateilinks funktionieren auch im entpackten Projekt.

### 4.1 Software-Erweiterungen
#### 4.1.1 Ertragsrechner und Ertragsplanung
- **Beschreibung & Nutzen:** Der Ertragsrechner schätzt die saisonale Ernte für eine ausgewählte Pflanze. Als Eingabe dienen die Fläche oder die Pflanzenanzahl. Mehrere Schätzungen können zu einer Ertragsplanung mit Gesamtertrag zusammengestellt werden.
- **Abgrenzung zum Mindestumfang:** Ein Kalendereintrag hält eine Tätigkeit und ein Datum fest. Der Rechner verwendet zusätzlich Ertragsprofile, berechnet zwei Intervallgrenzen und speichert mehrere Positionen unabhängig vom Kalender.
- **Umsetzung:** Richtwerte je Pflanze werden auf die eingegebene Anbaufläche oder Pflanzenanzahl umgerechnet. Bei Flächeneingaben verwendet Saatklar einen angenommenen Platzbedarf. Die Ertragsplanung summiert die gespeicherten Unter- und Obergrenzen.
- **Nachweise:** Rechenlogik in [`yield-estimates.ts`](src/lib/yield-estimates.ts), Oberfläche in [`+page.svelte`](src/routes/+page.svelte) sowie Annahmen und Quellen in [`QUELLEN.md`](data/plants/QUELLEN.md). Relevante Funktionen: `estimateYield`, `savePlan` und `POST` in [`api/yield-plan`](src/routes/api/yield-plan/+server.ts). [Schätzung je Einheit · Z. 84–91](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/lib/yield-estimates.ts#L84-L91).

  <img src="docs/screenshots/06-ertragsrechner.png" alt="Geschätzte Ernte für 20 Radieschen mit Schaltfläche zum Hinzufügen" width="480">

  Für 20 Radieschen zeigt der Rechner 300–700 g pro Saison. Ändert man die Anzahl auf 40, wechselt die Anzeige auf 0.6–1.4 kg. Bruchteile sind nur bei Flächen zulässig. «Zur Planung hinzufügen» speichert diese Schätzung. [Mobile Ansicht](docs/screenshots/18-mobil-ertrag.png).

- **Bezug zur Evaluation:** Nein für den ursprünglichen Rechner. Die spätere Überarbeitung bezog sich auf [I7 und I8](docs/evaluation/SW14-Issue-Map.md). P1 wünschte Flächenbeispiele, P2 war beim Mengenvergleich unsicher. Die zwischenzeitlich ergänzte Vergleichsansicht wurde zugunsten einer einzelnen Schätzung entfernt. Ob die reduzierte Anzeige verständlicher ist, bleibt im [Folgetest](docs/evaluation/Testprotokoll-Vorlage.md) zu prüfen.

#### 4.1.2 Benutzerkonto mit Übernahme der Gastdaten
- **Beschreibung & Nutzen:** Gartenplanung läuft über Monate und auf mehreren Geräten. Mit einem Konto bleiben Termine, Ertragsplanung und eigene Pflanzen verfügbar. Die App ist weiterhin ohne Anmeldung nutzbar, damit der Einstieg einfach bleibt.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt Speicherung, aber keine Benutzerverwaltung.
- **Umsetzung:** Registrierung, Anmeldung und Abmeldung laufen über eine Server-Schnittstelle. Passwörter werden als gesalzene PBKDF2-Werte gespeichert, Sitzungstoken nur als Hash. Das Cookie ist HttpOnly. Anmeldeversuche sind pro Name und IP-Adresse begrenzt. Die Gastdaten wechseln bei der Registrierung in einer Transaktion zum Konto.
- **Nachweise:** Frontend [`Account.svelte`](src/lib/Account.svelte), Backend `POST` in [`api/account`](src/routes/api/account/+server.ts) sowie `authenticate`, `passwordHash` und `allowAttempt` in [`account.ts`](src/lib/server/account.ts), Sitzungsprüfung in [`hooks.server.ts`](src/hooks.server.ts). Prüfung im [Arbeitsprotokoll, 6.4.7](docs/KI/KI-Arbeitsprotokoll.md). [Übernahme in einer Transaktion · Z. 41–53](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/routes/api/account/+server.ts#L41-L53).

  <img src="docs/screenshots/08-konto.png" alt="Benutzerkonto mit Übernahme der Gastdaten" width="480">

  Der Registrierungsdialog erklärt vor dem Speichern, welche Gastdaten übernommen werden.

- **Bezug zur Evaluation:** Nein für die Kontofunktion. Der [Hinweis zum Gastzugang](docs/screenshots/19-gastzugang.png) greift [R3 von P1](docs/evaluation/SW14-P1.md) auf. Das Konto ermöglicht den geräteübergreifenden Zugriff, während Gastdaten an das Browserprofil gebunden bleiben.

#### 4.1.3 Private Pflanzen anlegen und bearbeiten
- **Beschreibung & Nutzen:** Wer eine Sorte anbaut, die im Katalog fehlt, kann sie mit Foto, Saisonmonaten und eigenen Ertragswerten ergänzen. Diese Pflanze funktioniert danach auch im Kalender und im Ertragsrechner. Andere Personen sehen sie nicht.
- **Abgrenzung zum Mindestumfang:** Erfassen und Bearbeiten gehören zum Grundumfang. Zusätzlich verkleinert die App Fotos, trennt private Einträge nach Profil und verwendet eigene Ertragswerte im Rechner.
- **Umsetzung:** Der Browser verkleinert das Bild auf höchstens 800 Pixel und 420 000 Byte. Der Server prüft und kodiert es neu. Bei einer Änderung prüft der Server die private Kennung und die Besitzerzuordnung. Der Name kann sich ändern, während die Kennung für Kalendertermine gleich bleibt. Ein neues Foto ersetzt das alte. Ohne neues Bild bleibt es erhalten.
- **Nachweise:** Frontend `preparePhoto` in [`plants/new/+page.svelte`](src/routes/plants/new/+page.svelte), Backend `actions` in [`plants/new/+page.server.ts`](src/routes/plants/new/+page.server.ts), Sichtbarkeit `visiblePlants` in [`custom-plants.ts`](src/lib/server/custom-plants.ts), Bildausgabe in [`api/plant-images`](src/routes/api/plant-images/[id]/+server.ts). Prüfung im [Arbeitsprotokoll, 6.4.3, 6.4.4 und 6.4.10](docs/KI/KI-Arbeitsprotokoll.md). [Anlegen und Aktualisieren · Z. 101–115](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/routes/plants/new/+page.server.ts#L101-L115).

  <img src="docs/screenshots/07-pflanze-hinzufuegen.png" alt="Private Pflanzen anlegen und bearbeiten" width="480">

  Das Formular bündelt Fotoauswahl, Saisonmonate und optionale Ertragsangaben. Im [Bearbeitungsformular](docs/screenshots/20-pflanze-bearbeiten.png) sind das Foto und die ausgewählten Monate für Auspflanzen und Ernte sichtbar. Die [mobile Ansicht nach dem Speichern](docs/screenshots/21-mobil-bearbeitet.png) zeigt den geänderten Namen und das Ersatzbild.

- **Bezug zur Evaluation:** Nein. Auf R6 reagierte ich mit Illustrationen für die Katalogpflanzen. Der Foto-Upload für eigene Pflanzen ist eine separate Funktion.

#### 4.1.4 Saatkalender als Jahresübersicht
- **Beschreibung & Nutzen:** Alle Pflanzen sind auf einer Zeitachse vergleichbar. Mit dem Monatsfilter lässt sich herausfinden, was gerade ansteht. Ein Klick auf einen Balken startet die Terminplanung mit vorausgewählter Tätigkeit.
- **Abgrenzung zum Mindestumfang:** Der persönliche Kalender mit Terminen deckt den Mindestumfang ab. Der Saatkalender ist eine zusätzliche visuelle Ansicht mit eigenen Filtern und Sortierung.
- **Umsetzung:** Im Beispielablauf wählt `seasonSegments` pro Pflanze einen Aussaatweg und teilt überschneidende Monate auf, damit eine einzige lesbare Zeile entsteht. Bei einer ausgewählten Tätigkeit zeigt sie alle zugehörigen Zeitfenster. Der gewählte Monat rückt auch mobil in den sichtbaren Bereich.
- **Nachweise:** [seasonSegments](src/lib/season.ts), [SowingTable](src/lib/SowingTable.svelte) sowie `sowingRows` und `planFromTable` in [`+page.svelte`](src/routes/+page.svelte). Die Entwurfsschritte stehen im [Arbeitsprotokoll, 6.4.5](docs/KI/KI-Arbeitsprotokoll.md). [Filter und Übergabe an den Kalender · Z. 34–50](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/routes/+page.svelte#L34-L50).

  <img src="docs/screenshots/04-saatkalender.png" alt="Saatkalender als Jahresübersicht" width="480">

  Nach dem Öffnen einer Pflanze führt «Zurück zum Saatkalender» zur gefilterten Liste. Der markierte April grenzt die Ergebnisse auf 29 Gemüse mit Direktsaat ein. [Ansicht bei 375 Pixeln](docs/screenshots/16-mobil-aussaat.png).

- **Bezug zur Evaluation:** Ja. Der Filter beantwortet die Frage nach einem bestimmten Aussaatmonat (A1–A2). Ein Klick auf den Namen führt zum [Erntebeginn](docs/screenshots/17-mobil-ernte.png) aus A3. [Beobachtungen und Prioritäten](docs/evaluation/SW14-Issue-Map.md).

#### 4.1.5 Automatische Vorschläge für nächste Schritte
- **Beschreibung & Nutzen:** Saatklar leitet aus einem geplanten oder erledigten Termin ab, was danach ansteht und in welchen Monaten. Nutzende müssen die Reihenfolge Vorzucht, Auspflanzen, Ernte nicht selbst nachschlagen.
- **Abgrenzung zum Mindestumfang:** Die Vorschläge leiten aus gespeicherten Terminen weitere Tätigkeiten und Zeitfenster ab. Das ergänzt die Erfassung und Anzeige der Termine.
- **Umsetzung:** Reine Funktionen berechnen die nächsten Zeitfenster auch über den Jahreswechsel und verknüpfen sie mit bereits geplanten Terminen.
- **Nachweise:** `followingWindows` und `calendarProgress` in [`calendar.ts`](src/lib/calendar.ts), Anzeige im Bereich «Meine Pflanzen». [Ausgangspunkt und Folgefenster · Z. 26–67](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/lib/calendar.ts#L26-L67).

  <img src="docs/screenshots/15-folgeschritte.png" alt="Automatische Vorschläge für nächste Schritte" width="480">

  Nach der Vorzucht zeigt Saatklar den gebuchten 18. Mai und bietet für Juli bis Oktober die Aktion «Ernte planen» an.

- **Bezug zur Evaluation:** Nein. A3 betrifft die Suche nach dem Erntemonat. Die Vorschläge zeigen mögliche Folgephasen zur ausgewählten Pflanze.

#### 4.1.6 Übersicht mit Kennzahlen und saisonalen Vorschlägen
- **Beschreibung & Nutzen:** Die Startseite beantwortet sofort, was zu tun ist und was sich im aktuellen oder nächsten möglichen Monat anbauen lässt. Offene Aufgaben lassen sich dort direkt abschliessen.
- **Abgrenzung zum Mindestumfang:** Eine einfache Übersichtsseite gehört zum Mindestumfang. Kennzahlen, direkte Aktionen und saisonale Empfehlungen sind zusätzlich.
- **Umsetzung:** Die Übersicht zählt offene und abgeschlossene Termine getrennt. Sie sucht ab dem aktuellen Monat im Beispielablauf des Katalogs den ersten Monat mit einer Aussaat- oder Auspflanzmöglichkeit, zeigt bis zu drei Vorschläge und übergibt den Monat an den Saatkalender.
- **Nachweise:** `seasonal`, `upcoming` und `nextTasks` in [`+page.svelte`](src/routes/+page.svelte). [Monat und Vorschlagsauswahl · Z. 131–143](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/routes/+page.svelte#L131-L143).

  <img src="docs/screenshots/01-uebersicht.png" alt="Übersicht mit Kennzahlen und saisonalen Vorschlägen" width="480">

  Auf der Startseite stehen fällige Aufgaben neben den saisonalen Vorschlägen.

- **Bezug zur Evaluation:** Ja. Die vereinfachte Übersicht greift R1 und R5 auf. Welche Angaben P1 mit «Daten hervorheben» (R2) meinte, bleibt offen. [Beobachtungen und Prioritäten](docs/evaluation/SW14-Issue-Map.md).

#### 4.1.7 Navigation, Terminkorrektur und Fehlerseiten
- **Beschreibung & Nutzen:** Wer zwei Pflanzen vergleicht, kann über die Browserhistorie zurückgehen und eine Detailseite erneut öffnen. Ein versehentlich angelegter Termin lässt sich einzeln entfernen.
- **Abgrenzung zum Mindestumfang:** Die Detailadresse bleibt beim Neuladen erhalten. Das Löschen eines einzelnen Termins ergänzt die bisherige Sammelaktion für eine Pflanze.
- **Umsetzung:** `navigate` schreibt die Ansicht und bei Details die Pflanzenkennung in die URL. `removeEntry` fragt vor dem Löschen nach. Der Server prüft die Terminkennung zusammen mit der Besitzerkennung. Bei unbekannter Adresse oder vorübergehend nicht verfügbaren Gartendaten führt eine deutsche Fehlerseite zurück zur Übersicht.
- **Nachweise:** [Ansichten](src/routes/+page.svelte), [Kalender-API](src/routes/api/calendar/+server.ts), [Fehlerseite](src/routes/+error.svelte), [Laden der Gartendaten](src/routes/+page.server.ts), [Ertragsplan-API](src/routes/api/yield-plan/+server.ts) und [technische Prüfungen](#7-anhang-optional). [Einzel- und Sammellöschung · Z. 60–69](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/routes/api/calendar/+server.ts#L60-L69).

**Einzelnen Termin löschen.** Im [Kalender vor dem Löschen](docs/screenshots/05-mein-kalender.png) stehen drei Apriltermine. Nach der Bestätigung entfällt nur die Direktsaat der Radieschen. Karotte und Gurke bleiben sichtbar.

![Erfolgsmeldung und zwei verbleibende Termine im April](docs/screenshots/11-termin-geloescht.png)

**Detailadresse und Fehlerfälle.** Die [Tomatendetails](docs/screenshots/03-pflanzendetail.png) wurden nach dem Neuladen der Detailadresse aufgenommen. Bei einer [unbekannten Pflanzenkennung](docs/screenshots/12-pflanze-nicht-verfuegbar.png) führt die App zurück zur Bibliothek. Eine unbekannte Seitenadresse und eine unerreichbare Datenbank lösen unterschiedliche Meldungen aus.

| Unbekannte Adresse · HTTP 404 | Simulierter Datenbankausfall · HTTP 503 |
|---|---|
| ![Seite nicht gefunden](docs/screenshots/13-fehlerseite.png) | ![Saatklar ist gerade nicht verfügbar](docs/screenshots/14-datenbankausfall.png) |

- **Bezug zur Evaluation:** Nein. Diese Ergänzungen vom 28. Dezember stammen aus der technischen Überprüfung. Die Aufgaben A1–A5 erfassten weder das Löschen noch das Verhalten bei Fehlern.

### 4.2 Weitere Erweiterungen
#### 4.2.1 Rückverfolgbarkeit von Anforderungen und Testbefunden
- **Beschreibung & Nutzen:** Fünf User Stories verbinden Bedürfnisse von Lara und Monika mit prüfbaren Kriterien.
- **Abgrenzung zum Mindestumfang:** Über die User Stories aus Vorlesung 12 hinaus verbindet die Matrix konkrete Befunde mit Implementierung, Nachweis und erneut prüfbarem Abnahmekriterium.
- **Umsetzung:** Für fünf Prüfbereiche wurden die Abhängigkeiten untersucht. Wenn A1 scheitert, soll A2 zusätzlich mit vorgegebenen Kulturen geprüft werden. Damit lässt sich die Vergleichsfunktion separat beurteilen.
- **Nachweise:** Die [Matrix mit Prüfwegen](docs/Anforderungen.md) enthält direkte Verweise auf Protokolle, Code und Bilder. Ein statisches Bildschirmfoto würde diese Verknüpfungen verlieren.

- **Bezug zur Evaluation:** Ja. Die Abhängigkeit von A2 zu A1 zeigt sich in den Antworten von P2. [Beobachtungen und Prioritäten](docs/evaluation/SW14-Issue-Map.md).

#### 4.2.2 Automatisierte Regressionstests
- **Beschreibung & Nutzen:** 15 automatisierte Tests prüfen Kalenderdaten, Saisonwechsel, Ertrag und die Abdeckung der Saisonfenster.
- **Abgrenzung zum Mindestumfang:** Die Fachlogik lässt sich getrennt von Oberfläche und Datenbank prüfen.
- **Umsetzung:** Mit Node.js 24 führt `npm test` die Tests mit synthetischen Beispielen und den 100 Katalogpflanzen aus. Der Browserlauf prüft separat das Zusammenspiel von Oberfläche, Server und MongoDB.
- **Nachweise:** Die Fachtests besitzen keine eigene Oberfläche. Der [Prüfbericht](docs/Pruefbericht.md) hält Messwerte und Bildschirmaufnahmen fest. [Kalendertests](tests/planning.test.mjs), [Saisonfilter](tests/season.test.mjs), [Katalogabgleich](tests/catalog.test.mjs) und [Chrome-Test](tests/browser.cjs) sind wiederholbar. [Testprofil und erwartete Ertragsgrenzen · Z. 19–26](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/tests/planning.test.mjs#L19-L26).
  ![Zwei Ertragstests mit Auszug aus dem lokalen Testlauf](docs/screenshots/25-ertrag-test.png)

  Bei 0,25 m² je Pflanze ergeben vier Pflanzen dieselbe Schätzung wie 1 m². Der zweite Test prüft beide Grenzen für 1 und 2 m². Die Aufnahme kombiniert den unveränderten Testcode mit Auszügen aus dem lokalen Lauf. Die Summen 15 bestanden und 0 fehlgeschlagen betreffen die gesamte Testsuite.

- **Bezug zur Evaluation:** Ja, für den Fall A5. Der Test prüft rechnerisch die Verdopplung. Ob die Darstellung verständlich ist, bleibt offen. [Beobachtungen und Prioritäten](docs/evaluation/SW14-Issue-Map.md).

#### 4.2.3 Analyse der Saisonabdeckung
- **Beschreibung & Nutzen:** Wie viel Information geht verloren, wenn pro Pflanze ein einzelner Anbauweg angezeigt wird? Die Analyse trennt die Eignung für die Übersicht von der Eignung für die gezielte Suche.
- **Abgrenzung zum Mindestumfang:** Die Analyse vergleicht zwei Darstellungsvarianten systematisch mit den Monatslisten aller 100 Kulturen. Sie ergänzt die qualitativen Rückmeldungen durch einen messbaren Vergleich.
- **Umsetzung:** Für jede Kombination aus Pflanze, Monat und Tätigkeit wurde geprüft, ob ein passender Balken vorhanden ist. Von 227 hinterlegten Direktsaat-Kombinationen bildet der Beispielablauf 61 ab. Der Direktsaatfilter umfasst alle 227. Deshalb heisst die vereinfachte Darstellung «Beispielablauf» und die gezielte Suche verwendet die vollständigen Zeitfenster.
- **Nachweise:** Die [Ergebnistabelle](docs/Pruefbericht.md#abdeckung-der-saisonfenster) zeigt die vier Tätigkeiten separat. Die [Vergleichsroutine](tests/catalog.test.mjs) prüft auch unbelegte Monate. Die [Ansicht](docs/screenshots/04-saatkalender.png) zeigt den Filter für die Aprilaufgabe. [Abgleich für jede Phase · Z. 8–28](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/tests/catalog.test.mjs#L8-L28).
  ![Katalogtest mit Messwerten für vier Tätigkeiten](docs/screenshots/26-saison-test.png)

  Der Code zählt je Monat die passenden Balken. Die Ausgabe unter dem Code zeigt bei der Direktsaat 227 Treffer im Filter gegenüber 61 im Beispielablauf. Die Aufnahme kombiniert den Codeauszug mit der zugehörigen lokalen Testausgabe. Die Abdeckung sagt nichts über die gärtnerische Genauigkeit der Ausgangsdaten aus.

- **Bezug zur Evaluation:** Ja. A1 und A2 zeigten, wie die Suche nach Aprilkulturen die spätere Auswahl beeinflusst. [Beobachtungen und Prioritäten](docs/evaluation/SW14-Issue-Map.md).

#### 4.2.4 GitHub-Issues und kontinuierliche Integration
- **Beschreibung & Nutzen:** Vier Aufgaben verbinden den Anlass für eine Änderung mit konkreten Abnahmekriterien. Bei einem Push auf main oder einem Pull Request prüft GitHub die wichtigsten technischen Voraussetzungen.
- **Abgrenzung zum Mindestumfang:** Zusätzlich zur Versionsverwaltung gibt es nachvollziehbare Arbeitspakete und einen wiederholbaren Prüfablauf.
- **Umsetzung:** Die Commits verweisen auf die zugehörigen Issues. GitHub Actions installiert die Abhängigkeiten aus der Sperrdatei und prüft Katalog, Fachlogik, Typen und Netlify-Build ohne produktive Datenbank.
- **Nachweise:** [Beispiel für Abnahmekriterien](https://github.com/Benjamin-dell/Saatklar_Prototyping/issues/1), [Workflow](.github/workflows/quality.yml) und [Laufprotokolle](https://github.com/Benjamin-dell/Saatklar_Prototyping/actions/workflows/quality.yml). Die Protokolle zeigen jeden Schritt je Commit und bleiben bei weiteren Änderungen nachvollziehbar. Eine einzelne Aufnahme würde nur einen Lauf abbilden. [Prüfschritte des Workflows · Z. 17–29](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/.github/workflows/quality.yml#L17-L29).
  Im [erfolgreichen Lauf für 0817cd1](https://github.com/Benjamin-dell/Saatklar_Prototyping/actions/runs/52305460719) sind die Prüfschritte einzeln einsehbar. Der Chrome-Test mit temporärer MongoDB läuft separat.

- **Bezug zur Evaluation:** Nein. Der Prozess dient der technischen Qualitätssicherung.

#### 4.2.5 Kognitiver Walkthrough der fünf Aufgaben
- **Beschreibung & Nutzen:** Die Prüfung folgt der Entscheidung vom Aussaatmonat bis zur Ertragsschätzung. Sie deckte einen Umweg beim Vergleich zweier Kulturen auf.
- **Abgrenzung zum Mindestumfang:** Ergänzend zum moderierten Review untersuchte Codex die überarbeitete Version auf verständliche Aktionen und Rückmeldungen. Die Inspektion liefert Hypothesen für die nächste Evaluation.
- **Umsetzung:** Für jede Aufgabe wurden Ziel, erkennbare Aktion und Rückmeldung festgehalten. Beim Einstieg über den Saatkalender führte die Schaltfläche in den Details zur Bibliothek. Jetzt berücksichtigt `navigate` in [der Hauptansicht](src/routes/+page.svelte) die Herkunft. Der [Browsertest](tests/browser.cjs) prüft Filter und Trefferliste nach der Rückkehr.
- **Nachweise:** Die Funktion `checkApril` in [tests/browser.cjs](tests/browser.cjs) prüft die Filterauswahl. Der [Walkthrough](docs/evaluation/Walkthrough.md) beschreibt alle fünf Prüfschritte. Die [Radieschendetails](docs/screenshots/17-mobil-ernte.png) zeigen den Rückweg zum weiterhin markierten Saatkalender. [Herkunft der Detailansicht · Z. 302–312](https://github.com/Benjamin-dell/Saatklar_Prototyping/blob/0817cd12f69fefad54150528f4f2262920615aea/src/routes/+page.svelte#L302-L312).
  <img src="docs/screenshots/17-mobil-ernte.png" alt="Aktiver Saatkalender und Rückweg über den Radieschendetails" width="240">

  Die Schaltfläche oberhalb des Pflanzennamens nennt das Ziel. Der Test vergleicht zusätzlich die Namen der Treffer vor und nach dem Öffnen der Details.

- **Bezug zur Evaluation:** Ja, die Aufgaben stammen aus [SW 14](#35-validate). Der Umweg bei A2 wurde erst bei der Inspektion erkannt. Ob die Änderung den Vergleich erleichtert, prüft [Runde 2](docs/evaluation/Testprotokoll-Vorlage.md).

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). `src/routes` enthält Ansichten, Serveraktionen und APIs, `src/lib` Komponenten und Fachlogik, `data/plants` den Import und Quellenhinweise, `docs` Artefakte, Evaluation, Screenshots und KI-Unterlagen.
- **Issue-Management:** [#1 Saatkalender](https://github.com/Benjamin-dell/Saatklar_Prototyping/issues/1), [#2 Ertragsvergleich](https://github.com/Benjamin-dell/Saatklar_Prototyping/issues/2), [#3 Bearbeitung](https://github.com/Benjamin-dell/Saatklar_Prototyping/issues/3) und [#4 Qualitätssicherung](https://github.com/Benjamin-dell/Saatklar_Prototyping/issues/4) dokumentieren die Abschlussarbeiten vom 28. Dezember. [Änderungsverlauf](CHANGELOG.md).
- **Commit-Praxis:** Bis zum 27.12.2026 wurden überwiegend Tagesstände mit Datum gespeichert. Der [Ausgangsstand der Überarbeitung](https://github.com/Benjamin-dell/Saatklar_Prototyping/tree/64bfbd7) ermöglicht den Vergleich. Die späteren Änderungen lassen sich über [Monatsfilter und Erntebeginn](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/1efe237), [vereinfachte Ertragsschätzung](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/f2c60e2) und [Saisonfelder und Terminwahl](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/0817cd1) verfolgen. Beim zweiten Issue wurde der ursprüngliche Mengenvergleich nach einer erneuten Designentscheidung entfernt.

## 6. KI-Deklaration

**Stand 30. Dezember 2026.** Die Abschnitte 6.1 bis 6.3 beschreiben die Aufgabenverteilung und die Erfahrungen mit KI.

### 6.1 KI-Tools
- **Eingesetzte Tools:** ChatGPT für Ideenfindung und Projektunterlagen sowie OpenAI Codex für Agentic Coding, technische Tests und Dokumentation. Der [KI-Hinweis auf Seite 6](docs/artefakte/06-happy-path.png) nennt ChatGPT (GPT-6.1) als Unterstützung bei der Ausarbeitung der Konzeptdokumentation und hält die Prüfung durch den Verfasser fest. Benjamin nutzte Claude für den Abgleich mit den Bewertungskriterien des Moduls Prototyping im HS 26, die Überarbeitung der README, den [Agentenentwurf](docs/KI/Agentenentwurf.md), Prompts und Screenshots. [Einordnung im Arbeitsprotokoll](docs/KI/KI-Arbeitsprotokoll.md#6411-28-dezember-2026--überarbeitung-der-dokumentation-und-agentenkonfiguration).
- **Zweck & Umfang:** Codex analysierte und änderte den SvelteKit-Code, ergänzte Datenbankzugriffe, Pflanzenformular, Kalender und Ertragsrechner und erstellte 100 SVG-Illustrationen programmatisch. Codex führte technische Prüfungen durch, verglich den Projektstand mit den Bewertungskriterien und formulierte Teile der README einschliesslich dieser Deklaration und des Arbeitsprotokolls.
- **Eigene Leistung (Abgrenzung):** Benjamin Anderegg erarbeitete die Workflows und die visuelle Gestaltung des Figma-Mockups eigenständig und ohne KI. Er stellte Konzept, Unterlagen und Designreferenzen bereit, bestimmte die Anforderungen und priorisierte Änderungen. Er beurteilte die Kalenderentwürfe und entschied sich für einen einzigen übersichtlichen Ablauf je Pflanze. Codex wählte technische Details wie die Aufteilung überlappender Monate. Den Videorundgang nahm Benjamin selbst auf und kommentierte ihn frei. Den von Codex entworfenen Sprechertext verwendete er laut eigener Auskunft nicht. Die Verantwortung für fachliche Korrektheit und die Verwendung der Inhalte liegt bei Benjamin.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Benjamin beschrieb gewünschte Funktionen und gab Rückmeldungen zu Zwischenständen. Codex untersuchte die betroffenen Dateien, implementierte Änderungen direkt im Projekt und prüfte ausgewählte Abläufe. Beim Saatkalender führten mehrere Rückmeldungen zur Vereinfachung der Zeitachse.
- **Prompt-Vorgehen & Kontext:** Die Aufträge beschrieben konkrete Nutzungssituationen, etwa eine eigene Pflanze mit Bild anzulegen und ihren Ertrag später zu berechnen. Als Kontext dienten das bestehende Repository, PDF-Unterlagen und gemäss früherer Deklaration Figma, ein Konzeptvideo und Screenshots. Das Arbeitsprotokoll kennzeichnet wörtliche Auszüge und sinngemässe Zusammenfassungen.
- **Konfiguration & Werkzeuge:** Codex arbeitete im lokalen Projekt mit Dateizugriff, Terminal und Git-Historie. Für die technischen Browserprüfungen im Dezember steuerte Codex Chrome über Playwright in einem separaten Testprofil. Die [Browserprüfung](tests/browser.cjs) und die [ausgewählten Aufnahmen](docs/screenshots) sind versioniert. Der [Agentenentwurf](docs/KI/Agentenentwurf.md) ist ein Vorschlag. Die eingesetzte Projektanweisung steht in [AGENTS.md](AGENTS.md).
- **Prüfung & Überarbeitung:** Codex führte `npm run check`, `npm run build` und ausgewählte Browserabläufe aus. Ein Test zeigte, dass die Bildauswahl zuvor ausgefüllte Felder leerte. Nach einer Korrektur der Feldbindungen gelang der Speichervorgang. Die Berechnung für vier Pflanzen und für 1 m² lieferte bei identischen Annahmen jeweils 2–4,8 kg. Weitere Beispiele und Grenzen stehen im Arbeitsprotokoll.

Die Projektanweisung trennt neue Bildschirmaufnahmen von historischen Testbelegen. Bei der Prüfung von Kapitel 4.1.5 zeigte die [Monatsansicht](docs/screenshots/05-mein-kalender.png) die Folgeschritte nicht. Codex wählte deshalb die Tomate aus und nahm die [geöffneten Folgeschritte](docs/screenshots/15-folgeschritte.png) mit simulierten Terminen auf. So sind ein verbindlicher Termin und ein ungefähres Zeitfenster im selben Bild überprüfbar.

### 6.3 Reflexion

Der Saatkalender zeigt, wie eine technisch vollständige Darstellung die Orientierung erschweren kann. Bei mehreren Tätigkeiten pro Monat wechselten die Farben so häufig, dass die einzelnen Phasen schwer zu verfolgen waren. Auf Benjamins Rückmeldung hin zeigt die Übersicht einen möglichen Ablauf. Wer eine alternative Aussaatzeit sucht, findet die vollständigen Zeitfenster in den Pflanzendetails.

Der Fehler beim Bild-Upload wurde erst beim Ausfüllen des Formulars in Chrome sichtbar. Für vergleichbare Änderungen ist es deshalb sinnvoll, auch die Kombination mehrerer Eingaben und den Zustand nach dem Neuladen zu prüfen. Die Rechentests belegen die Umrechnung der hinterlegten Werte. Die [Ertragsannahmen](data/plants/QUELLEN.md) erfordern weiterhin eine fachliche Prüfung. Die Rückmeldungen aus SW 14 zeigen, weshalb technische Tests allein nicht genügen. P2 konnte einen Termin speichern und war dennoch unsicher, ob die Aussaat im April passt.

**Arbeitsprotokoll und Prompts**

Das [KI-Arbeitsprotokoll](docs/KI/KI-Arbeitsprotokoll.md) enthält die Chronologie der Entwicklung, Originalprompts, Entscheidungen, Fehlerkorrekturen und Testergebnisse. Die [Prompt-Sammlung](docs/KI/prompts/README.md) enthält zusätzlich vorgeschlagene Aufträge mit ihrem Bearbeitungsstand. Die Einträge im Arbeitsprotokoll dokumentieren die tatsächlich ausgeführten Arbeiten.

## 7. Anhang [Optional]

[Abgabecheckliste und Zeitmarken der separaten Videoaufnahme](docs/Abgabe.md)

- **Quellen:** Pflanzendaten und Ertragsannahmen siehe [`QUELLEN.md`](data/plants/QUELLEN.md). Die 100 Pflanzenillustrationen in `static/plants` wurden mit KI programmatisch erzeugt, ohne fremde Vorlagen. Die Quellen der frühen Konzeptrecherche sind in «Ideenfindung_Saatkalender_kleine_Gaerten.pdf» aufgeführt.
- **Testskript & Materialien:** [Protokollvorlage](docs/evaluation/Testprotokoll-Vorlage.md). [Testplan v3](docs/evaluation/Saatklar_Testplan_v3.pdf).
- **Rohdaten/Auswertung:** [P1 · Aufgaben und Eindrücke](docs/evaluation/SW14-P1.md) und [P2 · Aufgaben und Nachfragen](docs/evaluation/SW14-P2.md).

**Quellennachweise für Software.** Das [Svelte-Logo als Favicon](src/lib/assets/favicon.svg) stammt aus dem [Grundprojekt vom 25. November](https://github.com/Benjamin-dell/Saatklar_Prototyping/commit/9a0880f9958e54a2ab1beca56465aea45aefdc98). Die [Lizenztexte](docs/Lizenzen) enthalten die Hinweise der installierten Pakete Svelte, SvelteKit, clsx, esm-env, devalue, jpeg-js und mongodb.

**Direkte Softwareabhängigkeiten.** Die Angaben stammen aus der [Sperrdatei](package-lock.json). Die verlinkten Paketversionen enthalten die jeweiligen Lizenzhinweise. Die separat installierten Werkzeuge für Chrome sind im [Prüfbericht](docs/Pruefbericht.md#wiederholung) aufgeführt.

| Paket | Version | Lizenz laut Paketmetadaten |
|---|---|---|
| [@sveltejs/adapter-auto](https://www.npmjs.com/package/@sveltejs/adapter-auto/v/8.0.1) | 8.0.1 | MIT |
| [@sveltejs/adapter-netlify](https://www.npmjs.com/package/@sveltejs/adapter-netlify/v/7.1.0) | 7.1.0 | MIT |
| [@sveltejs/kit](https://www.npmjs.com/package/@sveltejs/kit/v/3.4.0) | 3.4.0 | MIT |
| [@sveltejs/vite-plugin-svelte](https://www.npmjs.com/package/@sveltejs/vite-plugin-svelte/v/7.3.2) | 7.3.2 | MIT |
| [@types/node](https://www.npmjs.com/package/@types/node/v/24.19.5) | 24.19.5 | MIT |
| [jpeg-js](https://www.npmjs.com/package/jpeg-js/v/0.4.4) | 0.4.4 | BSD-3-Clause |
| [mongodb](https://www.npmjs.com/package/mongodb/v/7.9.1) | 7.9.1 | Apache-2.0 |
| [svelte](https://www.npmjs.com/package/svelte/v/5.59.1) | 5.59.1 | MIT |
| [svelte-check](https://www.npmjs.com/package/svelte-check/v/4.7.8) | 4.7.8 | MIT |
| [typescript](https://www.npmjs.com/package/typescript/v/6.0.3) | 6.0.3 | Apache-2.0 |
| [vite](https://www.npmjs.com/package/vite/v/8.3.8) | 8.3.8 | MIT |

**Lokal starten und bedienen**

Die Entwicklung und die unten aufgeführten Tests wurden mit Node.js 24 durchgeführt. Die App benötigt eine MongoDB-Verbindung. Für die Registrierung mit Übernahme der Gastdaten muss die Datenbank Transaktionen unterstützen, etwa als Replica Set.

1. Im Projektordner `npm ci` ausführen.
2. [`.env.example`](.env.example) nach `.env` kopieren und `DB_URI` auf eine eigene Entwicklungsdatenbank setzen. Die Anwendung verwendet den Datenbanknamen `SaatklarDB`.
3. Für einen leeren Katalog zuerst `node data/plants/import-plants.mjs --dry-run` ausführen. Danach mit `node --env-file=.env data/plants/import-plants.mjs` importieren. Der [Import](data/plants/README_IMPORT.md) aktualisiert vorhandene Einträge anhand des Namens.
4. `npm run dev` starten und die im Terminal angezeigte Adresse öffnen.

**Vom Saatkalender zum ersten Termin**

1. In **Saatkalender** die Kategorie Gemüse und den Monat April wählen. Unter «Tätigkeit» Direktsaat oder Vorzucht wählen. Der Name führt zu den Details, der Farbbalken zur Terminplanung.
2. In der **Pflanzenbibliothek** nach der Kultur suchen und «Details ansehen» öffnen. Standort, Platzbedarf und Saisonablauf vergleichen. Die Detailadresse lässt sich erneut aufrufen. Bei privaten Pflanzen braucht es dasselbe Profil.
3. Tätigkeit und Datum wählen und den Termin speichern. In **Mein Kalender** den Monat öffnen. «Bearbeiten» ändert den Termin, «Löschen» entfernt nach Bestätigung nur diesen Eintrag. Über «Meine Pflanzen» lassen sich alle Termine einer Pflanze gemeinsam entfernen.
4. Erledigte Tätigkeiten markieren oder wieder öffnen. Unter **Ablauf und Saisonfenster** lassen sich die folgenden Phasen und bereits geplante Termine prüfen.
5. Im **Ertragsrechner** dieselbe Kultur für 1 m² und 2 m² vergleichen. Bei unveränderten Annahmen verdoppeln sich beide Grenzen vor der Rundung. Die Ertragsplanung summiert hinzugefügte Positionen. Für zwei alternative Szenarien die Einzelwerte vergleichen.

**Eigene Pflanzen und Konto**

- **Pflanzenbibliothek → Pflanze hinzufügen** öffnet das Formular. Foto und Ertragswerte sind optional. «Nur eigene Pflanzen» zeigt private Einträge. In den Details öffnet «Bearbeiten» die gespeicherten Angaben. Beim Löschen einer eigenen Pflanze bleiben bestehende Termine erhalten. Katalogpflanzen sind geschützt.
- **Gastzugang.** Das Cookie im Browserprofil ermöglicht den Zugriff auf gespeicherte Gastdaten. Für ältere lokal gespeicherte Termine erscheint bei Bedarf «Browsertermine übernehmen». Die Browserkopie bleibt erhalten.
- **Anmelden → Neues Konto erstellen.** Ein Benutzername und ein Passwort mit mindestens zwölf Zeichen sind erforderlich. Bei der Registrierung werden Gasttermine, Ertragsplanung und eigene Pflanzen übernommen. Beim Anmelden an einem bestehenden Konto bleiben Gastdaten getrennt.
- **Abmelden** ist über den Benutzernamen möglich. Die Sitzung endet nach 30 Tagen. Eine Passwortwiederherstellung ist derzeit nicht verfügbar.

**Technische Prüfungen**

[Prüfbericht mit Messwerten und Anleitung für Chrome](docs/Pruefbericht.md)

| Prüfung | Durchführung und Umfang |
|---|---|
| Fachlogik | `npm test` führt [15 Tests](tests) für Kalenderdaten, Saisonwechsel und Ertrag aus. |
| Katalog | `node data/plants/import-plants.mjs --dry-run` prüft die Importdatei ohne Datenbankzugriff. |
| Typen und Build | `npm run check` prüft Svelte und TypeScript. `npm run build` erstellt den Netlify-Build. |
| Browser und Fehlerfälle | [Prüfprotokoll vom 28. Dezember](docs/KI/KI-Arbeitsprotokoll.md#6412-technische-prüfung-am-28122026) mit Chrome bei 375 und 1280 Pixeln, simulierten Daten sowie separaten HTTP-Prüfungen für 404 und 503. |

Diese Prüfungen ergänzen das [Onsite-Review](#35-validate). Eine zweite Runde mit der überarbeiteten Oberfläche ist als optionale Vertiefung vorbereitet und wurde nicht durchgeführt.
