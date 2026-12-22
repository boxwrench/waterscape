# RP40: Review tools only with `?review=1`

**Who:** small · **Needs:** DEC6 · **Branch:** `task/RP40-review-tools`

## Goal

Eel and Tuolumne show every visitor the comparison menus, runtime figures and "Measure 120
frames". Show those only with `?review=1`. The same panel holds the pause buttons, the reservoir
light and "Hide title"; those stay for everyone, because visitors must be able to stop motion.

## Steps

1. Both pages: the panel's summary reads "Scene controls"; mark review-only parts `data-review hidden`.
2. `river-pulse/ui/review-tools.js`: with `?review=1`, show them and restore the old summary.
3. `scripts/verify-review-tools.mjs`: check both pages both ways. Needs no GPU.

Checks: unit tests, `npm run test:build`, `node scripts/verify-review-tools.mjs`.

## Result
- Status: done; the maintainer's look pending.
- Commit: 0337d14
- Checks: unit tests → `# pass 195`, `# fail 0`; `npm run test:build` → `Built experience pages and river assets valid.`; `node scripts/verify-review-tools.mjs` → `Review tool checks passed.`
- Notes: the browser check does not start the scenes. If the reservoir renderer fails on Tuolumne, the detailed reason now shows only with `?review=1`; the line under the views still says it is unavailable.
