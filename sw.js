/* Keep the installed guide available offline, even if an optional icon fails. */
const CACHE = 'investly-v214';
const ROOT = new URL('./', self.registration.scope);
const SHELL = new URL('index.html', ROOT).href;
const RELEASE_URL = SHELL + '?nyv=214';
const VERSION = new URL('version.json', ROOT).pathname;
const ENTRIES = new Set([ROOT.pathname, new URL(SHELL).pathname, new URL('404.html', ROOT).pathname]);
const FILMS = ["./nyvestor-53c6f610b248c417.mp4","./nyvestor-2f6485b6caca8f40.mp4","./nyvestor-e31603f2d51ed9f1.mp4","./nyvestor-5fd69dc0c6127a1b.mp4","./nyvestor-c59b7edf74bd7695.mp4"];
const motion = new URL('motion-214/', ROOT).href;
const filmURLs = new Set(FILMS.map(path => new URL(path, ROOT).href));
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
  const film = FILMS.includes(path);
  const request = new Request(new URL(path, ROOT), {cache: film ? 'force-cache' : 'reload'});
  // The filename includes the content hash, so later releases can reuse the same film.
  if (film) {
    const previous = await caches.match(request);
    if (previous?.status === 200) return cache.put(request, previous);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), film ? 20000 : 5000);
  try {
    const response = await fetch(request, {signal: controller.signal});
    if (response.status === 200) return await cache.put(request, response);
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
    if (!response.ok || !(await response.clone().text()).includes('name="nyvestor-release" content="214"')) {
      throw new Error('Waiting for the matching Nyvestor release');
    }
    const cache = await caches.open(CACHE);
    await cache.put(SHELL, response);
    await Promise.allSettled([...CORE, ...FILMS].map(path => cacheAsset(cache, path)));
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
        client.postMessage({type: 'nyvestor-ready', release: Number('214')});
      });
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'nyvestor-version') {
    event.source?.postMessage({type: 'nyvestor-ready', release: Number('214')});
  }
});

async function navigation() {
  const cache = await caches.open(CACHE);
  const local = await cache.match(SHELL);
  if (local) return local;
  const response = await fetch(RELEASE_URL, {cache: 'no-store'});
  if (response.ok && (await response.clone().text()).includes('name="nyvestor-release" content="214"')) {
    try { await cache.put(SHELL, response.clone()); } catch { /* Online use still works. */ }
  }
  return response;
}

// A native player may first ask for only two bytes. Keep the complete film in
// Cache Storage and return the requested interval, even in airplane mode.
async function filmResponse(request) {
  const cache = await caches.open(CACHE);
  const url = request.url;
  let response = await cache.match(url);
  if (!response) {
    // An interrupted install must not prevent a later online replay.
    response = await fetch(url);
    if (response.status !== 200) return response;
    try { await cache.put(url, response.clone()); } catch { /* Playback is still available. */ }
  }
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('Range') || '');
  if (!range || !(range[1] || range[2])) return response;
  const blob = await response.blob();
  const start = range[1] ? Number(range[1]) : Math.max(0, blob.size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), blob.size - 1) : blob.size - 1;
  if (start > end) {
    return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + blob.size}});
  }
  return new Response(blob.slice(start, end + 1), {status: 206, headers: {
    'Accept-Ranges': 'bytes',
    'Content-Range': 'bytes ' + start + '-' + end + '/' + blob.size,
    'Content-Length': String(end - start + 1),
    'Content-Type': 'video/mp4'
  }});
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
  // Cache only films requested by this guide, never all possible journeys.
  if (filmURLs.has(request.url) || (request.url.startsWith(motion) && request.url.endsWith('.mp4'))) {
    event.respondWith(filmResponse(request));
    return;
  }
  event.respondWith(request.mode === 'navigate' ? navigation() : resource(request));
});
