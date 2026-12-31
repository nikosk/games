# Fonouses asset head-to-head

Twelve images generated through OpenRouter on 31 December 2026: Alpha, Omega, Moudzouris, and the arena for each of Nano Banana 3, Muse Image 2, and MAI Image 2.7. Total recorded cost: **$0.338455**. All API calls succeeded.

Open `results/index.html` for the side-by-side images, or the published page at <https://nikosk.github.io/games/fonouses-compare.html>. The original generated files are unchanged; the checkerboard and battle images are resized/composited derivatives, not game screenshots or retouched assets.

## Short result

| Model | Four-image cost | Transparent characters | What the test showed |
| --- | ---: | --- | --- |
| **Nano Banana 3** | **$0.157677** | **3/3** | Best coherent, toddler-friendly set and the best raw fit for this game. Soft gouache style carries across characters and arena. Faint low-alpha edge noise needs a cleanup pass before production. |
| **Muse Image 2** | **$0.040000** | **0/3** | Cheapest and very polished/cute, with consistent character designs. Every character is opaque RGB despite the prompt, so the white rectangles are very visible in the battle composite. Needs background removal before it can compete on effective cost. |
| **MAI Image 2.7** | **$0.140778** | **3/3** | Clean alpha bounds and the openest arena, but less consistent art and visible drawing artifacts: gray marks on Omega and a dark scribble under Moudzouris. Needs more retouching than Nano. |

**Recommendation:** use Nano Banana 3 for the next playable art pass. Keep Muse Image 2 as a budget alternative if a background-removal test works well. MAI Image 2.7 is the fallback when its editing workflow is specifically useful.

For readability, try a soft drop shadow or thin cream sticker outline around characters rather than the current rectangular white image cards. Keep Greek letters as live text.

## Reproduce

With Node.js 22 and `OPENROUTER_API_KEY` set in the environment:

```bash
node generate.mjs
```

`config.json` contains the prompts and model-specific settings. `results/results.json` records requests, actual `usage.cost`, and response metadata. `results/analysis.json` records dimensions, alpha measurements, and per-model totals. A normal rerun skips saved images and does not generate again. `--force` replaces everything and **spends money again**.

The full-resolution `results/` directory is local-only and gitignored. Web-optimized copies are in `../public/compare/`, with the standalone page at `../../../fonouses-compare.html`.

None of these endpoints exposes seed control, so a forced rerun will produce different images.

## Not tested yet

This round used one pose per character. The next useful test is a reference-based Alpha attack pose for each model to measure character consistency during battle. The current game is unchanged; the standalone art-test page is separate.
