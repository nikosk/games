# Sandcastle Smash

**Game ID:** `sandcastle-smash`
**Genre:** physics fling (slingshot) — action version of the adventure idea.

## Idea

Shelly the seal flings beach balls at sandcastles. Drag back, release, and watch the castle tumble. Each beach adds one new thing, and toppling the castle earns stars and a celebration.

**Player fantasy:** Be a playful seal with perfect aim, bringing down silly sandcastles.

## Main play

1. A beach level loads with one or more sandcastles made of blocks.
2. The player drags back from the ball (a dotted arc shows the aim) and releases to fling.
3. The ball bounces and knocks blocks; every hit has sound, particles, and a wobble.
4. When the castle topples, stars burst, a fanfare plays, and the next beach appears.
5. Misses are funny: the ball splashes into the sand and rolls back. Unlimited balls, no fail, no timer.

## Controls

| Action | Touch | Keyboard/mouse |
|---|---|---|
| Aim and fling | Drag back from the ball, release | Drag with mouse, release |

## Levels (one new thing each)

1. One castle of 5 blocks on flat sand.
2. Castle behind a low wall — the ball must bounce over it.
3. Two castles; the closer one shields the far one.
4. A crab walks across the sand — hit the castle before it blocks the shot (no punishment, just variety).
5. A tall tower castle — needs a strong direct hit.
6. Castle on a small dune; the ball rolls after landing.
7. Three mixed castles.
8. Final beach: big castle, confetti and all the animal friends cheer.

Stars per level: 3 stars for toppling in one throw, 2 for two, 1 otherwise. Stars are pictures, no text.

## Smallest fun version

- one beach, one castle of 5 blocks, drag-fling ball, castle topples → star burst + fanfare
- temporary art and sound; play the throw 20 times and tune the fling feel before adding anything

## If it stays fun

- the 8 levels above
- extra balls as a pickup, water puddles that slow the ball, a kite in the wind
- replay any level from a simple beach-select (pictures of beaches, not a list of numbers)

## Look and sound

Bright cartoon beach, big shapes. Every impact: squash-and-stretch on blocks, sand particles, screen shake on big hits, boing/splash sounds. The seal reacts (cheer on success, dizzy on a miss). Canvas fills the tablet in landscape.

## Tricky logic worth testing

- aim arc preview accuracy vs. actual launch velocity
- "castle toppled" detection (how many blocks must move or fall)
- ball reset after it stops; unlimited retries
- star thresholds per level

## Fun-recipe checklist (from the ideas doc)

- Cause and effect you can see: the fling arc and the collapse are directly caused by the drag.
- Small challenge: aim and power, forgiving — any hit wobbles the castle.
- Surprise: physics never plays out the same twice; crab, puddles, dunes add variety.
- Finish line + celebration: castle down → stars, fanfare, next beach; "one more" is the obvious next wish.
