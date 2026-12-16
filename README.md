# Klassen-Tools

Kleine Werkzeuge für den Unterricht, als Web-App für Laptop und iPad:

- **Lärmampel Korallenriff** – je länger es leise ist, desto mehr bunte Fische schwimmen ins Riff. Bei Lärm verstecken sie sich. Schallschwelle mit Voreinstellungen für Stillarbeit (32) und Gruppenarbeit (50), Live-Messung der Lautstärke auf dem Startbildschirm.
- **Lärmeisen** – solange es leise ist, bauen Ameisen ganze Szenen: Park mit Drachen, Raketenstart, Piratenbucht, Zirkus und Wintermärchen. Lärm wird zu Wind, der sie umweht.

- **Mündliche Noten** (`muendliche-noten/`) – SuS wie im Sitzplan anordnen und mündliche Mitarbeit mit einem Tipp erfassen. Mehrere Klassen, wählbares Bewertungsschema (+/0/−, ++ bis −−, Noten 1–6, mit Tendenz, Punkte 0–15), Übersicht, CSV-Export und Backup. Alle Daten bleiben im Browser des Geräts, die App kann nichts ins Internet senden (`connect-src 'none'`).

Korallenriff und Lärmeisen messen nur die Lautstärke, direkt auf dem Gerät. Es wird nichts aufgenommen, gespeichert oder verschickt.

Dazu im Ordner `musik-ueben/`:

- **Musik üben** – Tastenlauf (Klavier lernen mit fallenden Noten) und Saitenlauf (Gitarre lernen, mit Stimmgerät). Das Mikrofon erkennt die gespielten Töne, ebenfalls nur auf dem Gerät.
