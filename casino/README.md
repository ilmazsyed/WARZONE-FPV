# Games.calibrex casino

Source for the fourteen games under `/casino/`. The built files are committed in `public/casino/`, so the
site build does not need any of the packages here.

| Folder | What it is |
| --- | --- |
| `originals/` | One React app for roulette, baccarat, Sky Rush, mines, plinko, dice, fortune wheel, keno and coin flip |
| `cards/` | Texas Hold'em and blackjack: solo against bots on the device, or a private room between browsers |
| `slots/` | House of Ra, Samurai and Stellar Sevens; `shared.css` holds the layout for phones held sideways |
| `shared/wallet.ts` | The one free chip balance used by the originals and the slots |
| `shell.js` | Loaded by every game: turn-your-phone screen, back button, landscape lock where phones allow it |
| `art/` | Renders the square tile art into `public/brand/tiles/` |

To change a game, run `npm install` in its folder (`originals`, `cards`, or the slot), edit, then from the repository root:

```sh
node scripts/build-casino.mjs             # everything
node scripts/build-casino.mjs originals   # or one: poker, blackjack, house-of-ra, samurai, stellar-sevens
node casino/art/render.mjs                # tile art
```

Chips are free, live only in the player's browser and cannot be bought, won as prizes or cashed out. Keep it that way.

Private poker and blackjack rooms connect players directly and use the public PeerJS service to find each
other. Some mobile networks block direct connections. To support them, put `VITE_OPENRELAY_APP` and
`VITE_OPENRELAY_API_KEY` (an Open Relay account) in `casino/cards/.env` before building. Both end up in the
page's JavaScript, so use a key that is meant to be public.

Licences for the open-source work these games build on are in `THIRD_PARTY_LICENSES/CASINO-*` and are served
at `/licenses.txt`.
