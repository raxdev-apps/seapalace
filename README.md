# SeaPalace

Browser island tycoon and weather survival game by RAXDEV. Six months of sun, six months of storm.

Play: https://raxdev-apps.github.io/seapalace/

## Work on it

```
npm install
npm run build        # writes index.html, game.js, sw.js (these are committed, GitHub Pages serves them)
node build.mjs --preview   # also preview/index.html, one self-contained file
npm run balance      # plays 180 games without graphics and reports who goes bankrupt
```

Never edit `index.html`, `game.js` or `sw.js` by hand. Edit `src/` and build.

| File | What it does |
|---|---|
| `src/sim.js` | All rules and numbers: calendar, weather, money, storms, supplies, goals. No graphics. |
| `src/ui.js`, `src/style.css` | HUD, panels, pins, dialogs |
| `src/main.js` | Game loop, saving, settings |
| `src/world/` | 3D bay: terrain, water, sky, village, trees, people and boats, engine |
| `src/audio.js` | Procedural sound |

## The map

`tools/map/` holds the source geometry (OpenStreetMap, heights from Terrain Tiles) and `bake.py`, which writes `map/` and `src/world/mapdata.js`. Run it only when the map changes: `python3 tools/map/bake.py` (needs numpy, scipy, opencv, shapely). 1 game unit is 2 m, +x is west, +z is north. Keep the OpenStreetMap credit in the menu, the licence requires it. The place is never named in the game.

Materials: `python3 tools/map/materials.py` downloads Poly Haven textures (CC0) and writes `map/mat/`.

Music: `python3 tools/music/resort.py` (needs gcc and ffmpeg) renders the original score to `map/music/`.

Languages: English is the source; `src/lang/sl.mjs` holds Slovenian and the build writes `game.sl.js`. A changed English phrase stops the build until the translation is updated.

Working life balance: `node tools/career.mjs`.

Water: `src/world/ripples.js` runs a wave equation on the GPU (1160 x 480 on high). Traffic: `helm()` in `src/world/boats.js`; `SP.eng.life.boats.audit()` in `#test` mode lists hulls that touch.

## Performance rules

- Static scenery is merged, repeated things are instanced. Budget: under 150 draw calls on High, 100 on Medium, 60 on Low.
- Wind, waves and rain run on the GPU. No objects are created per frame.
- The simulation runs in fixed ticks and does not depend on frame rate.
- Resolution adapts when a device cannot keep up.

Save key: `seapalace.save.v1`. Sign-in and cloud save come from the shared `/assets/rx-cloud/rx-cloud.js`.
