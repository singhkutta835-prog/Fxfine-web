'use strict';

const CACHE_NAME = 'fxfine-web-shell-v1';
const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './desktop-web.css',
  './desktop-web.js',
  './ultraLiquidityHeatmapEngine.js',
  './manifest.webmanifest',
  './fx_logo_normal.png',
  './fx_logo_premium.png',
  './fonts/inter.ttf',
  './fonts/jetbrains_mono.ttf',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL_ASSETS))
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.warn('[FxFine SW] Precache skipped:', err && err.message ? err.message : err);
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('fxfine-web-shell-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
      .catch((err) => {
        console.warn('[FxFine SW] Activate cleanup warning:', err && err.message ? err.message : err);
      })
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (!req || req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (err) {
    console.warn('[FxFine SW] Invalid request URL:', err && err.message ? err.message : err);
    return;
  }

  // Strictly bypass cross-origin traffic (Supabase REST/RPC, public CSV hosts, etc.)
  if (url.origin !== self.location.origin) return;
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;

  const isDocument = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  const isCodeAsset = url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.webmanifest');

  if (isDocument || isCodeAsset) {
    // Network-first so desktop builds always pick up fresh terminal updates
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch((err) => {
              console.warn('[FxFine SW] Cache write warning:', err && err.message ? err.message : err);
            });
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static fonts and icons
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch((err) => {
            console.warn('[FxFine SW] Static cache write warning:', err && err.message ? err.message : err);
          });
        }
        return res;
      });
    })
  );
});
