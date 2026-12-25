# WARZONE by Calibrex

**WARZONE** is a suite of fifty-four browser games by **Calibrex Game Studios**, in seven sections: **Action**,
**Racing**, **Trains & Flight**, **Sports**, **Adventure & Strategy**, **Cards** and **Casino**. Nothing to download and no account.

## Play

- `/` is the suite: all seven sections, search, and a page for each game
- `/casino/` holds only the casino games

Both pages share `public/brand/suite.css` and `public/brand/suite.js`. The list of games, with their titles,
descriptions and links, is at the top of `suite.js`.

**Action**

- **Frontline Operations**, `/warzone-fpv.html`: the 3D campaign; loads Three.js from a CDN
- **Operation Ironhold**, `/ironhold.html`: tactical first-person shooter; loads Three.js from a CDN
- **Fire Season**, `/fire-season.html`: arcade air combat, self-contained WebGL 2
- **Safed Sagar**, `/safed-sagar/`: MiG-21 air combat over the real Kargil terrain
- **Hunter Sub**, `/huntersub/`: submarine attack simulation
- **Last Rites**, `/last-rites/`: one-on-one fighting, solo or two players; see `upstream/README.md`

**Racing**

- **Velocity Isle**, `/velocity-isle/`: open-world driving and quick races; source in `racing/velocity-isle/`
- **Voltline**, `/voltline/`: combat racing on five tracks, solo; see `upstream/README.md`
- **Volt 4WD**, `/volt-4wd/`: electric model cars on neon tracks
- **Saltline**, `/saltline/`: comic-book coast racing
- **Wave Riders**, `/wave-riders/`: boats on a moving sea

**Trains & Flight** (see `upstream/README.md`)

- **Akiyama Line**, `/akiyama-line/`: drive a commuter train round a lake
- **Skyward**, `/skyward/`: fly between islands, through gates and into land

**Sports** (see `upstream/README.md`)

- **Apex Descent**, `/apex-descent/`: snowboarding down a whole mountain
- **Felt & Brass**, `/felt-and-brass/`: billiards, eight tables and lucky relics

**Adventure & Strategy** (see `upstream/README.md`)

- **Whisker Valley**, `/whisker-valley/`: a wizard, seven spells and fourteen cats
- **Castle Defense**, `/castle-defense/`: tower defense on three battlefields
- **Meridian Line**, `/meridian-line/`: space shooter in three missions

**Cards** (`/cards/`, see `upstream/README.md`)

- Twenty-two games, from Hearts, Spades and Gin Rummy to Klondike, Spider and FreeCell. The multiplayer ones play
  against bots or with friends by room code.

**Casino** (free chips only; see `casino/README.md` for the source and how to rebuild)

- Cards and tables: Texas Hold'em, Blackjack, Roulette, Baccarat
- Quick games: Sky Rush, Mines, Plinko, Fortune Wheel, Dice, Keno, Coin Flip
- Slots: House of Ra, Samurai, Stellar Sevens

Every game plays with the phone held sideways. Poker and blackjack also have private rooms for friends.

Several earlier standalone mode pages (`team-deathmatch.html`, `battle-royale.html`, `destruction.html`,
`rocket-mission.html`, `tiny-planet.html`) still ship but are not surfaced by the launcher.

## Branding

The suite pages (`/` and `/casino/`) carry the **Calibrex Games** logo: `public/brand/calibrex-games-logo.svg`
(`-light.svg` for light backgrounds), with matching icons and share image. The games keep their
WARZONE assets.

The whole site installs as one app, **Games.calibrex**: `scripts/unpack-game.mjs` writes the manifest and adds the app
icon (`public/brand/app-icon-*.png`) to every page. The app opens on the suite. `public/brand/app.js` gives the action games
an "All games" button on their turn-your-phone screen, because an installed app has no browser back button.
`public/brand/turn.js` draws that screen for the games that have none (`TURN_PAGES` in `scripts/unpack-game.mjs`).

Brand assets live in `public/brand/` (WARZONE by Calibrex logo, key art, app icon and favicons). The
launcher (`index.html`) is authored directly against them. The game page (`warzone-fpv.html`) ships
inside `WARZONE-FPV-UNDER-25MB.zip`; its WARZONE-by-Calibrex release branding — logo, favicons, PWA
manifest, English copy and studio credit — is applied at build time by `scripts/unpack-game.mjs`, so
the archive itself stays pristine.

The two added operations (`public/ironhold.html`, `public/fire-season.html`) are single self-contained
HTML files; their WARZONE-by-Calibrex branding — title, favicons, Open Graph and share image — is
authored directly in each file's `<head>`. Neither game exposes a competing studio logo or author
credit in its interface; the required upstream MIT copyright notices are retained in a source comment
and in `THIRD_PARTY_LICENSES/`.

## Build

`npm run build` type-checks, runs Vite (which copies `public/` into `dist/`), then unpacks the game
archive and applies the release branding. The built site is `dist/` (publish directory for any static
host).

## Deploy — Cloudflare Worker at games.calibrex.org

The site is served by a Cloudflare Worker with Static Assets (`wrangler.jsonc`, Worker `warzone`,
custom domain `games.calibrex.org`).

Deploy with GitHub Actions (`.github/workflows/deploy-games.yml`): add a repository secret
`CLOUDFLARE_API_TOKEN` (scopes: Account › *Workers Scripts: Edit*, and for the custom domain
Zone › *Workers Routes: Edit* + *DNS: Edit* on `calibrex.org`), then run the **Deploy
games.calibrex.org** workflow (or push to `main`). To deploy locally instead:

```sh
npm run build
CLOUDFLARE_API_TOKEN=<token> npx wrangler deploy
```

> Deploy cannot run from the Claude Code sandbox: its egress proxy rewrites the `Authorization`
> header on Cloudflare API calls, which invalidates wrangler's short-lived asset-upload token
> (`POST /workers/assets/upload` → 401). GitHub Actions and local machines are unaffected.

## Licensing and attribution

The game code is third-party and MIT-licensed; Calibrex's launcher, branding and integration changes
are separate and make no claim over the upstream code.

- The **Frontline Operations** campaign is adapted from an MIT-licensed upstream game. Its MIT license
  and the upstream notice are preserved in `THIRD_PARTY_LICENSES/LICENSE-RIPOSTE-MIT.txt` and
  `THIRD_PARTY_LICENSES/UPSTREAM-NOTICE.md`. **The upstream author reserves the original name and logo
  and requires any adaptation to use a different name and logo** — which this release does
  (WARZONE by Calibrex). The upstream notice also flags assets with their own terms (e.g. music under a
  non-commercial license and Mixamo-derived animations); review it before any commercial redistribution.
- **Operation Ironhold** is adapted from the MIT-licensed
  [operation-ironhold](https://github.com/StarKnightt/operation-ironhold) by StarKnightt. Its MIT
  license and copyright notice are preserved in `THIRD_PARTY_LICENSES/LICENSE-OPERATION-IRONHOLD-MIT.txt`
  and in a comment at the top of `public/ironhold.html`.
- **Fire Season** is adapted from the MIT-licensed
  [fire-season](https://github.com/NikhilDhaliya/fire-season) by Nikhil Dhaliya. Its MIT license and
  copyright notice are preserved in `THIRD_PARTY_LICENSES/LICENSE-FIRE-SEASON-MIT.txt` and in a comment
  at the top of `public/fire-season.html`. It embeds type cut from **Hubot Sans** (SIL Open Font
  License 1.1), retained in `THIRD_PARTY_LICENSES/HUBOT-SANS-OFL.txt`.
- **Safed Sagar** is adapted from the MIT-licensed
  [oss-web-3d](https://github.com/2600th/oss-web-3d) by Pranshul Chandhok. Its MIT license and a
  source-comment copyright notice are preserved in `THIRD_PARTY_LICENSES/LICENSE-SAFED-SAGAR-MIT.txt`.
  It ships prebuilt under `public/safed-sagar/`. Its **MiG-21 model is used under CC BY 4.0**
  (by KojfDiscord) and it bundles further CC0/MIT assets; all of those notices are preserved in
  `THIRD_PARTY_LICENSES/SAFED-SAGAR-THIRD-PARTY-NOTICES.txt` and in
  `public/safed-sagar/THIRD_PARTY_NOTICES.txt`.
- The earlier mode pages are adapted from the MIT-licensed
  [Arcade 3D](https://github.com/webgl-games/arcade-3d) project; its license is in
  `THIRD_PARTY_LICENSES/ARCADE-3D-MIT.txt`.
- Textures and skies are from Poly Haven and ambientCG (CC0). Other third-party dependencies retain
  their own licenses.

The WARZONE by Calibrex name, logo, key art and app icon are Calibrex brand assets.
