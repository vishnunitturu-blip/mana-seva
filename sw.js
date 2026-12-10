
const CACHE = 'mana-seva-v5';

const ASSETS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './icons/icon-192.png',
    './icons/icon-512.png'
];

// Install service worker
self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE)
            .then(c => c.addAll(ASSETS))
    );
});

// Activate and remove old caches
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(k =>
                        k.startsWith('mana-seva-') &&
                        k !== CACHE
                    )
                    .map(k => caches.delete(k))
            )
        )
    );
});

// Network-first with offline fallback
self.addEventListener('fetch', e => {

    if (
        e.request.method !== 'GET' ||
        new URL(e.request.url).origin !== self.location.origin
    ) {
        return;
    }

    e.respondWith(
        fetch(e.request).catch(() =>
            caches.match(e.request).then(r =>
                r || (
                    e.request.mode === 'navigate'
                        ? caches.match('./index.html')
                        : Response.error()
                )
            )
        )
    );
});
