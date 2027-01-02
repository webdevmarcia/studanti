const CACHE_NAME = 'studanti-v2'
const APP_PAGE = '/'
const APP_SHELL = ['/manifest.webmanifest', '/studanti.svg']

// Guarda a página e os ficheiros que ela pede, para a aplicação abrir sem internet logo após a primeira visita.
async function savePage(response) {
  const cache = await caches.open(CACHE_NAME)
  const html = await response.clone().text()
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1])
  const missing = []
  for (const asset of assets) {
    if (!(await cache.match(asset, { ignoreVary: true }))) missing.push(asset)
  }
  // Primeiro os ficheiros: a página nova só substitui a antiga quando já tem tudo o que precisa.
  await cache.addAll(missing)
  await cache.put(APP_PAGE, response)
  await saveFonts(cache, assets).catch(() => {})
}

// As fontes só são conhecidas depois de ler o CSS. Se falharem, a aplicação abre na mesma.
async function saveFonts(cache, assets) {
  for (const asset of assets.filter((name) => name.endsWith('.css'))) {
    const css = await (await cache.match(asset, { ignoreVary: true })).text()
    for (const [, font] of css.matchAll(/url\(["']?(\/assets\/[^"')]+\.woff2)/g)) {
      if (!(await cache.match(font, { ignoreVary: true }))) await cache.add(font)
    }
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME)
    await cache.addAll(APP_SHELL)
    const page = await fetch(APP_PAGE, { cache: 'no-cache' })
    if (!page.ok) throw new Error('Não foi possível guardar a página inicial.')
    await savePage(page)
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((key) => key.startsWith('studanti-') && key !== CACHE_NAME).map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request)
        if (response.ok && url.pathname === APP_PAGE) event.waitUntil(savePage(response.clone()).catch(() => {}))
        return response
      } catch {
        // O resultado de um exercício abre dentro da aplicação: sem internet, não pode mostrar a página inicial.
        if (request.destination === 'iframe') return Response.error()
        return (await caches.match(APP_PAGE, { ignoreVary: true })) || Response.error()
      }
    })())
    return
  }

  event.respondWith((async () => {
    // O mesmo ficheiro serve para qualquer pedido, mesmo que o alojamento envie "Vary: Origin".
    const cached = await caches.match(request, { ignoreVary: true })
    if (cached) return cached
    const response = await fetch(request)
    // Alguns alojamentos respondem com a página inicial quando falta um ficheiro: isso não se guarda.
    const isPage = response.headers.get('content-type')?.includes('text/html')
    if (response.ok && !isPage) {
      const copy = response.clone()
      event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {}))
    }
    return response
  })())
})
