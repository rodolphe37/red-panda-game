// Objets à pouvoir (0.59.0, guide § 4.4) : six objets cachés dans les niveaux, deux par monde. Ramassé, l'objet est
// gardé aussitôt et son pouvoir s'allume ; l'inventaire (Réglages → Aventure, en tête de l'onglet) l'éteint ou le
// rallume. Aucun n'est nécessaire pour finir un niveau : le robot (`tools/robot/headless.mjs`) joue sans.
// Sauvegarde : `powers` dans la progression (`game/save.ts`). Effets : `player.ts` (plume, lunettes, foulard, voile) et
// `scenes/LevelScene.ts` (bocal, boussole, voile, ramassage).
// Ce fichier ne dépend que de types : les contrôles des niveaux (`scripts/check-levels.mjs`) le lisent hors du navigateur.
import type { PowerId } from './save';

export type { PowerId };

export type PowerEntry = {
  id: PowerId;
  name: string;
  /** Avec l'article, pour le message du ramassage : « Nouveau pouvoir : la plume des brises ». */
  the: string;
  world: number;
  chapter: 1 | 2;
  /** Niveau où il est caché. */
  level: string;
  /** Image : planche et numéro d'image (`shared/objects/…`, cellules 200 × 160). */
  sheet: 'power_jar' | 'power_kit';
  frame: number;
  frames: number;
  /** Effet, une phrase sans majuscule ni point final (l'inventaire l'écrit). */
  effect: string;
  /**
   * Explication montrée une seule fois en jeu, la première fois que le pouvoir agit (`LevelScene.powerHint`). Courte :
   * la bande des messages ne passe pas à la ligne (60 signes au plus, contrôlé par `scripts/check-levels.mjs`).
   */
  hint: string;
};

export const POWERS: readonly PowerEntry[] = [
  { id: 'jar', name: 'Bocal à lucioles', the: 'le bocal à lucioles', world: 1, chapter: 1, level: 'w01-04', sheet: 'power_jar', frame: 0, frames: 1,
    effect: 'les lucioles proches volent jusqu’à toi',
    hint: 'Bocal à lucioles : les lucioles proches volent vers toi' },
  { id: 'feather', name: 'Plume des brises', the: 'la plume des brises', world: 1, chapter: 2, level: 'w01-11', sheet: 'power_kit', frame: 0, frames: 5,
    effect: 'tu planes deux fois plus longtemps, et tu descends plus doucement',
    hint: 'Plume des brises : tu planes plus longtemps' },
  { id: 'compass', name: 'Boussole', the: 'la boussole', world: 2, chapter: 1, level: 'w02-06', sheet: 'power_kit', frame: 1, frames: 5,
    effect: 'une aiguille dorée montre le fragment de lanterne le plus proche',
    hint: 'Boussole : l’aiguille dorée montre un fragment proche' },
  { id: 'lotus', name: 'Lanterne-lotus', the: 'la lanterne-lotus', world: 2, chapter: 2, level: 'w02-15', sheet: 'power_kit', frame: 2, frames: 5,
    effect: 'un voile rose te protège d’un choc ; chaque balise le rallume',
    hint: 'Voile rose : il te protège d’un choc, une balise le rallume' },
  { id: 'goggles', name: 'Lunettes ailées', the: 'les lunettes ailées', world: 3, chapter: 1, level: 'w03-08', sheet: 'power_kit', frame: 3, frames: 5,
    effect: 'ta roulade va plus vite, et chaque appui sur Bas la relance plus fort',
    hint: 'Lunettes ailées : ta roulade va plus vite' },
  { id: 'scarf', name: 'Foulard des nuées', the: 'le foulard des nuées', world: 3, chapter: 2, level: 'w03-15', sheet: 'power_kit', frame: 4, frames: 5,
    effect: 'un second saut en l’air, une fois par saut',
    hint: 'Foulard des nuées : saute encore une fois en l’air' },
];

export const POWER = Object.fromEntries(POWERS.map(p => [p.id, p])) as Record<PowerId, PowerEntry>;

// Valeurs des effets (guide § 4.4 et § 5).
/** Bocal : rayon d'attraction des lucioles (u) et vitesse de leur vol vers le panda (u/s). */
export const JAR_RADIUS = 120, JAR_SPEED = 420;
/** Plume : durée du plané multipliée, vitesse de chute en plané multipliée. */
export const FEATHER_TIME = 2, FEATHER_FALL = 0.7;
/** Lunettes : vitesse max de la boule ajoutée, relance de la pompe ajoutée (u/s). */
export const GOGGLES_ROLL = 60, GOGGLES_PUMP = 40;
/** Foulard : impulsion du second saut (u/s), environ 1,2 tuile de plus. */
export const SCARF_JUMP = 420;

/** Pouvoirs que la simulation du panda lit à chaque pas (la scène les recopie depuis la sauvegarde). */
export type Perks = { feather: boolean; goggles: boolean; scarf: boolean };

/** Recopie l'état des interrupteurs (`on`, `powerOn` de la sauvegarde) dans `perks`, sans créer d'objet : à chaque pas. */
export function syncPerks(perks: Perks, on: (id: PowerId) => boolean) {
  perks.feather = on('feather');
  perks.goggles = on('goggles');
  perks.scarf = on('scarf');
}
