# S5: The explorer's headline

**Who:** small · **Needs:** DEC5 · **Branch:** `task/S5-headline`

## Goal

"Hydrology, simulated." claimed more than the scene does. The maintainer chose
"Our water, simulated."

## Steps

1. `renderer/explore.html`: the panel's `h1` and the loading screen's `h2`.
   Old design documents keep the earlier tagline as history.

Checks: `npm run test:build`.

## Result
- Status: done
- Commit: b6dbe05
- Checks: `npm run test:build` → `Built experience pages and river assets valid.`
- Notes: the comma and line break follow the old headline.
