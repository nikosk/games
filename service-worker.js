/* Generated file hashes and version are inserted by the site build. */
const CACHE_NAME = 'playtime-__CACHE_VERSION__';
/** @type {Record<string, string>} served path -> content hash */
const FILES = __PRECACHE_FILES__;
const SCOPE = self.registration.scope;
// Each cache keeps a note of its file hashes so the next release can reuse unchanged files.
const HASHES_URL = new URL('.file-hashes', SCOPE);

async function findUnchanged(file, hash) {
  const url = new URL(file, SCOPE);
  for (const key of await caches.keys()) {
    if (!key.startsWith('playtime-') || key === CACHE_NAME) continue;
    const old = await caches.open(key);
    const note = await old.match(HASHES_URL);
    if (!note) continue;
    if ((await note.json())[file] !== hash) continue;
    const response = await old.match(url);
    if (response) return response;
  }
  return undefined;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const [file, hash] of Object.entries(FILES)) {
      const url = new URL(file, SCOPE);
      if (await cache.match(url)) continue;
      let response = await findUnchanged(file, hash);
      if (!response) {
        response = await fetch(url, { cache: 'reload' });
        if (!response.ok) throw new Error('Could not save ' + file);
      }
      await cache.put(url, response);
    }
    await cache.put(HASHES_URL, new Response(JSON.stringify(FILES), { headers: { 'Content-Type': 'application/json' } }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('playtime-') && key !== CACHE_NAME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'CHECK_READY') event.source?.postMessage({ type: 'OFFLINE_READY' });
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(SCOPE)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cacheUrl = url.pathname.endsWith('/') ? new URL('index.html', url) : url;
    const cached = await cache.match(cacheUrl, { ignoreSearch: true });
    if (cached) return cached;
    try {
      return await fetch(event.request);
    } catch {
      if (event.request.mode === 'navigate') {
        const fallback = await cache.match(new URL('index.html', SCOPE));
        if (fallback) return fallback;
      }
      return Response.error();
    }
  })());
});
