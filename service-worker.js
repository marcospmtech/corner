const CACHE = 'corner-v1'
const FILES = [
  '/', '/index.html', '/style/style.css',
  '/js/timer.js', '/js/inputs.js', '/js/preset.js',
  '/js/theme.js', '/js/menu.js', '/js/modalidades.js',
  '/assets/sounds/boxing_bell.mp3',
  '/assets/sounds/countdown.mp3',
  '/assets/sounds/gong.mp3'
]

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)))
})

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)))
})