# Playtime

A full-screen, offline game shelf for an Android tablet. The live site is [nikosk.github.io/games](https://nikosk.github.io/games/). It is published from the committed `docs/` directory on `master`.

## Tablet setup

1. Open the site in Chrome while connected to Wi-Fi. Use Chrome's **Install app** menu item and launch **Playtime** from the home screen.
2. Leave the app open until the top right says **Ready offline**. This saves the launcher and every game on its shelf. Test by switching on airplane mode, closing the app, and opening it again.
3. On the tablet, enable **App pinning** in Android Settings. Open Playtime, enter Overview (swipe up and hold with gesture navigation), tap Playtime's app icon, then **Pin**. Set Android to require the device PIN to unpin. Menu names vary by tablet.

The PWA opens in full-screen mode, but Android controls app pinning. A web app cannot pin itself or guarantee that system gestures and notifications are blocked. For stricter device lockdown, use Android's dedicated device or parental control features.

## Development

Use Git, Node.js 22.12 or later in the 22.x series, and npm. The fresh-clone check used Node.js 22.22.2 and npm 10.9.7.

```bash
git clone https://github.com/nikosk/games.git
cd games
npm ci
npm run dev
```

Open the `/games/` URL printed in the terminal. The preview serves a production build of the whole shelf. Restart it after editing source files to rebuild.

The launcher and `catalog.js` live at the repo root. Game sources live in `games/<id>/`. The catalog controls the shelf, the site build, and the offline cache.

The next games come from [.plans/research/game-ideas-by-category.md](.plans/research/game-ideas-by-category.md), in list order. Add each game to `catalog.js` when it is ready for the shelf and offline play.

## Checks and publishing

```bash
npm run typecheck
npm test
npm run build
npm run validate
```

The build generates `docs/`, including the offline service worker. For a release, check the built game in the preview, commit the source changes and the generated `docs/` changes, then push to `master` with an account that has write access. Open the live site once GitHub Pages finishes publishing and check the changed game.
