/// <reference lib="webworker" />
import { clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, createHandlerBoundToURL, matchPrecache, precacheAndRoute } from 'workbox-precaching';
import { createPartialResponse } from 'workbox-range-requests';
import { NavigationRoute, registerRoute } from 'workbox-routing';

declare let self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision: string | null }>;
};

// Une nouvelle version prend la main dès qu'elle est installée ; c'est la page qui choisit le moment de se recharger
// (game/appUpdate.ts), jamais au milieu d'un niveau.
void self.skipWaiting();
clientsClaim();

// La page peut demander de quelle version est ce service worker.
self.addEventListener('message', event => {
  if ((event.data as { type?: string } | undefined)?.type === 'GET_VERSION') {
    event.ports[0]?.postMessage({ version: __APP_VERSION__ });
  }
});

// Les musiques sont lues par une balise <audio>, qui demande le fichier par morceaux (en-tête Range) : on lui sert le
// morceau voulu depuis la copie gardée. Route posée avant celle du cache, qui renverrait le fichier entier.
registerRoute(
  ({ url, request }) => url.origin === self.location.origin && url.pathname.endsWith('.m4a') && request.headers.has('range'),
  async ({ url, request }) => {
    const cached = await matchPrecache(url.pathname);
    return cached ? createPartialResponse(request, cached) : fetch(request);
  },
);

// Tout le jeu (code, images, sons, musiques) est gardé sur l'appareil : il se joue sans réseau.
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

// Toute adresse du jeu ouvre la page gardée, sauf celles du serveur (sauvegarde, rappel, version), toujours demandées au réseau.
registerRoute(new NavigationRoute(createHandlerBoundToURL('index.html'), { denylist: [/^\/api\//] }));

// Rappel du jour envoyé par le serveur (server/) à l'heure choisie dans les réglages.
self.addEventListener('push', event => {
  let data: { title?: string; body?: string; tag?: string; url?: string } = {};
  try {
    data = (event.data?.json() as typeof data | undefined) ?? {};
  } catch {
    data = { body: event.data?.text() };
  }
  // `renotify` manque aux types de TypeScript, mais Chrome (Android) le comprend.
  const options: NotificationOptions & { renotify: boolean } = {
    body: data.body,
    lang: 'fr',
    tag: data.tag,
    renotify: !!data.tag,
    icon: '/pwa-192.png',
    // Pictogramme monochrome de la barre d'état (Android n'en garde que la transparence).
    badge: '/push-badge.png',
    data: { url: data.url || '/' },
  };
  event.waitUntil(self.registration.showNotification(data.title || 'Red Panda & the Lost Lanterns', options));
});

// Toucher la notification rouvre le jeu (ou ramène sa fenêtre au premier plan).
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = (event.notification.data as { url?: string } | undefined)?.url || '/';
  const url = new URL(target, self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if (new URL(client.url).origin === self.location.origin) {
        await client.focus();
        return;
      }
    }
    await self.clients.openWindow(url);
  })());
});
