# Γραμματούλια · Letters Lab

Nano Banana art pass for the letter-first Φωνούλες game. The letter creatures are called **Γραμματούλια (Gramatoulia)**. Αα, Ββ, Γγ, Δδ, Εε, and Ωω remain live HTML text beside the generated lowercase Greek character sprites so the learning targets stay accurate.

Game URL: <https://nikosk.github.io/games/fonouses-letters/>. The previous live-text-hero build is preserved at `/games/fonouses-letters/classic/`.

Run from this directory with Node.js 22:

```bash
npm run dev -- --host 127.0.0.1 --port 4174 --strictPort
```

Open `http://127.0.0.1:4174/games/fonouses-letters/`. Tap a letter to hear it, then start the six-round battle. Swipe the bottom carousel or use the arrow keys to change letters; neighboring letters peek in from both sides. Tap a neighbor to center it, then tap the center letter or sign to submit. Tap the prompt to hear it again, or 🎵 to mute the battle music.

## Art

All eighteen images in `public/nano/` were generated with `google/gemini-nano-banana-3` through OpenRouter: the background, idle and reference-based attack poses for all six Gramatoulia, idle and attack poses for the ink enemy, and three effect sprites. Recorded generation cost: **$0.836135**. See `asset-pipeline/README.md` for prompts, reproduction, and cost controls. UI lettering and the Greek learning labels remain live text.
