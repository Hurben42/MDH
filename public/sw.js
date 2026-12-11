/**
 * Service worker : le jeu reste jouable sans connexion, et ne retélécharge pas ce qu'il a déjà.
 *
 *  - Page (index.html) : le réseau d'abord, pour recevoir les mises à jour ; la copie gardée sert hors ligne.
 *  - Fichiers du jeu (/assets/…) : leur nom porte une empreinte, ils ne changent jamais. La copie gardée d'abord,
 *    le réseau la première fois. Un joueur hors ligne retrouve donc tout ce qu'il a déjà vu : menus, arènes jouées.
 *  - À l'installation : la page, le code et les styles (le reste vient au fil des parties, pas 129 Mo d'un coup).
 *
 * Changer VERSION vide les anciennes copies à la mise à jour suivante (utile seulement si ce fichier change).
 */
const VERSION = 'mdh-v1';
const SHELL = `${VERSION}-page`;
const ASSETS = `${VERSION}-assets`;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    const res = await fetch('/', { cache: 'no-cache' });
    await cache.put('/', res.clone());
    // Code et styles de la page : repérés dans le HTML.
    const html = await res.text();
    const files = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g)].map((m) => m[1]);
    if (files.length) await (await caches.open(ASSETS)).addAll(files);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (!key.startsWith(VERSION)) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok) (await caches.open(SHELL)).put('/', res.clone());
        return res;
      } catch {
        return (await caches.match('/')) ?? Response.error();
      }
    })());
    return;
  }

  // Les musiques se lisent par morceaux (requêtes « Range ») : on les laisse au navigateur.
  if (url.pathname.startsWith('/assets/') && !req.headers.has('range')) {
    event.respondWith((async () => {
      const cache = await caches.open(ASSETS);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.status === 200) cache.put(req, res.clone());
      return res;
    })());
  }
});
