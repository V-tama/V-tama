# v-tama

Inspired by the Digimon virtual pet and Tamagotchi.

A virtual pet game that runs in your browser. Hatch an egg, then feed, play with, clean and train your creature. How you care for it decides what it evolves into and how long it lives.

**Play:** https://stavsaad.github.io/v-tama/

## Install it on a phone or computer

Use **Settings > Add to home screen** (or **Add to desktop**). If your browser cannot do it from the page, the button shows the steps. By hand:

- **Android (Chrome):** open the link, then menu > Add to Home screen > Install.
- **iPhone (Safari):** open the link, then Share > Add to Home Screen.

After the first visit it also works offline.

## What's in it

- A starter family of clay creatures with branching evolutions
- An editor for your own monsters, sprites, animations, stages and evolution trees (turn on **Settings > Developer options** to see it)
- Sounds and vibration, with a mute button and a volume control
- An album with hints written from each creature's evolution conditions
- Training, battles, farms, places and a life journal
- Skins for the whole game: colours, fonts and your own pictures for the device, pages, panels, buttons and icons, with buttons you can move, resize or hide
- Places (the scene behind your creature) can be added or changed on the Build page: day and night pictures, moving pictures, the ground line and the memory each leaves; they travel in .vtam files
- Import and export of `.vtam` files, for backups and for sharing creatures (no other file type can be imported; if an older backup ends in `.vtam.zip`, remove `.zip` from its name)

## Where your data is saved

Your game is saved on your own device, in the browser's database for this site (IndexedDB). Nothing is uploaded.

- **Imported files:** importing a `.vtam` file copies what you choose from it, sprites included, into that database. You can move or delete the file afterwards.
- **One browser, one save:** another device or another browser starts with its own empty save. To move your game, use **Settings > Back up everything**, then import that file in the new place.
- **It can be lost:** clearing the browser's data for this site deletes your save. Back up now and then, and keep the file somewhere safe.

## Run it yourself

There is no build step. Serve the folder with any web server, for example `python3 -m http.server`, and open the address it prints. The game is all in `index.html`; `sw.js` handles offline play and alerts.

## Licence

The code and the starter family are under the [MIT licence](LICENSE). Only share creatures and art that you made or have permission to share.
