// Офлайн-кэш: сайт работает без интернета после первого открытия.
// Основные файлы: сначала сеть (свежие обновления), при офлайне — кэш.
// Нейро-аудио (audio/*.mp3): кэш-сначала в отдельном постоянном кэше (мгновенный повтор и офлайн).
const VERSION = 'zh-daily-v31';
const AUDIO_CACHE = 'zh-daily-audio-v1';
const FILES = [
  './', 'index.html', 'style.css', 'data.js', 'data-hsk34.js', 'data-hsk5.js', 'data-hsk6.js', 'examples.js',
  'course-hsk1.js', 'course-hsk2.js', 'course-hsk3.js', 'course-hsk4.js', 'course-hsk5.js', 'course-hsk6.js',
  'stories.js', 'audio-manifest.js', 'lessons.js', 'grammar-engine.js', 'app.js',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== AUDIO_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    e.respondWith((async () => {
      const cache = await caches.open(AUDIO_CACHE);
      const cached = await cache.match(e.request);
      if (cached) return cached;
      const res = await fetch(e.request);
      if (res && res.ok) cache.put(e.request, res.clone());
      return res;
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const res = await fetch(e.request, { cache: 'no-cache' });
      if (res && res.ok) cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: true })) || (await cache.match('index.html'));
    }
  })());
});
