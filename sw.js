
const CACHE_NAME = "apakabar"
const ASSETS = [
    "/article",
    "/home",
    "/bookmark",
    "/discover",
    "/offline-mode",
    "/setting",
    "/style.css",
    "/index.html",
    "/main.js",
]

self.addEventListener("install", (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    )
})

self.addEventListener("fetch", (e) => {
    e.respondWith(
        fetch(e.request).catch(() =>
            caches.match(e.request).then(res =>
                res || caches.match("/offline-mode/game.html")
            )
        )
    )
})