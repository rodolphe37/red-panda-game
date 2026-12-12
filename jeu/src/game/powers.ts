// Objets à pouvoir (0.59.0, guide § 4.4) : six objets cachés dans les niveaux, deux par monde des trois premiers ; puis un
// par monde, posé sur le piédestal de la pièce secrète (`level/secretRoom.ts`, guide § 8.5). Ramassé, l'objet est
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
  sheet: 'power_jar' | 'power_kit' | 'power_room1' | 'power_room2';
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
  // Pièces secrètes (ST01, ST02 ; effets acceptés par le joueur le 12 décembre 2026, `prompts-apres-mondes.md`). Le niveau
  // de chacune est tiré au sort parmi les niveaux 1 à 4 de son monde (`level/secretRoom.ts`).
  { id: 'bell', name: 'Grelot de mousse', the: 'le grelot de mousse', world: 1, chapter: 1, level: 'w01-03', sheet: 'power_room1', frame: 0, frames: 5,
    effect: 'il tinte quand une luciole, un fragment ou l’entrée d’une pièce secrète est caché tout près',
    hint: 'Grelot de mousse : il tinte près d’un trésor caché' },
  { id: 'pocketprism', name: 'Prisme de poche', the: 'le prisme de poche', world: 2, chapter: 1, level: 'w02-03', sheet: 'power_room1', frame: 1, frames: 5,
    effect: 'l’onde de ta lanterne porte plus loin',
    hint: 'Prisme de poche : ta lanterne porte plus loin' },
  { id: 'spring', name: 'Ressort de laiton', the: 'le ressort de laiton', world: 3, chapter: 1, level: 'w03-03', sheet: 'power_room1', frame: 2, frames: 5,
    effect: 'tu rebondis plus haut sur les fleurs, les coquilles et les ennemis endormis',
    hint: 'Ressort de laiton : tu rebondis plus haut' },
  { id: 'vane', name: 'Girouette de nuage', the: 'la girouette de nuage', world: 4, chapter: 1, level: 'w04-01', sheet: 'power_room1', frame: 3, frames: 5,
    effect: 'les rafales te poussent moins fort',
    hint: 'Girouette de nuage : les rafales te poussent moins' },
  { id: 'pearl', name: 'Perle de lune', the: 'la perle de lune', world: 5, chapter: 1, level: 'w05-02', sheet: 'power_room1', frame: 4, frames: 5,
    effect: 'les dalles que ta lanterne allume restent visibles plus longtemps',
    hint: 'Perle de lune : les dalles restent allumées plus longtemps' },
  { id: 'hourglass', name: 'Sablier chantant', the: 'le sablier chantant', world: 6, chapter: 1, level: 'w06-04', sheet: 'power_room2', frame: 0, frames: 5,
    effect: 'le sable qui s’écoule te porte plus longtemps',
    hint: 'Sablier chantant : le sable te porte plus longtemps' },
  { id: 'mittens', name: 'Moufles de givre', the: 'les moufles de givre', world: 7, chapter: 1, level: 'w07-01', sheet: 'power_room2', frame: 1, frames: 5,
    effect: 'tu glisses moins sur la glace',
    hint: 'Moufles de givre : tu glisses moins sur la glace' },
  { id: 'conch', name: 'Conque-souffle', the: 'la conque-souffle', world: 8, chapter: 1, level: 'w08-01', sheet: 'power_room2', frame: 2, frames: 5,
    effect: 'ta bulle d’air dure plus longtemps',
    hint: 'Conque-souffle : ta bulle d’air dure plus longtemps' },
  { id: 'hammer', name: 'Marteau de braise', the: 'le marteau de braise', world: 9, chapter: 1, level: 'w09-02', sheet: 'power_room2', frame: 3, frames: 5,
    effect: 'en retombant d’un saut sur un bloc fissuré, tu le casses',
    hint: 'Marteau de braise : ton saut casse les blocs fissurés' },
  { id: 'star', name: 'Lanterne-étoile', the: 'la lanterne-étoile', world: 10, chapter: 1, level: 'w10-02', sheet: 'power_room2', frame: 4, frames: 5,
    effect: 'un lotus de plus dans chaque niveau',
    hint: 'Lanterne-étoile : un lotus de plus dans chaque niveau' },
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

/** Grelot : distance (u) d'un trésor caché à laquelle il tinte, et temps minimal entre deux tintements (s). */
export const BELL_NEAR = 150, BELL_GAP = 2.5;
/** Prisme de poche : rayon de l'onde de la lanterne multiplié. */
export const PRISM_REACH = 1.3;
/** Ressort : rebonds (fleurs, coquilles, ennemis endormis) multipliés. */
export const SPRING_BOOST = 1.1;
/** Girouette : poussée des rafales multipliée. */
export const VANE_PUSH = 0.55;
/** Perle, sablier, conque : durées multipliées (dalles lumineuses, sable qui s'écoule, bulle d'air). */
export const PEARL_TIME = 1.6, HOURGLASS_TIME = 1.8, CONCH_TIME = 1.5;
/** Moufles : prise sur la glace (1 = sol ordinaire ; sans moufles, 0,45 pour l'élan et 0,2 pour le freinage). */
export const MITTENS_GRIP = 0.75, MITTENS_BRAKE = 0.55;
/** Marteau : vitesse de chute (u/s) au-dessus de laquelle la réception casse un bloc fissuré. */
export const HAMMER_FALL = 300;

/** Pouvoirs que la simulation du panda lit à chaque pas (la scène les recopie depuis la sauvegarde). */
export type Perks = { feather: boolean; goggles: boolean; scarf: boolean; spring: boolean; mittens: boolean };

/** Recopie l'état des interrupteurs (`on`, `powerOn` de la sauvegarde) dans `perks`, sans créer d'objet : à chaque pas. */
export function syncPerks(perks: Perks, on: (id: PowerId) => boolean) {
  perks.feather = on('feather');
  perks.goggles = on('goggles');
  perks.scarf = on('scarf');
  perks.spring = on('spring');
  perks.mittens = on('mittens');
}

/** Lanterne-étoile : lotus en plus dans chaque niveau (`lotusPerLevel`, `save.ts`). */
export const STAR_LOTUS = 1;
