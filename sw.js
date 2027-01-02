const CACHE_NAME = 'year-one-workout-tracker-v11-audio-range-fix';
const APP_FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png',
  './audio/stoic-reflection-theta.mp3'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const cached = await caches.match(event.request, {ignoreVary:true});
    const range = event.request.headers.get('range');
    if (range && cached) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (match) {
        const data = await cached.arrayBuffer();
        const size = data.byteLength;
        let start = match[1] ? Number(match[1]) : 0;
        let end = match[2] ? Number(match[2]) : size - 1;
        if (!match[1] && match[2]) { const suffix = Number(match[2]); start = Math.max(0, size - suffix); end = size - 1; }
        if (start <= end && start < size) {
          end = Math.min(end, size - 1);
          return new Response(data.slice(start, end + 1), {status:206, statusText:'Partial Content', headers:{
            'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
            'Content-Length': String(end-start+1),
            'Content-Range': `bytes ${start}-${end}/${size}`,
            'Accept-Ranges':'bytes'
          }});
        }
        return new Response(null, {status:416, headers:{'Content-Range':`bytes */${size}`}});
      }
    }
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && response.status === 200 && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    } catch (e) { return caches.match('./index.html'); }
  })());
});
