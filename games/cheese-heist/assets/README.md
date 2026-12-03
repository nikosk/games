# Art sources

Rooms 1 and 2 use original game illustrations generated with ByteDance Seedream 4.5 through OpenRouter on 2026-07-31. The later room and puzzle illustrations use Codex ImageGen.

| File | Source | Purpose |
|---|---|---|
| `images/toyshop-room.webp` | `source/toyshop-room.prompt.md` + `source/current-layout-empty-door-reference.png` | Original four-station room and style reference |
| `images/toyshop-room-rich.webp` | `source/toyshop-room-rich.prompt.md` + the original room as a style reference | Rich eight-object main room background |
| `images/puzzle-panel.webp` | `source/puzzle-panel.prompt.md` + the finished room as a style reference | Reusable puzzle background |
| `images/style-study-gouache-storybook.webp` | `source/style-study-gouache-storybook.prompt.md` + rich room composition reference | Art-direction study A |
| `images/style-study-paper-theatre.webp` | `source/style-study-paper-theatre.prompt.md` + rich room composition reference | Selected art direction: handcrafted paper theatre |
| `images/style-study-luminous-animation.webp` | `source/style-study-luminous-animation.prompt.md` + rich room composition reference | Art-direction study C |
| `images/counting-room-paper.webp` | `source/counting-room-paper.prompt.md` + selected paper-theatre reference | Level 2 eight-object room; stray generated train digits removed locally |
| `images/puzzle-panel-paper.webp` | `source/puzzle-panel-paper.prompt.md` + selected paper-theatre reference | Reusable paper-theatre puzzle stage study |
| `images/moon-fairy-paper.webp` | `source/moon-fairy-paper.prompt.md` + selected paper-theatre reference | Transparent fairy guide and story character |
| `images/moon-workshop-panel.webp` | `source/moon-workshop-panel.prompt.md` + paper-theatre and Counting Room references | Painted-wood and felt backdrop for Garland and Mirror Machine |
| `images/moon-workshop-charms.webp` | `source/moon-workshop-charms.prompt.md` + paper-theatre and Counting Room references | Three transparent Garland charms, with the moon and star shared by Mirror Machine |
| `images/wind-up-garden-room.webp` | `source/wind-up-garden-room.prompt.md` + paper-theatre and Counting Room references | Original four-station garden and composition reference |
| `images/wind-up-garden-toys.webp` | `source/wind-up-garden-toys.prompt.md` + paper-theatre and Counting Room references | Transparent felt bee, blossoms, pinwheel, and frog sprites |
| `images/wind-up-garden-eight.webp` | `source/wind-up-garden-eight.prompt.md` + original garden and paper-theatre references | Expanded garden backdrop and room picker preview |
| `images/wind-up-garden-puzzle-toys.webp` | `source/wind-up-garden-puzzle-toys.prompt.md` + original garden and paper-theatre references | Transparent ladybug, snail, watering can, and firefly lantern |
| `images/clockwork-carnival-room.webp` | `source/clockwork-carnival-room.prompt.md` + paper-theatre and garden references | Eight-station carnival backdrop and room picker preview |
| `images/clockwork-carnival-toys.webp` | `source/clockwork-carnival-toys.prompt.md` + paper-theatre and garden references | Transparent felt and painted-wood carnival toys and clues |
| `images/undersea-theatre-room.webp` | `source/undersea-theatre-room.prompt.md` + paper-theatre and carnival references | Eight-station underwater backdrop and room picker preview |
| `images/undersea-theatre-toys.webp` | `source/undersea-theatre-toys.prompt.md` + paper-theatre and carnival references | Transparent felt sea creatures, pearls, and submarine |

The original assets use bold preschool-cartoon shapes. Production rooms now use the selected handcrafted paper-theatre direction: layered paper, felt toys, painted wood, embroidered details, and shallow material shadows. They do not contain copied television characters or locations. No attribution requirement was supplied by the generation API.

Twelve successful image calls have been made for a total OpenRouter cost of **$0.48**. The rich-room expansion added one Seedream 4.5 call costing **$0.04**, followed by three art-direction studies costing **$0.12**. Four production-study calls added the Counting Menagerie room, paper puzzle stage, fairy, and a corrected room variant for **$0.16**. The first counting-room result was rejected because it contained misleading numerals; the corrected result had three remaining train digits removed locally. Two early watercolor drafts were also rejected and are not kept. Failed wrapper invocations were not charged.
