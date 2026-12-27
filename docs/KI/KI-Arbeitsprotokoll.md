# Saatklar – KI-Arbeitsprotokoll und Prompts

**Stand 27. Dezember 2026** · Benjamin Anderegg · [Zur KI-Deklaration](../../README.md#6-ki-deklaration)

Die Zeitangaben stammen aus den gespeicherten Projektständen und entsprechen der Schweizer Ortszeit (MEZ). Sie zeigen, wann eine Änderung festgehalten wurde. Die genauen Zeitpunkte einzelner KI-Anfragen sind unbekannt. Die zitierten Prompts sind wörtliche Auszüge aus Benjamins Nachrichten, einschliesslich der ursprünglichen Schreibweise.

## 6.4.1 Konzept und Projektunterlagen

Gemäss der ersten ausgefüllten KI-Deklaration unterstützte ChatGPT die Ideenfindung und die Ausarbeitung der Projektunterlagen. Benjamin legte den Schwerpunkt auf die Planung kleiner Anbauflächen, stellte die Designreferenzen bereit und prüfte laut damaliger Deklaration die Inhalte und Entscheidungen. Für diese Phase fehlen die ursprünglichen Dialoge. Datum und KI-Anteil an einzelnen Artefakten wie den Personas und Skizzen bleiben offen.

## 6.4.2 November 2026 – Vom Grundprojekt zum persönlichen Kalender

Die folgende Übersicht wurde aus den Dateiänderungen und der früheren KI-Deklaration rekonstruiert. Diese dokumentiert die Unterstützung durch Codex bei Pflanzenbibliothek, Kalender, Ertragsrechner und README. Die genaue Aufgabenverteilung bei der Einrichtung des Projekts und beim Netlify-Deployment ist offen. Für November liegen keine Originalprompts vor.

| Datum | Uhrzeit | Was wurde erstellt oder geändert? |
|---|---|---|
| 25.11. | 14:17:27 | Das Repository startet mit einer einzeiligen README und dem Projektnamen Saatklar_Prototyping. |
| 25.11. | 14:25:33 | Der lokale Projektverlauf beginnt separat mit 15 Dateien. Dazu gehören das SvelteKit-Grundgerüst, Startseite, Layout, TypeScript- und Vite-Konfiguration, npm-Abhängigkeiten und VS-Code-Empfehlungen. |
| 25.11. | 14:28:02 | Die Standard-README wird durch die Dokumentationsvorlage mit Projektübersicht, Methodik, Evaluation, Erweiterungen und KI-Deklaration ersetzt. Die genannten KI-Tools sind noch Beispiele aus der Vorlage. |
| 25.11. | 15:10:30 | Die beiden Verläufe werden zusammengeführt. Die README ist in diesem Zwischenstand leer. |
| 25.11. | 15:12:07 | Die 173 Zeilen der Dokumentationsvorlage werden wiederhergestellt. Der Dateiinhalt stimmt mit dem Stand von 14:28 Uhr überein. |
| 25.11. | 15:27:07 | In der Projektübersicht werden Saatklar, Benjamin Anderegg, die Klasse und der Link zum Figma-Prototyp eingetragen. |
| 27.11. | 15:01:07 | Der erste funktionsreiche Stand umfasst 11 geänderte Dateien. Neu sind 100 Pflanzendatensätze mit Importskript und Quellen, MongoDB-Anbindung, Bibliothek, Detailansicht, Monatskalender und Ertragsplanung. Termine lassen sich anlegen und bearbeiten. Die Speicherung erfolgt zu diesem Zeitpunkt lokal im Browser. |
| 29.11. | 22:58:14 | 14 Dateien ändern sich. Die Kalender-API speichert Termine in MongoDB und ordnet sie über ein Cookie zu. Ein Import übernimmt bestehende Browsertermine. Hinzu kommen das Anlegen und Löschen eigener Pflanzen, Kategorien, Monatsraster und die Berechnung nachfolgender Zeitfenster. Die KI-Deklaration enthält weiterhin Platzhalter. |
| 30.11. | 12:59:10 | Fünf Dateien ändern sich. Die Kalenderansicht zeigt eingeplante Pflanzen und nächste Schritte. Termine lassen sich als erledigt markieren und wieder öffnen. Alle Termine einer Pflanze können gemeinsam entfernt werden. Die README dokumentiert erstmals konkret ChatGPT, Codex, Aufgabenverteilung und technische Prüfungen. |
| 30.11. | 14:47:22 | Der Netlify-Adapter wird als Abhängigkeit aufgenommen und in vite.config.ts konfiguriert. |
| 30.11. | 15:26:37 | In der README wird der Link zur laufenden App auf Netlify ergänzt. Der Anwendungscode bleibt unverändert. |

Die damalige README nennt Prüfungen beider Berechnungsarten für alle 100 Katalogpflanzen. Ein separates Protokoll dieses Testlaufs liegt nicht vor. Die fachliche Genauigkeit der angesetzten Ertragswerte bleibt offen.

## 6.4.3 23. Dezember 2026 – Pflanzenbilder und Upload

**Originalprompt von Benjamin**

> kannst du für 100 pflanzen die bilder generieren und es auch so implementieren wenn ich eine pflanze hinzufüge ich auch ein pflanzenbild hinzufügen kann

Benjamin wünschte eigene Bilder ohne fremde Vorlagen. Codex erzeugte für die 100 Katalogpflanzen jeweils eine SVG-Datei aus geometrischen Formen. Die Zuordnung erfolgt über die Pflanzenkennung, ersatzweise über den Namen. Die Bilder erscheinen auf den Karten und in der Detailansicht. Fehlt ein Bild, bleibt das Emoji sichtbar. Codex prüfte alle 100 Zuordnungen. Die Illustrationen dienen der Orientierung. Bei hochgeladenen Fotos müssen die Nutzenden die erforderlichen Rechte besitzen.

Für eigene Pflanzen ergänzte Codex eine Dateiauswahl mit Vorschau und der Möglichkeit, das Bild vor dem Speichern wieder zu entfernen. Der Browser akzeptiert JPG, PNG und WebP bis 12 MB, verkleinert die längste Seite auf höchstens 800 Pixel und komprimiert das Bild auf höchstens 420 000 Byte. Der Server dekodiert und prüft das JPEG mit `jpeg-js`, kodiert es neu und speichert es im Pflanzendokument in MongoDB. Die Übersicht lädt die Bilddaten separat über die Bild-ID.

Die erste Typprüfung meldete vier Fehler bei der Übergabe der Bilddaten, dem Ausblenden fehlerhafter Bilder und dem Datentyp des Uploads. Codex korrigierte die betroffenen Typen und Zugriffe. Anschliessend liefen Typprüfung und Build erfolgreich. Auf Benjamins Wunsch öffnete Codex das Formular im Browser. Der vollständige Speichertest folgte nach der Erweiterung des Rechners.

## 6.4.4 23. Dezember 2026 – Eigene Ertragswerte und Browsertest

**Originalprompt von Benjamin**

> ebenso soll es möglich sein für neu angelegte pflanzen einen ertrag zu bestimmen um in später imertragsrechner zu entdecken

Codex ergänzte das Formular um Ertrag und optionalen Höchstertrag in Kilogramm pro Pflanze und Saison sowie den Platzbedarf in Quadratmetern. Bleibt der Höchstertrag leer, verwendet der Rechner einen festen Wert. Ohne Ertragsangaben kann die Pflanze trotzdem gespeichert werden. Der Server prüft unter anderem, ob der Platzbedarf positiv ist und der Höchstertrag mindestens dem unteren Wert entspricht.

**Folgeauftrag von Benjamin**

> sehr gut im browser testen

Beim ersten Test erschien die Bildvorschau. Nach der Bildauswahl waren jedoch Name, Standort und Bewässerung leer. Die Pflichtfeldprüfung blockierte das Absenden. Codex band die Eingabefelder an den Formularzustand und wiederholte den Ablauf in Chrome mit einer temporären Testpflanze.

| Prüfung | Beobachtetes Ergebnis |
|---|---|
| Foto mit 900 × 600 Pixeln auswählen, speichern und neu laden | Das Bild war mit 800 Pixeln Breite sichtbar. Die Formulardaten blieben erhalten. |
| 0,5–1,2 kg Ertrag und 0,25 m² Platzbedarf pro Pflanze speichern | Die Detailansicht zeigte 0,5–1,2 kg pro Pflanze und Saison. |
| Vier Pflanzen berechnen | Der Rechner zeigte 2–4,8 kg. |
| Einen Quadratmeter berechnen | Bei 0,25 m² pro Pflanze ergab sich ebenfalls eine Spanne von 2–4,8 kg. |
| Ergebnis zur Planung hinzufügen und Testdaten entfernen | Die Planung übernahm die Spanne. Die Testpflanze wurde anschliessend gelöscht. |

Zusätzliche Rechenprüfungen deckten einen festen Ertrag, einen zu kleinen Höchstwert, negativen Ertrag, einen Platzbedarf von null und einen nicht endlichen Höchstwert ab.

## 6.4.5 23. Dezember 2026 – Entwicklung des Saatkalenders

**Originalprompt zur Interaktion**

> wenn ich auf die pflanzen klicke soll ich dirket zum kalender gelangen um sie dann hinzuzufügen.

Benjamin wollte alle vorhandenen und künftig angelegten Pflanzen gemeinsam sehen. Codex ergänzte den Saatkalender mit alphabetischer Sortierung, optionaler Sortierung nach Kategorie, Suche und Monatsfilter. Die Auswahl einer Pflanze öffnet die Terminplanung unter «Mein Kalender». Bei einem Klick auf einen Balken ist die Tätigkeit bereits ausgewählt. Das Datum bestimmt die nutzende Person.

| Benjamins Rückmeldung im Verlauf, auszugsweise im Original | Umsetzung durch Codex |
|---|---|
| «wie in der ansucht der pflanzen» | Die erste Tabelle mit ausgeschriebenen Zeiträumen erhielt zwölf Monatsspalten und zunächst eine eigene Zeile je Phase. Beim seitlichen Scrollen blieb der Pflanzenname sichtbar. |
| «getsalte die linien auf einer linie und verwende farben um sie zu signalisieren» | Codex fasste die Phasen je Pflanze in einer Zeile zusammen und ergänzte eine Farblegende. Mehrere Tätigkeiten im selben Monat teilten sich zunächst ein Feld. |
| «mache die linien zusammenhängend nicht mit abstand zwischen den monaten» | Codex verband benachbarte Abschnitte und ersetzte auf Wunsch das Violett der Vorzucht durch Pink, um es vom Blau der Direktsaat abzuheben. |
| «die linie sollen nicht wie ein zbra aussehen» | Um die häufigen Farbwechsel zu vermeiden, zeichnete Codex zusammenhängende Phasen als ganze Balken. Gleichzeitige Tätigkeiten lagen dadurch vorübergehend übereinander. |
| «es soll nur eine möglichen ablauf darstellen» | Benjamin entschied sich für eine einzige Zeitachse. Codex wählte dafür je Pflanze einen Aussaatweg und ordnete überschneidende Monate jeweils nur einer Phase zu. |

**Beispiel für die Auswahl der Monate.** Bei der Gurke sind Vorzucht von April bis Mai, Direktsaat und Auspflanzen von Mai bis Juni sowie Ernte von Juli bis Oktober hinterlegt. Codex gab der Vorzucht Vorrang. Der Saatkalender zeigt dadurch April für die Vorzucht, Mai bis Juni fürs Auspflanzen und Juli bis Oktober für die Ernte. Die Direktsaat bleibt in den Pflanzendetails sichtbar.

**Prüfung.** Chrome zeigte zum Testzeitpunkt 103 Pflanzen. Codex prüfte die Kombination aus Gemüsefilter, August und der Suche nach «Tomate». Ein Erntetermin für den 15. August 2027 wurde in einem separaten Browserprofil gespeichert, nach dem Neuladen aufgerufen und wieder entfernt. Nach der letzten Layoutänderung prüfte Codex die Darstellung bei 1320 und 375 Pixeln Breite sowie die Übernahme der Tätigkeit «Ernte».

Der um 17:39:12 Uhr gespeicherte Stand umfasst die Arbeiten aus 6.4.3 bis 6.4.5 und die Draw.io-Webseitenübersicht. Die Reihenfolge der beschriebenen Schritte ergibt sich aus dem Projektchat. Der KI-Anteil an der Draw.io-Datei ist ungeklärt.

## 6.4.6 27. Dezember 2026 – Anforderungsabgleich und Projektdokumentation

**Originalprompt von Benjamin**

> schau dir die anfoerderungen an welche noch zum projekt umgesetzzt werden müssen oder was noch fehlt ???

Codex verglich die Aufgabenstellung «PT Projekt - Anforderungen und Bewertung.pdf», die Übung zur Usability-Evaluation und «Saatklar_Testplan_v3.pdf» mit der README und dem Programmcode. Der Abgleich zeigte unter anderem, dass der Testplan fünf Aufgaben enthält, in Kapitel 3.5 aber noch keine ausgewerteten Beobachtungen vorliegen. Auch die Nachweise für mehrere bereits umgesetzte Erweiterungen fehlten. Typprüfung und Produktionsbuild liefen beim Abgleich erfolgreich.

**Folgeauftrag zur Dokumentation**

> ich möchte aber das alles in der read me datei erstellt wird passe dies an bei punkt 6.

Codex rekonstruierte die zwölf gespeicherten Entwicklungsstände, verglich frühere Fassungen der README und ergänzte die im Projektchat dokumentierten Tests und Korrekturen. Auf Benjamins Wunsch führte Codex zunächst alle Einträge in Kapitel 6 zusammen. Anschliessend bat Benjamin darum, das ausführliche Arbeitsprotokoll wieder separat zu führen. Codex übernahm die Chronologie, Prompt-Beispiele und Testergebnisse in diese Datei und verlinkte sie in der README. Die persönliche Prüfung der rekonstruierten Angaben durch Benjamin steht noch aus.

## 6.4.7 27. Dezember 2026 – Benutzerkonto und geräteübergreifende Speicherung

**Originalprompt von Benjamin**

> Ich möchte noch ein user für saatklar anlegen können für ein login. um seine Daten zu speichern falls der Benutzer in ein paar monaten wider kommt. erstelle unten links auf den seiten dads anmelde fenster in der app.

**Aufteilung.** Benjamin legte die dauerhafte Verfügbarkeit und die Platzierung unten links fest. Codex entschied sich für ein optionales Konto mit Benutzername und Passwort, einen weiterhin verfügbaren Gastzugang und eine Sitzungsdauer von 30 Tagen. Nach Ablauf ist eine erneute Anmeldung mit denselben Daten möglich.

**Umsetzung.** Codex ergänzte das Anmeldefenster in der gemeinsamen Navigation sowie Registrierung, Anmeldung und Abmeldung auf dem Server. MongoDB speichert die Passwörter als gesalzene PBKDF2-Prüfwerte und für jede Sitzung den Hash eines zufälligen Tokens. Der Browser erhält das Token in einem HttpOnly-Cookie. Die Registrierung überträgt Gasttermine, Ertragsplanung und Verwaltungsrechte für eigene Pflanzen in einer Transaktion. Beim Login in ein vorhandenes Konto bleiben Gastdaten getrennt. Der Katalog einschliesslich der Bilder bleibt öffentlich.

**Prüfung.** Codex erstellte mit Playwright in Chrome eine temporäre Gastpflanze, einen Termin und eine Ertragsplanung. Nach der Registrierung und Abmeldung waren die übertragenen Planungsdaten im Gastprofil nicht mehr sichtbar. Ein zweites Browserprofil mit 375 Pixeln Breite wies das falsche Passwort zurück. Mit dem richtigen Passwort waren Termin, Planung und Löschschaltfläche der eigenen Pflanze verfügbar. Eine Kalenderänderung mit veraltetem Anmeldestatus wurde abgewiesen. Die Löschung einer Ertragsposition blieb nach dem Neuladen bestehen. Codex entfernte das Testkonto und die Testdaten. Typprüfung und Produktionsbuild waren erfolgreich.

**Grenzen.** Die Tests liefen lokal in zwei Browserprofilen. Ein mehrmonatiger Zeitraum und das produktive Deployment wurden nicht geprüft. Eine Passwortwiederherstellung ist bislang nicht umgesetzt.

## 6.4.8 27. Dezember 2026 – Navigation und Bedienbarkeit

Benjamin wünschte die Bezeichnung «Pflanzenbibliothek» und den Saatkalender direkt darüber. Codex änderte die gemeinsame Navigation und den Rückweg aus der Detailansicht. In Chrome wurden Reihenfolge, aktive Menüpunkte, Zielseiten und Seitenbreite bei 1280 und 375 Pixeln geprüft. Die Typprüfung war fehlerfrei. Für «Mein Garten» und «Mein Kalender» wurden anhand der leeren Gastansichten Gestaltungsvorschläge erarbeitet. Diese Vorschläge sind noch nicht umgesetzt.

## 6.4.9 27. Dezember 2026 – Übersicht und persönlicher Kalender

**Originalprompt von Benjamin**

> wenn ich durch die seiten klicke möchte ich diesen blauen rand nicht sehen bitte. Und versuche die èbersichtsseite und mein kalender besser zu gestalten sinnvoller übersichtlicher und einfach

Codex entfernte den Rahmen an programmatisch fokussierten Überschriften. Bedienelemente behalten ihre Tastaturmarkierung. Die Übersicht zeigt bis zu drei passende Pflanzen aus dem aktuellen oder nächsten verfügbaren Anbaumonat. Offene Aufgaben lassen sich direkt erledigen. In «Mein Kalender» stehen Monatsansicht und Termine vor den aufklappbaren Pflanzendetails. Die Tageswahl übernimmt das Datum für neue Termine.

Die Prüfung in Chrome umfasste die Navigation bei 1280 und 375 Pixeln Breite sowie die Auswahl eines Tages, das Speichern einer Tomatenernte, die Erledigung auf der Übersicht und die Filterung im Kalender. Nach dem ersten Test reservierte Codex für die Anmeldung auf dem Handy einen eigenen Bereich unterhalb der scrollbaren Ansicht. Der erneute Test verlief erfolgreich. Der temporäre Termin wurde entfernt.

## 6.4.10 27. Dezember 2026 – Private Pflanzenbibliothek

**Originalauszug von Benjamin**

> wenn andere Nutzer, ihre Pflanzen selber hinzufügen dass diese nur bei sich gespeichert werden und für andere nutzer nicht sichtbar sind

Benjamin wünschte, dass eigene Pflanzen nach dem erneuten Anmelden verfügbar bleiben. Codex begrenzte die Datenbankabfragen auf den gemeinsamen Katalog und die Einträge des angemeldeten Kontos oder Gastbrowsers. Damit ersetzt diese Änderung die öffentliche Sichtbarkeit eigener Pflanzen aus Abschnitt 6.4.7. Fotos, Kalenderbuchungen, Importe und Löschaktionen prüfen die Zuordnung ebenfalls. Neue Pflanzen erhalten eine vom Besitzer und Namen abgeleitete Kennung, damit mehrere Konten denselben Namen verwenden können. Ein vorgefundener älterer Eintrag ohne Besitzer bleibt unverändert gespeichert und ausgeblendet.

Codex ergänzte den Filter «Nur eigene Pflanzen» und prüfte die Umsetzung lokal in Chrome mit zwei temporären Konten. Ein Gast erfasste eine Pflanze mit Foto und übernahm sie bei der Registrierung. Das zweite Konto sah zunächst nur 100 Katalogpflanzen. Fremde Bildabrufe, Terminbuchungen, Importe und Löschversuche wurden abgewiesen. Das zweite Konto konnte eine eigene gleichnamige Pflanze anlegen. Nach der Anmeldung mit dem ersten Konto im zweiten Browserprofil war die ursprüngliche Pflanze samt Bild verfügbar. Die Testdaten wurden entfernt. Typprüfung und Build waren erfolgreich.
