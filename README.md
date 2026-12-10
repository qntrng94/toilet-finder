# Save Room – Toiletten-Finder

Web-App, die öffentliche Toiletten in der Nähe auf einer Karte und in einer Liste zeigt – mit Filtern für kostenlos, barrierefrei und Wickeltisch. Nutzer können fehlende Toiletten melden und Störungen an bestehenden Toiletten kommentieren.

**Live-Demo:** https://toilet-finder-woad.vercel.app

Mein Abschlussprojekt aus dem Frontend-Bootcamp. Mobile-first gebaut, deshalb am besten auf dem Smartphone oder im schmalen Browserfenster ansehen.

<!--
Screenshots hier einfügen, z. B.:
![Kartenansicht](docs/karte.png) ![Listenansicht](docs/liste.png)
-->

## Funktionen

- **Karte** mit Markern, Popups und Suchfokus (Leaflet + OpenStreetMap)
- **Ortssuche** per Adresse oder Stadt (Nominatim, mit Debounce)
- **Liste** nach Entfernung zum Suchpunkt sortiert, mit Textsuche
- **Filter:** kostenlos, barrierefrei, Wickeltisch (gelten für Karte und Liste)
- **Favoriten**, lokal im Browser gespeichert
- **Störungsmeldungen** zu einer Toilette; sie verschwinden nach 12 Stunden automatisch aus der Anzeige
- **Neue Toilette melden** mit GPS-Standort; neue Einträge sind erst nach Freigabe sichtbar

## Wie die Daten fließen

1. Beim Start lädt die App alle freigegebenen Toiletten aus **Supabase** (PostgreSQL).
2. Sucht der Nutzer einen Ort, in dem noch keine Daten vorliegen, fragt die App die **Overpass-API** (OpenStreetMap) ab.
3. Die Treffer werden in Supabase zwischengespeichert. Dieselbe Gegend wird dadurch nur einmal extern abgefragt.

## Tech-Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Leaflet · Supabase · Deployment auf Vercel

## Lokal starten

Voraussetzung: Node.js 20.19 oder neuer.

```bash
git clone https://github.com/qntrng94/toilet-finder.git
cd toilet-finder
npm install
cp .env.example .env   # Supabase-URL und Anon-Key eintragen
npm run dev
```

Weitere Befehle: `npm run build` (Typecheck + Produktions-Build), `npm run lint`.

Die Supabase-Tabelle `toilets` enthält u. a. `name`, `address`, `latitude`, `longitude`, `is_free`, `price`, `is_accessible`, `has_changing_table`, `comment`, `comment_created_at` und `is_approved`.

## Bekannte Grenzen und nächste Schritte

- Keine Nutzerkonten; Favoriten liegen nur im lokalen Speicher des Browsers.
- Öffnungszeiten werden noch nicht ausgewertet.
- Es gibt noch keine automatisierten Tests.
- Layout ist für Smartphones optimiert, nicht für große Bildschirme.

## Datenquellen

Kartendaten &copy; [OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright) (ODbL).
