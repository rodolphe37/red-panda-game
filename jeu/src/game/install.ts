import { useSyncExternalStore } from 'react';
import { isIosSafari, launchedInstalled } from './platform';

/**
 * Installation du jeu sur l'écran d'accueil (même logique que Gemmora Blast et Lumélia Tile) :
 *  - Chrome, Edge… (Android, ordinateur) : le navigateur envoie `beforeinstallprompt`, qu'on garde pour ouvrir sa fenêtre
 *    d'installation au toucher du bouton ;
 *  - Safari sur iPhone et iPad : pas d'événement, on explique « Partager → Sur l'écran d'accueil » ;
 *  - rien à proposer une fois le jeu installé.
 * Le navigateur n'envoie l'événement que sur une adresse sûre (https ou localhost) : pas sur l'adresse du Wi-Fi de `dev:tel`.
 */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'panda-aventurier.install-dismissed';

/** Seulement en développement : `?installer=android` ou `?installer=ios` montre la fenêtre sans vraie installation. */
const preview: 'android' | 'ios' | null = import.meta.env.DEV
  ? ((['android', 'ios'] as const).find(kind => new URLSearchParams(window.location.search).get('installer') === kind) ?? null)
  : null;

function readDismissed(): boolean {
  try { return localStorage.getItem(DISMISS_KEY) === '1'; } catch { return false; }
}

let deferredEvent: BeforeInstallPromptEvent | null = null;
let installed = !preview && launchedInstalled;
let dismissed = !preview && readDismissed();

interface Snapshot {
  /** Le navigateur a une fenêtre d'installation à ouvrir. */
  native: boolean;
  installed: boolean;
  dismissed: boolean;
}

const read = (): Snapshot => ({ native: preview ? preview === 'android' : deferredEvent !== null, installed, dismissed });

let snapshot = read();
const listeners = new Set<() => void>();
function changed() {
  snapshot = read();
  listeners.forEach(listener => listener());
}

// Capté dès le chargement du module : Chrome peut l'envoyer avant que React soit monté.
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredEvent = event as BeforeInstallPromptEvent;
  changed();
});

window.addEventListener('appinstalled', () => {
  deferredEvent = null;
  installed = true;
  changed();
});

/** Ouvre la fenêtre d'installation du navigateur. Vrai si la personne a accepté. */
async function promptInstall(): Promise<boolean> {
  const event = deferredEvent;
  if (!event) return false;
  await event.prompt();
  const { outcome } = await event.userChoice;
  // L'événement ne sert qu'une fois ; le navigateur en renvoie un si on a refusé.
  deferredEvent = null;
  changed();
  return outcome === 'accepted';
}

/** « Plus tard » : on ne repropose plus tout seul (la ligne des réglages reste là). */
function dismiss() {
  dismissed = true;
  changed();
  if (preview) return;
  try { localStorage.setItem(DISMISS_KEY, '1'); } catch { /* stockage indisponible : la fenêtre reviendra au prochain lancement */ }
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};

export function usePwaInstall() {
  const state = useSyncExternalStore(subscribe, () => snapshot);
  const iosSafari = preview ? preview === 'ios' : isIosSafari();
  return {
    installed: state.installed,
    /** Bouton d'installation du navigateur disponible (même après « Plus tard »). */
    nativeAvailable: state.native && !state.installed,
    /** Safari sur iPhone ou iPad, pas encore installé : installation à la main. */
    iosManual: iosSafari && !state.installed,
    /** Faut-il proposer l'installation de soi-même ? */
    shouldInvite: (state.native || iosSafari) && !state.installed && !state.dismissed,
    promptInstall,
    dismiss,
  };
}
