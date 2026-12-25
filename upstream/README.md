# Games built from open source

The games below are built from MIT-licensed projects. These folders keep everything we changed.

| Game | Project and commit | Our changes |
| --- | --- | --- |
| Voltline | `trung-tlt/arcade-racing` at `00f02fcd5afbaf483b8c9d3c7246484acc204b8a` | `voltline/voltline.patch`, plus `art.py` (our artwork on cars and billboards) and `sounds.py` (our engine, tyre and impact sounds) |
| Card Room | `braedonsaunders/parlour` at `e0e38e961f096116d3875d7c19802c8e4fb5f49d` | `cards/cards.patch`, plus `sounds.py` (our effects and music) |
| Volt 4WD | `xzhisan/volt-4wd` at `06ed00e` | `volt-4wd/translate.py`: English text; no statistics or outside links; only the MIT-licensed music (`node build.mjs --mit`) |
| Saltline | `mrigankad/saltline` at `1ec73a9` | `saltline/build.py`: local library and fonts, phone layout |
| Wave Riders | `developmentation/wave-riders` at `5d9e28b` | `wave-riders/build.sh`: the game page only, local fonts |
| Akiyama Line | `zhaopeinan/akiyama-line` at `69dac88` | `akiyama-line/build.sh`: English text (`zh.txt` and `en.txt`, line for line), station announcements read by the browser, phone layout |
| Skyward | `arjunemirchandani/skyward-flight-simulator` at `5fde882` | `skyward/build.py`: local library, touch controls, phone layout |
| Last Rites | `marginsystems/fighting-game` at `de4a7f0` | `last-rites/last-rites.patch`: no outside links, lighter picture on touch devices. Uses the free fighters in that repository |
| Apex Descent | `mstegen/apex-descent` at `80931f1` | `apex-descent/apex-descent.patch`: own wording, smaller phone panels |
| Felt & Brass | `marginsystems/felt-and-brass` at `025fefe` | `felt-and-brass/felt-and-brass.patch`: no outside links, smaller phone panels |
| Whisker Valley | `marginsystems/whisker-valley` at `355da40` | `whisker-valley/whisker-valley.patch`: no camera mode or outside links; `sounds.py`: our sounds and music |
| Castle Defense | `rupertgermann/castle-defense` at `24801b3` | `castle-defense/castle-defense.patch`: one slim bar and one row of towers on phones, lighter drawing there |
| Meridian Line | `bop-del/meridian-line` at `bf4dc45` | `meridian-line/meridian-line.patch`: tap anywhere to start, low message strip on phones, no install hints |

To rebuild, check out the commit, apply the patch, run the scripts (they hold absolute paths to edit), then build:

- Voltline: `npx vite build`, then `voltline/install.sh` copies the build and only the files the five tracks use. Car models are
  packed with `gltfpack -noq -cc -kn -km -ke -tr`.
- Card Room: `npx next build` in `apps/web`, then copy `out/` to `public/cards/`. The logo is `public/cards/card-room-logo.svg`; the two
  fonts, Baloo 2 and Nunito Sans, go in `apps/web/src/fonts/`.

Left out on purpose: online play and six map-data tracks in Voltline; poker (the casino has one), analytics and the separate app
install in Card Room.

Friend rooms in Card Room connect players directly and find each other through free public Nostr relays. We do not run those relays.

Velocity Isle's source is in `racing/velocity-isle/`; rebuild it with `npm run build:velocity-isle`.

From Volt 4WD on, each game has a script with its usage on the first lines: give it a checkout of the commit and the folder to write.
Akiyama Line's 3D models need their makers named: that list is in `public/licenses.txt`, not in the game.
