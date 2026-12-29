# Anleitung für den Webmaster: slg-rheinfels.de auf GitHub Pages umstellen

**Ziel:** Die Domain `slg-rheinfels.de` bleibt bei 1&1/IONOS. Nur die DNS-Einträge werden so geändert, dass die neue
Website von GitHub Pages ausgeliefert wird (inklusive HTTPS). Der Code liegt im Repository `slgrheinfels/slg-rheinfels`.

**Dauer:** ca. 20 Minuten Arbeit bei IONOS. Danach 1–24 Stunden Wartezeit, bis alles weltweit umgestellt ist.

> **Wichtig: Schritt 3 (Umstellung) erst nach Freigabe durch Daniel Attallah ausführen.** Vorher muss auf GitHub-Seite
> die Domain eingetragen sein, sonst zeigt slg-rheinfels.de kurzzeitig eine GitHub-Fehlerseite.

---

## Schritt 0: Vorbereitung (jederzeit, ändert nichts)

1. Unter https://login.ionos.de mit dem Vereinskonto anmelden.
2. Oben links **Menü** → **Domains & SSL**.
3. In der Liste auf **slg-rheinfels.de** klicken, dann den Reiter **DNS** öffnen.
4. **Alle vorhandenen Einträge sichern:** Screenshot der kompletten DNS-Liste machen (für eine eventuelle Rückkehr).
5. Prüfen, ob es **MX-Einträge** gibt (E-Mail-Adressen `…@slg-rheinfels.de`).
   - Wenn ja: Diese Einträge **niemals löschen oder ändern.** Daniel Bescheid geben, dass es Postfächer gibt.
   - Die Vereinsadresse `slgrheinfels@gmx.de` liegt bei GMX und ist von der Umstellung nicht betroffen.

## Schritt 1: Domain bei GitHub bestätigen (jederzeit, ändert die Website nicht)

Damit niemand sonst die Domain bei GitHub verwenden kann, wird sie mit einem TXT-Eintrag bestätigt.
Daniel schickt dafür **Host-Namen und Wert** (aus GitHub → Settings → Pages → Verified domains). Er sieht etwa so aus:

| Typ | Host-Name | Wert |
|---|---|---|
| TXT | `_github-pages-challenge-slgrheinfels` | *(Zeichenkette von Daniel)* |

Im Reiter **DNS**: **Record hinzufügen** → **TXT** → Host-Name und Wert eintragen → TTL **1 Stunde** → **Speichern**.
Dann Daniel Bescheid geben; er klickt in GitHub auf „Verify“.

## Schritt 2: Freigabe abwarten

Daniel aktiviert GitHub Pages für das Repository und trägt `slg-rheinfels.de` als Custom Domain ein.
Danach meldet er sich mit „Bitte jetzt umstellen“.

## Schritt 3: DNS umstellen (nach Freigabe)

Im Reiter **DNS** von slg-rheinfels.de:

### 3a. Alte Einträge entfernen
Folgende Einträge löschen (Zahnrad- bzw. Mülleimer-Symbol in der Zeile → **Löschen**):

- jeden **A-Eintrag** mit Host-Name `@` (zeigt auf den alten IONOS-Webspace)
- jeden **AAAA-Eintrag** mit Host-Name `@` (**wird oft vergessen!** Sonst sehen Besucher mit IPv6 weiter die alte Seite)
- jeden Eintrag mit Host-Name `www` (A, AAAA oder CNAME)

**Nicht löschen:** MX, TXT (insbesondere der aus Schritt 1), SPF/DKIM, NS, SOA.

> Hinweis: Ist die Domain im IONOS-Vertrag noch fest mit dem Webspace verbunden, lassen sich die Einträge evtl. nicht
> bearbeiten. Dann bei der Domain unter **Verwendungszweck / Domain verwenden** die Option
> **„Andere Adresse (IP)“** bzw. **„Eigene DNS-Einstellungen“** wählen. Die genaue Bezeichnung variiert je nach Vertrag.

### 3b. Neue Einträge anlegen
Jeweils **Record hinzufügen** → Typ wählen → Werte eintragen → TTL **1 Stunde** → **Speichern**:

| Typ | Host-Name | Zeigt auf |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `slgrheinfels.github.io` |

- Beim CNAME **nur** `slgrheinfels.github.io` eintragen, **ohne** `/slg-rheinfels` und ohne `https://`.
- Falls IONOS nur einen A-Eintrag für `@` zulässt: nur `185.199.108.153` eintragen (funktioniert, nur ohne Ausfallreserve).
  Dasselbe gilt für AAAA mit `2606:50c0:8000::153`.

Quelle der Adressen: GitHub-Dokumentation „Managing a custom domain for your GitHub Pages site“.

### 3c. Daniel Bescheid geben
Kurze Nachricht „DNS umgestellt“ mit Uhrzeit. Er schaltet nach der Zertifikatsausstellung in GitHub **„Enforce HTTPS“** ein.

## Schritt 4: Kontrolle (nach ca. 1 Stunde)

1. https://dnschecker.org öffnen, `slg-rheinfels.de` eingeben, Typ **A** → überall sollten die vier `185.199.x.153`-Adressen stehen.
   Dasselbe mit Typ **AAAA** und mit `www.slg-rheinfels.de` (Typ **CNAME** → `slgrheinfels.github.io`).
2. Im Browser `http://slg-rheinfels.de` und `http://www.slg-rheinfels.de` öffnen → beide zeigen die neue Seite.
3. Spätestens nach 24 Stunden muss `https://slg-rheinfels.de` mit Schloss-Symbol laufen.

Alternativ im Terminal: `dig slg-rheinfels.de +short` und `dig AAAA slg-rheinfels.de +short`.

## Schritt 5: Aufräumen (frühestens 2 Wochen nach erfolgreicher Umstellung)

- Den **Webspace/Hosting-Tarif** bei IONOS kündigen, **nicht die Domain!**
  Vorher sicherstellen, dass die Domain in einem reinen Domain-Vertrag weiterläuft.
- Ein eventuell bei IONOS gebuchtes SSL-Zertifikat wird nicht mehr gebraucht (GitHub stellt eines kostenlos aus).

## Rückweg, falls etwas schiefgeht

Die neuen A-, AAAA- und CNAME-Einträge aus Schritt 3b löschen und die alten Einträge laut Screenshot aus Schritt 0
wiederherstellen. Nach spätestens einer Stunde ist wieder die alte Seite online.

## Ansprechpartner

Fragen zur Website und zu GitHub: Daniel Attallah.
