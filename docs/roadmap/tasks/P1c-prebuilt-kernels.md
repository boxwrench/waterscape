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
