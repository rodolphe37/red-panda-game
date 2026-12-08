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
  | 'eclatillon' | 'spikes';

export type EntityDef = {
  id: string;
  type: EntityType;
  /** Collectibles : centre. Objets posés : milieu de la base. Plateformes : milieu du dessus. Eau : coin haut-gauche. */
  x: number;
  y: number;
  /** Ennemis : limites de patrouille. */
  minX?: number;
  maxX?: number;
  /** Fragment : numéro 0 à 2. */
  index?: number;
  /** Eau, plateformes : taille en unités. */
  w?: number;
  h?: number;
  /** Plateforme mobile : déplacement total et durée d'un aller-retour (s). */
  dx?: number;
  dy?: number;
  period?: number;
  /** Plateforme mobile : 0 petite, 1 moyenne, 2 grande, 3 suspendue à des cordes. */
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
  /** Levier : identifiant de la porte ouverte. */
  target?: string;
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
  /** Arène : le gardien à apaiser. */
  boss?: { x: number; minX: number; maxX: number; groundY: number };
};
