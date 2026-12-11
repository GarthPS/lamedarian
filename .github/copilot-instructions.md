# Copilot instructions

## Project overview

Lames d'arène is a browser-based, French-language 2D sword-duel game. It uses a fixed-size 960×540 Canvas 2D playfield and has no framework or external runtime dependencies.

The page and script order in `index.html` are part of the application architecture. JavaScript files are classic scripts, not ES modules: their top-level declarations share the global scope, and later scripts depend on earlier ones. Preserve the script order when adding or moving code, and update the page's script tags if a file is added.

The game loop in `js/main.js` caps frame delta time, updates the fighters and resolves attacks, then calls the renderer. `js/state.js` owns the shared round state and creates/resets fighter objects. `js/config.js` holds gameplay constants and difficulty settings. `js/fighter.js`, `js/ai.js`, and `js/combat.js` implement movement/physics, opponent decisions, and attack/hit resolution. `js/input.js` maps keyboard and UI events to state changes; `js/renderer.js` draws the arena, fighters, health, and overlays. Combat and rendering both use `getSwordAngle`, so changes to sword motion should keep the visible swing and hit detection aligned.

## Build, test, and lint

There is no package manifest or configured build, lint, or automated test runner. To run the game locally, serve the repository root:

```sh
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. There is no single-test command because no automated test suite is configured. For a manual smoke test, check movement, jumping, attacks and hit detection, defensive moves, difficulty changes, pause/restart, and progression after a round.

## Codebase conventions

- Keep gameplay changes in the relevant existing script rather than putting application logic in `index.html`; that file provides the DOM and establishes script load order.
- Each JavaScript file uses `"use strict";` and the shared global-script model. Avoid module imports/exports unless converting all dependent scripts and their loading together.
- The mutable fighter objects are created by `fighter()` and reinitialized by `resetRound()` in `js/state.js`. When adding fighter state, initialize it there so it exists after every round reset.
- Simulation update functions receive `dt` in seconds. Position and speed values are in canvas pixels and pixels per second; time values such as attack and dodge durations are in seconds. `performance.now()` and `setTimeout()` use milliseconds.
- Keep gameplay tuning values in `js/config.js` where practical. The arena bounds, floor, and canvas dimensions are coordinated across physics and rendering; adjust dependent behavior together.
- DOM controls are selected by their IDs in `js/main.js` and `js/input.js`. When changing a control, keep its HTML markup, event handling, and any displayed status synchronized.
- The UI and player-facing text are French; preserve that language when changing visible copy.
