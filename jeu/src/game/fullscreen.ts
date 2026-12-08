import { useSyncExternalStore } from 'react';
import { isTouch, launchedInstalled } from './platform';

/**
 * Plein écran demandé par le jeu (bouton de l'accueil, case des réglages, et tout seul au toucher de « Jouer » sur un
 * téléphone). Inutile quand le jeu est installé : il s'ouvre déjà en plein écran. Safari sur iPhone ne le permet pas pour
 * une page : là, il faut installer le jeu.
 */
type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void };
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type LockableOrientation = ScreenOrientation & { lock?: (orientation: 'landscape') => Promise<void> };

const doc = document as FsDocument;
const root = document.documentElement as FsElement;

const supported = !launchedInstalled && typeof (root.requestFullscreen ?? root.webkitRequestFullscreen) === 'function';

export const isFullscreen = () => !!(doc.fullscreenElement ?? doc.webkitFullscreenElement);

export async function enterFullscreen() {
  if (!supported || isFullscreen()) return;
  try {
    if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' });
    else await root.webkitRequestFullscreen?.();
    // Le jeu se joue en paysage : sur Android, le plein écran permet de bloquer l'orientation.
    await (window.screen.orientation as LockableOrientation | undefined)?.lock?.('landscape');
  } catch { /* refusé par le navigateur ou par le joueur : on reste dans la page */ }
}

export async function exitFullscreen() {
  if (!isFullscreen()) return;
  try {
    if (doc.exitFullscreen) await doc.exitFullscreen();
    else await doc.webkitExitFullscreen?.();
  } catch { /* déjà sorti */ }
}

export const toggleFullscreen = () => (isFullscreen() ? exitFullscreen() : enterFullscreen());

/** Au toucher de « Jouer » sur un téléphone ou une tablette : le jeu prend tout l'écran. */
export function fullscreenForPlay() {
  if (isTouch()) void enterFullscreen();
}

const subscribe = (listener: () => void) => {
  document.addEventListener('fullscreenchange', listener);
  document.addEventListener('webkitfullscreenchange', listener);
  return () => {
    document.removeEventListener('fullscreenchange', listener);
    document.removeEventListener('webkitfullscreenchange', listener);
  };
};

/** `can` : le bouton a un sens ici ; `on` : le jeu est en plein écran. */
export function useFullscreen() {
  const on = useSyncExternalStore(subscribe, isFullscreen);
  return { can: supported, on };
}
