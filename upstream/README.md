# Games built from open source

`public/voltline/` and `public/cards/` are built from two MIT-licensed projects. These folders keep everything we changed.

| Game | Project and commit | Our changes |
| --- | --- | --- |
| Voltline | `trung-tlt/arcade-racing` at `00f02fcd5afbaf483b8c9d3c7246484acc204b8a` | `voltline/voltline.patch`, plus `art.py` (our artwork on cars and billboards) and `sounds.py` (our engine, tyre and impact sounds) |
| Card Room | `braedonsaunders/parlour` at `e0e38e961f096116d3875d7c19802c8e4fb5f49d` | `cards/cards.patch`, plus `sounds.py` (our effects and music) |

To rebuild, check out the commit, apply the patch, run the scripts (they hold absolute paths to edit), then build:

- Voltline: `npx vite build`, then `voltline/install.sh` copies the build and only the files the five tracks use. Car models are
  packed with `gltfpack -noq -cc -kn -km -ke -tr`.
- Card Room: `npx next build` in `apps/web`, then copy `out/` to `public/cards/`. The logo is `public/cards/card-room-logo.svg`; the two
  fonts, Baloo 2 and Nunito Sans, go in `apps/web/src/fonts/`.

Left out on purpose: online play and six map-data tracks in Voltline; poker (the casino has one), analytics and the separate app
install in Card Room.

Friend rooms in Card Room connect players directly and find each other through free public Nostr relays. We do not run those relays.

Velocity Isle's source is in `racing/velocity-isle/`; rebuild it with `npm run build:velocity-isle`.
