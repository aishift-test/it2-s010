/* ============================================================
   The Superbike Standard — the offline helper ("service worker")
   ------------------------------------------------------------
   A service worker is a small file the browser runs in the
   background. It keeps copies of the pages and the pictures on
   the phone, so the app still opens when there is no internet.

   You do not need to edit this file.
   BUT: if you change styles.css or a .js file, bump the number
   below (VERSION) and the ?v= number in the .html files. That
   tells every phone to throw away the old copies.
   ============================================================ */

var VERSION = 'v3';
var CACHE = 'superbike-' + VERSION;

/* Everything the app needs to open with no internet at all. */
var SHELL = [
  './',
  './index.html',
  './bikes.html',
  './bike.html',
  './sell.html',
  './about.html',
  './contact.html',
  './credits.html',
  './styles.css?v=10',
  './bikes.js?v=10',
  './layout.js?v=10',
  './script.js?v=10',
  './pwa.js?v=10',
  './manifest.webmanifest',
  './img/logo.png',
  './img/favicon.png',
  './img/icon-192.png',
  './img/icon-512.png',
  './img/icon-maskable-192.png',
  './img/icon-maskable-512.png',
  './img/apple-touch-icon.png',
  './img/hero-poster.jpg',
  './img/hero.mp4'
];

/* 1. When the app is installed, save the shell. */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* addAll stops if one file is missing, so we add them one by one
         and simply skip anything that fails. */
      return Promise.all(SHELL.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

/* 2. When a new version arrives, delete the old copies. */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        if (name !== CACHE) return caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* 3. Every time the page asks for a file. */
self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  var sameOrigin = url.origin === self.location.origin;
  var fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !fonts) return;

  /* A page (HTML): try the internet first, so a new version shows up.
     If there is no internet, use the saved copy. */
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        return response;
      }).catch(function () {
        return caches.match(request).then(function (hit) {
          return hit || caches.match('./index.html');
        });
      })
    );
    return;
  }

  /* A picture, a style sheet or a script: use the saved copy first.
     If it is not saved yet, get it and save it for next time. */
  event.respondWith(
    caches.match(request).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        if (response && (response.ok || response.type === 'opaque')) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      });
    })
  );
});
