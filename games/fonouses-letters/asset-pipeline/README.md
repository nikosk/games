# Gramatoulia Nano Banana asset pipeline

Generates the local art pass for the letter-first game with `google/gemini-nano-banana-3` through OpenRouter. The creature group is named **Γραμματούλια (Gramatoulia)**.

The focused set is ten images: one background, idle and reference-based attack poses for α and ω, idle and attack poses for the ink enemy, and three transparent effect sprites. The spend cap is **$2**; recorded generation cost is **$0.454212**. Original responses and cost metadata stay in the gitignored `results/` directory. Optimized WebPs are in `../public/nano/` and use an alpha threshold of 8 to remove faint border noise.

With Node.js 22 and `OPENROUTER_API_KEY` set:

```bash
node generate.mjs --only background,alpha-idle,omega-idle,enemy-idle,spark,ink,impact
node generate.mjs --only alpha-attack,omega-attack,enemy-attack
```

A normal rerun skips identical saved requests and does not spend again. `--force` replaces selected images and **spends money again**. Open `results/index.html` for the local review sheet. No publishing is performed by this script.
