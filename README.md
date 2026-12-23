# WARZONE FPV

A browser-playable 3D game hub built from the MIT-licensed [Arcade 3D](https://github.com/webgl-games/arcade-3d) project.

## Play

- Open World Operations — `/tiny-planet.html`
- Team Deathmatch — `/team-deathmatch.html`
- Battle Royale — `/battle-royale.html`
- Destruction Sandbox — `/destruction.html`
- Rocket Mission — `/rocket-mission.html`

The games run as standalone browser pages and use Three.js 0.160 from jsDelivr. An internet connection is required to load Three.js. The combat modes run with bots; live multiplayer, accounts, voice chat, purchases and server-backed services are not included in this static release.

## Build and deploy

This repository's existing Vite build remains the deployment pipeline. Render static-site settings:

- Build: `npm install && npm run build`
- Publish directory: `dist`

Vite copies the `public/` game pages into `dist/`.

## Licensing and attribution

The game pages in `public/` are adapted from webgl-games/arcade-3d. The upstream MIT license is preserved in `THIRD_PARTY_LICENSES/ARCADE-3D-MIT.txt`. The upstream project states that its game scenes use procedural geometry, canvas textures and synthesized sound, with Three.js loaded from a CDN. Third-party dependencies retain their own licenses. Review the upstream repository and any external service terms before redistributing modified builds.

This repository's WARZONE FPV launcher and integration changes are separate from the upstream game code. No claim of ownership is made over upstream code.
