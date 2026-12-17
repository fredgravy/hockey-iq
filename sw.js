// Network first, cache fallback: updates show up right away at home, and the
// app still opens from cache if the server can't be reached.
const CACHE = 'hockey-iq-v34';
const FILES = ['./', './index.html', './manifest.webmanifest', './vendor/three.module.min.js',
  './vendor/addons/webxr/VRButton.js', './vendor/addons/controls/OrbitControls.js',
  './vendor/addons/geometries/RoundedBoxGeometry.js', './vendor/addons/loaders/GLTFLoader.js', './vendor/addons/utils/BufferGeometryUtils.js',
  './vendor/addons/utils/SkeletonUtils.js', './vendor/addons/environments/RoomEnvironment.js', './vendor/models/player-v28.glb',
  './icons/icon-192.png', './icons/icon-512.png', './playbook.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
