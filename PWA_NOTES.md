# iPhone install notes

WARZONE FPV is a web app/PWA shell. On iPhone, open the deployed site in Safari, choose Share, then Add to Home Screen. The manifest requests standalone display and landscape orientation. The service worker caches the launcher shell only; 3D game pages and their remote engine dependencies still need network access.

This is not a native App Store app. iOS Safari controls, orientation behaviour, memory limits, GPU performance and touch input must be tested on physical devices before release.

## Frontline source integration status

The candidate source is https://github.com/BenDBSS/Riposte-Frontline-Source. Its README describes a complete browser FPS with maps, scenery, weapons, bots, physics, audio, menus, touch/gamepad controls and browser-to-browser multiplayer. The repository MIT licence explicitly excludes the game name/logo, music, soldier animations and some sounds; see upstream NOTICE.md. Those items must not be copied into WARZONE without replacement or separate permission. Integration of the full source and compliant asset replacement is a separate step; this PWA shell does not claim that the FPS has been integrated.
