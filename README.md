# WARZONE by Calibrex

**WARZONE** is a browser-playable 3D combat game by **Calibrex Game Studios**. The launcher opens the
**Frontline Operations** campaign — a single-player mission that runs entirely in the browser, with no
account and no download.

## Play

- **Frontline Operations** — `/warzone-fpv.html` (the campaign; linked from the launcher at `/`)

The game loads Three.js from a CDN, so an internet connection is required. It runs with bots; it is a
static release, so server-backed services (live multiplayer matchmaking, accounts, purchases) are not
provisioned here.

Several earlier standalone mode pages (`team-deathmatch.html`, `battle-royale.html`, `destruction.html`,
`rocket-mission.html`, `tiny-planet.html`) still ship but are not surfaced by the current
Frontline-only launcher.

## Branding

Brand assets live in `public/brand/` (WARZONE by Calibrex logo, key art, app icon and favicons). The
launcher (`index.html`) is authored directly against them. The game page (`warzone-fpv.html`) ships
inside `WARZONE-FPV-UNDER-25MB.zip`; its WARZONE-by-Calibrex release branding — logo, favicons, PWA
manifest, English copy and studio credit — is applied at build time by `scripts/unpack-game.mjs`, so
the archive itself stays pristine.

## Build and deploy

The Vite build is the deployment pipeline. Render static-site settings:

- Build: `npm install && npm run build`
- Publish directory: `dist`

`npm run build` type-checks, runs Vite (which copies `public/` into `dist/`), then unpacks the game
archive and applies the release branding.

## Licensing and attribution

The game code is third-party and MIT-licensed; Calibrex's launcher, branding and integration changes
are separate and make no claim over the upstream code.

- The **Frontline Operations** campaign is adapted from an MIT-licensed upstream game. Its MIT license
  and the upstream notice are preserved in `THIRD_PARTY_LICENSES/LICENSE-RIPOSTE-MIT.txt` and
  `THIRD_PARTY_LICENSES/UPSTREAM-NOTICE.md`. **The upstream author reserves the original name and logo
  and requires any adaptation to use a different name and logo** — which this release does
  (WARZONE by Calibrex). The upstream notice also flags assets with their own terms (e.g. music under a
  non-commercial license and Mixamo-derived animations); review it before any commercial redistribution.
- The earlier mode pages are adapted from the MIT-licensed
  [Arcade 3D](https://github.com/webgl-games/arcade-3d) project; its license is in
  `THIRD_PARTY_LICENSES/ARCADE-3D-MIT.txt`.
- Textures and skies are from Poly Haven and ambientCG (CC0). Other third-party dependencies retain
  their own licenses.

The WARZONE by Calibrex name, logo, key art and app icon are Calibrex brand assets.
