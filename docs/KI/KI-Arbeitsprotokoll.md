# Saatklar – KI-Arbeitsprotokoll und Prompts

**Stand 30. Dezember 2026** · Benjamin Anderegg · [Zur KI-Deklaration](../../README.md#6-ki-deklaration)

Die Einträge bilden den jeweiligen Entwicklungsstand ab. Für die aktuelle Bedienung siehe [Kapitel 7](../../README.md#7-anhang-optional). Die [Prompt-Sammlung](prompts/README.md) ist ein Archiv von Vorschlägen.

Die Zeitangaben stammen aus den gespeicherten Projektständen und entsprechen der Schweizer Ortszeit (MEZ). Sie zeigen, wann eine Änderung festgehalten wurde. Die genauen Zeitpunkte einzelner KI-Anfragen sind unbekannt. Die Zitate behalten die ursprüngliche Schreibweise.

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

## 6.4.11 28. Dezember 2026 – Überarbeitung der Dokumentation und Agentenkonfiguration

**Werkzeug.** Benjamin nutzte Claude selbst und stellte die Ergebnisse eigenständig als ZIP-Datei zusammen.

**Auftrag, auszugsweise im Original**

> Readme verbessern, dass die Anforderungen vom Modul erreicht werden
> KI AGENTS.MD erstellen
> Feedback aus Semesterwoche 14 soll im Reamdme festgehalten werden aber weis nicht wie

**Umsetzung.** Claude verglich den Stand `64bfbd7` mit den Bewertungskriterien des Moduls Prototyping im HS 26. In der README ergänzte Claude Screenshots mit Beschreibungen, Diagramme zu Phasen, Ablauf und Datenmodell, bekannte Grenzen sowie die Beschreibungen der bereits umgesetzten Erweiterungen 4.1.2 bis 4.1.6. Kapitel 3.5 erhielt eine Tabellenstruktur ohne Resultate. Anleitungstexte der Vorlage wurden entfernt, die Bedienungsanleitung kam in den Anhang. Das Paket enthielt den [Agentenentwurf](Agentenentwurf.md), die Prompt-Sammlung, `.env.example` und die Protokollvorlage. Der Anwendungscode blieb unverändert.

**Prüfung.** `npm run check` und `npm run build` liefen fehlerfrei. Claude startete die App lokal mit einer separaten Testdatenbank (FerretDB statt MongoDB) und prüfte in Chrome Terminplanung, doppelte Termine, Abschliessen, Suche, Details und Ertragsplanung sowie die Seitenbreite bei 375 Pixeln. Dabei fielen Schwächen auf: Die Zurück-Taste wechselt nicht zwischen den Ansichten, Pflanzendetails gehen beim Neuladen verloren, einzelne Termine lassen sich nicht löschen und bei Datenbankausfall erscheint eine englische Fehlerseite.

**Grenzen.** Registrierung, Anmeldung und Foto-Upload wurden dabei nicht erneut geprüft. Die Screenshots der Version vom 30.11.2026 wurden nachträglich aus dem Commit `717a024` erzeugt. Damals fehlten persönliche Angaben zur Evaluation. Die Nachträge 6.4.13 und 6.4.14 dokumentieren die später erhaltenen Angaben.

## 6.4.12 Technische Prüfung am 28.12.2026

**Auftrag an Codex.** «Schau dir dies an nimm dies und verwende es für meine App um die best möglichste Note zu erhalten. Falls fragen besten gerne rückfragen»

**Umsetzung.** Codex verglich das Paket mit Commit 64bfbd7, integrierte die Dokumentation und legte die vorgeschlagene Agentenkonfiguration als [Entwurf](Agentenentwurf.md) ab. Der lokale Testplan v3 fragt nach der Erntezeit. Deshalb ersetzte Codex die in der Vorlage vorgeschlagene Frage zur Terminplanung. Codex ergänzte User Stories, technische Tests, Detailadressen, Browsernavigation, das Löschen einzelner Termine und deutsche Fehlerseiten.

**Prüfung.** Sechs Tests mit Node.js 24 bestanden. Svelte meldete keine Fehler oder Warnungen, der Netlify-Build gelang. Lokale HTTP-Aufrufe ergaben für eine unbekannte Adresse 404 und bei unerreichbarer lokaler MongoDB 503. Chrome mit Playwright bei 375 und 1280 Pixeln Breite und simulierten MongoDB-Abfragen im Arbeitsspeicher bestätigte Zurück und Vorwärts, den Erhalt der Tomatendetails nach Neuladen und den Hinweis bei unbekannter Kennung. Nach Abbruch blieben beide Termine sichtbar, nach bestätigtem Löschen und Neuladen genau einer. Die produktive Datenbank war an diesen Prüfungen nicht beteiligt. Die damals vorliegenden Screenshots aus dem Paket wurden später durch die Aufnahmen in Abschnitt 6.4.16 ersetzt. Die Bewertungsvorgaben für das laufende Semester und persönliche Testbeobachtungen lagen nicht vor.

## 6.4.13 Auswertung des Onsite-Reviews in SW 14

Benjamin lieferte den Test-Commit, freie Eindrücke und Antworten auf die fünf Aufgaben samt Nachfragen. Codex anonymisierte die Angaben als P1 und P2, fasste sie sinngemäss zusammen und ordnete die Befunde den Prüffragen und Erweiterungen zu. Die Priorisierung ist eine nachträgliche Einschätzung anhand der Abhängigkeiten zwischen den Aufgaben. Moderation, Zeitmessungen, selbstständige Aufgabenerfolge und die Ursache späterer Codeänderungen wurden nicht aus dem Testplan abgeleitet.

Der Commit 717a0247 wurde lokal verifiziert. Die beiden PDF-Fassungen hatten denselben extrahierten Text. Im Projekt liegt die zuletzt bereitgestellte Datei. Die Nachweise stehen in Kapitel 3.5 und unter docs/evaluation.

## 6.4.14 Durchführung und Änderungen nach dem Review

Benjamin bestätigte den 16. Dezember 2026, die Moderation vor Ort mit zwei Mitstudenten und die Aufforderung zum lauten Denken. Er führte die verbesserten Bilder, die vereinfachte Darstellung und die Integration des Saatkalenders auf das Feedback zurück. Codex ergänzte die Angaben in den anonymisierten Notizen und in Kapitel 3.5, verglich den Teststand mit den Commits 6f91fb0 und 64bfbd7 und verlinkte die Änderungen in Kapitel 4. Der abgefragte GitHub-Stand von main entsprach 64bfbd7. Die Git-Historie belegt die Umsetzung. Die Zuordnung zum Feedback beruht auf Benjamins Angaben.

## 6.4.15 Dokumentationsabgleich am 28. Dezember 2026

**Originalprompt von Benjamin**

> Passe bitte meine ganze dokumentation dem jetztigen stand an dass alles auf dem neusten stand ist bitte

Codex glich README, Webseitenübersicht, Importhinweise, Testvorlage und KI-Unterlagen mit dem lokalen Code ab. Die README unterscheidet Teststand, Screenshots und jüngste lokale Änderungen. Die Einordnung der Varianten in Abschnitt 3.3 ist eine rückblickende Analyse. Die damals fehlenden Skizzen und die Journey Map wurden in Abschnitt 6.4.17 nachgereicht.

Alle sechs Tests bestanden. Der Trockenlauf prüfte 100 Katalogeinträge ohne Datenbankverbindung. Svelte meldete keine Fehler oder Warnungen. Der Netlify-Build gelang. Die lokalen Markdown-Verweise und die XML-Struktur beider Diagrammseiten wurden geprüft. Die Diagramme wurden nicht in Draw.io gerendert. Externe Links und das öffentliche Deployment waren nicht Teil dieses Durchgangs.

## 6.4.16 Aktuelle Browseraufnahmen am 28. Dezember 2026

Auf Benjamins Wunsch aktualisierte Codex die [Aufnahmen](../screenshots) selbstständig mit Playwright und Chrome. Zehn Bilder wurden ersetzt und vier ergänzt. Die Testversion vom 30. November im Evaluationsordner blieb unverändert.

Die lokale App verwendete die 100 Katalogeinträge und simulierte Daten im Arbeitsspeicher. Das Beispieldatum 12. April 2027 passt zur April-Aufgabe. Die mobile Darstellung wurde bei 375 Pixeln Fensterbreite aufgenommen. Die Tomatendetails wurden nach dem Neuladen erfasst. Nach Bestätigung des Löschdialogs blieben zwei der drei Apriltermine sichtbar. Für die Fehlerseiten wurden die HTTP-Statuscodes 404 und 503 geprüft. Die Bildhöhen wurden nach Sichtprüfung angepasst. Die Aufnahmen belegen die Oberfläche, keine erneute Nutzerevaluation.

## 6.4.17 Konzeptunterlagen am 28. Dezember 2026

Benjamin stellte die [sechsseitige Konzeptdokumentation](../artefakte/Abgabe_Prototyping_Saat-und-Ernteplaner_aktualisiert.pdf) bereit. Codex übernahm die unveränderte PDF, exportierte die Seiten mit PDFKit als PNG und prüfte die Darstellungen. Die Abschnitte 3.1 bis 3.3 verknüpfen die Originale mit den Entscheidungen und dem aktuellen Funktionsumfang. Das Feedback zum Kartoffelkübel stammt aus der Ideenbesprechung vor dem Onsite-Review. Die Angabe von 30 Litern stammt aus dem Projektkatalog. Der KI-Hinweis auf Seite 6 wurde in Kapitel 6.1 berücksichtigt.

## 6.4.18 Abgleich mit Moodle und Vorlesung 12 am 28. Dezember 2026

Benjamin stellte die README-Vorlage, die Ideenfindung, Vorlesung 12 und die Moodle-Abgabehinweise bereit. Codex verglich die Kapitel und Nachweisfelder, ergänzte die Rückverfolgbarkeit der Anforderungen und erstellte eine Abgabecheckliste mit einem Vorschlag für den selbst gesprochenen Rundgang. Die Ideenfindungsdateien waren bytegleich. Für Kapitel 4.1.5 wurde die Tomate im Kalender ausgewählt und der sichtbare Ablauf mit den Beispieldaten aus Abschnitt 6.4.16 in Chrome aufgenommen. Die öffentliche Sichtbarkeit des GitHub-Repositories und der HTTP-Status 200 der Netlify-Startseite wurden ohne Anmeldung geprüft. Die Abgabe wurde nicht eingereicht.

## 6.4.19 Abgleich mit dem Moodle-Export am 28. Dezember 2026

Codex verglich die Übungen aus dem bereitgestellten Archiv mit der Dokumentation. Die README-Vorlage, die Ideenfindung und die Konzeptdatei stimmten mit den bereits vorliegenden Dateien überein. Die [Issue Map](../evaluation/SW14-Issue-Map.md) wurde nachträglich aus den beiden anonymisierten Protokollen erstellt. Eine einfache AGENTS.md ist gemäss Übung 11 empfohlen und wird hier als Teil der Arbeitsweise dokumentiert.

Der Figma-Prototyp wurde in einem separaten Chrome-Profil ohne Anmeldung geöffnet. Die Übersicht, die Bibliothek und der Kalender waren erreichbar. Zwei Bildschirmaufnahmen dokumentieren den Entwurf. Die separate Detailansicht blieb im getesteten Klickweg unbestätigt. Der [Übungsabgleich](../Abgabe.md) trennt vorhandene Belege von offenen Fragen.

## 6.4.20 Eigenleistung bei den Workflows und Kontext der Skizzen

Benjamin bestätigte, dass er die Workflows und die visuelle Gestaltung des Figma-Mockups eigenständig und ohne KI erarbeitet hat. Auch Figma Make kam dabei nicht zum Einsatz. Die Crazy 8s entstanden im Rahmen einer gemeinsamen Unterrichtsübung mit wenig Zeit für die Skizzen. Codex ergänzte diese Angaben in den Kapiteln 3 und 6 sowie im Übungsabgleich. Die spätere Unterstützung bei der Dokumentation ist in Abschnitt 6.4.17 beschrieben.

## 6.4.21 Nachgereichte Antworten zu SW 14

Benjamin ergänzte die fünf Antworten, die Abschlussfragen und den Gesamteindruck von P1 sowie den Gesamteindruck von P2. Codex führte die Angaben anonymisiert zusammen, verglich die Angaben von P1 mit dem Katalog und den Ertragswerten im Commit 717a0247 und ergänzte I8 zum Flächenbedarf. Die Ergänzung gehört zum bestehenden Review. Aus den Antworten wurden keine Bearbeitungszeiten oder selbstständigen Erfolgsquoten abgeleitet.

## 6.4.22 Überarbeitung und Abnahme am 28. Dezember 2026

**Auftrag.** Benjamin bat um Verbesserungen mit Blick auf die Maximalbewertung und autorisierte GitHub-Issues, Commits und die Veröffentlichung auf main. Die folgenden Entscheidungen und Prioritäten stammen aus der technischen Auswertung durch Codex.

**Umsetzung.** Codex erstellte vier Issues, trennte die bisherigen lokalen Änderungen in thematische Commits und bearbeitete anschliessend die offenen Punkte. Die Tätigkeitsfilter greifen auf vollständige Monatslisten zu. Der Ertragsvergleich zeigt Fläche und doppelte Menge, ohne den Vergleichswert mitzuzählen. Eigene Pflanzen lassen sich mit demselben Formular ändern. Neue Kennungen sind unabhängig vom Namen. Bestehende Kennungen bleiben erhalten. Der Import berücksichtigt ausschliesslich Einträge ohne Besitzerkennung.

**Prüfung und Korrekturen.** Ein Abgleich von 4’800 Kombinationen erklärte die Grenzen der kompakten Jahresansicht. Der erste mobile Durchgang zeigte ausserhalb des Ausschnitts liegende Monate. Der gewählte Monat wird nun im sichtbaren Bereich positioniert. Die Tastatur- und Labelbefunde von axe wurden korrigiert. Bei der Sichtprüfung fiel zusätzlich der Einheitenwechsel zwischen den Spannen für 20 und 40 Radieschen auf. Der direkte Vergleich verwendet nun für beide Werte Gramm. Die [Prüfungen](../Pruefbericht.md) liefen mit einem lokalen MongoDB Replica Set und eigenen Testbildern auf Basis der vorhandenen Illustrationen. Codex aktualisierte die Bildnachweise, den Übungsabgleich und die Projektdokumentation.

**Grenzen.** Die Messwerte betreffen den Datenabgleich und technische Abläufe. Sie ersetzen keine zweite Nutzerevaluation. Eine solche wurde nicht durchgeführt. Die Note wird durch die Dozierenden festgelegt.

## 28. Dezember 2026 – Rückweg, Filter und Ernteschätzung

Codex prüfte die fünf Aufgaben in einem [Walkthrough](../evaluation/Walkthrough.md) und ergänzte den Rückweg zur gefilterten Liste sowie die Vorlage für eine weitere Evaluation. Benjamin wünschte gleich hohe Filter und eine einfachere Ergebnisanzeige. Codex entfernte die automatische Verdopplung und die Platzbedarfsrechnung aus der Ergebniskarte, passte die Tests an und erneuerte die betroffenen Browseraufnahmen mit isolierten Beispieldaten. Die Ertragsschätzung nach Fläche oder Anzahl und das Speichern einzelner Positionen bleiben erhalten. 15 Fachtests, Typprüfung, Build und Chrome-Lauf mit axe waren erfolgreich.

Codex glich die Issue Map, Anforderungen und das Änderungsprotokoll mit der vereinfachten Ansicht ab und ergänzte die Klickfolge und einen Textvorschlag für die persönliche Videoaufnahme in der [Abgabecheckliste](../Abgabe.md).

Codex verbreiterte auf Benjamins Wunsch das Formular für eigene Pflanzen, ordnete die Saisonphasen je nach Platz in vier, zwei oder einer Spalte an und prüfte die Darstellung mit isolierten Daten in Chrome. Die Aufnahmen für Erfassung und Bearbeitung wurden erneuert.

### 28. Dezember 2026 · Prüfung vor der Veröffentlichung

Auf Benjamins Auftrag zur Fehlersuche, Dokumentation und Veröffentlichung korrigierte Codex die Vorauswahl der Tätigkeit bei gefilterten Kalenderterminen, den Rückweg, Meldungen beim Ansichtswechsel und die serverseitige Prüfung ganzer Pflanzenzahlen. Der erweiterte Chrome-Test prüft auch das Bearbeiten, Abschliessen, Wiederöffnen und Löschen eines Termins. Bei 40 Radieschen erwartete der erste Test Gramm. Die App zeigt denselben Wert in Kilogramm. Codex korrigierte die Erwartung und den Leitfaden der Folgerunde. Die historischen Antworten blieben erhalten. Der wiederholte Lauf mit temporärer MongoDB war erfolgreich.

### 28. Dezember 2026 · Abgleich mit dem Bewertungsraster

Benjamin bat um die Überprüfung der Pflichtfelder und nachvollziehbare Belege zu allen Kriterien. Codex verglich die README mit der bereitgestellten Vorlage, ergänzte die [Bewertungsnachweise](../Bewertungsnachweise.md), prüfte die Codestellen am Stand 0817cd1 und führte die 15 Fachtests erneut aus. Für Kapitel 4.2.2 und 4.2.3 wurden Ausschnitte aus den Testdateien und aus der Konsolenausgabe zusammen in Chrome dargestellt und aufgenommen. Die Zahlen stammen aus diesem Lauf. Die Bilder sind für die Dokumentation zusammengestellte Auszüge. Für den historischen Commit ergab die Abfrage der öffentlichen GitHub-Status- und Deploymentdaten keinen eigenen Link zur damaligen App.

### 28. Dezember 2026 · Review-Stand zugänglich machen

Nach der Suche nach dem damaligen Link beauftragte Benjamin Codex mit der Bereitstellung des Teststands. Codex erstellte aus Git eine [statische Rekonstruktion](../Pruefbericht.md#rekonstruktion-des-review-stands) mit eigenem Browser-Speicheradapter. Die Ergänzungen betreffen Archivhinweis, Navigation, Speicherung, Build und technischen Browserlauf. Die Aufnahmen in `docs/evaluation/version-2026-11-30` blieben unverändert. Das Archiv ist keine weitere Evaluation.

Auf Benjamins Wunsch entfernte Codex das Kategoriesymbol und dessen Abstand aus der Ernteschätzung. Der Browsertest prüft die Überschrift als erstes Element der Karte. Die Archivfassung bleibt unverändert.

### 30. Dezember 2026 · Abgabekontrolle

Codex verglich die lokale Aufgabenstellung mit dem Moodle-Export, die Kapitelstruktur und Pflichtfelder mit beiden vorliegenden Vorlagen sowie die GitHub-ZIP mit dem Arbeitsstand 76ba75f. Die technische Kontrolle der separaten Aufnahme verwendete lokal AVFoundation für Bildstichproben und Tonpegel sowie macOS Vision für sichtbare Funktionsbegriffe im Abstand von zwei Sekunden. Die Aufnahme wurde dabei weder verändert noch ins Repository aufgenommen. Die Zeitmarken in der [Checkliste](../Abgabe.md) zeigen die erkennbaren Abläufe. Aus dem Pegel lässt sich die Urheberschaft des Kommentars nicht ableiten.

Benjamin bestätigte, dass er den Videokommentar selbst frei gesprochen hat. Der frühere Textvorschlag wurde nicht verwendet. Codex ergänzte die Zeitmarken, aktualisierte die Angaben zur Aufnahme und legte Lizenztexte ausgewählter installierter Pakete unter [Lizenzen](../Lizenzen) ab.

### 30. Dezember 2026 · Technische Abschlussprüfung

Codex wiederholte auf Benjamins Wunsch Katalogprüfung, Fachtests, Typprüfung, Build und Browserprüfungen. Schreibende Tests der aktuellen App liefen mit temporärer MongoDB. Zusätzlich prüfte Codex die Live-App und das Archiv sowie die Struktur der Abgabe. Die [Ergebnisse](../Pruefbericht.md#abschlussprüfung-am-30-dezember-2026) ergänzen die vorhandene Nutzerevaluation. Code und Video blieben unverändert.
