# D6: Step down once when Full is slow

**Who:** capable · **Needs:** D5, DEC3 · **Branch:** `task/D6-step-down`

## Goal

[D5](D5-full-quality.md) opens the explorer at Full, so a weak GPU stays slow until its owner finds
the menu. Keep opening at Full. If it is struggling, lower to Balanced once, say so, and offer the
way back.

## Steps

1. `renderer/engine/quality.js`: `StepDown`, the rule: only from the opening Full, only once, and
   never after the visitor has chosen. "Struggling" stays `SlowWatch`'s: a median over 60 ms for 2 s.
2. `renderer/explore.js`, `explore.html`: apply it, with a notice and a "Back to Full" button. A
   forced tier (`?quality=`) and the journey's embedded view are unchanged.
3. Unit tests for the rule; `scripts/verify-step-down.mjs` checks the page with a stand-in engine
   that reports chosen frame times, so it needs no GPU.

Checks: unit tests, `npm run test:build`, `node scripts/verify-step-down.mjs`.

## Result
- Status: done; a look on a genuinely slow GPU is pending.
- Commit: ff35dde
- Checks: unit tests → `# pass 196`, `# fail 0`; `npm run test:build` → `Built experience pages and river assets valid.`; `node scripts/verify-step-down.mjs` → `Step-down checks passed.`
- Notes: the page check uses a stand-in engine, so real frame times were not tried. `npm test` not
  run (Edge and a GPU needed); on a GPU slower than 60 ms at Full, its check that the explorer
  stays at Full would now fail by design.
