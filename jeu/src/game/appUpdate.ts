import { hud } from './store';

/**
 * Service worker (src/sw.ts) : il garde tout le jeu sur l'appareil, pour jouer sans réseau, et apporte les mises à jour.
 * Enregistré seulement dans la version construite : en développement, il gênerait le rechargement à chaud.
 *
 * Mise à jour : le nouveau service worker prend la main dès qu'il est installé, mais la page qui tourne est encore
 * l'ancienne. Elle se recharge d'elle-même hors d'un niveau (accueil, histoire, carte), jamais en pleine partie.
 */
const RELOAD_KEY = 'panda-aventurier.update-reload';
/** Garde contre les boucles : pas deux rechargements de mise à jour dans ce délai. */
const RELOAD_GUARD_MS = 2 * 60_000;

function reloadedRecently(): boolean {
  try { return Date.now() - Number(sessionStorage.getItem(RELOAD_KEY) ?? 0) < RELOAD_GUARD_MS; } catch { return false; }
}

export function startAppUpdate() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker;
  // Première visite : le service worker qui arrive n'est pas une mise à jour, rien à recharger.
  const hadController = !!sw.controller;
  let pending = false;

  const reloadWhenSafe = () => {
    if (!pending || hud.get().screen === 'game' || reloadedRecently()) return;
    pending = false;
    try { sessionStorage.setItem(RELOAD_KEY, String(Date.now())); } catch { /* pas de stockage : on recharge quand même */ }
    window.location.reload();
  };

  sw.addEventListener('controllerchange', () => {
    if (!hadController) return;
    pending = true;
    reloadWhenSafe();
  });
  hud.subscribe(reloadWhenSafe);

  const register = async () => {
    try {
      const registration = await sw.register('/sw.js');
      // Jeu resté ouvert : on regarde s'il existe une nouvelle version quand le joueur y revient.
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void registration.update().catch(() => { /* hors ligne */ });
      });
    } catch { /* navigation privée, adresse non sûre : le jeu marche, mais pas sans réseau */ }
  };
  if (document.readyState === 'complete') void register();
  else window.addEventListener('load', () => void register(), { once: true });
}
