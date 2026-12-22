# P3: No dead end without WebGPU

**Who:** capable · **Needs:** none · **Branch:** `task/P3-no-webgpu`

## Goal

The journey offers "Fly around in 3D" to every browser. Without WebGPU it opens an empty explorer
with a red error, though the README promises the flyover video and the same facts. Offer the
explorer only where it can run, and make a direct link to it useful everywhere else.

## Steps

1. `index.html`, `site/journey.js`: `#fullControls` starts hidden and appears with `#explore`,
   once `liveCapable()` says yes.
2. `renderer/explore.html`, `explore.css`, `explore.js`: without WebGPU, the explorer (not the
   embedded view, whose failure message the journey already handles) shows the reservoir's
   poster and flyover, a plain explanation, and a link to its stop in the journey. No red error,
   no unusable controls.
3. A real failure on a browser that has WebGPU still shows the error: do not hide bugs.
4. `scripts/verify-no-webgpu.mjs`: check both pages against `dist/` in Chromium with WebGPU
   removed. It needs no GPU, so it could run in CI; adding it there is part of Q3.

Checks: unit tests, `npm run test:build`, `node scripts/verify-no-webgpu.mjs`.

## Result
- Status: done; the maintainer's look pending.
- Commit: bf7e238
- Checks:
  - `node --test "pipeline/tests/*.test.mjs"` → `# pass 193`, `# fail 0`;
  - `npm run test:build` → `Built experience pages and river assets valid.`;
  - `node scripts/verify-no-webgpu.mjs` (Chrome, headless) → `No-WebGPU checks passed.`
  - `npm test` not run: it needs Edge and a GPU.
- Notes: the new script is not in CI or in AGENTS.md's command table; both are the maintainer's
  to change (Q3). The start code in `explore.js` moved into `start()` unchanged.
