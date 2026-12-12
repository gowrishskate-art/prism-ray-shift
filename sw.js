const CACHE_NAME = 'spectrum-slice-v103';
const ASSETS = ['./', './index.html', './manifest.json'];

// Install — cache all assets
self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
    );
});

// Activate — clean old caches
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

// Fetch — try network first, fall back to cache (works offline)
self.addEventListener('fetch', e => {
    var fresh = (e.request.mode === 'navigate') ? { cache: 'no-store' } : { cache: 'no-cache' };
    e.respondWith(
        fetch(e.request, fresh).catch(() => caches.match(e.request).then(r => r || caches.match('./')))
    );
});
