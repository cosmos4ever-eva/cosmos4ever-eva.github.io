# Moonbase / lunar expedition

Independent 3D portfolio prototype at `/moon-base/`. The existing homepage is unchanged.

## Run

Serve the repository root with any static HTTP server and open `/moon-base/`.
No build, account, API key, or backend is required. WebGL is required.

## Controls and destinations

- WASD / arrows: walk; Shift: run; Space: low-gravity jump; Enter (or E): interact nearby.
- Click ground or a facility to walk toward it. The map also selects destinations.
- Touch controls support walking and jumping. Sound starts off.
- Greenhouse: NLP learning assistant; construction rover: FitMind.
- Tent: about; rocket: launch/return animation.
- Crates are physical objects; reset returns the astronaut and crates to spawn.

## World layout

The walkable survey area has radius 115 (previously about 20), with continuous terrain
extending beyond it. Four districts are separated by roads and trail lights.
The close follow camera tracks the full player position, with local moving shadows.
The map shows the player position; map destinations retain automatic navigation.
Distant mountains are outside the playable boundary. Scattered small rocks are decorative.

## Implementation and dependencies

Original procedural models built from Three.js geometry; no Bruno Simon models or artwork are included.
Three.js 0.170.0 provides rendering, and Rapier 3D compat 0.17.2 provides physics.
Both are vendored locally from their npm packages to avoid a runtime CDN dependency.

- `vendor/three.module.min.js`: three@0.170.0 / build/three.module.min.js (MIT; THREE-LICENSE.txt).
- `vendor/rapier.mjs`: @dimforge/rapier3d-compat@0.17.2 / rapier.es.js (Apache-2.0; RAPIER-LICENSE.txt).
- Rapier embeds its WebAssembly payload. Its license was retrieved from the official dimforge/rapier repository.

The grid planner avoids facility bounding boxes; physics handles final collision response.
This is a first prototype with simplified facility colliders, synthesized sounds, and procedural character animation.
The rocket is an interaction easter egg, not a third completed portfolio project.

## Validation

JavaScript syntax and whitespace checks pass. Node checks cover capsule landing,
16 routes between spawn/facility entrances, obstacle exclusion, and invalid-goal rejection.
Local HTTP serving is checked. The expanded scene boots in Chrome with the new UI and without the loading/error overlay.
Full visual and interaction acceptance is still pending: screenshot capture became unavailable.
Expanded-world checks cover all 16 inter-facility/spawn routes and perimeter rejection.

Project title billboards follow facilities in screen space. Within five units of an
entrance, click the diamond return-key billboard or press Enter to open details.

Entrance animation follows the supplied recording: idle diamond, 320ms hover title
reveal, 240ms click pulse, then a 420ms dialog reveal. Repeated activation is guarded;
Escape cancels a pending open. Reduced-motion skips transitions; touch shows labels.

## Greenhouse inspection

Activating GROW LAB now moves the camera into a 3D inspection view of the actual
greenhouse. Glazing fades to expose the planters, irrigation, potting bench and terminal.
Drag to orbit, scroll or use buttons to zoom, and use Escape / Back to return.
Walking is paused during inspection; the original player position is retained.
The other facilities keep their existing project dialogs.

The local Amatic SC Regular font (Google Fonts, SIL OFL; vendor/AmaticSC-OFL.txt)
provides a narrow handwritten sign style, not an assertion of Bruno Simon font identity.
