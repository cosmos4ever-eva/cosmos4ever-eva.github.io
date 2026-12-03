# Moonbase / first landing

Independent 3D portfolio prototype at `/moon-base/`. The existing homepage is unchanged.

## Run

Serve the repository root with any static HTTP server and open `/moon-base/`.
No build, account, API key, or backend is required. WebGL is required.

## Controls and destinations

- WASD / arrows: walk; Space: low-gravity jump; E: interact nearby.
- Click ground or a facility to walk toward it. The map also selects destinations.
- Touch controls support walking and jumping. Sound starts off.
- Greenhouse: NLP learning assistant; construction rover: FitMind.
- Tent: about; rocket: launch/return animation.
- Crates are physical objects; reset returns the astronaut and crates to spawn.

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
Local HTTP serving is checked. Browser visual and interaction acceptance is still pending:
native preview control was unavailable during this implementation session.
