# P1c: Translate the kernels to WGSL at build time

**Who:** capable · **Needs:** none · **Branch:** `task/P1c-prebuilt-kernels`

This task may edit `renderer/engine/waterscape.js` (AGENTS.md rule 4), only where it loads kernels.
It does not edit `vendor/` or `renderer/water.cu`.

## Goal

On every engine start, so at every journey stop, the browser translates all 21 kernels of
`water.cu` from CUDA to WGSL before the GPU driver compiles them. The result never changes
between builds. Do it once in `npm run build` and ship the WGSL. This removes the translation
only; driver compilation, allocation and baking remain for P1b to measure.

## Steps

1. `renderer/engine/kernels.js`: the kernel list, each kernel's workgroup size (written out in
   two places before), and `loadKernels()`. Development translates `water.cu` as before, so
   editing it needs no build step.
2. `scripts/build.mjs`: write `dist/renderer/water.kernels.json` and point the built copy of
   `kernels.js` at it. The file is generated, never committed, so it cannot go stale.
3. `runtime.kernel()` already accepts translated kernels; keep only the fields it reads.
4. Tests: the shipped kernels equal a fresh translation of `water.cu`.

Checks: unit tests, `npm run check`, `npm run test:build`; the maintainer runs `npm test` on a GPU.

## Result
- Status: done except the GPU check, which is the maintainer's.
- Commit: 77a228d
- Checks:
  - `node --test "pipeline/tests/*.test.mjs"` → `# pass 195`, `# fail 0` (two new kernel tests);
  - `npm run check` → all 21 kernels translate;
  - `npm run test:build` → `Built experience pages and river assets valid.`;
  - `node scripts/verify-no-webgpu.mjs` → `No-WebGPU checks passed.`;
  - Chrome with software WebGPU on a two-core cloud machine, single run: kernels ready for the
    driver in 2,253 ms from source, 9 ms from the build. 20 pipelines were created each way, and
    spectrum plus one FFT pass gave identical output.
  - `npm test` not run: it needs Edge and a GPU.
- Notes:
  - Not tested: the `render_water` pipeline and a full frame. Software WebGPU ran out of memory
    on that kernel before this change too. Its shipped WGSL equals a fresh translation (unit test).
  - `npm test` serves the source tree, so it exercises the development path. To check the shipped
    path, run `npm run build`, then `node scripts/serve.mjs dist`, and open the explorer.
  - The kernels file is 232 kB (33 kB gzipped). The compiler still downloads, because the vendored
    runtime imports it.
  - `scripts/measure-startup.mjs` also serves the source tree; point it at `dist` for P1b.
