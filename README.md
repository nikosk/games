# Playtime

A full-screen, offline game shelf for an Android tablet. The live site is [nikosk.github.io/games](https://nikosk.github.io/games/). It is published from the committed `docs/` directory on `master`.

## Tablet setup

1. Open the site in Chrome while connected to Wi-Fi. Use Chrome's **Install app** menu item and launch **Playtime** from the home screen.
2. Leave the app open until the top right says **Ready offline**. This saves the launcher and every game on its shelf. Test by switching on airplane mode, closing the app, and opening it again.
3. On the tablet, enable **App pinning** in Android Settings. Open Playtime, enter Overview (swipe up and hold with gesture navigation), tap Playtime's app icon, then **Pin**. Set Android to require the device PIN to unpin. Menu names vary by tablet.

The PWA opens in full-screen mode, but Android controls app pinning. A web app cannot pin itself or guarantee that system gestures and notifications are blocked. For stricter device lockdown, use Android's dedicated device or parental control features.

## Development

`npm run dev` builds and previews the full game shelf at `/games/`. `npm run typecheck`, `npm test`, `npm run build`, and `npm run validate` are the repository checks. `npm run build` writes the site and offline service worker to `docs/`; do not edit `docs/` by hand. Build and commit `docs/` when publishing.

The next games come from [.plans/research/game-ideas-by-category.md](.plans/research/game-ideas-by-category.md), in list order. Existing briefs under `.plans/` remain as references. A new game goes in `games/<id>/` and gets a launcher card when it is ready to play. The original games stay available under `classic/`.
