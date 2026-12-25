// Offline support: app shell cache-first, CDN stale-while-revalidate.
// Book audio is cached separately by the app (nwa1-book-audio-v1).
const VERSION = 'nwa1-shell-v10';
const SHELL = [
  './', 'index.html', 'styles.css', 'manifest.webmanifest',
  'js/app.js', 'js/store.js', 'js/audio.js', 'js/exercises.js', 'js/compare.js', 'js/config.js', 'js/i18n.js',
  'data/course.js', 'data/ch01.js', 'data/ch02.js', 'data/ch03.js', 'data/p01.js', 'data/ch04.js', 'data/ch05.js', 'data/ch06.js', 'data/p02.js', 'data/ch07.js',
  'data/kit.js', 'data/ch08.js', 'data/ch09.js', 'data/p03.js', 'data/ch10.js', 'data/ch11.js', 'data/ch12.js', 'data/p04.js', 'data/exam.js',
  'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('nwa1-shell-') && k !== VERSION).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname.endsWith('supabase.co')) return; // always network
  if (url.origin === location.origin) {
    // network-first so updates arrive quickly; fall back to cache offline
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' }).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
    );
    return;
  }
  if (url.hostname === 'esm.sh') {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(e.request);
      const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
