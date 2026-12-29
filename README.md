# SLG Rheinfels e.V. – Website

Heller, mobil-optimierter Neubau von http://www.slg-rheinfels.de.
Statisches HTML/CSS/JS, kein Build-Schritt, Schriften lokal (keine Google-Fonts-Anfragen).

**Aktueller Stand:** Dieses Repo gehört dem GitHub-Konto `slgrheinfels` und ist die Hauptquelle; `dattallah` arbeitet als
Collaborator mit. Bis zur Domain-Umstellung läuft eine Kopie unter https://attallah.de/slg-rheinfels/
(Ordner `slg-rheinfels/` im Repo `dattallah.github.io`). Bis dahin Änderungen in beide Repos übernehmen.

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

Pages-Einstellungen gehen nur mit dem Login `slgrheinfels`.

1. Erledigt: `CNAME` angelegt, `noindex` entfernt.
2. Settings → Pages: „Deploy from a branch“, `main`, `/ (root)`; Custom domain `slg-rheinfels.de`.
3. DNS bei IONOS umstellen (siehe `ANLEITUNG-IONOS.md`), `www` als CNAME auf `slgrheinfels.github.io`.
4. Nach Zertifikatsausstellung „Enforce HTTPS“ aktivieren.
5. Im Repo `dattallah.github.io` den Ordner `slg-rheinfels/` löschen und den Kartenlink auf https://slg-rheinfels.de ändern.

## Vor dem Go-Live mit dem Verein klären
- Bildrechte und Einverständnis der abgebildeten Personen.
- Datenschutztext rechtlich prüfen lassen.
