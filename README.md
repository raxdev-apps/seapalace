# SeaPalace

Browser island tycoon and weather survival game by RAXDEV. Six months of sun, six months of storm.

Play: https://raxdev-apps.github.io/seapalace/

## Work on it

```
npm install
npm run build        # writes index.html, game.js, sw.js (these are committed, GitHub Pages serves them)
node build.mjs --preview   # also preview/index.html, one self-contained file
node tools/story.mjs # plays the whole story without graphics
```

Never edit `index.html`, `game.js` or `sw.js` by hand. Edit `src/` and build.

| File | What it does |
|---|---|
| `src/sim.js` | All rules and numbers: calendar, weather, money, storms, supplies, goals. No graphics. |
| `src/story.js` | The story: people, scenes, choices, trust, everyday talk. All languages side by side: `L('English', 'Slovenian', 'Dalmatian')`. Check with `node tools/story.mjs`. |
| `src/ui.js`, `src/style.css` | HUD, panels, pins, dialogs |
| `src/main.js` | Game loop, saving, settings |
| `src/world/` | 3D bay: terrain, water, sky, village, trees, people and boats, engine |
| `src/audio.js` | Procedural sound |
| `voznja/` | The island in 3D, a built page (do not edit). The game hands over with `seapalace.most` and gets the result back in `seapalace.nazaj` (localStorage), see `island()` and `islandBack()` in `src/main.js`. Its sources are in the hand-over package, folder `poskus/`. Map data © OpenStreetMap contributors, heights Terrain Tiles. |

## The map

`tools/map/` holds the source geometry (OpenStreetMap, heights from Terrain Tiles) and `bake.py`, which writes `map/` and `src/world/mapdata.js`. Run it only when the map changes: `python3 tools/map/bake.py` (needs numpy, scipy, opencv, shapely). 1 game unit is 2 m, +x is west, +z is north. Keep the OpenStreetMap credit in the menu, the licence requires it. The place is never named in the game.

Materials: `python3 tools/map/materials.py` downloads Poly Haven textures (CC0) and writes `map/mat/`.

Music: `python3 tools/music/resort.py` (needs gcc and ffmpeg) renders the original score to `map/music/`.

Languages: English is the source; `src/lang/sl.mjs` (Slovenian, default) and `src/lang/hr.mjs` (Croatian, Dalmatian) are swapped in by the build, which writes `game.sl.js` and `game.hr.js`. A changed English phrase stops the build until the translation is updated.

Checks: `node tools/career.mjs` (working life), `node tools/story.mjs` (story), `node tools/boats.mjs` (boats, VIP), `python3 tools/test/e2e.py` (whole game in a browser), `tools/test/newgame.py`, `tools/test/shots.py`. `tools/balance.mjs` is outdated.

Water: `src/world/ripples.js` runs a wave equation on the GPU (1160 x 480 on high). Traffic: `helm()` in `src/world/boats.js`; `SP.eng.life.boats.audit()` in `#test` mode lists hulls that touch.

## Performance rules

- Static scenery is merged, repeated things are instanced. Budget: under 150 draw calls on High, 100 on Medium, 60 on Low.
- Wind, waves and rain run on the GPU. No objects are created per frame.
- The simulation runs in fixed ticks and does not depend on frame rate.
- Resolution adapts when a device cannot keep up.

Save key: `seapalace.save.v1`. Sign-in and cloud save come from the shared `/assets/rx-cloud/rx-cloud.js`.
