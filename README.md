# v-tama

A virtual pet game that runs in your browser. Hatch an egg, then feed, play with, clean and train your creature. How you care for it decides what it evolves into and how long it lives.

**Play:** https://stavsaad.github.io/v-tama/

## Install it on a phone

- **Android (Chrome):** open the link, then menu > Add to Home screen > Install.
- **iPhone (Safari):** open the link, then Share > Add to Home Screen.

After the first visit it also works offline.

## What's in it

- A starter family of clay creatures with branching evolutions
- An editor for your own monsters, sprites, animations, stages and evolution trees (turn on **Settings > Developer options** to see it)
- Training, battles, farms, backgrounds, device skins and a life journal
- Import and export of `.vtam` files, for backups and for sharing creatures

## Your save

Everything is stored in your browser on your device, and nothing is uploaded. Clearing the browser's site data deletes it, so use **Settings > Back up everything** now and then.

## Run it yourself

There is no build step. Serve the folder with any web server, for example `python3 -m http.server`, and open the address it prints. The game is all in `index.html`; `sw.js` handles offline play and alerts.

## Licence

The code and the starter family are under the [MIT licence](LICENSE). Only share creatures and art that you made or have permission to share.
