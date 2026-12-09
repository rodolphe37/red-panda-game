// Contrat de niveau simplifié (guide § 10.6). Les collisions viennent des données, jamais du dessin.

export const TILE = 48;

/** Codes de collision de la grille. */
export const EMPTY = 0;
export const SOLID = 1;
/** Bloc fissuré : cassé par une roulade assez rapide. */
export const BREAKABLE = 7;
/** Passage secret : s'effrite sous l'impulsion de la lanterne. */
export const SECRET = 8;
/** Porte fermée : mur tant que son levier n'est pas actionné. */
export const DOOR = 9;

export type PlatformStyle = 'plank' | 'none';
/** Plateforme traversable. `off` : provisoirement absente (fragile tombée, lumineuse éteinte). */
export type Platform = { x: number; y: number; w: number; style?: PlatformStyle; off?: boolean };

export type EntityType =
  | 'firefly' | 'gold' | 'fragment' | 'checkpoint' | 'flower' | 'roncebulle' | 'exit'
  | 'branchotin' | 'chest' | 'mover' | 'fragile' | 'lumi' | 'lever' | 'door'
  | 'sign' | 'hint' | 'decor' | 'animal' | 'water' | 'relay'
  | 'eclatillon' | 'snail' | 'slab' | 'seal' | 'spikes' | 'vine' | 'wind' | 'crate' | 'prism' | 'bridge' | 'crusher' | 'cog';

export type EntityDef = {
  id: string;
  type: EntityType;
  /** Collectibles : centre. Objets posés : milieu de la base. Plateformes : milieu du dessus. Eau : coin haut-gauche. */
  x: number;
  y: number;
  /** Caisse : milieu de la base, une tuile de côté ; on la pousse en avançant contre elle. */
  /** Ennemis : limites de patrouille. */
  minX?: number;
  maxX?: number;
  /** Fragment : numéro 0 à 2. */
  index?: number;
  /** Eau, plateformes : taille en unités. Liane : `y` est le haut de la branche, `h` sa longueur.
   * Courant ascendant : `x` milieu, `y` bas de la colonne, `w` largeur, `h` hauteur. */
  w?: number;
  h?: number;
  /** Plateforme mobile : déplacement total et durée d'un aller-retour (s). */
  dx?: number;
  dy?: number;
  period?: number;
  /** Plateforme mobile : 0 petite, 1 moyenne, 2 grande, 3 suspendue à des cordes, 4 nacelle. `h` (3 et 4) : poulie
   * ou câble `h` u au-dessus du départ ; `phase` (0 à 1) : avance dans l'aller-retour au départ. */
  kind?: number;
  /** Décor, panneau, indice, animal : planche et image. */
  sheet?: string;
  frame?: number;
  scale?: number;
  flip?: boolean;
  /** Décor : derrière le terrain (arbres), au sol, ou devant le panda. */
  layer?: 'far' | 'back' | 'front';
  /** Pointes : accrochées au plafond (sinon posées au sol). */
  down?: boolean;
  /** Stalactite (pointes `down`) qui se détache : elle tremble quand le panda passe dessous, puis tombe et se brise.
   * En touchant la roche fissurée, elle la brise. */
  fall?: boolean;
  /** Levier, sceau : identifiant de la porte ouverte. Dalle : identifiant du sceau qu'elle réveille. */
  target?: string;
  /** Prisme : durée de la résonance (s) ; absent, il reste allumé. Pont de cristal : `target` est l'identifiant du
   * prisme, `x` le milieu, `y` le dessus, `w` la largeur (u), `kind` 0 dalle de quartz, 1 pont. */
  /** Cristal-pilon : `y` bas du plafond, `h` course (u), `period` cycle (s), `phase` décalage dans le cycle (0 à 1). */
  phase?: number;
  /** Coffre : récompense. */
  reward?: 'fireflies' | 'fragment';
};

export type LevelData = {
  id: string;
  name: string;
  cols: number;
  rows: number;
  grid: Uint8Array;
  platforms: Platform[];
  entities: EntityDef[];
  spawn: { x: number; y: number };
  /** Monde : forêt, grottes de cristal ou village perché en parallaxe, ou arène du gardien. */
  theme: 'forest' | 'caves' | 'village' | 'arena';
  /** Zones sombres derrière le décor : tunnels et grottes. */
  shades: { x: number; y: number; w: number; h: number }[];
  /** Arène : le gardien à apaiser (Sylvandre si `kind` est absent). */
  boss?: { x: number; minX: number; maxX: number; groundY: number; kind?: 'sylvandre' | 'prismal' | 'brindacier' };
  /** Arène d'un autre monde que la forêt : son illustration, le décor de son monde, et un sol dessiné si
   *  l'illustration n'en montre pas. */
  arena?: { bg: string; art: 'forest' | 'caves' | 'village'; ground?: boolean };
  /** Niveau d'entraînement : la consigne écrite tant que le panda est entre `x0` et `x1` (u). */
  lessons?: Lesson[];
};

/** Bouton qu'une consigne de l'entraînement demande d'utiliser. */
export type LessonKey = 'right' | 'jump' | 'down' | 'lantern' | 'interact';

/**
 * Une consigne de l'entraînement, liée à un tronçon du niveau. `key` : le bouton à utiliser (la main le montre sur les
 * boutons tactiles, la touche s'écrit devant la consigne au clavier) ; `at` : l'endroit que la main montre dans le niveau.
 */
export type Lesson = { x0: number; x1: number; text: string; key?: LessonKey; at?: { x: number; y: number } };
