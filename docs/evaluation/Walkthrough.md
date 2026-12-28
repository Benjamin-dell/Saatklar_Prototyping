# Kognitiver Walkthrough am 28.12.2026

KI-gestützte Inspektion durch Codex ausgehend von `f6d8282`. Keine Testpersonen, Zeiten oder Erfolgsquoten. Das Beispiel greift die Antworten von [P1](SW14-P1.md) auf. Für jede Aufgabe wurde geprüft, welches Ziel eine Person mit wenig Gartenerfahrung verfolgt, welche Aktion sie sieht, wie sie diese dem Ziel zuordnet und woran sie den Fortschritt erkennt. Die vermuteten Schwierigkeiten sind Hypothesen.

| Ziel | Sichtbare Aktion und Zuordnung | Rückmeldung und mögliche Hürde |
|---|---|---|
| A1 · Gemüse im April direkt säen | «Saatkalender» passt zur Suche nach einem Monat. «Gemüse», «Apr» und «Direktsaat» kombinieren. | Die Liste enthält Karotte und Radieschen. Die Markierung zeigt den Monat. Wer «Beispielablauf» stehen lässt, könnte andere Tätigkeiten mit Aussaat verwechseln. |
| A2 · Auswahl für einen 10-l-Kübel begründen | Der Hinweis über den Filtern erklärt, dass der Name die Details öffnet. Unter «Balkon-Eignung» steht bei Radieschen «Kübel ab 8 l». | Der Kübel reicht laut Katalog. Zum Vergleichen führte «Zur Pflanzenbibliothek» aus der gefilterten Liste heraus. Browser-Zurück war möglich, aber der sichtbare Weg passte nicht zum Ziel. |
| A3 · Erntebeginn finden | In den Details bis «Saisonablauf» scrollen. «Ernte frühestens im Juni» beantwortet die Frage direkt. | Der Zusatz nennt Einflüsse auf den Termin. Auf kurzen Bildschirmen liegt die Angabe unterhalb des ersten Ausschnitts. Prüfen, ob die Person weiter scrollt. |
| A4 · 20 Pflanzen einschätzen | «Ertrag für Radieschen berechnen» verbindet die Kultur mit dem Rechner. Für Stückzahlen von «Anbaufläche» zu «Anzahl Pflanzen» wechseln. | Für 20 erscheinen 300–700 g. Bei der Voreinstellung könnte die Zahl versehentlich als Fläche eingegeben werden. Einheit mit abfragen. |
| A5 · Doppelte Menge vergleichen | Zuerst die Spanne für 20 merken, dann die Eingabe auf 40 ändern. | 40 Pflanzen ergeben 0.6–1.4 kg (600–1’400 g). Nach der Vereinfachung ist nur die aktuelle Spanne sichtbar. Beide Grenzen verdoppeln sich. Wer beide Varianten zur Planung hinzufügt, summiert sie. Nach dem Unterschied zwischen Vergleich und Summe fragen. |

## Entscheidung und Nachprüfung

Der Rückweg betrifft bereits den Vergleich vor der Auswahl. Beim Einstieg über den Saatkalender bleibt dieser in der Navigation aktiv. [Zurück zum Saatkalender](../screenshots/17-mobil-ernte.png) führt zur bestehenden Auswahl. Der Einstieg über die Bibliothek behält sein bisheriges Ziel. Die Filter gelten innerhalb der laufenden Ansicht. Ein kopierter Detaillink enthält keine Filter.

Der [Chrome-Test](../../tests/browser.cjs) vergleicht nach dem sichtbaren Rückweg bei 375 Pixeln und Browser-Zurück bei 820 Pixeln die vier Auswahlfelder und die vollständige Namensliste mit dem Ausgangszustand. Der [Folgetest](Testprotokoll-Vorlage.md) soll zeigen, ob Menschen den Weg finden. Weitere Änderungen an Begriffen und Reihenfolge hängen von diesen Beobachtungen ab.
