# Open decisions

Choices only the maintainer can make, from the project review of 2026-12-21
([Q2](tasks/Q2-review-todos.md)). Each has a recommendation, which is an outside opinion and not
a decision. To settle one, write the choice and date on its **Decision** line, then update the
tasks it unblocks. Agents: do not start work that waits on an open decision.

| ID | Question | Blocks |
|---|---|---|
| [DEC1](#dec1-who-is-waterscape-for-first) | Who is Waterscape for first? | order of everything below |
| [DEC2](#dec2-where-does-minecraft-live) | Where does Minecraft live? | Q5 |
| [DEC3](#dec3-what-quality-does-the-explorer-open-at) | What quality does the explorer open at? | — |
| [DEC4](#dec4-finish-a-river-or-start-new-places) | Finish a river or start new places? | order of RP45–RP52 |
| [DEC5](#dec5-what-replaces-hydrology-simulated) | What replaces "Hydrology, simulated."? | S5 |
| [DEC6](#dec6-do-visitors-see-the-review-tools) | Do visitors see the review tools? | RP40 |
| [DEC7](#dec7-how-may-an-estimated-water-level-be-shown) | How may an estimated water level be shown? | T3 |

## DEC1: Who is Waterscape for first?

- **Public and water education:** storage history, drought and supply stories come first (track T).
- **Graphics showcase:** startup time, visual polish and Ultra come first (tracks P, L, U).

**Recommendation:** education. Sourced data with labelled bindings is what sets the project
apart, and the reservoirs do not yet show anything that changes over time.

**Decision:** open

## DEC2: Where does Minecraft live?

HetchyCraft has its own site, audience and tools. Commits since 2026-11-01 have mostly been to it.

- **Stay in `experimental/minecraft/`:** one place, shared bundles, a larger repository.
- **Its own repository:** reads published `data/<id>/` bundles; Waterscape links to it.

**Recommendation:** its own repository. Either way, move the 21 MB demo zip to a GitHub Release.
Removing it from past commits would rewrite history, so that is a separate choice.

**Decision:** open

## DEC3: What quality does the explorer open at?

[D5](tasks/D5-full-quality.md) chose Full on purpose: the automatic governor gave the maintainer
a poorer picture than their GPU could draw. The cost is that weak GPUs also open at the heaviest
setting and must be lowered by hand.

- **Keep Full** (today).
- **Full, stepping down only when slow:** open at Full; if `SlowWatch` reports struggling, lower
  once and say so, with a button to go back.
- **Automatic from the start** (before D5).

**Recommendation:** the second. It keeps D5's intent and helps weak GPUs.

**Decision:** Full (D5, 2026-11-22). Reopen?

## DEC4: Finish a river or start new places?

Only the Russian River has all three scenes.

- **Depth:** the Eel and Tuolumne quality passes (RP47, RP48) before any new place.
- **Breadth:** fill the planned starts and ends (RP45, RP46, RP49–RP52, RP39).

**Recommendation:** depth, Eel first.

**Decision:** open

## DEC5: What replaces "Hydrology, simulated."?

The explorer's headline claims more than the scene does: it simulates waves, ripples and light
over real terrain, not hydrology ([Making Water Visible](../making-water-visible.md)).

**Recommendation:** "Real terrain, modeled water."

**Decision:** open

## DEC6: Do visitors see the review tools?

Eel and Tuolumne show "Review tools & runtime cost" to everyone (RP40).

**Recommendation:** show them only with `?review=1`.

**Decision:** open

## DEC7: How may an estimated water level be shown?

T3 would move the shoreline with recorded storage, but the bed is modeled and lidar flattens the
water, so a level computed from storage is an estimate.

- **Card only:** recorded storage as numbers and a chart; the scene never moves.
- **Labelled estimate:** the scene moves, with "estimated from storage" beside it at all times.
- **Published levels only:** move it only where an elevation record or stage-storage table exists.

**Recommendation:** published levels where they exist, otherwise the card only.

**Decision:** open
