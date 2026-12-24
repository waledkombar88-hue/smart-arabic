const CACHE = 'arabic-smart-v2';
const SHELL = ['./', './index.html', './homepage.css?v=2', './readability.css?v=naskh1', './noto-naskh-arabic.woff2', './homepage.js?v=1', './home-walid.jpg', './home-sameh-cover.jpg', './home-abdelalim-cover.jpg', './home-director-cover.jpg', './home-sameh-card.jpg', './home-abdelalim-card.jpg', './home-ahmed-card.jpg', './home-walid-card.jpg', './home-director-card.jpg', './navigation-icons.css?v=1', './ArefRuqaa-Regular.ttf', './manifest.webmanifest', './icon-192.png', './icon-512.png', './afaq-logo.jpg', './curriculum-cert-afaq.png?v=brand-20261221', './curriculum-cert-company.png?v=brand-20261221', './afaq-symbol.png', './advanced-schools-symbol.png', './game-school-branding.webp', './manifest.webmanifest?v=brand-20261221', './afaq-logo.jpg?v=brand-20261221', './icon-192.png?v=brand-20261221', './icon-512.png?v=brand-20261221', './icon-maskable-512.png?v=brand-20261221', './apple-touch-icon.png?v=brand-20261221'];
const SCOPE = self.registration.scope;
const STATIC_QUIZZES = new Map([
  [new URL('gifted.html', SCOPE).pathname, 'test'],
  [new URL('nafis.html', SCOPE).pathname, 'test'],
  [new URL('reading/', SCOPE).pathname, 'topic'],
]);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => Promise.allSettled(SHELL.map(path => cache.add(new Request(path, {cache: 'reload'})))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.delete('arabic-smart-v1').then(() => self.clients.claim()));
});

function offlinePage() {
  return new Response(`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تعذّر تحميل الصفحة | العربية بذكاء</title><body><h1>تعذّر تحميل الصفحة</h1><p>هذه الصفحة غير محفوظة على جهازك. تأكّد من اتصالك بالإنترنت ثم أعد تحميلها.</p><p><a href="${SCOPE}">العودة إلى العربية بذكاء</a></p></body></html>`, {
    status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

function pageKey(url) {
  const key = STATIC_QUIZZES.get(url.pathname);
  // The static quiz files are identical for every numbered test or topic.
  // Save one copy of each file while preserving the requested browser URL.
  if ((key && new RegExp(`^\\?${key}=[0-9]+$`).test(url.search)) ||
      (url.pathname === new URL(SCOPE).pathname && url.search === '?source=pwa')) {
    return `${url.origin}${url.pathname}`;
  }
  return url.href;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Range')) return;
  const url = new URL(request.url);
  const inScope = url.href.startsWith(SCOPE);
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!inScope && !font) return;
  const navigation = request.mode === 'navigate';
  const cacheKey = navigation ? pageKey(url) : request;

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (!response.redirected && (response.ok || (font && response.type === 'opaque'))) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then(cache => cache.put(cacheKey, copy)).catch(() => {}));
      }
      if (!navigation || response.status < 500) return response;
    } catch (_) { /* Use only a safe cached match when the network is down. */ }

    const cached = await caches.open(CACHE)
      .then(cache => cache.match(cacheKey))
      .catch(() => undefined);
    return cached || (navigation ? offlinePage() : Response.error());
  })());
});
