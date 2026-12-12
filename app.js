import { games, gamePath } from './catalog.js';

const categories = ['All Games', ...['Jump & Run', 'Adventures', 'Puzzles', 'Build & Play']
  .filter((category) => games.some((game) => game.category === category))];
const shelf = document.querySelector('#shelf');
const player = document.querySelector('#player');
const frame = document.querySelector('#game-frame');
const homeButton = document.querySelector('#home-button');
const categoryBar = document.querySelector('#categories');
const gameList = document.querySelector('#games');
const offlineStatus = document.querySelector('#offline-status');
let selectedCategory = 'All Games';
let shelfUpdatePending = false;

function renderCategories() {
  categoryBar.replaceChildren(...categories.map((category) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category' + (selectedCategory === category ? ' selected' : '');
    button.textContent = category;
    button.setAttribute('aria-pressed', String(selectedCategory === category));
    button.addEventListener('click', () => {
      selectedCategory = category;
      renderCategories();
      renderGames();
    });
    return button;
  }));
}

function renderGames() {
  const visible = selectedCategory === 'All Games' ? games : games.filter((game) => game.category === selectedCategory);
  gameList.replaceChildren(...visible.map((game) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'game-card';
    button.style.setProperty('--card-color', game.color);
    button.innerHTML = '<span class="card-picture" aria-hidden="true"></span><span class="card-body"><span class="card-category"></span><strong class="card-title"></strong><span class="card-description"></span></span><span class="play-circle" aria-hidden="true">▶</span>';
    button.querySelector('.card-picture').textContent = game.icon;
    button.querySelector('.card-category').textContent = game.category;
    button.querySelector('.card-title').textContent = game.title;
    button.querySelector('.card-description').textContent = game.description;
    button.addEventListener('click', () => {
      history.pushState({ game: game.id }, '', '?play=' + encodeURIComponent(game.id));
      showRoute();
    });
    return button;
  }));
}

function showRoute() {
  const id = new URL(location.href).searchParams.get('play');
  const game = games.find((item) => item.id === id);
  shelf.hidden = Boolean(game);
  player.hidden = !game;
  homeButton.hidden = game?.id === 'doodle-pad' || game?.id === 'brick-room';
  if (game) {
    frame.title = game.title;
    const path = gamePath(game);
    if (frame.getAttribute('src') !== path) frame.src = path;
  } else {
    frame.removeAttribute('src');
    if (shelfUpdatePending) location.reload();
  }
}

homeButton.addEventListener('click', () => {
  history.pushState({}, '', location.pathname);
  showRoute();
});
window.addEventListener('popstate', showRoute);

// Kids pinch by accident; a zoomed shelf pushes game controls off screen. iPad ignores user-scalable=no, so stop its pinch gestures here and inside each game.
const stopPinch = (event) => event.preventDefault();
document.addEventListener('gesturestart', stopPinch);
frame.addEventListener('load', () => {
  try { frame.contentDocument?.addEventListener('gesturestart', stopPinch); } catch { /* other origin */ }
});
renderCategories();
renderGames();
showRoute();

const installButton = document.querySelector('#install-button');
const installHelp = document.querySelector('#install-help');
if (installButton && installHelp) {
  let installPrompt;

  function showInstallHelp(show) {
    installHelp.hidden = !show;
    installButton.setAttribute('aria-expanded', String(show));
  }

  function hideInstallButton() {
    installPrompt = null;
    installButton.hidden = true;
    showInstallHelp(false);
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    showInstallHelp(false);
  });

  installButton.addEventListener('click', async () => {
    if (!installPrompt) {
      showInstallHelp(installHelp.hidden);
      return;
    }

    const prompt = installPrompt;
    installPrompt = null;
    installButton.disabled = true;
    try {
      await prompt.prompt();
      if ((await prompt.userChoice).outcome === 'accepted') hideInstallButton();
    } catch {
      if (!installButton.hidden) showInstallHelp(true);
    } finally {
      installButton.disabled = false;
    }
  });
  window.addEventListener('appinstalled', hideInstallButton);
}

if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.addEventListener('message', (event) => {
    if (event.data?.type === 'OFFLINE_READY') offlineStatus.textContent = '✓ Ready offline';
  });
  const checkReady = () => navigator.serviceWorker.controller?.postMessage('CHECK_READY');
  let hasController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    checkReady();
    if (hasController) {
      if (shelf.hidden) shelfUpdatePending = true;
      else location.reload();
    }
    hasController = true;
  });
  navigator.serviceWorker.register('service-worker.js').then(checkReady).catch(() => {
    offlineStatus.textContent = 'Connect to save games offline';
  });
} else {
  offlineStatus.textContent = 'Install from Chrome to play offline';
}
