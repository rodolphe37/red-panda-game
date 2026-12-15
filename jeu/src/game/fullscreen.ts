import { useSyncExternalStore } from 'react';
import { isTouch } from './platform';

/**
 * Plein écran demandé par le jeu (bouton de l'accueil, case des réglages, et tout seul au toucher de « Jouer » sur un
 * téléphone). Le bouton reste proposé tant que la page ne couvre pas tout l'écran, et cela se mesure : un jeu installé
 * peut s'ouvrir sous une barre d'état (Android couché, mode « standalone »), on ne se fie donc pas à la façon dont il a
 * été lancé. Safari sur iPhone ne permet pas le plein écran pour une page : là, il faut installer le jeu.
 */
type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void };
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type LockableOrientation = ScreenOrientation & { lock?: (orientation: 'landscape') => Promise<void> };

const doc = document as FsDocument;
const root = document.documentElement as FsElement;

const supported = typeof (root.requestFullscreen ?? root.webkitRequestFullscreen) === 'function';

export const isFullscreen = () => !!(doc.fullscreenElement ?? doc.webkitFullscreenElement);

/**
 * La page occupe-t-elle déjà tout l'écran (jeu installé ouvert en plein écran, F11) ? Grand côté contre grand côté :
 * selon le navigateur, `screen` suit ou non l'orientation de l'appareil.
 */
export function coversScreen() {
  const long = (a: number, b: number) => Math.max(a, b);
  const short = (a: number, b: number) => Math.min(a, b);
  return (
    long(window.innerWidth, window.innerHeight) >= long(window.screen.width, window.screen.height) - 2 &&
    short(window.innerWidth, window.innerHeight) >= short(window.screen.width, window.screen.height) - 2
  );
}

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

/**
 * Le navigateur sait-il coucher l'écran lui-même (Android : plein écran puis verrou en paysage) ? Utile quand l'écran ne
 * tourne pas quand on couche le téléphone : rotation automatique coupée, jeu ouvert dans un onglet et pas installé (le
 * jeu installé, lui, s'ouvre en paysage grâce au manifeste). Safari sur iPhone ne le permet pas.
 */
export const canForceLandscape = () =>
  supported && typeof (window.screen.orientation as LockableOrientation | undefined)?.lock === 'function';

/** Au toucher du bouton « Mettre en paysage » du panneau « Tourne ton téléphone ». */
export async function forceLandscape() {
  try {
    if (!isFullscreen()) {
      if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' });
      else await root.webkitRequestFullscreen?.();
    }
    await (window.screen.orientation as LockableOrientation | undefined)?.lock?.('landscape');
  } catch { /* refusé : le panneau le voit, l'écran reste debout */ }
}

/** Au toucher de « Jouer » sur un téléphone ou une tablette : le jeu prend tout l'écran, s'il ne l'a pas déjà. */
export function fullscreenForPlay() {
  if (isTouch() && !coversScreen()) void enterFullscreen();
}

const EVENTS = ['fullscreenchange', 'webkitfullscreenchange'] as const;
const subscribe = (listener: () => void) => {
  for (const name of EVENTS) document.addEventListener(name, listener);
  window.addEventListener('resize', listener);
  window.screen.orientation?.addEventListener?.('change', listener);
  return () => {
    for (const name of EVENTS) document.removeEventListener(name, listener);
    window.removeEventListener('resize', listener);
    window.screen.orientation?.removeEventListener?.('change', listener);
  };
};

/** Deux drapeaux dans un nombre (valeur stable pour React) : 1 = en plein écran, 2 = le bouton a un sens. */
const snapshot = () => {
  const on = isFullscreen();
  return (on ? 1 : 0) | (supported && (on || !coversScreen()) ? 2 : 0);
};

/** `can` : le bouton a un sens ici ; `on` : le jeu est en plein écran (à la demande du jeu). */
export function useFullscreen() {
  const state = useSyncExternalStore(subscribe, snapshot);
  return { can: (state & 2) !== 0, on: (state & 1) !== 0 };
}
