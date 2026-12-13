# CEH Lernen

Lern-App für die CEH-v13-Prüfung (Certified Ethical Hacker): Lernweg, Lektionen (DE/EN), Übungsfragen, Karteikarten mit Wiederholung, Probeprüfung, Spickzettel, Fortschritt. Dunkel/Hell umschaltbar.

- Reine Web-App (PWA) ohne Build-Schritt, läuft über GitHub Pages.
- Sync über Supabase (Projekt „rezeptbuch“, Tabelle `ceh_state`, Einrichtung: `supabase/ceh-einrichten.sql`). Ohne Anmeldung bleibt der Fortschritt im Gerät.
- Eigene Konten: Jeder kann sich unter Mehr → Konto & Sync registrieren. Voraussetzung in Supabase: „Allow new users to sign up“ an, „Confirm email“ aus. `supabase/eigene-konten.sql` sorgt dafür, dass nur Lias Konto Rezeptbuch-Daten lesen und ändern kann. Beim Abmelden wird der Fortschritt vom Gerät gelöscht (er bleibt im Konto).
- Inhalte: `content/mXX.js` je Modul, `content/cheats.js` Spickzettel. Eigene Übungsinhalte zu den offiziellen Themen, keine Original-Prüfungsfragen.
- Nach Änderungen `VERSION` in `sw.js` und `?v=` in `index.html` erhöhen.
- Android-App (APK): Capacitor-Hülle, die die Web-App von GitHub Pages lädt (neue Inhalte kommen automatisch). Gebaut per GitHub Actions (`.github/workflows/apk.yml`), Download: https://github.com/Lianeh-pixel/ceh-lernen/releases/download/apk/ceh-lernen.apk. Braucht das Repo-Geheimnis `KEY_PASS`; beim ersten Bau wird der Signaturschlüssel erzeugt und verschlüsselt als `native/ceh.jks.enc` abgelegt. Symbole neu erzeugen: `node native/make-res.js`.
