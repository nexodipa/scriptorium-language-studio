/* Scriptorium — Service Worker v5 (Offline-First App Shell, Network-Only APIs) */
const CACHE_NAME = 'scriptorium-pwa-v5';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/tokens.css',
  './css/app.css',
  './css/print.css',
  './js/sm2.js',
  './js/state.js',
  './js/i18n.js',
  './js/main.js',
  './js/firebase-sync.js',
  './js/data/scripts.js',
  './js/data/latin-course.js',
  './js/data/greek-course.js',
  './js/data/calligraphy.js',
  './js/data/paradigms.js',
  './js/views/atlas.js',
  './js/views/trainer.js',
  './js/views/calligraphy.js',
  './js/views/classics.js',
  './js/views/tutor.js',
  './js/views/workbench.js',
  './js/views/freemium.js'
];

const OPTIONAL_PARENT_ASSETS = [
  './js/firebase-sdk-bundle.js',
  '../shop-config.js',
  '../assets/favicon.png',
  '../assets/logo-icon.png',
  '../assets/shop/fonts/corm-600.woff2',
  '../assets/shop/fonts/corm-700.woff2',
  '../assets/shop/fonts/corm-600i.woff2',
  '../assets/shop/fonts/inter-400.woff2',
  '../assets/shop/fonts/inter-ext-400.woff2',
  '../assets/shop/fonts/inter-600.woff2',
  '../assets/shop/fonts/inter-ext-600.woff2',
  '../assets/shop/fonts/inter-700.woff2',
  '../assets/shop/fonts/nserif-400.woff2',
  '../assets/shop/fonts/nserif-gr-400.woff2',
  '../assets/shop/fonts/nserif-grx-400.woff2',
  '../assets/shop/fonts/runic.woff2',
  '../assets/shop/fonts/deva-sub.woff2',
  '../assets/shop/fonts/heb-sub.woff2',
  '../assets/shop/fonts/hiero-sub.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(APP_SHELL.map((url) => cache.add(url).catch(() => null)));
    await Promise.allSettled(OPTIONAL_PARENT_ASSETS.map((url) => cache.add(url).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Always network-only for dynamic APIs & Auth/Cloud hosts
  const isNetworkOnly =
    url.pathname.startsWith('/api/') ||
    url.hostname.includes('googleapis.com') && !url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('firebaseio.com') ||
    url.hostname.includes('firebaseapp.com') ||
    url.hostname.includes('gumroad.com') ||
    url.hostname.includes('supabase.co');
  if (isNetworkOnly) return;

  // Stale-while-revalidate for Google Fonts
  const isGoogleFonts =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';
  if (isGoogleFonts) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      const fetched = fetch(request)
        .then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            cache.put(request, res.clone()).catch(() => null);
          }
          return res;
        })
        .catch(() => null);
      return cached || (await fetched) || new Response('', { status: 504 });
    })());
    return;
  }

  // Same-origin app shell: cache-first with background refresh
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
      const networkPromise = fetch(request)
        .then((res) => {
          if (res && res.ok) cache.put(request, res.clone()).catch(() => null);
          return res;
        })
        .catch(() => null);
      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }
      const fresh = await networkPromise;
      if (fresh) return fresh;
      if (request.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      return new Response('Sin conexión', { status: 503, statusText: 'Offline' });
    })());
  }
});
