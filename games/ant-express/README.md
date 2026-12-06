# Ant Express

Drive an ant's leaf-cart from the picnic back to the anthill. Tilt the tablet to steer (arrow keys on a computer; add `?touch` to the URL to steer by holding left/right of center). Collect crumbs, berries and sugar, pick up a bug friend in each part of the garden, and choose a side at each fork. Bumps only wobble the cart and drop a crumb or two; you can't lose. Home grows the anthill and fills the friends album (saved in the browser).

- `src/rules.ts` – course, forks, items, hits, save (tested in `tests/rules.test.ts`).
- `src/world.ts` – roads, ground, scenery; `src/main.ts` – loop, camera, UI.
- `blender/build_models.py` builds `assets/ant-express.glb` and `blender/ant-express.blend`:
  `blender -b --python games/ant-express/blender/build_models.py`

In the browser console, `antExpress.run(100, steer)` fast-forwards a trip for testing.
