const base = new URL(self.registration.scope)
const prefix = 'english-fluency:' + base.pathname + ':'
const name = prefix + 'ec325cd6048127fd'
const assets = ["assets/index-CqymqvOO.js","assets/index-DeoNghSx.css","assets/phrases-Cdp7yqa9.js","assets/sentences-8jlcSrRJ.js","icon-192.png","icon-512.png","icon-maskable.png","index.html","manifest.webmanifest"]
const urls = new Set(assets.map(path => new URL(path, base).href))
const shell = new URL('index.html', base).href

self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll([...urls].map(url => new Request(url, { cache: 'reload' })))))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== name) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return
  const path = url.pathname.slice(base.pathname.length)
  const key = event.request.mode === 'navigate' && (path === '' || path === 'index.html') ? shell : url.href
  if (!urls.has(key)) return
  event.respondWith((async () => {
    const cache = await caches.open(name)
    return await cache.match(key) ?? fetch(event.request)
  })())
})
