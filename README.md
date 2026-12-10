# Duelhuis 🎮

Een spellenportaal met minigames voor twee spelers op één apparaat: **Blaster Arena** (schietduel), Pong, Reactieduel, Tikrace, Rekenduel, Vier op een rij, Boter-kaas-en-eieren, Steen-papier-schaar en Memory. Met laadschermen, cover-art, zoeken, categorieën, scores en inloggen met Google.

## Mappen
```
index.html            pagina
css/style.css         opmaak
js/config.js          jouw Google Client-ID
js/core.js            scores, laadscherm, hulpfuncties
js/auth.js            Google-login en gastmodus
js/app.js             portaal (hero, kaarten, zoeken)
js/games/*.js         de spellen
assets/covers/        cover-afbeeldingen
```

## Online zetten (GitHub Pages)
1. Upload alle bestanden en mappen naar een nieuwe repository.
2. **Settings → Pages** → *Deploy from a branch* → `main` en `/ (root)` → **Save**.
3. Je site komt op `https://<gebruikersnaam>.github.io/<repo>/`.

## Google-login aanzetten
1. Ga naar [Google Cloud Console](https://console.cloud.google.com/apis/credentials) en maak een project.
2. Stel het **OAuth-toestemmingsscherm** in (type *Extern*).
3. Maak **Inloggegevens → OAuth-client-ID → Webapplicatie**.
4. Zet bij *Geautoriseerde JavaScript-bronnen* `https://<gebruikersnaam>.github.io` (en `http://localhost:8000` om te testen).
5. Plak de Client-ID in `js/config.js`.

Zonder Client-ID werkt alles gewoon in gastmodus. Google-login werkt niet vanaf `file://`; test lokaal met `python3 -m http.server 8000`.

## Bediening
- Blaster Arena: speler 1 **WASD + F**, speler 2 **pijltjes + Enter** (toetsenbord nodig).
- Pong: **W/S** tegen **↑/↓**, of sleep op je eigen helft.
- Reactieduel, Tikrace, Rekenduel: speler 1 **A**, speler 2 **L**, of tikken.

## Een spel toevoegen
Maak `js/games/mijnspel.js` met `function mijnSpel(st, say){...}`, laad het in `index.html`, zet het in `GAMES` in `js/app.js` en voeg een cover toe in `assets/covers/` (bestandsnaam = titel in kleine letters met streepjes).
