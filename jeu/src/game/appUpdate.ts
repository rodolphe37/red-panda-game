import { useSyncExternalStore } from 'react';

/**
 * Mises à jour du jeu, même logique que Gemmora Blast et Lumélia Tile.
 *
 * Le service worker (src/sw.ts) garde tout le jeu sur l'appareil, pour jouer sans réseau, et apporte les mises à jour. Il
 * n'est enregistré que dans la version construite : en développement, il gênerait le rechargement à chaud.
 *
 * Le navigateur cherche une nouvelle version au lancement ; on la cherche aussi quand le jeu revient au premier plan. Elle
 * s'installe en arrière-plan puis prend la main (skipWaiting dans sw.ts), mais la page n'est rechargée qu'à un moment sans
 * risque : jamais pendant un niveau (ui/UpdateBanner.tsx).
 */
export type UpdateState = 'idle' | 'installing' | 'ready';

/**
 * Les trois temps que le joueur voit, dans l'ordre :
 *  - `installing` : une nouvelle version est trouvée et s'installe ;
 *  - `restarting` : elle est installée, le jeu va redémarrer (hors d'un niveau) ;
 *  - `waiting` : elle est prête mais un niveau est en cours, qu'on n'interrompt pas.
 */
export type UpdatePhase = 'installing' | 'restarting' | 'waiting';

/** Durée minimale de « installing », pour que le déroulé se lise au lieu d'un éclair. */
export const MIN_INSTALL_MS = 1200;
/** Temps laissé à « installée, redémarrage… » avant de recharger. */
export const RESTART_MS = 900;

export function updatePhase(update: UpdateState, safe: boolean, sinceMs: number, minInstallMs = MIN_INSTALL_MS): UpdatePhase | null {
  if (update === 'idle') return null;
  if (update === 'installing' || sinceMs < minInstallMs) return 'installing';
  return safe ? 'restarting' : 'waiting';
}

// ── Garde contre les boucles ──

/** Rechargement dû à une mise à jour, noté pour l'onglet : on ne reboucle pas si la page reste en retard. */
const RELOAD_KEY = 'panda-aventurier.update-reload';
const RELOAD_GUARD_MS = 2 * 60_000;

function reloadGuardLeft(now = Date.now()): number {
  try {
    return Math.max(0, RELOAD_GUARD_MS - (now - Number(sessionStorage.getItem(RELOAD_KEY) ?? 0)));
  } catch {
    return 0;
  }
}

const reloadedForUpdateRecently = (now = Date.now()) => reloadGuardLeft(now) > 0;

function markReloadForUpdate(now = Date.now()) {
  try { sessionStorage.setItem(RELOAD_KEY, String(now)); } catch { /* pas de stockage : le rechargement a lieu quand même */ }
}

// ── État ──

let state: UpdateState = 'idle';
/** Numéro de la version trouvée, dès que son service worker l'a dit ; `null` avant. */
let found: string | null = null;
/** Moment où la mise à jour a commencé (sortie de « idle ») : le bandeau en tire la durée de son premier temps. */
let since: number | null = null;
let registration: ServiceWorkerRegistration | undefined;
let lastCheck = 0;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach(listener => listener());

let retry: ReturnType<typeof setTimeout> | undefined;

function set(next: UpdateState) {
  if (next === 'ready' && reloadedForUpdateRecently()) {
    // On vient déjà de recharger pour une mise à jour : pas deux fois de suite. Le bandeau s'efface et on regarde de
    // nouveau, une fois le délai passé, si la page est toujours en retard.
    if (state === 'installing') giveUp();
    retry ??= setTimeout(() => {
      retry = undefined;
      checkRunningVersion();
    }, reloadGuardLeft() + 1000);
    return;
  }
  if (state === next || (state === 'ready' && next !== 'ready')) return;
  state = next;
  since ??= Date.now();
  notify();
  // Prête sans qu'on sache laquelle : le service worker qui contrôle la page le dit.
  const controller = navigator.serviceWorker?.controller;
  if (next === 'ready' && !found && controller) askVersion(controller);
}

/** La mise à jour n'a pas abouti : plus rien à montrer. */
function giveUp() {
  state = 'idle';
  found = null;
  since = null;
  notify();
}

/** Un service worker encore en train de s'installer peut tarder à répondre sur un téléphone modeste. */
const ASK_MS = 10_000;

/** Demande à un service worker de quelle version il est. Si elle diffère de celle de la page, on la retient puis `onOther`. */
function askVersion(worker: ServiceWorker, onOther?: () => void) {
  const channel = new MessageChannel();
  const timer = setTimeout(() => channel.port1.close(), ASK_MS);
  channel.port1.onmessage = (event: MessageEvent<{ version?: string }>) => {
    clearTimeout(timer);
    channel.port1.close();
    const version = event.data?.version;
    if (!version || version === __APP_VERSION__) return;
    if (found !== version) {
      found = version;
      notify();
    }
    onOther?.();
  };
  worker.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
}

/**
 * Peut-on recharger la page maintenant ? Faux pendant un niveau : le bandeau le donne (`setReloadSafe`). Un rechargement
 * retenu pendant un niveau a lieu au retour sur la carte.
 */
let reloadSafe = true;
let heldReload: (() => void) | null = null;

export function setReloadSafe(safe: boolean) {
  reloadSafe = safe;
  if (!safe || !heldReload) return;
  const run = heldReload;
  heldReload = null;
  run();
}

/**
 * Une installation qui ne finit jamais : au bout de 30 secondes, on regarde où elle en est. Installée ou perdue, on suit ;
 * toujours en cours, on retire l'ancien service worker (la progression n'est pas touchée) et on recharge : la page vient
 * alors du réseau, donc à jour. Jamais pendant un niveau.
 */
const STUCK_MS = 30_000;
function healStuckInstall(worker: ServiceWorker) {
  const check = () => {
    if (state !== 'installing') return;
    if (worker.state === 'activated') return set('ready');
    if (worker.state === 'redundant') return giveUp();
    if (reloadedForUpdateRecently()) return;
    if (!reloadSafe) {
      heldReload = check;
      return;
    }
    markReloadForUpdate();
    const reload = () => window.location.reload();
    if (registration) registration.unregister().then(reload, reload);
    else reload();
  };
  window.setTimeout(check, STUCK_MS);
}

/** Suit l'installation d'une nouvelle version (pas la toute première, qui n'est pas une mise à jour). */
function watch(worker: ServiceWorker | null) {
  if (!worker || !navigator.serviceWorker.controller) return;
  set('installing');
  askVersion(worker);
  healStuckInstall(worker);
  worker.addEventListener('statechange', () => {
    // La nouvelle version est active : la page, elle, tourne encore avec l'ancienne.
    if (worker.state === 'activated') set('ready');
    if (worker.state === 'redundant' && state === 'installing') giveUp();
  });
}

/** Le service worker qui contrôle la page est-il d'une autre version qu'elle ? Alors la nouvelle est prête. */
function checkRunningVersion() {
  const controller = navigator.serviceWorker?.controller;
  if (controller) askVersion(controller, () => set('ready'));
}

/** Au plus une vérification par minute, et seulement avec du réseau. */
export function checkForUpdate() {
  if (!registration || !navigator.onLine || Date.now() - lastCheck < 60_000) return;
  lastCheck = Date.now();
  registration.update().catch(() => undefined);
}

export function startAppUpdate() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker;
  // Une nouvelle version vient de prendre la main alors que la page tourne depuis un moment.
  const hadController = !!sw.controller;
  sw.addEventListener('controllerchange', () => { if (hadController) set('ready'); });

  const register = async () => {
    try {
      const reg = await sw.register('/sw.js');
      registration = reg;
      watch(reg.installing);
      reg.addEventListener('updatefound', () => watch(reg.installing));
      checkForUpdate();
      checkRunningVersion();
    } catch { /* navigation privée, adresse non sûre : le jeu marche, mais pas sans réseau */ }
  };
  if (document.readyState === 'complete') void register();
  else window.addEventListener('load', () => void register(), { once: true });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkForUpdate();
      checkRunningVersion();
    }
  });
}

/** Seulement en développement : `?maj=installing` ou `?maj=ready` montre le bandeau sans vraie mise à jour. */
const preview: UpdateState | null = import.meta.env.DEV
  ? ((['installing', 'ready'] as const).find(s => new URLSearchParams(location.search).get('maj') === s) ?? null)
  : null;

export function applyUpdate() {
  // L'aperçu de développement ne recharge pas (la page rouvrirait sur le même aperçu, en boucle).
  if (preview) return;
  markReloadForUpdate();
  window.location.reload();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};

export function useAppUpdate(): UpdateState {
  const real = useSyncExternalStore(subscribe, () => state);
  return preview ?? real;
}

const previewSince = Date.now();
/** Moment où la mise à jour a commencé ; `null` sans mise à jour en cours. */
export function useUpdateStartedAt(): number | null {
  const real = useSyncExternalStore(subscribe, () => since);
  return preview ? previewSince : real;
}

/** La version trouvée, à afficher dans le déroulé ; `null` tant qu'on ne la connaît pas. */
export function useFoundVersion(): string | null {
  const real = useSyncExternalStore(subscribe, () => found);
  // Aperçu de développement : `?maj=installing&version=9.9.9`.
  return preview ? (new URLSearchParams(location.search).get('version') ?? __APP_VERSION__) : real;
}

// ── Dernière version publiée ──

/** `a` est-elle plus récente que `b` ? (numéros « majeur.mineur.correctif ») */
export function isNewer(a: string, b: string): boolean {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d > 0;
  }
  return false;
}

/** Seulement en développement : `?derniere=9.9.9` fait croire que le serveur publie cette version. */
const latestPreview = import.meta.env.DEV ? new URLSearchParams(location.search).get('derniere') : null;

/**
 * Version publiée sur le serveur, toujours lue sur le réseau (`/api/health`, jamais gardée en cache) : le serveur et le jeu
 * sont construits ensemble, avec le même numéro. `null` sans réseau ou sans réponse.
 */
export async function fetchLatestVersion(): Promise<string | null> {
  if (latestPreview) return latestPreview;
  try {
    const response = await fetch('/api/health', { cache: 'no-store' });
    if (!response.ok || !(response.headers.get('content-type') ?? '').includes('json')) return null;
    const { version } = (await response.json()) as { version?: unknown };
    return typeof version === 'string' ? version : null;
  } catch {
    return null;
  }
}

/**
 * Mise à jour demandée par le joueur (Réglages → À propos), quand la mise à jour automatique n'a pas abouti : on retire le
 * service worker et les fichiers du jeu gardés sur l'appareil, puis on recharge, ce qui reprend tout sur le réseau, à jour.
 * La progression (dans le stockage local du navigateur) n'est pas touchée. Le service worker se réinstalle tout seul.
 */
export async function forceUpdate(): Promise<void> {
  if (latestPreview) return;
  try {
    const registrations = (await navigator.serviceWorker?.getRegistrations()) ?? [];
    await Promise.all(registrations.map(reg => reg.unregister()));
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.map(name => caches.delete(name)));
    }
  } catch { /* rien à retirer, ou pas le droit : le rechargement a lieu quand même */ }
  markReloadForUpdate();
  window.location.reload();
}
