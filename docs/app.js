const games = [
  { id: 'pond-poppers', title: 'Pond Poppers', category: 'Build & Play', icon: '🐸', color: '#abd391', description: 'Take turns lobbing seeds and reshaping the pond bank.' },
  { id: 'sandcastle-smash', title: 'Sandcastle Smash!', category: 'Build & Play', icon: '🏖️', color: '#f1bb70', description: 'Pull back a beach ball and topple the sandcastle.', path: 'sandcastle-smash.html' },
  { id: 'beach-ball-bash', title: 'Beach Ball Bash', category: 'Build & Play', icon: '🏐', color: '#70bdd4', description: 'Shelly the seal flings beach balls at sandcastles. Earn stars!', path: 'beach-ball-bash/' },
  { id: 'wild-pairs', title: 'Wild Pairs', category: 'Puzzles', icon: '🦊', color: '#6b9f70', description: 'Find matching meadow friends.' },
  { id: 'sparky-assembly', title: 'Sparky’s Assembly Line', category: 'Puzzles', icon: '🤖', color: '#7192c4', description: 'Help Sparky move the crate home.' },
  { id: 'cheese-heist', title: 'The Enchanted Toyshop', category: 'Adventures', icon: '🧸', color: '#ae7fb6', description: 'Find the stars in a magical toyshop.' },
  { id: 'bunnys-picnic', title: 'Bunny’s Picnic', category: 'Adventures', icon: '🐰', color: '#d99787', description: 'Help woodland friends get ready for a picnic.' },
  { id: 'bunny-3d', title: 'Pip & the Lost Colors', category: 'Adventures', icon: '🌈', color: '#86a2d8', description: 'Bring the colors back to the meadow.', path: 'bunny-3d/adventure.html' },
];

const categories = ['All Games', ...['Jump & Run', 'Adventures', 'Puzzles', 'Build & Play']
  .filter((category) => games.some((game) => game.category === category))];
const shelf = document.querySelector('#shelf');
const player = document.querySelector('#player');
const frame = document.querySelector('#game-frame');
const categoryBar = document.querySelector('#categories');
const gameList = document.querySelector('#games');
const offlineStatus = document.querySelector('#offline-status');
let selectedCategory = 'All Games';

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
  if (game) {
    frame.title = game.title;
    const path = game.path ?? game.id + '/';
    if (frame.getAttribute('src') !== path) frame.src = path;
  } else {
    frame.removeAttribute('src');
  }
}

document.querySelector('#home-button').addEventListener('click', () => {
  history.pushState({}, '', location.pathname);
  showRoute();
});
window.addEventListener('popstate', showRoute);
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
  navigator.serviceWorker.addEventListener('controllerchange', checkReady);
  navigator.serviceWorker.register('service-worker.js').then(checkReady).catch(() => {
    offlineStatus.textContent = 'Connect to save games offline';
  });
} else {
  offlineStatus.textContent = 'Install from Chrome to play offline';
}
