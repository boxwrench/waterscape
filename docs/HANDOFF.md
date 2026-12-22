# Handoff

The current state of the project and where to pick up. Add a short entry at the top for each pass; when this grows past a
few screens, move older entries to `docs/archive/`. History through RP30 is in [`archive/HANDOFF-through-RP30.md`](./archive/HANDOFF-through-RP30.md).

## Minecraft moved to HetchyCraft (2026-12-21, `task/MC9-minecraft-moved`)

`experimental/minecraft/`, its MC task files and its history now live in
[HetchyCraft](https://github.com/boxwrench/hetchycraft), which reads this repository's bundles from a
checkout beside it. Calaveras and Crystal Springs build identically from there. Older entries below
link to the new place. Removing the demo zip here does not shrink this repository's history.

## Project review: todos, decisions and five changes (2026-12-21, `task/Q2-review-todos`)

An outside review became roadmap rows and seven [decisions](./roadmap/decisions.md), all settled
by the maintainer the same day; stale statements in the README and roadmap were corrected ([Q2](./roadmap/tasks/Q2-review-todos.md)).
Changes follow on stacked branches, one per task: [P3](./roadmap/tasks/P3-no-webgpu.md) (`task/P3-no-webgpu`)
and [P1c](./roadmap/tasks/P1c-prebuilt-kernels.md) (`task/P1c-prebuilt-kernels`),
[S5](./roadmap/tasks/S5-headline.md) (the headline), [RP40](./roadmap/tasks/RP40-review-tools.md) (review tools
behind `?review=1`) and [D6](./roadmap/tasks/D6-step-down.md) (`task/D6-step-down`, which holds them all). Next: `npm test`
on a GPU, then T1/T2 storage history, which nothing blocks.

## Minecraft: Sunol Valley, two reservoirs in one world (2026-11-22, `task/MC8-sunol-valley`)

[MC8](https://github.com/boxwrench/hetchycraft/blob/main/docs/tasks/MC8-sunol-valley.md) builds one world from the Sunol Water Temple east across
the Sunol Valley to San Antonio and Calaveras, 4 m per block across and 3 m up (Calaveras 27 blocks
above San Antonio). `make_valley_terrain.py` blends 1 m lidar at the lakes into 10 m 3DEP and finds
both lakes at their own levels (Calaveras's north arm is flattened 2.2 m lower in another survey and
is joined to it); `build_reservoir.py` now takes several lakes and dams, a vertical scale, creeks
(Alameda, Calaveras and San Antonio creeks, cut a block deep and held in) and footprint
placeholders (`landmarks.py`), while Calaveras and Crystal Springs still build byte for byte the
same. After the first in-game look: roads and trails from OpenStreetMap (`fetch_roads.py`; asphalt,
gravel tracks, dirt trails, plank decks over creeks), the chloramination facility (located from
the maintainer's aerial screenshot, traced on NAIP), and the world is now empty outside the built
area (every build: a flat generator with no layers; the game had grown snowy vanilla terrain
against the map's edge). Next: the maintainer's look at the rebuilt save; hosting as a second
world on the server. The creek lines in OpenStreetMap are themselves USGS NHD imports. Then
trees (1.6 m per block up) and buildings (1 m) made taller than the land for play (site
`objectScale`; other sites unchanged); review save "Sunol Valley - Waterscape 3". Then the structures in detail (the treatment
plant's basins full of water, the chloramination facility, the Sunol Yard, the temple at 1.2 m per
block, the Alameda Creek Watershed Center): review save "Sunol Valley - Waterscape 4".

## Explorer: full quality by default (2026-11-22, `task/D5-full-quality`)

[D5](./roadmap/tasks/D5-full-quality.md): the explorer opens at Full (high tier at the window's
own resolution, up to 4K) instead of the automatic governor's 1152 px stretched to the screen;
the Quality menu (Full, High, Balanced, Performance) lowers tier and width, and a tip suggests it
when frames stay over 60 ms. The journey's embedded view keeps automatic quality. Next: the
maintainer's look; `npm test` on a machine with Edge.

## Crystal Springs: midday by default, a still reflecting pool (2026-11-22, `task/D4-crystal-midday-pool`)

[D4](./roadmap/tasks/D4-crystal-midday-pool.md) opens Crystal Springs at midday (golden hour's low
sun shone down the pool axis and hid the temple from its viewpoint) and makes the reflecting pool
glass-still: no ripple bends the mirror, the basin is dark through the water, and the sun reflects
as a small disc. Next: the maintainer's look.
## Hetch Hetchy: O'Shaughnessy Dam's spillway in the browser scene (2026-11-22, `task/D3-hetch-spillway`)

[D3](./roadmap/tasks/D3-hetch-spillway.md) gives the browser's dam the gated side spillway the
Minecraft world has (PR #8): three drum gates between piers on the lake shore at the dam's south
end, the channel behind them back to the dam, the arch under the road and the run-out down the
rock, from a `spillway` entry on the dam in `data/hetch_hetchy/structures.json` (traced on NAIP;
three 65 ft gates from Wikipedia; gate tops 6 ft below the crest from 33 CFR 208.82). The generic
gravity face is painted granite beyond the traced face edge, so the spill runs down rock, not
down the dam (the maintainer's correction from the Minecraft review). `renderer/land/spillway.js`;
River Pulse's Tuolumne scene, which reuses `createStructures`, is unchanged. Next: the
maintainer's look.

## Crystal Springs: the Pulgas Water Temple in the browser scene (2026-11-21, `task/D2-pulgas-temple`)

[D2](./roadmap/tasks/D2-pulgas-temple.md) puts the temple into the browser's Crystal Springs
scene at its true place and scale, unlike the enlarged Minecraft version: the maintainer's Blender
model (86k triangles, converted with baked occlusion by `pipeline/structure_mesh.py`), the
reflecting pool with coping, cypress rows, the forecourt with lavender beds and the canal to the
reservoir, from a new `landmarks` entry in `data/crystal_springs/structures.json`
(`renderer/land/landmarks.js`). Oak meshes, impostors and grass keep off the grounds
(`renderer/land/clearings.js`); the kernel's distant crowns beyond 1.5 km do not (clearing them
needs the bundle rebuilt with the landmark's footprint, which would re-fetch the terrain). A
"Pulgas Water Temple" viewpoint replaces South ridge as the second of the three views (the
`ridge` slot in `cameras.json` and `source.json`). Next: the maintainer's look.

## Minecraft: Calaveras, Crystal Springs, the Pulgas Water Temple and HetchyCraft (2026-11-21, `task/MC7-pulgas-temple`)

Two more reservoirs are playable Minecraft worlds, built in one step by
[`build_reservoir.py`](https://github.com/boxwrench/hetchycraft/blob/main/build_reservoir.py) from a site file (crop, scale,
traced dam with sources) and a palette: Calaveras ([MC2](https://github.com/boxwrench/hetchycraft/blob/main/docs/tasks/MC2-calaveras.md), earth
dam, Diablo oak) and Crystal Springs ([MC6](https://github.com/boxwrench/hetchycraft/blob/main/docs/tasks/MC6-crystal-springs.md), 1888 gravity
dam, Peninsula oak and Douglas-fir, the highway causeway the bundle lacks). Calaveras still builds
byte for byte the same. [MC7](https://github.com/boxwrench/hetchycraft/blob/main/docs/tasks/MC7-pulgas-temple.md) adds the Pulgas Water Temple to
Crystal Springs through a site file `landmarks` list
([`landmarks.py`](https://github.com/boxwrench/hetchycraft/blob/main/landmarks.py)): the temple from the maintainer's
Blender model at 0.5 m per block, its pool, cypress and canal at 1 m per block, slid back along
its axis to fit the bundle (about 139 m from its true spot). All three worlds are BlueMap web maps
under a HetchyCraft front page with a voxel model per reservoir
([`map/make_front.py`](https://github.com/boxwrench/hetchycraft/blob/main/map/README.md#front-page-several-reservoirs-on-one-site)),
live on the maintainer's server. Branch `task/MC7-pulgas-temple` holds MC2, MC6 and MC7 (pushed, not
merged). Next: the maintainer's in-game look at Calaveras and Crystal Springs; the causeway in the
Crystal Springs bundle (the browser scene still runs the two lakes together); MC1 (one builder
for every bundle without a hand-traced dam).

## Minecraft maps: MC0 and track MC (2026-11-18, `task/minecraft-accuracy`)

The Minecraft experiment is now a roadmap track ([track MC](./roadmap/README.md#track-mc--playable-minecraft-maps)):
playable Java maps (now 26.3) of any water body from its bundle, Hetch Hetchy first. MC0 added two
upgrades that rebuild from the browser's own inputs: `rebuild_downstream.py` (canyon, gravity dam
face, traced river, granite ground rules) and `osm_structures.py` (graded roads, dam parapets,
axis-aligned buildings), on a shared `world_columns.py`. Superseded one-shot edits moved to
`prototype/archive/`. The [experiment README](https://github.com/boxwrench/hetchycraft/blob/main/README.md) was rewritten
around play, provenance and building, with a pinned install guide; the main README has a
Minecraft section. Checked offline only. Next: in-game acceptance (MC0b), refresh the demo zip,
then the one-command builder (MC1). The demo zip is still the earlier version.

## Experimental Minecraft workflow (2026-11-18)

Added an [experimental Minecraft Java workflow](https://github.com/boxwrench/hetchycraft/blob/main/README.md), agent
instructions and Hetch Hetchy prototype scripts. The [dam demo](https://github.com/boxwrench/hetchycraft/blob/main/demo/README.md)
is a curated archive with a downstream granite treatment, the visually identified slope removed,
an illustrative plunge pool and mapped OSM roads and building shells. Block transitions, pool
connectivity and heightmaps were verified offline, but the edited demo still needs an in-game
review. The scripts are not a portable exporter; edits are one-shot and must only be applied to
an offline copy. Other generated worlds and mod files remain outside the repo.

## East Fork, the river map and Jenner / Hacienda upgrades: RP32 (2026-10-05)

Branch `task/RP32` (on `task/RP31`). The East Fork work had been built locally against the old layout and was pushed as
`origin/task/RP13-publish`. It is now ported onto the template (details and the tool: [task](./roadmap/tasks/RP32-port-east-fork.md)).
**Russian River is complete as the reference river**: East Fork (start), Hacienda Bridge (middle), Jenner Estuary (end), and a built river map
with a pin for each. Also in: Jenner's barrier-beach and water upgrades, Hacienda record high/low water (a new `extremes` data flag), map flow dynamics.

Verified with 186 unit tests and the build; all pages load clean in Edge and the new controls work. Nothing pushed or merged. `origin/main` is ahead
(resource-library commits only); merge it when you choose.

## River template and modular structure: RP31 (2026-10-05)

Branch `task/RP31` (built on `task/RP27`, which merged the Tuolumne work). Local only: nothing pushed or merged. Pending human
review of the new layout and docs.

**What changed.** `river-pulse/` was reorganised around the river template: every river has a start, a scenic middle and an end,
each a scene folder `rivers/<river>/scenes/<slot>/<place>/` holding its page, code, sourced data, notes and thumbnail. Shared code
moved to `core/` (adapters, data model, visual bindings), `scene-kit/` (shared 3D) and `ui/` (tokens and chrome); the atlas and
river home are in `app/`. Unbuilt slots are explicit `planned` placeholders (Russian River's start is the East Fork near Lake
Mendocino; nothing is built there yet). The river home now shows start / middle / end cards, with dashed planned cards.
The documentation was rewritten from scratch: [`docs/river-pulse/`](./river-pulse/README.md) has the Structure, Style, Data,
Make-a-river and Working-with-AI guides, with durable references under `reference/` and the old per-pass reviews moved into
the scene folders (`notes/`) or `docs/archive/`.

**No 3D data was lost.** A SHA-256 inventory of every file under `river-pulse/` was recorded before the move
([`archive/restructure-2026-10-05/asset-inventory.sha256`](./archive/restructure-2026-10-05/asset-inventory.sha256)). All 33 binary and data assets
(terrain, trees, textures, GeoJSON) are byte-identical at their new paths. At the moment of the move, the 46 text files that changed differed only in
rewritten import/path strings (+162/-162 lines); later edits (registry, validators, river home, docs) are separate commits. The Freeport bridge model is `rivers/sacramento_river/scenes/middle/freeport/freeport-bridge.js` and
`freeport-bridge-layout.js`; the former is identical apart from its vendor import depth, the latter is byte-identical. The restore
point is the git tag `pre-restructure-2026-10-05`; the move tools are kept in `docs/archive/restructure-2026-10-05/`.

**Also in this pass.**
- Stale gauge readings show their last value, muted, in Freeport and Hacienda (shared `flowDisplay()`); Freeport gained a 30-day sparkline.
- Eel and Tuolumne chrome now matches the other scenes; shared `ui/tokens.css` and `ui/study-scene.css`.
- Old scene URLs (`river-pulse/renderer/<scene>.html`) are emitted as redirects by the build.
- The build finds scenes by walking `rivers/*/scenes/*/*/index.html` and follows CSS `@import`.
- `scripts/check-doc-links.mjs` checks every Markdown link.

**Verified.** 179 unit tests, 39 pipeline tests, `npm run test:build`, the river package validator, the registry check and the doc-link
check pass. Every page (atlas, six river homes, five scenes) loads in Edge with no failed request or console error, and the five scenes render.

**Not verified.** `scripts/verify-river-pulse.mjs` cannot run on Windows (its static server returns 404 for `dist/`); this predates RP31.
GPU timing and phone performance are unmeasured.

### Open items

The maintained queue, with owners and dependencies, is [Track RP in the roadmap](./roadmap/README.md). The list below is the context behind it.

- **Human acceptance** of the new layout, the river-home cards and the docs.
- **River map view**: built for the Russian River (inset in each scene, from `rivers/russian_river/map/overview.json`); `planned` for the other five, and not yet shown on the river home page.
- **Fill the planned slots** on the other rivers, following the Russian River. Follow [Make a river](./river-pulse/make-a-river.md).
- **Shared chrome in code**: scene stylesheets still duplicate topbar, data card and view bar styling. Move one component into `ui/` whenever a scene's chrome is touched.
- **Hacienda's data language** (live card, history chart, condition band) should reach Jenner (no daily series exists for its tidal gauge) and the
  terrain-only scenes only where their data supports it.
- **Eel and Tuolumne** show their review tools only with `?review=1` (RP40).
- **Tuolumne dam context** costs 62 ms per frame on desktop at the lowest quality tier (see `rivers/tuolumne_river/scenes/middle/poopenaut_valley/notes/`).
