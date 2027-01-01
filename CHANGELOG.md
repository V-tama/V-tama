# Changelog

Everything notable that changed in v-tama, newest first. The game has no version numbers: every push to `main` goes live, so changes are grouped by day (UTC). Each line links to the commit it came from.

## 2027-01-01

### Added

- **Full screen:** a small button at the bottom of the device lets the place fill your whole screen, with the bars and buttons on top and no information box. You can move or hide the button in the skin editor. The same button, or Back, leaves it. The game remembers your choice. ([#10](https://github.com/V-tama/V-tama/pull/10))

### Changed

- **Full screen shows your creature's stats** under the bars, as symbols and numbers: Power, Guard, Speed, Bond, care mistakes, trainings and wins. ([#13](https://github.com/V-tama/V-tama/pull/13))
- **The full screen button stays in its place without a creature**, dim, instead of leaving a gap. ([#13](https://github.com/V-tama/V-tama/pull/13))
- **Full screen shows your creature's name** above the bars, and a tap on it changes the nickname. The buttons sit higher, and training cards no longer touch the message. ([#12](https://github.com/V-tama/V-tama/pull/12))
- **More room around the full screen view:** the buttons sit a little higher and the bars a little lower. ([#11](https://github.com/V-tama/V-tama/pull/11))
- **Place and Mute moved to the bottom of the device**, into a small row with the new full screen button, on every skin. Names have more room now. You can still move them in the skin editor. ([#10](https://github.com/V-tama/V-tama/pull/10))
- **Album hints no longer name fusion partners:** they say that a monster fuses with a certain friend, and several fusions that lead to it share one hint. ([`1c2fe03`](https://github.com/V-tama/V-tama/commit/1c2fe03))
- **Animations are a little faster:** sprites without a speed of their own play at 16 frames a second instead of 12. A speed picked in Settings stays. ([`ddca321`](https://github.com/V-tama/V-tama/commit/ddca321))

## 2026-12-31

### Added

- **A game for each stat, on the device:** Train keeps your creature on its screen, and the device's buttons are the controls. Stop the marker for Power, block from the right side for Guard, and press the button that lights up for Speed. Each game has a short tutorial, sounds and vibration. ([`3c76c90`](https://github.com/V-tama/V-tama/commit/3c76c90))
- **Find packs:** a page in Settings with packs that people made and shared. Search it, look at a pack and get it in a few taps. Anyone can [send in a pack](https://github.com/V-tama/packs). ([`52e9f04`](https://github.com/V-tama/V-tama/commit/52e9f04))
- **The chosen egg goes in on a memory card:** the egg window shrinks into a card, the card slides into the bottom of the device, and then the egg appears. A tap skips it, and it stays out when your device asks for less motion. ([`f143a91`](https://github.com/V-tama/V-tama/commit/f143a91))

### Changed

- **Speed training waits for your creature:** the next light comes after it has reached the star and finished its happy animation. It runs on from there, and walks back when the game is over. ([`384ceda`](https://github.com/V-tama/V-tama/commit/384ceda))
- **Power and Guard count more in battle:** a hit does 24 damage when the attacker's Power equals the other's Guard. About twice the Power doubles it, and about twice the Guard halves it. A hit does at least 10 and at most 60, and the game now shows the damage of each hit. To battle a friend, you both need this version. ([`ceb420c`](https://github.com/V-tama/V-tama/commit/ceb420c))
- **Training takes its energy at the first try**, so you can leave before that for free. If you leave halfway, the tries that are left count as missed, and your creature still gains a little. The game waits while you are in another app. Train is dim when your creature can't train. ([`3c76c90`](https://github.com/V-tama/V-tama/commit/3c76c90))
- **Updating a pack takes everything from the new version:** all parts are ticked, the level names too, and parts you changed yourself also suggest the new version. To keep one of yours, choose **Mine** beside it. A pack you import for the first time still suggests keeping yours. ([`51d1a5a`](https://github.com/V-tama/V-tama/commit/51d1a5a))
- **Packs from GitHub come without their secret monsters**, and their pictures are not downloaded from unpacked packs. Those that a tree, your farms or your creature needs still come, and those you already have but nothing needs go with the next update of the pack. Turn on Developer options to get them all. ([`a6aef0e`](https://github.com/V-tama/V-tama/commit/a6aef0e))
- **Find packs does not count secret monsters.** Packs exported from now on say how many of their monsters are secret. ([`464c644`](https://github.com/V-tama/V-tama/commit/464c644))
- **The information box is gone while you have no creature**, and the eggs come right under the device. It still opens for news, such as a pack update. An egg can no longer retire early. ([`9144acf`](https://github.com/V-tama/V-tama/commit/9144acf))
- **Retire early is on the pet page**, at the end of the creature's information box, and no longer in Settings. It lets you keep a form as a fusion partner before it evolves. It asks before anything happens. ([`0d0711d`](https://github.com/V-tama/V-tama/commit/0d0711d))
- **Updating a pack removes its old secret monsters:** those that are no longer in the pack go, with their pictures, so they take no space. They stay if you changed them, or if a tree, your creature, your farms or another pack needs them. ([`e56806a`](https://github.com/V-tama/V-tama/commit/e56806a))
- **Settings are in a new order:** Game and alerts comes first, then Look and sound, Packs, Files and backup, Diary, Advanced and About. The button that adds the game to your home screen moved from About to Game and alerts. ([`c94d3ea`](https://github.com/V-tama/V-tama/commit/c94d3ea))
- **The place condition is about now, not the past:** an evolution that asked for the memory of a place now asks that the creature lives there at the moment it evolves. Trees and packs you already have change by themselves. Memories still bring gifts, and an egg can still ask for one. ([`445e441`](https://github.com/V-tama/V-tama/commit/445e441))
- **The pet page no longer shows what the next egg remembers** while you have no creature. The memories still work as before. ([`5b66f21`](https://github.com/V-tama/V-tama/commit/5b66f21))
- **The information box no longer shows what your creature remembers.** The memories still bring their gifts, and the journal still names them. ([`0562483`](https://github.com/V-tama/V-tama/commit/0562483))
- **The game has a new home:** https://v-tama.github.io/V-tama/. Saves do not move by themselves: use **Back up everything** at the old address and **Import** at the new one. The classic clay family follows to its new address by itself.
- The readme's pictures show the newest version of the game. ([`8d50774`](https://github.com/V-tama/V-tama/commit/8d50774))

## 2026-12-30

### Added

- **Monsters you met in battle show in the album** before you raise them: a grey picture with the name and the hint. ([`e7b9223`](https://github.com/V-tama/V-tama/commit/e7b9223))
- **A privacy policy** in plain words, linked from the readme and from **Settings > About**. ([`ca2a4a5`](https://github.com/V-tama/V-tama/commit/ca2a4a5))
- **Battle a friend**, live and online, with the real creature on both sides. The players meet with a code, a link or a QR code, and both games need both monsters. ([`a5e638e`](https://github.com/V-tama/V-tama/commit/a5e638e))

### Changed

- **Fuse is a button on the device**, and Treat is gone. The first row is now Meal, Play, Clean and Medicine, and the second starts with Fuse. It is dim until a fusion is possible, and the choice of partner opens right under the device. Playing lifts mood. Older skins get the same order, unless their buttons were moved by hand. ([`44dc47c`](https://github.com/V-tama/V-tama/commit/44dc47c))
- **Secret monsters stay hidden for good:** they are not in the album, not in its count and not on the ladder, also after you raise them. Before, a question mark stood in the album until you found them. ([`cfa367a`](https://github.com/V-tama/V-tama/commit/cfa367a))
- **The ladder takes every monster**, also those in no tree, and picks other opponents in every life. Secret ones still stay out until you find them. ([`f4403f7`](https://github.com/V-tama/V-tama/commit/f4403f7))
- **Friend battles count for evolution:** wins and losses change the same counters as ladder battles, but not the ladder itself. Giving up is a loss, and a win for the friend. Both players need this version. ([`e88b268`](https://github.com/V-tama/V-tama/commit/e88b268))

### Fixed

- **The menu bar stays on screen** after **Load it now** loads a new version. In the installed app on Android, a reload could make the page taller than the screen. ([`a7e7bff`](https://github.com/V-tama/V-tama/commit/a7e7bff))

## 2026-12-29

### Added

- **A notice when a new version of the game is out**, on the pet page and in Settings, with a button that loads it. ([`92e8d15`](https://github.com/V-tama/V-tama/commit/92e8d15))
- **A tutorial for Your packs**, shown the first time that page opens. ([`6575623`](https://github.com/V-tama/V-tama/commit/6575623))
- **Uninstall** for every pack, with an undo. The classic clay family is now an installed pack from the `sample/packs` branch, so it gets updates and can be uninstalled too. The game also works with no creatures at all. ([`d6f36cb`](https://github.com/V-tama/V-tama/commit/d6f36cb))
- **Name, icon and description** in `manifest.json`, for packs and for any other `.vtam` file. They show in Your packs, in Import from GitHub and before an import, and can be written by hand. ([`61c02b6`](https://github.com/V-tama/V-tama/commit/61c02b6))
- **Pack updates:** the game remembers where a pack from GitHub came from, checks once a day if it has changed there, and tells you on the pet page. An update keeps the parts you changed yourself. ([`b3b6d4d`](https://github.com/V-tama/V-tama/commit/b3b6d4d))

### Changed

- **Energy rises during sleep**, twice as fast as awake: an empty bar fills in about 4 hours. Before, it stood still all night. ([`dbb7903`](https://github.com/V-tama/V-tama/commit/dbb7903))
- **Smaller pack updates:** an update of an unpacked pack downloads only the pictures that changed. In a pack of 70 MB, a change to eight text files takes 1.6 MB. ([`6575623`](https://github.com/V-tama/V-tama/commit/6575623))
- **Pack updates** are looked for when the game opens or comes back to the front, and every three hours while it is open, in place of once a day. ([`b47d558`](https://github.com/V-tama/V-tama/commit/b47d558))
- **Your packs** is a page of its own, open from the top level of Settings, and it explains itself when it is still empty. ([`6156f42`](https://github.com/V-tama/V-tama/commit/6156f42))
- **Picture sheets:** packs and exports join all frames of a creature into one PNG, without changing a pixel. A library of 20,916 files and 166 MB became 449 files and 68 MB. Files with single frames still import, and backups still use them. ([`a7c6ca2`](https://github.com/V-tama/V-tama/commit/a7c6ca2))
- **Import from GitHub:** an unpacked repository of any size opens in one tap. If the connection breaks, the next try goes on where it stopped. This replaces the ZIP download that was here for a few hours. ([`a7c6ca2`](https://github.com/V-tama/V-tama/commit/a7c6ca2))

### Removed

- **Import from GitHub** under Files and backup. It is on the Your packs page. ([`6575623`](https://github.com/V-tama/V-tama/commit/6575623))
- **Restore the clay family** in Settings. Import the pack again instead. ([`d6f36cb`](https://github.com/V-tama/V-tama/commit/d6f36cb))

### Fixed

- For up to 10 minutes after a release, opening the game could still show the version before it. ([`92e8d15`](https://github.com/V-tama/V-tama/commit/92e8d15))
- A level or trait whose ID has only one part lost its icon when it was exported and imported. Files made before this fix import correctly too. ([`a1e292c`](https://github.com/V-tama/V-tama/commit/a1e292c))

## 2026-12-28

### Added

- **Editable level IDs:** change the ID of a level or a level set on the Build page. Trees, monsters, conditions, farms and journals follow. ([`3fee7d2`](https://github.com/V-tama/V-tama/commit/3fee7d2))
- **Import from GitHub:** paste a link to a public repository to see the packs in it, as `.vtam` files or as unpacked folders, and choose one to import. ([`49739f5`](https://github.com/V-tama/V-tama/commit/49739f5))
- **Share as a pack:** one evolution tree with everything it needs, in one `.vtam` file and never with your progress. A pack has a title, a description, a cover and a version. Importing one keeps your own version of anything you already have, unless you choose otherwise. ([`bdd2350`](https://github.com/V-tama/V-tama/commit/bdd2350))
- **Editable place IDs:** the pictures, trees, conditions, farms and memories of a place follow. ([`bdd2350`](https://github.com/V-tama/V-tama/commit/bdd2350))
- **Album search:** find creatures by name, trait, level or hint, or show only the ones you found. A search never gives away one you have not found. ([`ff9715a`](https://github.com/V-tama/V-tama/commit/ff9715a))
- **Build page search and filters:** by trait, by "No sprite" or by "Not in any tree". You can also choose several monsters and add or remove a trait for all of them at once. ([`ff9715a`](https://github.com/V-tama/V-tama/commit/ff9715a))
- **Undo** for the last deletion or change to many monsters on the Build page. ([`ff9715a`](https://github.com/V-tama/V-tama/commit/ff9715a))
- **Backup reminder:** Settings shows the date of your last backup, and the pet page reminds you after a week without one. ([`ff9715a`](https://github.com/V-tama/V-tama/commit/ff9715a))
- **Traits that like or dislike places:** set on the Build page. In a liked place mood falls more slowly and training gives a little more. In a disliked place mood falls faster, but that never brings a care mistake forward. ([`c6172c9`](https://github.com/V-tama/V-tama/commit/c6172c9))
- **Trait groups:** choose for each group if a monster can have only one of its traits or several. Traits and groups can be reordered, and their IDs edited. ([`017f0e3`](https://github.com/V-tama/V-tama/commit/017f0e3))
- **Loading screen** while the game opens, instead of empty boxes. ([`ffda74a`](https://github.com/V-tama/V-tama/commit/ffda74a))

### Changed

- **Longer IDs:** an ID can have more than three parts, such as `me/dragons/fire/7k2f9a`. ([`5a5969c`](https://github.com/V-tama/V-tama/commit/5a5969c))
- **Places are no longer in Settings.** Change the place with its button on the pet page, and edit places on the Build page. ([`b3ec1b3`](https://github.com/V-tama/V-tama/commit/b3ec1b3))
- **Scroll bar:** it is thin and see-through, and stops at the menu bar instead of pushing it aside. ([`8db3c6e`](https://github.com/V-tama/V-tama/commit/8db3c6e))
- Settings are folded into sections. ([`ff9715a`](https://github.com/V-tama/V-tama/commit/ff9715a))
- Android's back button, the iPhone back swipe and the browser's back arrow go to the previous page of the game, and close an open window first. ([`ae6cb43`](https://github.com/V-tama/V-tama/commit/ae6cb43))

## 2026-12-27

First public release, and the updates that followed the same day.

### Added

- **The game:** a starter family of clay creatures with branching evolutions, training, battles, farms, places that leave memories, five device skins, life journals, care alerts, your own translations, offline play, `.vtam` import and export, and an editor for monsters, sprites, animations, levels and trees. ([`922bca3`](https://github.com/V-tama/V-tama/commit/922bca3))
- **Fusion:** a pet can join with a retired partner, which is used up. ([`ed05c8f`](https://github.com/V-tama/V-tama/commit/ed05c8f))
- **Skins for the whole game:** colours, fonts and pictures for every page, with buttons you can move, resize or hide. ([`b069f1f`](https://github.com/V-tama/V-tama/commit/b069f1f))
- **Places on the Build page:** rename, change, hide and restore the built-in places, set the ground line, use moving pictures, and give each tree a starting place. Places can be picked when exporting. ([`15727ae`](https://github.com/V-tama/V-tama/commit/15727ae))
- **Win rate and time of day** as evolution conditions. ([`6bd2865`](https://github.com/V-tama/V-tama/commit/6bd2865))
- **Sounds and vibration,** with volume and mute. ([`9202948`](https://github.com/V-tama/V-tama/commit/9202948))
- **Album hints,** written from each creature's evolution conditions, and secret forms that show only a question mark until found. ([`9202948`](https://github.com/V-tama/V-tama/commit/9202948))
- **Album details:** tap a monster you have found to read about it. ([`cc706ca`](https://github.com/V-tama/V-tama/commit/cc706ca))
- **Tutorials** on the first visit to the pet, farm and album pages. Settings can reset them. ([`403021e`](https://github.com/V-tama/V-tama/commit/403021e))
- **One search window** on the Build page for every monster choice, such as next forms and fusion partners. ([`d2de5a9`](https://github.com/V-tama/V-tama/commit/d2de5a9))
- **Shortcut button** in Settings, for the home screen or desktop. ([`0596ab1`](https://github.com/V-tama/V-tama/commit/0596ab1))
- **Link to this repository** in Settings. ([`b0c1eff`](https://github.com/V-tama/V-tama/commit/b0c1eff))

### Changed

- Good care makes a pet live longer and care mistakes make its life shorter. The time to the next stage is no longer shown. ([`81b40a7`](https://github.com/V-tama/V-tama/commit/81b40a7))
- A form can evolve into another form of the same level. Loops are blocked, and a pet never returns to a form it has been. ([`243abcb`](https://github.com/V-tama/V-tama/commit/243abcb))
- The Build page and the test speed show only with developer options turned on. ([`bc6889d`](https://github.com/V-tama/V-tama/commit/bc6889d))
- Battle takes the place of the Light button, and every button on the pet page makes a sound. ([`8315344`](https://github.com/V-tama/V-tama/commit/8315344))
- The food, mood and energy bars have icons, and the device buttons no longer show names. ([`807e4ab`](https://github.com/V-tama/V-tama/commit/807e4ab))
- The pet page shows the species name, with a pen for editing the nickname. ([`2176793`](https://github.com/V-tama/V-tama/commit/2176793))
- The place and mute buttons sit in the device's top corners. ([`fe39547`](https://github.com/V-tama/V-tama/commit/fe39547)) ([`2da9281`](https://github.com/V-tama/V-tama/commit/2da9281))
- The app icon is now a hatching egg. ([`eb716eb`](https://github.com/V-tama/V-tama/commit/eb716eb))
- The phone's top and bottom bars match the page. ([`63ca847`](https://github.com/V-tama/V-tama/commit/63ca847))
- Exports are plain `.vtam` files, without `.zip` at the end. ([`123c732`](https://github.com/V-tama/V-tama/commit/123c732))
- Imports and exports show their progress, use less memory and explain what went wrong. ([`baa4d20`](https://github.com/V-tama/V-tama/commit/baa4d20))

### Removed

- Importing `.vtam.zip` and JSON files. If an older backup ends in `.vtam.zip`, remove `.zip` from its name. ([`2da9281`](https://github.com/V-tama/V-tama/commit/2da9281)) ([`4bb6e48`](https://github.com/V-tama/V-tama/commit/4bb6e48))

### Fixed

- Importing a file on a phone: the game no longer loses the chosen file while the file picker is open. ([`b7cf375`](https://github.com/V-tama/V-tama/commit/b7cf375))
- Long names fit on the device. ([`e782643`](https://github.com/V-tama/V-tama/commit/e782643))

### Documentation and publishing

- A workflow shrinks the game, tests the result in a browser, and publishes it only if every check passes. ([`4a31ef9`](https://github.com/V-tama/V-tama/commit/4a31ef9))
- The readme was rewritten with pictures, tables and an evolution chart, after an earlier addition about the game's inspiration and where data is saved. ([`6ee0377`](https://github.com/V-tama/V-tama/commit/6ee0377)) ([`6cde084`](https://github.com/V-tama/V-tama/commit/6cde084))

## Contributors

- **The creator of v-tama**
- **Claude (Anthropic's AI model):** co-author of the code
