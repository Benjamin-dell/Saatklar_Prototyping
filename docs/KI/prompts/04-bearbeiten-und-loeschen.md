# 04 – Einzelne Termine löschen, eigene Pflanzen bearbeiten

Zwei getrennte Aufträge, zwei Commits.

```text
Auftrag A: Einzelne Termine sollen sich in «Mein Kalender» löschen lassen.
Die API unterstützt das bereits (action: 'remove' in src/routes/api/calendar/+server.ts). Ergänze in der Terminliste eine zurückhaltende Schaltfläche «Löschen» mit Bestätigung, Erfolgsmeldung und eindeutigem aria-label. Andere Termine derselben Pflanze bleiben erhalten. Prüfe: löschen, abbrechen, Seite neu laden.
```

```text
Auftrag B: Eigene Pflanzen sollen sich bearbeiten lassen. Zeige zuerst einen Plan.
Verwende das bestehende Formular und dieselbe Validierung wie beim Anlegen, ohne sie zu kopieren. Nur die besitzende Person darf ändern, Katalogpflanzen bleiben geschützt. Das Foto bleibt erhalten, wenn kein neues gewählt wird. Geplante Termine müssen weiter zur Pflanze gehören. Beachte: Die _id wird aus Besitzer und Name abgeleitet, darf sich beim Umbenennen aber nicht ändern.
Prüfe: ändern, umbenennen, doppelter Name, Zugriff mit einem zweiten Konto.
Dokumentiere die Funktion in README Kap. 4.1.3 mit neuem Screenshot.
```
