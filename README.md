# SLG Rheinfels e.V. – Website

Heller, mobil-optimierter Neubau von http://www.slg-rheinfels.de.
Statisches HTML/CSS/JS, kein Build-Schritt, Schriften lokal (keine Google-Fonts-Anfragen).

**Aktueller Stand:** Die Seite läuft noch als Projekt unter https://attallah.de/slg-rheinfels/
(Ordner `slg-rheinfels/` im Repo `dattallah.github.io`). Dieses Repo ist die künftige eigenständige Quelle für
slg-rheinfels.de. Bis zum Umzug Änderungen **in beiden Repos** machen oder nur hier und dann rüberkopieren.

## Dateien

- `index.html` – Onepager: Verein, Schießstätten, Disziplinen, Termine 2027, Erfolge, Gemeinschaft, Links, Kontakt
- `impressum.html` – Impressum (§ 5 DDG) & Datenschutz
- `main.js` – Navigation und Terminkalender. Die Termine stehen im Array `RAW`
  (aus dem GMX-Kalender des Vereins, Stand 23.12.2026). Für das nächste Jahr `YEAR`, Array und
  `download/SLG-Rheinfels-Kalender-2027.pdf` tauschen, dazu Jahreszahlen und `main.js?v=` in `index.html`.
- `style.css` – Farben als Variablen in `:root` (Logo-Orange `--accent`, Blau `--steel`)
- `ANLEITUNG-IONOS.md` – Schritt-für-Schritt-Anleitung für den Webmaster (DNS bei 1&1/IONOS)

Inhaltlicher Stand Nov. 2026: Gürather Höhe gibt es nicht mehr; Pesch montags (alle 2 Wochen) = Kurzwaffe 25 m Präzision,
samstags = Mehrdistanz; Aldenhoven mittwochs (alle 2 Wochen) dynamisch 3–50 m, jeder zweite Termin zusätzlich Langwaffe 100 m.
Vorstand laut Registereintrag 2024: Kläs, Lehnardt, Müller.

## Go-Live auf slg-rheinfels.de (Checkliste)

**Achtung:** GitHub Pages für dieses Repo erst am Umstellungstag aktivieren. Ein aktives Pages-Projekt mit gleichem Namen
überlagert `attallah.de/slg-rheinfels/`, und mit Custom Domain leitet es dorthin um, bevor das DNS steht.

1. Datei `CNAME` mit Inhalt `slg-rheinfels.de` anlegen.
2. In `index.html` und `impressum.html` die Zeile `<meta name="robots" content="noindex">` entfernen.
3. Footer-Link „Neugestaltung · attallah.de“ entfernen oder ändern.
4. Settings → Pages: „Deploy from a branch“, `main`, `/ (root)`; Custom domain `slg-rheinfels.de`.
5. Webmaster stellt DNS um (siehe `ANLEITUNG-IONOS.md`).
6. Nach Zertifikatsausstellung „Enforce HTTPS“ aktivieren.
7. Im Repo `dattallah.github.io` den Ordner `slg-rheinfels/` löschen und den Kartenlink auf https://slg-rheinfels.de ändern.

## Vor dem Go-Live mit dem Verein klären
- Bildrechte und Einverständnis der abgebildeten Personen.
- Datenschutztext rechtlich prüfen lassen.
