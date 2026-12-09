# CEH Lernen

Lern-App für die CEH-v13-Prüfung (Certified Ethical Hacker): Lernweg, Lektionen (DE/EN), Übungsfragen, Karteikarten mit Wiederholung, Probeprüfung, Spickzettel, Fortschritt. Dunkel/Hell umschaltbar.

- Reine Web-App (PWA) ohne Build-Schritt, läuft über GitHub Pages.
- Sync über Supabase (Projekt „rezeptbuch“, Tabelle `ceh_state`, Einrichtung: `supabase/ceh-einrichten.sql`). Ohne Anmeldung bleibt der Fortschritt im Gerät.
- Inhalte: `content/mXX.js` je Modul, `content/cheats.js` Spickzettel. Eigene Übungsinhalte zu den offiziellen Themen, keine Original-Prüfungsfragen.
- Nach Änderungen `VERSION` in `sw.js` und `?v=` in `index.html` erhöhen.
