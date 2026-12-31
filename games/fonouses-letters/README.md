# Φωνούλες Letters Lab

Letter-first prototype for the Φωνούλες game. Αα and Ωω are the player characters, rendered as live HTML text with CSS faces and limbs; there are no animal player images. It is published as a separate shelf entry at <https://nikosk.github.io/games/fonouses-letters/>.

Run from this directory with Node.js 22:

```bash
npm run dev -- --host 127.0.0.1 --port 4174 --strictPort
```

Open `http://127.0.0.1:4174/games/fonouses-letters/`. Tap a letter to hear it, then start the battle. Choose the letter matching the sound and drag it to the sign, or tap the sign.

This is a separate shelf entry; the existing Φωνούλες game and art comparison remain unchanged. It reuses the battle rules from `../fonouses/src/battle.ts` and the existing Nano Banana supporting images. No new image generations were needed for this prototype.
