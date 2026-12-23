# WARZONE FPV

A zero-cost-to-run browser 3D FPV and tactical battlefield game. Built with Three.js, TypeScript, Vite and cannon-es.

## Play locally
```bash
npm install
npm run dev
``
Production build: `npm run build`.

## Modes
- **Pilot:** direct FPV flight with four-rotor physics, ACRO/self-level control, FPV/chase camera, mobile touch sticks, battery and flight telemetry.
- **Commander:** overhead battlefield view with friendly and hostile AI squads, selectable friendly units, and advance, defend, patrol and capture orders.
- **Hybrid battlefield:** switch between direct flight and tactical command while AI units contest three objectives.

## Controls
| Action | Keyboard / touch |
|---|---|
| Pitch | W / S or right stick vertical |
| Roll | A / D or right stick horizontal |
| Yaw | Q / E or left stick horizontal |
| Throttle | Shift / Ctrl or left stick vertical |
| Self-level | Hold Space |
| Camera | V / camera button |
| Tactical command | COMMAND MAP button |
| Pause | Esc / pause button |

## Zero-budget design
The game uses open-source dependencies and procedural scene geometry. It requires no paid game engine, paid assets, paid AI API, or game backend. Hosting can use a free static-hosting tier; free tiers have provider limits and are not guaranteed to be unlimited. No paid service is required to run the game locally.

## Current scope and limitations
This is a playable single-player prototype, not yet a finished commercial-scale game. Current battlefield AI uses simple local steering and objective proximity; command orders are abstract game orders. The game has no online multiplayer, persistent account system, saved campaign, advanced terrain collision, or deployed public game URL yet.

## Build
GitHub Actions is configured to run the TypeScript check and Vite production build. Verify the latest workflow before treating a commit as build-verified.
