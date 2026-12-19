// Modes de difficulté (0.88.0, cahier des charges du joueur, 15 décembre 2026, guide § 6.3).
//  - Facile : le mode assisté, tel qu'il était (sauts tolérants, plané long, gardiens lents, lotus illimités).
//  - Normal : le jeu tel qu'il est (2 lotus par niveau).
//  - Difficile : 1 lotus ; balises deux fois moins nombreuses ; à peu près deux fois plus d'ennemis par colonne, toutes les
//    espèces du monde dans chaque niveau (0.93.3, `level/foes.ts`), plus rapides ; les plus gros
//    retirent deux pétales ; gardiens à apaiser deux fois plus ; objets à pouvoir comptés ; parcours deux fois plus longs.
// Le mode se garde avec les réglages (`tuning.ts`) : Facile est `assisted`, Difficile est `hard`. Le coup de pouce
// (`assist.ts`) prête le mode assisté pour un niveau : il passe alors avant Difficile.
// Ce fichier ne dépend que de `tuning.ts` : les contrôles hors du navigateur (`scripts/check-levels.mjs`, le robot) le lisent.
import { assistedChoice, saveTuning, tuning } from './tuning';

export type Mode = 'easy' | 'normal' | 'hard';

export const MODES: readonly { id: Mode; name: string; text: string }[] = [
  { id: 'easy', name: 'Facile', text: 'Sauts plus tolérants, plané plus long, gardiens plus lents, roulade qui casse plus tôt ; et pas de limite de lotus : on repart toujours de la dernière balise.' },
  { id: 'normal', name: 'Normal', text: 'Le jeu tel qu’il est pensé : chaque niveau donne 2 lotus de 3 pétales ; le dernier perdu, le niveau recommence depuis le début.' },
  { id: 'hard', name: 'Difficile', text: 'Un seul lotus, des parcours deux fois plus longs, deux fois moins de balises, plus d’ennemis et plus rapides (les plus gros enlèvent deux pétales), des gardiens plus longs à apaiser, et chaque objet à pouvoir ne sert qu’un nombre de fois compté par niveau.' },
];

/** Mode en cours (le coup de pouce, qui allume le mode assisté pour un niveau, compte comme Facile). */
export function mode(): Mode { return tuning.assisted ? 'easy' : tuning.hard ? 'hard' : 'normal'; }
export const isHard = () => mode() === 'hard';
/** Mode choisi par le joueur (Réglages → Jeu), sans le coup de pouce : celui de la pastille de l'accueil. */
export function chosenMode(): Mode { return assistedChoice() ? 'easy' : tuning.hard ? 'hard' : 'normal'; }

/** Choix du joueur (Réglages → Jeu, ou proposition de fin de jeu) : gardé avec les réglages. Le coup de pouce en cours
 *  est oublié par l'appelant (`forgetTempAssist`, `assist.ts`). */
export function setMode(m: Mode) {
  tuning.assisted = m === 'easy';
  tuning.hard = m === 'hard';
  saveTuning();
}

/** Lotus par niveau, hors lanterne-étoile : Facile n'en compte pas (illimités). */
export const LIVES: Record<Mode, number> = { easy: 2, normal: 2, hard: 1 };

// Valeurs du mode Difficile.
/** Balises : deux fois moins nombreuses sur un parcours deux fois plus long (`level/hard.ts`), donc quatre fois plus
 *  d'écart entre deux (`checkpoints.ts`) : 5, car la balise gardée tombe souvent un peu au-delà de l'écart voulu. */
export const HARD_GAP = 5;
/** Ennemis : vitesse multipliée. */
export const HARD_SPEED = 1.3;
/** Gardiens : apaisements à donner, multipliés. */
export const HARD_SOOTHE = 2;
/** Objets à pouvoir : utilisations par niveau (un saut en l'air, un plané, une roulade, une bulle, un tintement…). */
export const POWER_USES = 10;
