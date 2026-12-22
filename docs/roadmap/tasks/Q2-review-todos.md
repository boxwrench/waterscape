# Q2: Record the review's todos and open decisions

**Who:** capable · **Needs:** none · **Branch:** `task/Q2-review-todos`

## Goal

Turn the 2026-12-21 project review into roadmap rows and a list of decisions, and correct
statements in the README and roadmap that no longer match the code.

## Steps

1. Add [`docs/roadmap/decisions.md`](../decisions.md): one entry per choice only the maintainer can make.
2. Add the review's todos to the [work queue](../README.md) and reset **Current priority**.
3. Correct stale facts: Minecraft map count, kernel count, biomes, how quality is chosen, and
   D1, Crystal Springs and storage status.
4. Add a [handoff](../../HANDOFF.md) entry.

Checks: `node scripts/check-doc-links.mjs`.

## Result
- Status: done
- Commit: 7af6f87
- Checks: `node scripts/check-doc-links.mjs` → `Documentation links valid (152 Markdown files).`
- Notes: every decision is open except DEC3, which records the existing D5 choice and asks whether to reopen it.
