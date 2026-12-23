# WARZONE FPV

A mobile-first browser 3D FPV drone flight game built with Three.js, TypeScript and cannon-es.

## Play locally
```bash
npm install
npm run dev
```
Open the local Vite URL. For a production build use `npm run build` and `npm run preview`.

## Mission
- Launch from the training range.
- Fly through six sequential checkpoints.
- Avoid the gate frames and terrain / structures.
- Manage throttle and battery while racing the clock.
- Clear all six gates to complete the course.

## Controls
| Action | Keyboard | Mobile |
|---|---|---|
| Pitch | W / S | Right stick vertical |
| Roll | A / D | Right stick horizontal |
| Yaw | Q / E | Left stick horizontal |
| Throttle | Shift / Ctrl | Left stick vertical |
| Self-level | Hold Space | — |
| Camera | V or camera button | Camera button |
| Pause | Esc or pause button | Pause button |

## Current game systems
- Three.js 3D training environment with procedural terrain, vegetation, hangars and six gates.
- Four-rotor thrust mixer with motor response lag and angular-rate control.
- Acro and self-level flight modes.
- FPV and chase camera.
- Mobile virtual sticks and responsive HUD.
- Mission menu, pause, restart, checkpoint progress, race timer and battery drain.
- Static physics colliders for ground, hangars and gate frames; collision-triggered mission failure.

## Build verification
A GitHub Actions workflow is included to run `npm install` and `npm run build` on pushes and pull requests. The first workflow run must pass before this version can be called build-verified.

## Provenance
All game source and scene content in this project are original. Public repositories were inspected for architecture only. No source or assets were copied from repositories whose licence status was not confirmed. Third-party dependency licences are governed by their respective packages.
