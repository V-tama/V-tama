# Changelog

Everything notable that changed in v-tama, newest first. The game has no version numbers: every push to `main` goes live, so changes are grouped by day (UTC). Each line links to the commit it came from.

## 2026-12-31

### Added

- **The chosen egg goes in on a memory card:** the egg window shrinks into a card, the card slides into the bottom of the device, and then the egg appears. A tap skips it, and it stays out when your device asks for less motion. ([`aa9e789`](https://github.com/StavSaad/v-tama/commit/aa9e789))

### Changed

- **The information box is gone while you have no creature**, and the eggs come right under the device. It still opens for news, such as a pack update. An egg can no longer retire early. ([`251f9ef`](https://github.com/StavSaad/v-tama/commit/251f9ef))
- **Retire early is on the pet page**, at the end of the creature's information box, and no longer in Settings. It lets you keep a form as a fusion partner before it evolves. It asks before anything happens. ([`e6502da`](https://github.com/StavSaad/v-tama/commit/e6502da))
- **Updating a pack removes its old secret monsters:** those that are no longer in the pack go, with their pictures, so they take no space. They stay if you changed them, or if a tree, your creature, your farms or another pack needs them. ([`345c6df`](https://github.com/StavSaad/v-tama/commit/345c6df))
- **Settings are in a new order:** Game and alerts comes first, then Look and sound, Packs, Files and backup, Diary, Advanced and About. The button that adds the game to your home screen moved from About to Game and alerts. ([`1bed865`](https://github.com/StavSaad/v-tama/commit/1bed865))
- **The place condition is about now, not the past:** an evolution that asked for the memory of a place now asks that the creature lives there at the moment it evolves. Trees and packs you already have change by themselves. Memories still bring gifts, and an egg can still ask for one. ([`e144b4c`](https://github.com/StavSaad/v-tama/commit/e144b4c))
- **The pet page no longer shows what the next egg remembers** while you have no creature. The memories still work as before. ([`5ae7650`](https://github.com/StavSaad/v-tama/commit/5ae7650))
- **The information box no longer shows what your creature remembers.** The memories still bring their gifts, and the journal still names them. ([`c5f7233`](https://github.com/StavSaad/v-tama/commit/c5f7233))
- The readme's pictures show the newest version of the game. ([`73e9c91`](https://github.com/StavSaad/v-tama/commit/73e9c91))

## 2026-12-30

### Added

- **Monsters you met in battle show in the album** before you raise them: a grey picture with the name and the hint. ([`f6e5a28`](https://github.com/StavSaad/v-tama/commit/f6e5a28))
- **A privacy policy** in plain words, linked from the readme and from **Settings > About**. ([`0714bc5`](https://github.com/StavSaad/v-tama/commit/0714bc5))
- **Battle a friend**, live and online, with the real creature on both sides. The players meet with a code, a link or a QR code, and both games need both monsters. ([`06d9b35`](https://github.com/StavSaad/v-tama/commit/06d9b35))

### Changed

- **Fuse is a button on the device**, and Treat is gone. The first row is now Meal, Play, Clean and Medicine, and the second starts with Fuse. It is dim until a fusion is possible, and the choice of partner opens right under the device. Playing lifts mood. Older skins get the same order, unless their buttons were moved by hand. ([`8d9ed63`](https://github.com/StavSaad/v-tama/commit/8d9ed63))
- **Secret monsters stay hidden for good:** they are not in the album, not in its count and not on the ladder, also after you raise them. Before, a question mark stood in the album until you found them. ([`214bda1`](https://github.com/StavSaad/v-tama/commit/214bda1))
- **The ladder takes every monster**, also those in no tree, and picks other opponents in every life. Secret ones still stay out until you find them. ([`2f8d323`](https://github.com/StavSaad/v-tama/commit/2f8d323))
- **Friend battles count for evolution:** wins and losses change the same counters as ladder battles, but not the ladder itself. Giving up is a loss, and a win for the friend. Both players need this version. ([`33f8073`](https://github.com/StavSaad/v-tama/commit/33f8073))

### Fixed

- **The menu bar stays on screen** after **Load it now** loads a new version. In the installed app on Android, a reload could make the page taller than the screen. ([`2eaf472`](https://github.com/StavSaad/v-tama/commit/2eaf472))

## 2026-12-29

### Added

- **A notice when a new version of the game is out**, on the pet page and in Settings, with a button that loads it. ([`8509362`](https://github.com/StavSaad/v-tama/commit/8509362))
- **A tutorial for Your packs**, shown the first time that page opens. ([`66f145d`](https://github.com/StavSaad/v-tama/commit/66f145d))
- **Uninstall** for every pack, with an undo. The classic clay family is now an installed pack from the `sample/packs` branch, so it gets updates and can be uninstalled too. The game also works with no creatures at all. ([`04e24e7`](https://github.com/StavSaad/v-tama/commit/04e24e7))
- **Name, icon and description** in `manifest.json`, for packs and for any other `.vtam` file. They show in Your packs, in Import from GitHub and before an import, and can be written by hand. ([`047e923`](https://github.com/StavSaad/v-tama/commit/047e923))
- **Pack updates:** the game remembers where a pack from GitHub came from, checks once a day if it has changed there, and tells you on the pet page. An update keeps the parts you changed yourself. ([`79fbb79`](https://github.com/StavSaad/v-tama/commit/79fbb79))

### Changed

- **Energy rises during sleep**, twice as fast as awake: an empty bar fills in about 4 hours. Before, it stood still all night. ([`01cb5f0`](https://github.com/StavSaad/v-tama/commit/01cb5f0))
- **Smaller pack updates:** an update of an unpacked pack downloads only the pictures that changed. In a pack of 70 MB, a change to eight text files takes 1.6 MB. ([`66f145d`](https://github.com/StavSaad/v-tama/commit/66f145d))
- **Pack updates** are looked for when the game opens or comes back to the front, and every three hours while it is open, in place of once a day. ([`89c8d8d`](https://github.com/StavSaad/v-tama/commit/89c8d8d))
- **Your packs** is a page of its own, open from the top level of Settings, and it explains itself when it is still empty. ([`8361fdc`](https://github.com/StavSaad/v-tama/commit/8361fdc))
- **Picture sheets:** packs and exports join all frames of a creature into one PNG, without changing a pixel. A library of 20,916 files and 166 MB became 449 files and 68 MB. Files with single frames still import, and backups still use them. ([`cec3295`](https://github.com/StavSaad/v-tama/commit/cec3295))
- **Import from GitHub:** an unpacked repository of any size opens in one tap. If the connection breaks, the next try goes on where it stopped. This replaces the ZIP download that was here for a few hours. ([`cec3295`](https://github.com/StavSaad/v-tama/commit/cec3295))

### Removed

- **Import from GitHub** under Files and backup. It is on the Your packs page. ([`66f145d`](https://github.com/StavSaad/v-tama/commit/66f145d))
- **Restore the clay family** in Settings. Import the pack again instead. ([`04e24e7`](https://github.com/StavSaad/v-tama/commit/04e24e7))

### Fixed

- For up to 10 minutes after a release, opening the game could still show the version before it. ([`8509362`](https://github.com/StavSaad/v-tama/commit/8509362))
- A level or trait whose ID has only one part lost its icon when it was exported and imported. Files made before this fix import correctly too. ([`883b9ad`](https://github.com/StavSaad/v-tama/commit/883b9ad))

## 2026-12-28

### Added

- **Editable level IDs:** change the ID of a level or a level set on the Build page. Trees, monsters, conditions, farms and journals follow. ([`20bdd67`](https://github.com/StavSaad/v-tama/commit/20bdd67))
- **Import from GitHub:** paste a link to a public repository to see the packs in it, as `.vtam` files or as unpacked folders, and choose one to import. ([`d1452e3`](https://github.com/StavSaad/v-tama/commit/d1452e3))
- **Share as a pack:** one evolution tree with everything it needs, in one `.vtam` file and never with your progress. A pack has a title, a description, a cover and a version. Importing one keeps your own version of anything you already have, unless you choose otherwise. ([`587f36f`](https://github.com/StavSaad/v-tama/commit/587f36f))
- **Editable place IDs:** the pictures, trees, conditions, farms and memories of a place follow. ([`587f36f`](https://github.com/StavSaad/v-tama/commit/587f36f))
- **Album search:** find creatures by name, trait, level or hint, or show only the ones you found. A search never gives away one you have not found. ([`b54aaf8`](https://github.com/StavSaad/v-tama/commit/b54aaf8))
- **Build page search and filters:** by trait, by "No sprite" or by "Not in any tree". You can also choose several monsters and add or remove a trait for all of them at once. ([`b54aaf8`](https://github.com/StavSaad/v-tama/commit/b54aaf8))
- **Undo** for the last deletion or change to many monsters on the Build page. ([`b54aaf8`](https://github.com/StavSaad/v-tama/commit/b54aaf8))
- **Backup reminder:** Settings shows the date of your last backup, and the pet page reminds you after a week without one. ([`b54aaf8`](https://github.com/StavSaad/v-tama/commit/b54aaf8))
- **Traits that like or dislike places:** set on the Build page. In a liked place mood falls more slowly and training gives a little more. In a disliked place mood falls faster, but that never brings a care mistake forward. ([`7f9592a`](https://github.com/StavSaad/v-tama/commit/7f9592a))
- **Trait groups:** choose for each group if a monster can have only one of its traits or several. Traits and groups can be reordered, and their IDs edited. ([`11e416a`](https://github.com/StavSaad/v-tama/commit/11e416a))
- **Loading screen** while the game opens, instead of empty boxes. ([`de40a6f`](https://github.com/StavSaad/v-tama/commit/de40a6f))

### Changed

- **Longer IDs:** an ID can have more than three parts, such as `me/dragons/fire/7k2f9a`. ([`45481e4`](https://github.com/StavSaad/v-tama/commit/45481e4))
- **Places are no longer in Settings.** Change the place with its button on the pet page, and edit places on the Build page. ([`c397b39`](https://github.com/StavSaad/v-tama/commit/c397b39))
- **Scroll bar:** it is thin and see-through, and stops at the menu bar instead of pushing it aside. ([`2d3388b`](https://github.com/StavSaad/v-tama/commit/2d3388b))
- Settings are folded into sections. ([`b54aaf8`](https://github.com/StavSaad/v-tama/commit/b54aaf8))
- Android's back button, the iPhone back swipe and the browser's back arrow go to the previous page of the game, and close an open window first. ([`7e819f2`](https://github.com/StavSaad/v-tama/commit/7e819f2))

## 2026-12-27

First public release, and the updates that followed the same day.

### Added

- **The game:** a starter family of clay creatures with branching evolutions, training, battles, farms, places that leave memories, five device skins, life journals, care alerts, your own translations, offline play, `.vtam` import and export, and an editor for monsters, sprites, animations, levels and trees. ([`7a59a84`](https://github.com/StavSaad/v-tama/commit/7a59a84))
- **Fusion:** a pet can join with a retired partner, which is used up. ([`24f1141`](https://github.com/StavSaad/v-tama/commit/24f1141))
- **Skins for the whole game:** colours, fonts and pictures for every page, with buttons you can move, resize or hide. ([`5ef220b`](https://github.com/StavSaad/v-tama/commit/5ef220b))
- **Places on the Build page:** rename, change, hide and restore the built-in places, set the ground line, use moving pictures, and give each tree a starting place. Places can be picked when exporting. ([`e35c22b`](https://github.com/StavSaad/v-tama/commit/e35c22b))
- **Win rate and time of day** as evolution conditions. ([`b02fdc7`](https://github.com/StavSaad/v-tama/commit/b02fdc7))
- **Sounds and vibration,** with volume and mute. ([`ff26288`](https://github.com/StavSaad/v-tama/commit/ff26288))
- **Album hints,** written from each creature's evolution conditions, and secret forms that show only a question mark until found. ([`ff26288`](https://github.com/StavSaad/v-tama/commit/ff26288))
- **Album details:** tap a monster you have found to read about it. ([`ee4e262`](https://github.com/StavSaad/v-tama/commit/ee4e262))
- **Tutorials** on the first visit to the pet, farm and album pages. Settings can reset them. ([`45362ff`](https://github.com/StavSaad/v-tama/commit/45362ff))
- **One search window** on the Build page for every monster choice, such as next forms and fusion partners. ([`55607f1`](https://github.com/StavSaad/v-tama/commit/55607f1))
- **Shortcut button** in Settings, for the home screen or desktop. ([`5e5386b`](https://github.com/StavSaad/v-tama/commit/5e5386b))
- **Link to this repository** in Settings. ([`19f7e3a`](https://github.com/StavSaad/v-tama/commit/19f7e3a))

### Changed

- Good care makes a pet live longer and care mistakes make its life shorter. The time to the next stage is no longer shown. ([`dd35ad0`](https://github.com/StavSaad/v-tama/commit/dd35ad0))
- A form can evolve into another form of the same level. Loops are blocked, and a pet never returns to a form it has been. ([`f2bf283`](https://github.com/StavSaad/v-tama/commit/f2bf283))
- The Build page and the test speed show only with developer options turned on. ([`390258d`](https://github.com/StavSaad/v-tama/commit/390258d))
- Battle takes the place of the Light button, and every button on the pet page makes a sound. ([`cd0b02e`](https://github.com/StavSaad/v-tama/commit/cd0b02e))
- The food, mood and energy bars have icons, and the device buttons no longer show names. ([`2114a23`](https://github.com/StavSaad/v-tama/commit/2114a23))
- The pet page shows the species name, with a pen for editing the nickname. ([`10ceb5d`](https://github.com/StavSaad/v-tama/commit/10ceb5d))
- The place and mute buttons sit in the device's top corners. ([`0ce238b`](https://github.com/StavSaad/v-tama/commit/0ce238b)) ([`07c0c8f`](https://github.com/StavSaad/v-tama/commit/07c0c8f))
- The app icon is now a hatching egg. ([`e216a7c`](https://github.com/StavSaad/v-tama/commit/e216a7c))
- The phone's top and bottom bars match the page. ([`2ab4274`](https://github.com/StavSaad/v-tama/commit/2ab4274))
- Exports are plain `.vtam` files, without `.zip` at the end. ([`88410f1`](https://github.com/StavSaad/v-tama/commit/88410f1))
- Imports and exports show their progress, use less memory and explain what went wrong. ([`f0ee697`](https://github.com/StavSaad/v-tama/commit/f0ee697))

### Removed

- Importing `.vtam.zip` and JSON files. If an older backup ends in `.vtam.zip`, remove `.zip` from its name. ([`07c0c8f`](https://github.com/StavSaad/v-tama/commit/07c0c8f)) ([`837431b`](https://github.com/StavSaad/v-tama/commit/837431b))

### Fixed

- Importing a file on a phone: the game no longer loses the chosen file while the file picker is open. ([`9dd7823`](https://github.com/StavSaad/v-tama/commit/9dd7823))
- Long names fit on the device. ([`a584efb`](https://github.com/StavSaad/v-tama/commit/a584efb))

### Documentation and publishing

- A workflow shrinks the game, tests the result in a browser, and publishes it only if every check passes. ([`74a7597`](https://github.com/StavSaad/v-tama/commit/74a7597))
- The readme was rewritten with pictures, tables and an evolution chart, after an earlier addition about the game's inspiration and where data is saved. ([`ee4afd2`](https://github.com/StavSaad/v-tama/commit/ee4afd2)) ([`04e44a2`](https://github.com/StavSaad/v-tama/commit/04e44a2))

## Contributors

- **[Stav (@StavSaad)](https://github.com/StavSaad):** creator of v-tama and author of every commit listed here.
- **Claude (Anthropic's AI model):** credited as co-author on every commit listed here.
