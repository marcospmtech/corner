const CACHE = 'corner-v1'
const FILES = [
  '/corner/',
  '/corner/index.html',
  '/corner/style/style.css',
  '/corner/js/timer.js',
  '/corner/js/inputs.js',
  '/corner/js/preset.js',
  '/corner/js/theme.js',
  '/corner/js/menu.js',
  '/corner/js/modalidades.js',
  '/corner/assets/fonts/BebasNeue.woff',
  '/corner/assets/fonts/BebasNeue.woff2',
  '/corner/assets/fonts/DMMono.woff',
  '/corner/assets/fonts/DMMono.woff2',
  '/corner/assets/fonts/DMSans.woff',
  '/corner/assets/fonts/DMSans.woff2',
  '/corner/assets/icon/menu.svg',
  '/corner/assets/icon/theme.svg',
  '/corner/assets/logo/icon_black_192.png',
  '/corner/assets/logo/icon_black_512.png',
  '/corner/assets/logo/icon_black.png',
  '/corner/assets/logo/icon_white.png',
  '/corner/assets/logo/primary_logo_black.png',
  '/corner/assets/logo/primary_logo_white.png',
  '/corner/assets/logo/wordmark_black.png',
  '/corner/assets/logo/wordmark_white.png',
  '/corner/assets/sounds/boxing_bell.mp3',
  '/corner/assets/sounds/countdown.mp3',
  '/corner/assets/sounds/gong.mp3'
]

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)))
})

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)))
})