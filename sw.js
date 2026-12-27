/* Nyvestor. Install the complete offline app before switching an existing phone. */
const CACHE = 'investly-v211';
const CORE = [
  "./manifest.webmanifest",
  "./nyvestor-mint-n-icon-32.png",
  "./nyvestor-mint-n-icon-180.png",
  "./nyvestor-mint-n-icon-192.png",
  "./nyvestor-mint-n-icon-512.png",
  "./nyvestor-mint-n-maskable-512.png"
];
const ROOT = new URL('./', self.registration.scope);
const SHELL = new URL('index.html', ROOT).href;
const isAppEntry = url => url.origin === ROOT.origin &&
  (url.pathname === ROOT.pathname || url.pathname === new URL(SHELL).pathname);
const RELEASE_URL = SHELL + '?nyv=211';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const response = await fetch(RELEASE_URL, {cache:'no-store'});
    if (!response.ok || !(await response.clone().text()).includes('name="nyvestor-release" content="211"')) {
      throw new Error('Waiting for the matching Nyvestor release');
    }
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(path => new Request(new URL(path, ROOT), {cache:'reload'})));
    await cache.put(SHELL, response);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => /^investly-v\d+$/.test(key) && key !== CACHE);
    await self.clients.claim();
    const windows = await self.clients.matchAll({ type: 'window' });
    const hasOpenStep = windows.some(client => {
      const url = new URL(client.url);
      return url.origin === ROOT.origin && url.pathname.startsWith(ROOT.pathname) && !isAppEntry(url);
    });
    // An open guide may still import chunks from its previous release. Keep
    // those caches until a later activation with no guide steps left open.
    if (!hasOpenStep) await Promise.all(old.map(key => caches.delete(key)));
    if (!old.length) return;
    windows.forEach(client => {
      const url = new URL(client.url);
      // Refresh old clients too, including versions without an update listener.
      // Leave forms and guide steps open so unfinished input is not interrupted.
      if (!isAppEntry(url)) return;
      // Do not await navigation from activate: its fetch waits for activation
      // to finish. Waiting for each other would leave the window loading.
      client.navigate(client.url).catch(() => {});
    });
  })());
});

async function navigation() {
  const cache = await caches.open(CACHE);
  return (await cache.match(SHELL)) || fetch(RELEASE_URL, {cache:'no-store'});
}

async function resource(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (!response.ok) throw new Error('Resource unavailable');
    try { await cache.put(request, response.clone()); } catch { /* Storage may be full. */ }
    return response;
  } catch {
    // Returning HTML for a missing script would break the app during an update.
    const current = await cache.match(request);
    if (current) return current;
    for (const key of await caches.keys()) {
      if (key === CACHE || !/^investly-v\d+$/.test(key)) continue;
      const previous = await (await caches.open(key)).match(request);
      if (previous) return previous;
    }
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT.href)) return;
  event.respondWith(request.mode === 'navigate' ? navigation() : resource(request));
});
