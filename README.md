# WARZONE FPV
Mobile-first browser 3D FPV drone flight game prototype. Three.js rendering + cannon-es rigid-body simulation. Original game code; public repositories were inspected for architecture only where licensing was unavailable.

## Run
`npm install`
`npm run dev`

## Controls
Desktop: WASD pitch/roll, Q/E yaw, Shift/Ctrl throttle, Space stabilise, V camera.
Touch: left virtual stick throttle/yaw; right virtual stick pitch/roll. Touch controls are shown on narrow screens.

## Architecture / provenance
- Rendering and scene are original WARZONE FPV code using Three.js.
- Physics is an original implementation using cannon-es as a dependency; no source copied from the inspected quadcopter repository.
- MSubham06/Drone_Simulator and sachasayan/fsim are MIT licensed; their licence texts were reviewed. No source/assets from those repositories are bundled in this initial build.
- CommunityPokeOrg/autonomous-quadcopter-flight-simulator had no LICENSE file in its default-branch tree; its source is not reused. Its model/control architecture was used only as a design reference.
- Third-party dependency licences remain governed by their respective packages.
