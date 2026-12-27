/* Keep the installed guide available offline, even if an optional icon fails. */
const CACHE = 'investly-v212';
const ROOT = new URL('./', self.registration.scope);
const SHELL = new URL('index.html', ROOT).href;
const RELEASE_URL = SHELL + '?nyv=212';
const VERSION = new URL('version.json', ROOT).pathname;
const ENTRIES = new Set([ROOT.pathname, new URL(SHELL).pathname, new URL('404.html', ROOT).pathname]);
const CORE = [
  "./manifest.webmanifest",
  "./nyvestor-mint-n-icon-32.png",
  "./nyvestor-mint-n-icon-180.png",
  "./nyvestor-mint-n-icon-192.png",
  "./nyvestor-mint-n-icon-512.png",
  "./nyvestor-mint-n-maskable-512.png"
];
const inApp = url => url.origin === ROOT.origin && url.pathname.startsWith(ROOT.pathname);
let replacing = false;

async function cacheAsset(cache, path) {
  const request = new Request(new URL(path, ROOT), {cache: 'reload'});
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(request, {signal: controller.signal});
    if (response.ok) return await cache.put(request, response);
  } catch {
    // A previous installation may still have the same icon.
  } finally {
    clearTimeout(timer);
  }
  const previous = await caches.match(request);
  if (previous) await cache.put(request, previous);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    replacing = !!self.registration.active;
    const response = await fetch(RELEASE_URL, {cache: 'no-store'});
    if (!response.ok || !(await response.clone().text()).includes('name="nyvestor-release" content="212"')) {
      throw new Error('Waiting for the matching Nyvestor release');
    }
    const cache = await caches.open(CACHE);
    await cache.put(SHELL, response);
    await Promise.allSettled(CORE.map(path => cacheAsset(cache, path)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => /^investly-v\d+$/.test(key) && key !== CACHE);
    await self.clients.claim();
    const windows = (await self.clients.matchAll({type: 'window'})).filter(client => inApp(new URL(client.url)));
    // A legacy guide step can still need its own chunks. Keep those tabs intact.
    if (!windows.some(client => !ENTRIES.has(new URL(client.url).pathname))) {
      await Promise.allSettled(old.map(key => caches.delete(key)));
    }
    if (!replacing && !old.length) return;
    for (const client of windows) {
      if (!ENTRIES.has(new URL(client.url).pathname)) continue;
      // Do not await a navigation inside activation. Its fetch waits for activation.
      // Older versions have no message handler and need a direct navigation.
      client.navigate(client.url).catch(() => {
        client.postMessage({type: 'nyvestor-ready', release: Number('212')});
      });
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'nyvestor-version') {
    event.source?.postMessage({type: 'nyvestor-ready', release: Number('212')});
  }
});

async function navigation() {
  const cache = await caches.open(CACHE);
  const local = await cache.match(SHELL);
  if (local) return local;
  const response = await fetch(RELEASE_URL, {cache: 'no-store'});
  if (response.ok && (await response.clone().text()).includes('name="nyvestor-release" content="212"')) {
    try { await cache.put(SHELL, response.clone()); } catch { /* Online use still works. */ }
  }
  return response;
}

async function resource(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (!response.ok) throw new Error('Resource unavailable');
    try { await cache.put(request, response.clone()); } catch { /* Storage may be full. */ }
    return response;
  } catch {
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

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT.href)) return;
  // Never present an offline version number as a successful update check.
  if (new URL(request.url).pathname === VERSION) return;
  event.respondWith(request.mode === 'navigate' ? navigation() : resource(request));
});
