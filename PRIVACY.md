# Privacy policy

*Last updated: 31 December 2026*

**The short version: v-tama does not collect anything about you.** There are no accounts, no ads and no tracking. Your game stays on your own device, and the maker of v-tama cannot see it.

## What is saved, and where

Your creatures, pictures and settings are saved by your browser, on your phone or computer. They are not sent to the maker of v-tama or to anyone else.

- **To move or keep a copy of your game,** you make a backup file yourself. It goes only where you put it.
- **To delete everything,** clear the browser's data for the v-tama site. No copy is left anywhere else, except for backup files you made.

Alerts about your creature are also made on your own device.

## When the game uses the internet

v-tama has no server of its own. It uses a few services run by others, and only for the jobs below.

Whenever you visit any website, that website can see your **IP address**: the number that identifies your internet connection. It can hint at roughly where you are, but it does not contain your name. The same is true for the services here.

| When | Service | What for |
| :--- | :--- | :--- |
| You open the game | GitHub | Downloads the game, and checks for a newer version |
| You open the game | Google Fonts | Downloads the lettering the game uses |
| You open **Find packs** | GitHub | Downloads the list of packs, and the name, icon and description of each one |
| You add a pack, or the game checks your packs for updates | GitHub | Downloads the pack. The check runs by itself when you open the game or come back to it, and every few hours while it is open |
| You battle a friend | PeerJS, Cloudflare and ExpressTURN | Connect the two of you, as explained below |

Your saved game is never sent to any of them.

## Battles with a friend

This is the only time the game sends anything about your creature, and it starts only when you make a code or join with one.

1. **Finding each other.** PeerJS passes on the details the two games need to connect, a bit like a telephone operator. Cloudflare tells each game its own address on the internet.
2. **Playing.** The two games then talk directly to each other where they can. If your networks do not allow that, ExpressTURN passes the messages between you. They are encrypted, which means that ExpressTURN cannot read them.

**What your friend's game receives:** your creature's name, kind and strength, which pack it comes from, whether you have your friend's creature too, and the moves you choose. Because the two games connect to each other, your friend's device can also learn your IP address, so battle with people you trust.

v-tama keeps no record of your battles outside your own device.

## The other services

These companies and projects have their own rules, and may keep technical records such as IP addresses for a while. v-tama does not control that. You can read their policies here:

- [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- [Google Fonts](https://developers.google.com/fonts/faq/privacy)
- [Cloudflare](https://www.cloudflare.com/privacypolicy/)
- [PeerJS](https://github.com/peers/peerjs-server/blob/master/PRIVACY.md)
- [ExpressTURN](https://www.expressturn.com/privacy)

## Your choices

- **No friend battles:** if you never make or enter a code, PeerJS, Cloudflare and ExpressTURN are never contacted.
- **No pack checks:** remove your packs in **Settings > Your packs**. This includes the one the game comes with.

## Changes and questions

If the game starts to work differently, this page will be updated, and its [history](https://github.com/V-tama/V-tama/commits/main/PRIVACY.md) shows every change.

Questions are welcome as an [issue on GitHub](https://github.com/V-tama/V-tama/issues). Issues are public, so please leave out anything private.
