/**
 * Accueil des nouveaux joueurs (ui/WelcomeScreen.tsx), repris de Gemmora Blast : montré une seule fois sur cet appareil, à
 * qui n'a encore rien joué, après l'histoire (sur la carte du monde). L'étape en cours est retenue : un rechargement reprend là.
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
  write('0');
  open = true;
  notify();
}

/** L'étape où reprendre (0 au début). */
export function readWelcomeStep(): number {
  const step = Number(read());
  return Number.isInteger(step) && step > 0 ? step : 0;
}

export function saveWelcomeStep(step: number) {
  if (read() !== DONE) write(String(step));
}

export function finishWelcome() {
  write(DONE);
  open = false;
  notify();
}
