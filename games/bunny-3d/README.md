# Pip & the Lost Colors

Play from the Playtime shelf or open the [adventure](https://nikosk.github.io/games/bunny-3d/adventure.html) directly.

Tap the ground to hop, or tap an object/picture to approach it. The camera frames each clearing automatically. The map connects six locations; the rainbow stone gives picture hints. Progress saves in this browser. Sound, pause and fullscreen are available. “Start over” appears on the saved-game title screen, pause menu and ending; a separate confirmation protects progress from accidental taps. Finishing brings a dancing celebration, which continues behind the ending card and during free play on Rainbow Hill.

- **Bedroom:** discover the rainbow stone.
- **Pond:** remove the branch and use it to clear the leaves, restoring blue water and green Hoppy. Collect and fill the watering can.
- **Haystack:** arrange the short and tall blocks into steps so Fluffy reaches her nest, restoring yellow. Blocks can be moved again after a wrong arrangement.
- **Hollow log:** place a rounded stone, rest the branch on it, and ask Rusty to press the lever. The visible trapped ball rolls free; orange returns.
- **Meadow:** turn the broad watering spout toward the flowers and pour into the basin. Red and purple blossoms open. A wrong test pour leaves water for another try.
- **Rainbow Hill:** once all six colors are restored, place the stone and ring the bell for the rainbow celebration.

After the pond, the three middle puzzles can be completed in any order. There are no timers or lost items. The story has brief optional captions; actions and hints use pictures and animated reactions.

`blender/build_adventure.py` authors the scenery, props and friends, exporting `assets/bunny-ii-world.glb` and the editable `blender/bunny-ii-world.blend`. Named Blender groups provide the moving pivots. Painted surfaces reuse the garden's generated gouache atlas; shapes and mechanisms are real 3D geometry. Each location is a separate root group in the Blender file. The browser supplies color restoration, water, character reactions, sparkles and the rainbow. Music and reactions are synthesized locally; this version has no recorded narration.

```bash
blender -b --python games/bunny-3d/blender/build_bow_bunny.py
blender -b --python games/bunny-3d/blender/export_garden_bunny.py
blender -b --python games/bunny-3d/blender/build_adventure.py
npm run typecheck --workspace @games/bunny-3d
npm test --workspace @games/bunny-3d
npm run build --workspace @games/bunny-3d
```

`src/adventure-state.ts` contains the puzzle and save rules; `adventure-world.ts` connects Blender geometry to the presentation; `adventure.ts` handles movement and the interface. Tests cover the complete puzzle chain, all six middle-puzzle orders, recoverable mistakes, saves, navigation and exported assets. Browser touch playthroughs cover the opening through the ending, wrong attempts, direct 3D picking, cancelling a route, reloading partial progress, free play, pause/mute and portrait layout, without console errors. Physical Galaxy Tab S6 Lite performance still needs a play check.

For a local preview, run `npm run dev --workspace @games/bunny-3d` and open `/games/bunny-3d/adventure.html` on the preview server.

## Credits

The seated character follows the supplied reference screenshot. All Bunny geometry and animation are authored here. DM Sans and Lora are bundled under their included SIL Open Font Licenses.
