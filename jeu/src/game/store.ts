// État partagé entre la scène Phaser et l'interface React (carte, HUD, résultats, réglages).
import { useSyncExternalStore } from 'react';
import { tuning } from './tuning';

export type Results = {
  levelId: string; levelName: string;
  time: number; fireflies: number; firefliesTotal: number; fragments: number; hurts: number;
  /** Niveau de gardien : pas de fragments, la troisième distinction change. */
  guardian: boolean;
  /** Niveau suivant débloqué, s'il existe. */
  next: string | null;
  /** Entraînement : rien n'est enregistré, l'écran de fin le dit. */
  training?: boolean;
  /** Le mode assisté accordé pour ce niveau (coup de pouce) vient de repasser en normal. */
  assistEnded?: boolean;
  /** Ce niveau achève toute l'aventure, pour la première fois : l'écran de fin mène à la scène de fin (`ui/finale`). */
  finale?: boolean;
};

export type HudState = {
  loading: number; // 0 → 1
  ready: boolean;
  /** Écran affiché : l'accueil, l'introduction, la carte du monde ou un niveau. */
  screen: 'home' | 'intro' | 'map' | 'game' | 'finale';
  /** Panneau des réglages (son, crédits) ouvert par-dessus l'écran. */
  settings: boolean;
  levelId: string;
  levelName: string;
  /** Carte d'entrée d'un niveau : affichée à chaque entrée depuis la carte ou « Niveau suivant », le temps que ses images
   *  arrivent et que le niveau se construise (et toujours au premier passage dans un monde ou chez un gardien). */
  packLoading: boolean;
  /** Part déjà prête (0 à 1), pendant `packLoading` : images du lieu, puis construction du niveau. */
  packProgress: number;
  /** Des images du lieu se téléchargent (premier passage) : la carte d'entrée le dit. */
  packFetch: boolean;
  /** Étapes du chargement du niveau, dans l'ordre (le texte sous la barre) ; chacune a sa part égale de la barre. */
  entrySteps: string[];
  /** Heure d'ouverture de l'écran de chargement d'un niveau (première ouverture), ou 0 : la barre ne va pas plus vite
   *  qu'elle ne remplirait en ENTRY_MIN. */
  entryAt: number;
  /** Niveau en cours affiché sur toute la largeur de l'écran (tout sauf l'arène du gardien). */
  wide: boolean;
  vigour: number;
  /** Lotus restants et lotus du niveau ; `lotusMax` à 0 en mode assisté (retour à la balise sans limite). */
  lotus: number;
  lotusMax: number;
  /** Message bref au début d'un niveau (« plus de lotus, le niveau recommence »). */
  notice: string | null;
  /** La manette est la dernière chose touchée (`game/gamepad.ts`) : les consignes nomment ses boutons. */
  gamepad: boolean;
  /** Nom de la manette branchée, ou `null`. */
  padName: string | null;
  /** Le guide illustré de la manette est ouvert (première manette branchée). */
  padGuide: boolean;
  /** Le joueur bloque sur ce niveau : le jeu, en pause, propose le mode assisté pour ce niveau. */
  assistOffer: boolean;
  fireflies: number;
  firefliesTotal: number;
  fragments: boolean[];
  lanternReady: number; // 0 → 1
  /** Planés restants et planés du niveau ; `glidesMax` à 0 quand le plané est illimité. */
  glides: number;
  glidesMax: number;
  /** Action proposée près d'un objet : « Ouvrir », « Actionner ». */
  prompt: string | null;
  /** Touche de cette action : F pour interagir, E pour la lanterne. */
  promptKey: 'F' | 'E' | 'Espace' | '→' | '↓' | null;
  /** Entraînement : le bouton tactile que la main montre. */
  tutoKey: 'right' | 'jump' | 'down' | 'lantern' | 'interact' | null;
  /** Gardien : relais rallumés. */
  boss: { name: string; lit: number; total: number } | null;
  paused: boolean;
  results: Results | null;
  /** Change à chaque écriture de la sauvegarde, pour rafraîchir la carte. */
  saveTick: number;
  debug: string;
};

let state: HudState = {
  loading: 0, ready: false, screen: 'home', settings: false, levelId: 'w01-01', levelName: '', packLoading: false, packProgress: 0, packFetch: false, entrySteps: [], entryAt: 0, wide: false,
  vigour: 3, lotus: tuning.lives, lotusMax: 0, notice: null, gamepad: false, padName: null, padGuide: false, assistOffer: false, fireflies: 0, firefliesTotal: 0, fragments: [false, false, false],
  lanternReady: 1, glides: 0, glidesMax: 0, prompt: null, promptKey: 'F', tutoKey: null, boss: null, paused: false, results: null, saveTick: 0, debug: '',
};
const listeners = new Set<() => void>();

export const hud = {
  get: () => state,
  set(patch: Partial<HudState>) {
    const cur = state as Record<string, unknown>;
    const p = patch as Record<string, unknown>;
    if (!Object.keys(p).some(k => p[k] !== cur[k])) return;
    state = { ...state, ...patch };
    listeners.forEach(l => l());
  },
  subscribe(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; },
};

export function useHud<T>(select: (s: HudState) => T): T {
  return useSyncExternalStore(hud.subscribe, () => select(hud.get()));
}

/**
 * Commandes envoyées par l'interface au jeu.
 * `start` lance le niveau `hud.levelId` ; `next` lance le niveau suivant des résultats ; `map` revient à la carte ;
 * `finale` quitte le niveau pour la scène de fin.
 */
export type Command = 'restart' | 'resume' | 'pause' | 'respawn' | 'start' | 'next' | 'map' | 'finale' | 'assist-yes' | 'assist-no';
const commandListeners = new Set<(c: Command) => void>();
export const commands = {
  send: (c: Command) => [...commandListeners].forEach(l => l(c)),
  on: (l: (c: Command) => void) => { commandListeners.add(l); return () => { commandListeners.delete(l); }; },
};

// En développement : si ce module est rechargé à chaud, son état repart de zéro alors que le jeu Phaser continue
// d'écrire dans l'ancien (écran de chargement figé). On recharge donc la page entière.
if (import.meta.hot) import.meta.hot.accept(() => location.reload());

/** Durée minimale de l'écran de chargement d'un niveau à sa première ouverture, le temps de lire chaque étape. */
export const ENTRY_MIN = 2400;
