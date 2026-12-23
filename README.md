# WARZONE FPV

A mobile-first browser 3D drone warfare game prototype built with Three.js, TypeScript and cannon-es.

## Current playable systems
- First-person FPV quadcopter flight with four-rotor thrust mixing, motor response, ACRO and self-level controls.
- FPV and chase camera, keyboard and mobile virtual-stick input.
- Procedural battlefield terrain, vegetation, structures and flight checkpoints.
- Hybrid theatre-command interface with three friendly AI units and three hostile AI units.
- Select friendly units and issue abstract PATROL, DEFEND and CAPTURE orders.
- Three fictional capture objectives with progress and secured-state feedback.
- Switch between direct FPV flight and an overhead command view.

## Controls
| Action | Keyboard | Mobile / UI |
|---|---|---|
| Pitch | W / S | Right stick vertical |
| Roll | A / D | Right stick horizontal |
| Yaw | Q / E | Left stick horizontal |
| Throttle | Shift / Ctrl | Left stick vertical |
| Self-level | Hold Space | — |
| Camera | V or camera button | Camera button |
| Pause | Esc or pause button | Pause button |
| Command mode | Command View button | Command View button |
| Unit orders | — | Select unit, then Patrol / Defend / Capture |

## Run locally
```bash
npm install
npm run dev
```
For a production build: `npm run build`. Preview it with `npm run preview`.

## Development status
This is an actively developed prototype, not a finished commercial game. The current command layer uses simple local AI movement and abstract objective capture. It does not yet include multiplayer, persistent campaign saves, networked matchmaking, sophisticated combat simulation, full terrain collision, or production-grade mobile optimisation.

## Provenance
Game code and scene content in this project are original. Public repositories were inspected for architecture only; no source or assets were copied from repositories with unverified licence status. Third-party dependency licences are governed by their respective packages.
