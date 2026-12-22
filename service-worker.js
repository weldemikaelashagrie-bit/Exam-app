// Bump for every deployment that changes the offline app shell or its assets.
const CACHE_VERSION = 'v10';
const CACHE_NAME = `exam-app-shell-${CACHE_VERSION}`;
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './vendor/pdfjs/offline-assets.json',
  './vendor/pdfjs/build/pdf.min.mjs',
  './vendor/pdfjs/build/pdf.worker.min.mjs'
];

const OPTIONAL_ASSET_LIST = './vendor/pdfjs/offline-assets.json';

async function isAllowedStaticAsset(requestUrl, scope) {
  const coreAssetUrls = new Set(CORE_ASSETS.map(path => new URL(path, scope).href));
  if (coreAssetUrls.has(requestUrl.href)) return true;

  const pdfRoot = new URL('./vendor/pdfjs/', scope);
  if (!requestUrl.pathname.startsWith(pdfRoot.pathname)) return false;
  const relativePath = requestUrl.pathname.slice(pdfRoot.pathname.length);
  if (!/^(cmaps|standard_fonts|wasm)\/[a-zA-Z0-9._-]+$/.test(relativePath)) return false;

  const cache = await caches.open(CACHE_NAME);
  const assetListResponse = await cache.match(new URL(OPTIONAL_ASSET_LIST, scope));
  if (!assetListResponse) return false;
  const assetPaths = await assetListResponse.json();
  return assetPaths.some(path => new URL(`./vendor/pdfjs/${path}`, scope).href === requestUrl.href);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const scope = self.registration.scope;
    await Promise.all(CORE_ASSETS.map(async path => {
      const url = new URL(path, scope);
      const response = await fetch(url, {cache: 'no-store'});
      if (!response.ok) throw new Error(`Essential app asset failed to load: ${url.pathname}`);
      await cache.put(url, response);
    }));

    try {
      const response = await fetch(new URL(OPTIONAL_ASSET_LIST, scope), {cache: 'no-store'});
      if (!response.ok) throw new Error(`PDF.js asset list request failed: ${response.status}`);
      const optionalPaths = await response.json();
      const optionalAssets = optionalPaths
        .filter(path => /^(cmaps|standard_fonts|wasm)\/[a-zA-Z0-9._-]+$/.test(path))
        .map(path => new URL(`./vendor/pdfjs/${path}`, scope));
      await Promise.allSettled(optionalAssets.map(async url => {
        const assetResponse = await fetch(url);
        if (assetResponse.ok) await cache.put(url, assetResponse);
      }));
    } catch (error) {
      console.warn('Some optional PDF.js offline resources could not be cached.', error);
    }

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('exam-app-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const scope = self.registration.scope;
  const requestUrl = new URL(request.url);
  if (request.method !== 'GET' || requestUrl.origin !== self.location.origin ||
      !request.url.startsWith(scope)) return;

  if (request.mode === 'navigate') {
    const appRoot = new URL('./', scope);
    const appIndex = new URL('./index.html', scope);
    if (requestUrl.pathname !== appRoot.pathname && requestUrl.pathname !== appIndex.pathname) return;

    event.respondWith((async () => {
      try {
        const response = await fetch(request, {cache: 'no-store'});
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(appIndex, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(appIndex)) || caches.match(appRoot);
      }
    })());
    return;
  }

  event.respondWith((async () => {
    if (!await isAllowedStaticAsset(requestUrl, scope)) return fetch(request);
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
