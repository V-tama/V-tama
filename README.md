<div align="center">

<img src="icon-egg-192.png" width="112" alt="v-tama egg icon">

# v-tama

**A virtual pet that lives in your browser. Hatch it, raise it, and see what it becomes.**

Inspired by the Digimon virtual pet and Tamagotchi.

[![Play now](https://img.shields.io/badge/play-now-c94f2c?style=for-the-badge)](https://v-tama.github.io/V-tama/)
[![MIT licence](https://img.shields.io/badge/licence-MIT-2f6fb5?style=for-the-badge)](LICENSE)
![Works offline](https://img.shields.io/badge/works-offline-3f8a3a?style=for-the-badge)
![No account needed](https://img.shields.io/badge/account-not_needed-7a4fb0?style=for-the-badge)

<img src="docs/family.png" width="700" alt="The fourteen creatures of the starter clay family, from egg to final forms">

[Features](#features) · [How to play](#how-to-play) · [Evolutions](#evolutions) · [Install](#install-it) · [Make your own](#make-your-own-creatures) · [Your data](#where-your-data-is-saved) · [Privacy](PRIVACY.md) · [Run it yourself](#run-it-yourself)

</div>

---

Look in about three times a day to feed, play with, clean and train your creature. How you care for it decides what it evolves into and how long it lives. It never dies: at the end of its life it retires to your farm, and leaves a memory for the next egg.

| Raise | Battle | Collect |
| :---: | :---: | :---: |
| <img src="docs/pet.png" width="240" alt="The pet page: a creature called Glazewing in a meadow, on a red clay device"> | <img src="docs/battle.png" width="240" alt="A battle between Glazewing and Kilnback, with the moves Strike, Block and Feint"> | <img src="docs/farm.png" width="240" alt="A farm with three retired creatures"> |
| **Discover** | **Build** | **Restyle** |
| <img src="docs/album.png" width="240" alt="The album, with creatures grouped by level and one in grey that was only met in battle"> | <img src="docs/build.png" width="240" alt="The editor, showing what a creature evolves into"> | <img src="docs/skin.png" width="240" alt="The same creature on a blue egg-shaped device"> |

## Features

- 🥚 **A starter family** of 14 clay creatures, with branching evolutions and four final forms
- ⚔️ **Battles and training:** three short games to train, played with the device's buttons, and a ladder of 20 opponents to climb, with new ones in every life
- 🤝 **Battles with a friend**, live and online, each with your own real creature
- 🏡 **Farms** for retired creatures, 20 in each, with as many farms as you like
- 🧬 **Fusion** with a retired creature, for families that use it
- 📖 **An album and life journals:** hints for creatures you have not found, and the story of each life
- 🌄 **Seven places** with day and night, each leaving its own memory
- 📱 **Full screen** with one tap: only your creature, its place and the buttons
- 🎨 **Five device skins**, or your own colours, fonts, pictures and button layout
- 🛠️ **A full editor** for creatures, sprites, animations, levels and evolution trees
- 🔔 **Sounds, vibration and care alerts**, all optional
- 🌍 **Your own translation:** add a language and translate the game's text

## How to play

1. **Choose an egg.** It goes into the device on a memory card, and hatches by itself after about a minute.
2. **Look in three times a day.** A short visit is enough.
3. **Train and battle** when it has energy.
4. **Watch it evolve.** Its care, training, wins and bond decide the next form.
5. **Start again.** After about nine days a clay creature retires, and you pick a new egg. To keep a form before it evolves, for example as a fusion partner, tap **Retire early** on the pet page.

### Care

| Button | What it does |
| --- | --- |
| **Meal** | Fills food and makes your bond stronger |
| **Play** | Lifts mood and makes your bond stronger |
| **Clean** | Clears the mess, which makes your creature sick if it piles up |
| **Medicine** | Cures a sick creature |
| **Fuse** | Lights up when your creature can fuse with one from your farm. You choose the partner, which is then used up |
| **Battle** | Climbs the ladder, or [meets a friend online](#battle-a-friend). Costs energy, and losing lowers mood |
| **Train** | Starts one of [three short games](#training) that raise Power, Guard or Speed. Costs energy |
| **Pause** | Stops time until you tap it again |

### The numbers behind it

| Rule | Value |
| --- | --- |
| Full food or mood bar | Lasts about 12 waking hours |
| Empty energy bar | Refills in about 8 hours awake, or 4 hours asleep |
| Mess | One more about every 6 waking hours. Three make it sick |
| Care mistake | An hour hungry, unhappy or sick, then one more every 4 hours |
| Sleep | 22:00 to 7:00, which you can change. Food and mood stop falling, and energy comes back twice as fast |
| Time away | Counts for up to 24 hours, with at most 3 care mistakes |
| Good care | Each waking hour with every need met adds 12 minutes of life |
| Poor care | Each care mistake takes away 6 hours |

> [!NOTE]
> Good or poor care changes the length of the last form only, by up to half. Evolving keeps its normal timing.

### Training

Training happens on the device. The first three buttons change to Power, Guard and Speed, and the fourth goes back. Each game has three tries, and explains itself the first time.

| Game | How to play |
| --- | --- |
| **Power** | Press the button to stop the marker in the green part |
| **Guard** | Something flies at your creature from the left or the right. Press that side just before it hits |
| **Speed** | One of the three buttons lights up. Press it fast |

Three perfect tries raise the stat by 3, and other results by 1 or 2. A training costs 1 energy, which is taken at the first try. If you leave halfway, the tries that are left count as missed. If a skin hides the buttons, tap the screen instead.

### Battles

A battle lasts up to five rounds. Each round, you and your opponent pick a move:

| Move | Uses | Beats |
| --- | --- | --- |
| **Strike** | Power | Feint |
| **Block** | Guard | Strike |
| **Feint** | Speed | Block |

Every hit compares the attacker's Power with the other's Guard. It does 24 damage when they are equal, about double with twice the Power and about half against twice the Guard, but always between 10 and 60. Both creatures start with 100 health.

If both pick the same move, the faster creature hits for half. Before each round your opponent gives a hint about its next move, but the higher you climb, the less you can trust it. After five rounds, the one with more health wins.

### Battle a friend

Open **Battle > Battle a friend** while both of you have the game open. One player makes a code and sends it as text, a link or a QR code, and the other joins with it.

- **Same monsters:** both games need both monsters, matched by global ID. If one is missing, the game names the pack it comes from.
- **Secret moves:** both choose at the same time, with 20 seconds for each round. Neither game can see the other's move before both are locked in.
- **Lost connection:** the battle waits 30 seconds for a player to come back, then ends without a winner.
- A friend battle costs 1 energy. Wins and losses count for evolution, but not for the ladder. Giving up counts as a loss, and a draw or a lost connection counts for nobody.

### Places and memories

The place your creature spends the most time in becomes a memory. Your next creatures carry the memories of your last three lives, and each one brings a gift. A life shorter than a day leaves none.

The place also matters right away: some forms only come while your creature lives in a certain place.

| Place | Gift |
| --- | --- |
| Clay yard | No bonus |
| Sunlit meadow | Bond starts 10 higher |
| Coral shallows | Mood falls more slowly |
| Ember canyon | Starts with extra Power |
| Snowy pines | Starts with extra Guard |
| Cloud ruins | Starts with extra Speed |
| Starlit lake | Energy returns faster |

## Evolutions

<details>
<summary><b>Show the clay family tree</b> (spoilers)</summary>

<br>

```mermaid
flowchart TD
    egg([Kiln Egg]) --> cindle[Cindle] --> claykin[Claykin] --> potterling[Potterling]
    potterling -->|5 or more mistakes| shardling[Shardling]
    potterling -->|12 or more trainings| kilnback[Kilnback]
    potterling -->|bond 70 or more| glazewing[Glazewing]
    potterling -->|anything else| urnox[Urnox]
    shardling & kilnback & glazewing & urnox --> check{10 or more wins and<br>3 mistakes or fewer?}
    check -->|yes| hearthwarden[Hearthwarden]
    check -->|no| ashwanderer[Ashwanderer]
    hearthwarden -->|25 wins, living in<br>Ember canyon| sunforge[[Sunforge]]
    hearthwarden -->|25 wins and no mistakes| porcelord[[Porcelord]]
    ashwanderer -->|25 wins and bond 80| smokeherald[[Smokeherald]]
    ashwanderer -->|15 wins, with Shardling<br>and Urnox in the album| mosaic[[Mosaic King]]
```

Mistakes, trainings and wins start again from zero with each new form. If more than one route fits, the first one in the tree wins.

| Level | Lasts |
| --- | --- |
| Egg | 1 minute |
| Newborn | 1 minute |
| Hatchling | 1 hour |
| Toddler | 1 day |
| Youngster | 2 days |
| Adult | 3 days |
| Elder | 3 days |

</details>

## Install it

Open **[v-tama.github.io/V-tama](https://v-tama.github.io/V-tama/)**, then use **Settings > Game and alerts > Add to home screen** (or **Add to desktop**). If your browser cannot do it from the page, the button shows the steps.

| Device | By hand |
| --- | --- |
| **Android** (Chrome) | Menu > Add to Home screen > Install |
| **iPhone** (Safari) | Share > Add to Home Screen |

After the first visit it also works offline.

> [!TIP]
> Care alerts come while v-tama is open in the background. If it is closed, they can be late or not come at all.

## Make your own creatures

Turn on **Settings > Advanced > Developer options** to see the **Build** page.

| Tab | What you can make |
| --- | --- |
| **Monsters** | Names, stats, traits, notes and sprites, with animations for idle, walking, attacking, defeat and more |
| **Trees** | Which creature evolves into which, and under what conditions |
| **Levels** | The steps from egg to final form, and how long each one lasts |
| **Traits** | Types such as Fire or Water, with their own colour and icon. Sort them into groups, and choose for each group if a monster can have only one of its traits or several |
| **Places** | Day and night pictures, moving pictures, the ground line and the memory each one leaves |

Sprites can be single pictures, GIFs or sprite sheets.

<details>
<summary><b>Conditions an evolution can ask for</b></summary>

<br>

- [x] Care mistakes, at least or at most
- [x] Number of trainings
- [x] Bond
- [x] Wins, or a win rate
- [x] Time of day
- [x] Certain creatures, traits or levels living on a farm
- [x] Creatures or traits raised in your recent lives
- [x] The place it lives in at that moment
- [x] Fusion with a retired creature

</details>

### Sharing with `.vtam` files

Export one creature or everything you have as a `.vtam` file. Whoever imports it chooses what to take before anything changes, and can undo the import. No other file type can be imported. If an older backup ends in `.vtam.zip`, remove `.zip` from its name.

To share one evolution tree, open it on the Build page and choose **Share as a pack**:

- The file holds the tree with everything it needs: its monsters and their sprites, traits and trait groups, levels, and places. Your progress is never in it.
- Give it a title, a description, a cover and an icon. Without an icon, the cover is used. The version number goes up by itself when something in the tree changes.
- The page lists what goes in, what you can leave out, and any condition that needs a monster from another tree.
- **Save file** works everywhere. **Share file** opens the device's share window, in browsers that accept `.vtam` files.
- Whoever imports a pack keeps their own version of anything they already have, unless they choose otherwise.

#### Sharing packs through a GitHub repository

Put your packs in any public GitHub repository and share its link. In the game, **Settings > Your packs > Import from GitHub** lists every pack behind that link.

To let every player find your pack, [send its link](https://github.com/V-tama/packs/issues/new?template=add-pack.yml) to the list in [V-tama/packs](https://github.com/V-tama/packs). **Settings > Find packs** shows that list in the game. The game reads the name, icon and description of each pack from its own repository, so they are always the newest. Packs that use the characters of others have a **Fan pack** label.

A repository can hold one pack or many, each in its own folder if you like, in either form:

```text
my-packs/
├── cave-family.vtam        a packed pack: the file as the game saved it
└── forest-family/          an unpacked pack: the same file, unzipped
    ├── manifest.json
    ├── monsters.json
    ├── trees/
    └── sprites/
```

- **Name, icon and description:** three lines at the top of `manifest.json`, shown in lists of packs and before an import. The game writes them for you (**Share as a pack**, or **Export some > About this file**), or you can add them by hand:

  ```json
  {
   "name": "Forest family",
   "description": "Ten creatures that like the woods.",
   "icon": "icon.png",
   "format": "vtam"
  }
  ```

  Only the first three are new here: keep everything else that is in the file. `icon` is the path of a PNG, GIF, WebP or JPG inside the pack, up to 1 MB, best beside `manifest.json` as `icon.png`. It is shown at up to 96 pixels. For players who already have the pack, a new listing appears by itself at the next check.
- **Links:** a link to the repository, or to one branch, folder or file in it.
- **Unpacked packs** let people see the art and the changes on GitHub. The game downloads their files side by side and opens them in one tap, whatever the size. It cannot use GitHub's own ZIP download, because GitHub does not let other sites read it.
- **Picture sheets:** all frames of a creature travel in one PNG, one animation per row, so a pack has hundreds of files and not thousands. Packs and exports use sheets. A backup with your progress keeps every frame as its own file. Packs in the older layout still open.
- **Editing a sheet:** you can paint in it with any program that saves PNG. Keep its size and the position of the frames, which are listed in `monsters.json` as `file.png#x,y,width,height`.
- **Uploading in a browser:** GitHub takes files up to 25 MB, and up to 100 files at a time. Use Git or GitHub Desktop for more. Files kept in Git LFS cannot be read.
- **Progress is ignored:** if a file in a repository holds someone's progress, the game leaves it out.
- **Secret monsters stay out:** the game leaves a pack's secret monsters out, and does not download their pictures if the pack is unpacked. Those that a tree needs still come. Turn on **Developer options** before you import to get them all.
- **Updates:** the game remembers the link of every pack you import from GitHub and looks if the pack has changed there: when the game opens, when you come back to it, and every three hours while it is open. If it has, the pet page tells you, and **Settings > Your packs** has an **Update** button. Everything in the update is ticked and takes the new version, also parts you changed yourself. To keep one of yours, choose **Mine** beside it before you import. **Secret** monsters that you already have are removed with their pictures, unless you changed them, or a tree, your creature, your farms or another pack needs them. With **Developer options** on, only those that are no longer in the pack go.
- **Small updates:** an update of an unpacked pack downloads the texts and only the pictures that changed. The rest comes from the pictures already in the game, unless you changed them. A `.vtam` file is always downloaded whole, so unpacked is better for a large pack that changes often.
- **Uninstall:** every pack in **Settings > Your packs** can be uninstalled, and you can undo that until you close the game. Monsters that live on your farms, or that another tree needs, stay.
- **The classic clay family** is a pack too. It comes with the game, works offline, and gets its updates from the [`sample/packs`](https://github.com/V-tama/V-tama/tree/sample/packs/unpacked/clay-family) branch. If you uninstall it, **Import from GitHub > Find the classic clay family** brings it back.
- **Publishing an update:** put the new file or folder in the place of the old one. If its name or folder changes, the game cannot find it any more.
- **Limits:** GitHub answers about 30 searches an hour from one network. The repository must be public.

### Going back

The back button on Android, the back swipe on iPhone and the browser's back arrow all go to the page you were on before. If a window is open, they close it first. From the first page, back leaves the game.

### Finding and editing many creatures

- **Album:** search by name, trait, level or hint, or show only the creatures you found. Creatures you met in battle but never raised are grey, with their name and hint. Those in no tree show only once you have met them. Creatures marked **Secret** in the editor never show, also after you raise them, and are never opponents on the ladder. A search never gives away one you have neither found nor met.
- **Build page:** search the list, and filter it by trait, by **No sprite** or by **Not in any tree**. Tap the list button to choose several creatures and give them all a trait, or take one away.
- **Undo:** after you delete something on the Build page, an **Undo** button brings it back, along with its pictures and its place in every tree. It works until the next deletion or change to many creatures, or until the game closes.

## Where your data is saved

Your game is saved on your own device, in the browser's database for this site (IndexedDB). Your save and your pictures are never uploaded. The game asks GitHub if your packs have changed, when it opens and every few hours. Remove a pack from **Settings > Your packs** to stop that. The [privacy policy](PRIVACY.md) explains all of this in plain words.

A battle with a friend is the one time your game talks to another player. [PeerJS](https://peerjs.com/)'s free server introduces the two phones. When they cannot connect directly, [ExpressTURN](https://www.expressturn.com/) passes the encrypted messages on. Your creature's name, stats and pack are sent, and each phone can see the internet address (IP) of the other. Nothing connects until you make a code or join with one.

- **Imported files:** importing a `.vtam` file copies what you choose from it, sprites included, into that database. You can move or delete the file afterwards.
- **One browser, one save:** another device or another browser starts with its own empty save. To move your game, use **Settings > Files and backup > Back up everything**, then import that file in the new place.

> [!WARNING]
> Clearing the browser's data for this site deletes your save. **Settings > Files and backup** shows the date of your last backup, and the pet page reminds you after a week without one. Keep the file somewhere safe.

## Run it yourself

There is nothing to install or build. Serve the folder with any web server and open the address it prints:

```sh
git clone https://github.com/V-tama/V-tama.git
cd v-tama
python3 -m http.server
```

| File | What it is |
| --- | --- |
| `index.html` | The whole game: page, styles, code and starter creatures |
| `sw.js` | Offline play and alerts |
| `manifest.webmanifest` | Name, colours and icons for the installed app |
| `docs/` | Pictures for this readme |
| [`CHANGELOG.md`](CHANGELOG.md) | What changed, day by day |
| `tools/build.mjs` | Makes the smaller copy that is published |
| `tests/smoke.mjs` | Tests that copy in a browser before it is published |
| `.github/workflows/deploy.yml` | Runs both, then publishes the site |

### How it is published

Every push to `main` runs [the Deploy workflow](.github/workflows/deploy.yml). It makes a smaller copy in `dist/` (spaces and comments removed, names of variables and functions shortened), tests that copy in a browser against the source, and publishes it only if every test passes. To do the same on your computer (Node 22 or newer):

```sh
npm ci
npx playwright install chromium
npm run build
npm test
```

Edit `index.html` and `sw.js`, never `dist/`. A new file that the page needs must be added to the `COPY` list in `tools/build.mjs`.

## Licence

The code and the starter family are under the [MIT licence](LICENSE). Only share creatures and art that you made or have permission to share.
