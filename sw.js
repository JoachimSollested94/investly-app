/* Keep the installed guide available offline, even if an optional icon fails. */
const CACHE = 'investly-v215';
const ROOT = new URL('./', self.registration.scope);
const SHELL = new URL('index.html', ROOT).href;
const RELEASE_URL = SHELL + '?nyv=215';
const VERSION = new URL('version.json', ROOT).pathname;
const ENTRIES = new Set([ROOT.pathname, new URL(SHELL).pathname, new URL('404.html', ROOT).pathname]);
const FILMS = ["./media-215/2f6485b6caca8f40.mp4","./media-215/53c6f610b248c417.mp4","./media-215/5fd69dc0c6127a1b.mp4","./media-215/c59b7edf74bd7695.mp4","./media-215/e31603f2d51ed9f1.mp4","./media-215/frihed.mp4"];
const motion = new URL('motion-214/', ROOT).href;
const filmURLs = new Set(FILMS.map(path => new URL(path, ROOT).href));
const ART = ["./media-215/001cd58051beb420.webp","./media-215/0052a183f9948aa3.webp","./media-215/0063c4a6d03d11a6.webp","./media-215/00ad13c3f4a38bf5.webp","./media-215/0118c16374c470fc.webp","./media-215/012cbe0fcb5a3aff.webp","./media-215/0257857803297bb3.webp","./media-215/030293dbabcbbb01.webp","./media-215/03face16f178970e.webp","./media-215/0cb9e33ed50eb47c.webp","./media-215/0dcef687368777ae.webp","./media-215/116813a4da509dad.webp","./media-215/154fa61e53ad896f.webp","./media-215/1611a85d4642e23d.webp","./media-215/1681b47f781d8cab.webp","./media-215/1682ba3d0a3784b4.webp","./media-215/1773fc91ad2839ca.webp","./media-215/17f672a96313340d.webp","./media-215/1b885f44e6a4dd41.webp","./media-215/1cbda6d708962603.webp","./media-215/1f2eb9bb1cc3dd8c.webp","./media-215/1f92595f6a98433b.webp","./media-215/200680c84a859614.webp","./media-215/20d4842dfe971fe9.webp","./media-215/25718ce00c5cd447.webp","./media-215/2685ec405873c1f0.avif","./media-215/26e9f9698aea821e.webp","./media-215/2ac0115563b4772f.webp","./media-215/2d6ab9ec5c9c44dc.webp","./media-215/2efd64babf49e46d.webp","./media-215/369ed34116fd91e9.webp","./media-215/376e967107236970.webp","./media-215/378172a20b8ca592.webp","./media-215/38940f211cf636cc.webp","./media-215/39b963b72871d6ff.webp","./media-215/3f2d7a95a7a9f907.webp","./media-215/41ddc801d4e4a252.webp","./media-215/442203eeb12703db.webp","./media-215/469cfeb9041e0873.webp","./media-215/4bcec7b73066c9fc.webp","./media-215/4d2469bdfb42413a.webp","./media-215/4e53ec27ec2ab598.webp","./media-215/51b7652c5185e99d.webp","./media-215/54bfe165f7eeb4c7.webp","./media-215/5690fd1e09f649e6.webp","./media-215/5691f646f7bdbbb5.avif","./media-215/56a2bd43ac3e515d.webp","./media-215/5ccf021b98ddbb31.webp","./media-215/5f7ffe9597091f9e.webp","./media-215/6027301e5fa89b7b.webp","./media-215/6029510c77edba76.webp","./media-215/62b5027b1afaaddb.webp","./media-215/6f850e2b1f601d09.webp","./media-215/714ad6cd6cdab612.webp","./media-215/7411351fba270551.webp","./media-215/74bed17128e00e13.webp","./media-215/74c3d7c9f67518bb.webp","./media-215/752cba914ecef7e7.webp","./media-215/77c353b10a53a1de.webp","./media-215/77fa8876901b87f6.webp","./media-215/78395abd094a3594.webp","./media-215/7916f111c443b045.webp","./media-215/7b3b18dfebe4fcba.webp","./media-215/7caa60dd102b4e99.webp","./media-215/80f8ecc53a5ca603.webp","./media-215/833415bc273164bf.webp","./media-215/87a687a5956609b4.webp","./media-215/8981c31603364298.webp","./media-215/8ee671e2bb4cffba.webp","./media-215/8fe516fc7baade6e.webp","./media-215/93e7af0159919726.webp","./media-215/96019b74eb73c275.webp","./media-215/9b73e66088032c83.webp","./media-215/9c5dc6e0b52e90c0.webp","./media-215/a18732140a380a7f.webp","./media-215/a24d8683c548f3aa.webp","./media-215/a2d3c61414a1ea07.webp","./media-215/a5ccfee995daa2fa.webp","./media-215/a5fc5f9eaae1bf21.webp","./media-215/a71e14369da09b7f.avif","./media-215/a80b46f176f1d51c.webp","./media-215/af05bd2bd2bcfe5b.webp","./media-215/af5989b8a7d17c24.webp","./media-215/b1622f7dbc0dc42a.webp","./media-215/b26056e70265e86f.webp","./media-215/b4175b9911fec666.webp","./media-215/b5891cd007d03752.webp","./media-215/b9e2a7b12e6f6acf.webp","./media-215/bd86ccaae3d8eb9e.webp","./media-215/bdf81d86dcdc9756.webp","./media-215/be6ac64955792196.webp","./media-215/c1f3ce43f2cffa31.webp","./media-215/c21aaf938adcc1fb.webp","./media-215/c65341ab3b879115.webp","./media-215/c8e048aeef159340.webp","./media-215/cab2a5cdcd6d400d.webp","./media-215/caf395615a875a0d.webp","./media-215/cbfbe6ddd80283e1.webp","./media-215/d23412269a044e58.webp","./media-215/d30edd1fd262b723.webp","./media-215/d37b8d2121134c73.webp","./media-215/d49cf7cd80f4e54f.webp","./media-215/d7c07417239220ed.webp","./media-215/da7e2b5ddea667f9.webp","./media-215/dd86551f675aa6e8.webp","./media-215/dd92736233ad8d38.webp","./media-215/dece07def5930004.webp","./media-215/e3232c8c80ff5344.webp","./media-215/e4be0273db632303.webp","./media-215/e4db1b67d72f5c70.webp","./media-215/e8c2d7ecdc7fb233.webp","./media-215/eb96606a564d15e9.webp","./media-215/efa82834b9c8cdd6.webp","./media-215/f74cb4dba373b866.webp","./media-215/f84dc3ddc4929391.webp","./media-215/f96e4f03d5538e90.webp","./media-215/fb0648fafa505a3c.webp","./media-215/fb57eb2663feeb7f.webp","./media-215/fe3b8cdeec229421.webp","./media-215/frames-bridge.js","./media-215/frames-detail.js","./media-215/frames-dial.js","./media-215/frames-leave.js"];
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
  const immutable = /\/[0-9a-f]{16}\.(webp|avif|mp4)$/.test(path);
  const request = new Request(new URL(path, ROOT), {cache: immutable ? 'force-cache' : 'reload'});
  // The filename includes the content hash, so later releases can reuse the same film.
  if (immutable) {
    // Earlier installations stored the same intro films at the app root.
    const previous = await caches.match(request) || (film &&
      await caches.match(new URL('nyvestor-' + path.split('/').pop(), ROOT).href));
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

// Only retain complete, already downloaded transitions from this film set.
// Never fetch unused routes during an upgrade.
async function retainTransitions(cache) {
  for (const key of await caches.keys()) {
    if (key === CACHE || !/^investly-v\d+$/.test(key)) continue;
    const previous = await caches.open(key);
    for (const request of await previous.keys()) {
      if (!request.url.startsWith(motion) || !/\.(mp4|webp)$/.test(request.url)) continue;
      if (await cache.match(request)) continue;
      const hit = await previous.match(request);
      if (hit?.status === 200) await cache.put(request, hit);
    }
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    replacing = !!self.registration.active;
    const response = await fetch(RELEASE_URL, {cache: 'no-store'});
    if (!response.ok || !(await response.clone().text()).includes('name="nyvestor-release" content="215"')) {
      throw new Error('Waiting for the matching Nyvestor release');
    }
    const cache = await caches.open(CACHE);
    await cache.put(SHELL, response);
    const todo = [...CORE, ...FILMS, ...ART];
    async function download() {
      while (todo.length) {
        try { await cacheAsset(cache, todo.shift()); } catch { /* Optional, recover on first use. */ }
      }
    }
    await Promise.all(Array.from({length: 4}, download));
    if (replacing) {
      try { await retainTransitions(cache); } catch { /* Optional on low storage. */ }
    }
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
        client.postMessage({type: 'nyvestor-ready', release: Number('215')});
      });
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'nyvestor-version') {
    event.source?.postMessage({type: 'nyvestor-ready', release: Number('215')});
  }
});

async function navigation() {
  const cache = await caches.open(CACHE);
  const local = await cache.match(SHELL);
  if (local) return local;
  const response = await fetch(RELEASE_URL, {cache: 'no-store'});
  if (response.ok && (await response.clone().text()).includes('name="nyvestor-release" content="215"')) {
    try { await cache.put(SHELL, response.clone()); } catch { /* Online use still works. */ }
  }
  return response;
}

// A native player may first ask for only two bytes. Keep the complete film in
// Cache Storage and return the requested interval, even in airplane mode.
const pendingFilms = new Map();
async function fetchFilm(cache, url, event) {
  let job = pendingFilms.get(url);
  if (!job) {
    job = fetch(url);
    pendingFilms.set(url, job);
    // Keep an unread original only while the cache write is in flight.
    const save = job.then(response => {
      if (response.status === 200) return cache.put(url, response.clone());
    }).catch(() => {}).finally(() => pendingFilms.delete(url));
    event.waitUntil(save);
  }
  return (await job).clone();
}
async function filmResponse(request, event) {
  const cache = await caches.open(CACHE);
  const url = request.url;
  let response = await cache.match(url);
  if (!response) {
    try { response = await fetchFilm(cache, url, event); }
    catch { return new Response(null, {status: 503}); }
    if (response.status !== 200) return response;
  }
  const bytes = Number(response.headers.get('Content-Length'));
  if (request.headers.get('Range') === 'bytes=0-' && bytes > 0 && !response.headers.get('Content-Encoding')) {
    return new Response(response.body, {status: 206, headers: {
      'Accept-Ranges': 'bytes', 'Content-Range': 'bytes 0-' + (bytes - 1) + '/' + bytes,
      'Content-Length': String(bytes), 'Content-Type': 'video/mp4'
    }});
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
  const hit = await cache.match(request);
  if (hit) return hit;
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
    event.respondWith(filmResponse(request, event));
    return;
  }
  event.respondWith(request.mode === 'navigate' ? navigation() : resource(request));
});
