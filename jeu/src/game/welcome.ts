/**
 * Accueil des nouveaux joueurs (ui/WelcomeScreen.tsx), repris de Gemmora Blast : montré une seule fois sur cet appareil, à
 * qui n'a encore rien joué, après l'histoire (sur la carte du monde). L'étape en cours est retenue par son nom : un rechargement,
 * ou le jeu installé pendant l'accueil (Android, ordinateur : même mémoire que le navigateur), reprend là, même si la liste des
 * étapes a changé entre-temps (l'étape d'installation disparaît une fois le jeu installé).
 */
import { useSyncExternalStore } from 'react';
import type { SaveData } from './save';

const KEY = 'panda-aventurier.welcome';
const DONE = 'done';

function read(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

function write(value: string) {
  try { localStorage.setItem(KEY, value); } catch { /* stockage indisponible : l'accueil reviendrait au prochain lancement */ }
}

/** Seulement en développement : `?accueil` montre l'accueil à chaque chargement. */
const preview = import.meta.env.DEV && new URLSearchParams(location.search).has('accueil');

let open = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach(l => l());

/** À ouvrir au lancement : jamais vu jusqu'au bout, et rien de joué (un joueur qui a déjà une progression n'en a pas besoin). */
export function initWelcome(save: SaveData) {
  open = preview || (read() !== DONE && Object.keys(save.levels).length === 0);
}

export const useWelcomeOpen = () => useSyncExternalStore(l => { listeners.add(l); return () => { listeners.delete(l); }; }, () => open);

/** Rouvrir l'accueil depuis les réglages (« Revoir l'accueil »), au début. */
export function reopenWelcome() {
  write('start');
  open = true;
  notify();
}

/**
 * L'étape où reprendre : son nom, ou son numéro si elle a été retenue avant la 0.60.0 (0 au début, rien de retenu).
 */
export function readWelcomeStep(): string | number {
  const saved = read();
  if (!saved || saved === DONE) return 0;
  const step = Number(saved);
  return Number.isNaN(step) ? saved : Number.isInteger(step) && step > 0 ? step : 0;
}

export function saveWelcomeStep(step: string) {
  if (read() !== DONE) write(step);
}

export function finishWelcome() {
  write(DONE);
  open = false;
  notify();
}
