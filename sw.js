/* Keep the installed guide available offline, even if an optional icon fails. */
const CACHE = 'investly-v218';
const ROOT = new URL('./', self.registration.scope);
const SHELL = new URL('index.html', ROOT).href;
const RELEASE_URL = SHELL + '?nyv=218';
const VERSION = new URL('version.json', ROOT).pathname;
const ENTRIES = new Set([ROOT.pathname, new URL(SHELL).pathname, new URL('404.html', ROOT).pathname]);
const FILMS = ["./media-218/4b6fffd651ad9264.mp4","./media-218/66266f723c92bd7f.mp4","./media-218/6ab05ebc45ae9b64.mp4","./media-218/cd1aa381f2c3a067.mp4","./media-218/d38f7fbb5641fc98.mp4","./media-218/frihed.mp4"];
const motion = new URL('motion-218/', ROOT).href;
const compact = new URL('compact-218/', ROOT).href;
const isMovie = url => url.startsWith(motion) || url.startsWith(compact);
const filmURLs = new Set(FILMS.map(path => new URL(path, ROOT).href));
const ART = ["./art-218/goal-start.webp","./art-218/dream-0.webp","./art-218/dream-1.webp","./art-218/dream-2.webp","./art-218/dream-3.webp","./art-218/purse--1.webp","./art-218/purse-0.webp","./art-218/purse-1.webp","./art-218/purse-2.webp","./art-218/clock-0.webp","./art-218/bank--1.webp","./art-218/bank-0.webp","./art-218/bank-1.webp","./art-218/safe-0.webp","./art-218/transfer--1-nordnet.webp","./art-218/transfer--1-saxo-bank.webp","./art-218/folder--1-intro.webp","./art-218/folder--1-depot.webp","./art-218/folder--1-aktiesparekonto.webp","./art-218/purchase--1-single.webp","./art-218/purchase-0-single.webp","./art-218/purchase-1-single.webp","./art-218/purchase-2-single.webp","./art-218/purchase-0-monthly.webp","./art-218/learn-choices.webp","./art-218/learn-aktie.webp","./art-218/learn-obligation.webp","./art-218/learn-fond.webp","./art-218/theme-start.webp","./art-218/theme-world.webp","./art-218/theme-health.webp","./art-218/theme-energy.webp","./art-218/theme-technology.webp","./art-218/theme-company.webp","./art-218/theme-emerging.webp","./art-218/theme-country.webp","./art-218/theme-mix.webp","./art-218/theme-nordnet.webp","./art-218/theme-bonds.webp","./art-218/theme-monthly.webp","./art-218/theme-fee.webp","./art-218/theme-risk.webp","./art-218/theme-maturity.webp","./art-218/action-23.webp","./art-218/transfer-0.webp","./art-218/transfer-1.webp","./art-218/transfer-2.webp","./art-218/folder-0-depot.webp","./art-218/folder-1-depot.webp","./art-218/folder-0-aktiesparekonto.webp","./art-218/learn-aktie-q0.webp","./art-218/learn-aktie-q1.webp","./art-218/learn-aktie-q2.webp","./art-218/learn-obligation-q0.webp","./art-218/learn-obligation-q1.webp","./art-218/learn-obligation-q2.webp","./art-218/learn-fond-q0.webp","./art-218/learn-fond-q1.webp","./art-218/learn-fond-q2.webp","./art-218/desktop-explore.webp","./art-218/desktop-question.webp","./art-218/desktop-ready.webp","./art-218/desktop-search.webp","./art-218/desktop-buy.webp","./art-218/desktop-fields.webp","./art-218/desktop-try.webp","./art-218/desktop-complete.webp","./art-218/desktop-transfer.webp","./art-218/desktop-overview-nordnet.webp","./art-218/desktop-bank-nordnet.webp","./art-218/desktop-account-nordnet.webp","./art-218/desktop-overview-saxo-bank.webp","./art-218/desktop-bank-saxo-bank.webp","./art-218/desktop-account-saxo-bank.webp","./art-218/exhibit-0.webp","./art-218/exhibit-1.webp","./art-218/exhibit-2.webp","./art-218/exhibit-3.webp","./art-218/study-bond-0-0.webp","./art-218/study-bond-22-22.webp","./art-218/study-bond-55-0.webp","./art-218/study-bond-0-55.webp","./art-218/study-intro-0-0-0.webp","./art-218/study-intro-22-22-22.webp","./art-218/study-intro-55-0-0.webp","./art-218/study-intro-0-55-0.webp","./art-218/study-intro-0-0-55.webp","./art-218/study-fund-0-0-0.webp","./art-218/study-fund-22-22-22.webp","./art-218/study-fund-55-0-0.webp","./art-218/study-fund-0-55-0.webp","./art-218/study-fund-0-0-55.webp","./art-218/action-8.webp","./art-218/action-12.webp","./art-218/action-13.webp","./art-218/action-14.webp","./art-218/action-15.webp","./art-218/action-16.webp","./art-218/action-17.webp","./art-218/action-18.webp","./art-218/action-19.webp","./art-218/action-20.webp","./art-218/action-21.webp","./art-218/growth-zero.webp","./media-218/001cd58051beb420.webp","./media-218/0052a183f9948aa3.webp","./media-218/0063c4a6d03d11a6.webp","./media-218/00ad13c3f4a38bf5.webp","./media-218/0118c16374c470fc.webp","./media-218/012cbe0fcb5a3aff.webp","./media-218/0257857803297bb3.webp","./media-218/03face16f178970e.webp","./media-218/0cb9e33ed50eb47c.webp","./media-218/0dcef687368777ae.webp","./media-218/116813a4da509dad.webp","./media-218/154fa61e53ad896f.webp","./media-218/1611a85d4642e23d.webp","./media-218/1681b47f781d8cab.webp","./media-218/1682ba3d0a3784b4.webp","./media-218/17f672a96313340d.webp","./media-218/1b885f44e6a4dd41.webp","./media-218/1cbda6d708962603.webp","./media-218/1f2eb9bb1cc3dd8c.webp","./media-218/1f92595f6a98433b.webp","./media-218/200680c84a859614.webp","./media-218/20d4842dfe971fe9.webp","./media-218/23553bbee7994d4e.webp","./media-218/23577702e980988a.webp","./media-218/25718ce00c5cd447.webp","./media-218/2685ec405873c1f0.avif","./media-218/26e9f9698aea821e.webp","./media-218/2ac0115563b4772f.webp","./media-218/2d6ab9ec5c9c44dc.webp","./media-218/2efd64babf49e46d.webp","./media-218/2fb29a3cd49993c3.webp","./media-218/369ed34116fd91e9.webp","./media-218/376e967107236970.webp","./media-218/378172a20b8ca592.webp","./media-218/38940f211cf636cc.webp","./media-218/3f2d7a95a7a9f907.webp","./media-218/41ddc801d4e4a252.webp","./media-218/442203eeb12703db.webp","./media-218/469cfeb9041e0873.webp","./media-218/4bcec7b73066c9fc.webp","./media-218/4d2469bdfb42413a.webp","./media-218/4e53ec27ec2ab598.webp","./media-218/51b7652c5185e99d.webp","./media-218/5690fd1e09f649e6.webp","./media-218/5691f646f7bdbbb5.avif","./media-218/56a2bd43ac3e515d.webp","./media-218/56edf7f49ab044d2.webp","./media-218/5f7ffe9597091f9e.webp","./media-218/6027301e5fa89b7b.webp","./media-218/6029510c77edba76.webp","./media-218/62087bb1cdab6e14.webp","./media-218/62b5027b1afaaddb.webp","./media-218/6f29c069634aa7b9.webp","./media-218/6f850e2b1f601d09.webp","./media-218/714ad6cd6cdab612.webp","./media-218/7411351fba270551.webp","./media-218/74bed17128e00e13.webp","./media-218/74c3d7c9f67518bb.webp","./media-218/77c353b10a53a1de.webp","./media-218/77fa8876901b87f6.webp","./media-218/78395abd094a3594.webp","./media-218/7916f111c443b045.webp","./media-218/798156209999cb14.webp","./media-218/7b3b18dfebe4fcba.webp","./media-218/7caa60dd102b4e99.webp","./media-218/80f8ecc53a5ca603.webp","./media-218/833415bc273164bf.webp","./media-218/861d5b7f7be062ab.webp","./media-218/87a687a5956609b4.webp","./media-218/88419b5186c95de7.webp","./media-218/8981c31603364298.webp","./media-218/8a4f27c91b29e9df.webp","./media-218/8b753df5b0ee4da6.webp","./media-218/8e6ac7dab2c6925d.webp","./media-218/8fe516fc7baade6e.webp","./media-218/93e7af0159919726.webp","./media-218/9477778a67a38373.webp","./media-218/96019b74eb73c275.webp","./media-218/9c5dc6e0b52e90c0.webp","./media-218/a18732140a380a7f.webp","./media-218/a24d8683c548f3aa.webp","./media-218/a2d3c61414a1ea07.webp","./media-218/a5ccfee995daa2fa.webp","./media-218/a5fc5f9eaae1bf21.webp","./media-218/a71e14369da09b7f.avif","./media-218/a80b46f176f1d51c.webp","./media-218/af05bd2bd2bcfe5b.webp","./media-218/af5989b8a7d17c24.webp","./media-218/b1622f7dbc0dc42a.webp","./media-218/b26056e70265e86f.webp","./media-218/b4175b9911fec666.webp","./media-218/b5891cd007d03752.webp","./media-218/b5b81619c63f3f1d.webp","./media-218/b7da0d36f83d2a3d.webp","./media-218/b9e2a7b12e6f6acf.webp","./media-218/bd86ccaae3d8eb9e.webp","./media-218/bdf81d86dcdc9756.webp","./media-218/be6ac64955792196.webp","./media-218/c1f3ce43f2cffa31.webp","./media-218/c21aaf938adcc1fb.webp","./media-218/c65341ab3b879115.webp","./media-218/c8e048aeef159340.webp","./media-218/cab2a5cdcd6d400d.webp","./media-218/caf395615a875a0d.webp","./media-218/cbfbe6ddd80283e1.webp","./media-218/d23412269a044e58.webp","./media-218/d30edd1fd262b723.webp","./media-218/d37b8d2121134c73.webp","./media-218/d42ddfb87ce34f0c.webp","./media-218/d7c07417239220ed.webp","./media-218/d9fcb34ee66c4309.webp","./media-218/da7e2b5ddea667f9.webp","./media-218/dd86551f675aa6e8.webp","./media-218/dd92736233ad8d38.webp","./media-218/dece07def5930004.webp","./media-218/e2a7befba8211238.webp","./media-218/e3232c8c80ff5344.webp","./media-218/e4be0273db632303.webp","./media-218/e4db1b67d72f5c70.webp","./media-218/e8c2d7ecdc7fb233.webp","./media-218/efa82834b9c8cdd6.webp","./media-218/f74cb4dba373b866.webp","./media-218/f84dc3ddc4929391.webp","./media-218/f96e4f03d5538e90.webp","./media-218/fb0648fafa505a3c.webp","./media-218/fb57eb2663feeb7f.webp","./media-218/fe3b8cdeec229421.webp","./media-218/frames-bridge.js","./media-218/frames-detail.js","./media-218/frames-dial.js","./media-218/frames-leave.js"];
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

// Only retain complete files from unchanged sets. Download the chosen
// rendition on demand, even during an upgrade.
async function retainTransitions(cache) {
  for (const key of await caches.keys()) {
    if (key === CACHE || !/^investly-v\d+$/.test(key)) continue;
    const previous = await caches.open(key);
    for (const request of await previous.keys()) {
      if (!isMovie(request.url) || !/\.(mp4|webp)$/.test(request.url)) continue;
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
    if (!response.ok || !(await response.clone().text()).includes('name="nyvestor-release" content="218"')) {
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
        client.postMessage({type: 'nyvestor-ready', release: Number('218')});
      });
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'nyvestor-version') {
    event.source?.postMessage({type: 'nyvestor-ready', release: Number('218')});
  }
});

async function navigation() {
  const cache = await caches.open(CACHE);
  const local = await cache.match(SHELL);
  if (local) return local;
  const response = await fetch(RELEASE_URL, {cache: 'no-store'});
  if (response.ok && (await response.clone().text()).includes('name="nyvestor-release" content="218"')) {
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
  if (filmURLs.has(request.url) || (isMovie(request.url) && request.url.endsWith('.mp4'))) {
    event.respondWith(filmResponse(request, event));
    return;
  }
  event.respondWith(request.mode === 'navigate' ? navigation() : resource(request));
});
