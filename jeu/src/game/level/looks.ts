// Nouvelles espèces d'ennemis des mondes (0.97.0, demandé par le joueur : « pas assez de diversité »). Dans chaque monde,
// une ou deux espèces de plus prennent la place d'un exemplaire sur deux de l'ennemi le plus répété, leur hôte : la
// nouvelle espèce est une allure (`look`) posée sur lui. Elle garde exactement son comportement, sa zone de contact et sa
// place : ni le niveau, ni sa difficulté, ni le parcours du robot ne changent, seuls le dessin, le nom et la consigne.
// Planches : `tools/slice-sprites/config-especes.mjs` ; animations : `scenes/anims.ts` ; carnet : `bestiary.ts`.
import type { EntityDef, EntityType, LevelData } from './types';

/** Les allures des mondes, par leur nom de planche. */
export type WorldLook = 'duskfly' | 'pinecone' | 'boarlet' | 'hopper' | 'glowworm' | 'rooster' | 'rhino' | 'dandelion' | 'newt'
  | 'fennec' | 'yeti' | 'cub' | 'seahorse' | 'pelican' | 'bellows' | 'candle' | 'handbell';

/**
 * `host` : l'ennemi dont elle prend la place une fois sur deux. `from` : le premier niveau du monde où elle peut paraître,
 * celui qui suit le niveau où son hôte est présenté (il y reste seul, avec sa consigne).
 */
export const WORLD_LOOKS: Record<WorldLook, { code: string; name: string; world: number; host: EntityType; from: number }> = {
  pinecone: { code: 'EN80', name: 'Pomme de pin roulante', world: 1, host: 'roncebulle', from: 2 },
  boarlet: { code: 'EN81', name: 'Marcassin de mousse', world: 1, host: 'hog', from: 12 },
  duskfly: { code: 'EN03', name: 'Papillon crépusculaire', world: 1, host: 'crow', from: 12 },
  hopper: { code: 'EN82', name: 'Sauterelle de cristal', world: 2, host: 'eclatillon', from: 2 },
  glowworm: { code: 'EN83', name: 'Ver luisant des galeries', world: 2, host: 'slug', from: 12 },
  rooster: { code: 'EN84', name: 'Coq-girouette de cuivre', world: 3, host: 'beetle', from: 2 },
  dandelion: { code: 'EN86', name: 'Aigrette de pissenlit', world: 4, host: 'medusa', from: 2 },
  rhino: { code: 'EN85', name: 'Rhino-nuage', world: 4, host: 'sheep', from: 12 },
  newt: { code: 'EN87', name: 'Salamandre de lune', world: 5, host: 'reed', from: 3 },
  fennec: { code: 'EN88', name: 'Fennec des dunes', world: 6, host: 'scorpion', from: 2 },
  cub: { code: 'EN90', name: 'Ourson des glaces', world: 7, host: 'penguin', from: 2 },
  yeti: { code: 'EN89', name: 'Petit yéti', world: 7, host: 'pup', from: 12 },
  seahorse: { code: 'EN91', name: 'Hippocampe sauteur', world: 8, host: 'shrimp', from: 13 },
  pelican: { code: 'EN92', name: 'Pélican de nacre', world: 8, host: 'gull', from: 12 },
  bellows: { code: 'EN93', name: 'Soufflet trotteur', world: 9, host: 'ant', from: 6 },
  candle: { code: 'EN94', name: 'Bougie vagabonde', world: 10, host: 'lantern', from: 2 },
  handbell: { code: 'EN95', name: 'Clochette éveillée', world: 10, host: 'statue', from: 5 },
};

const BY_HOST = new Map<EntityType, WorldLook>((Object.keys(WORLD_LOOKS) as WorldLook[]).map(k => [WORLD_LOOKS[k].host, k]));
export const isWorldLook = (k: string): k is WorldLook => k in WORLD_LOOKS;

/**
 * Donne son allure à un hôte sur deux, de gauche à droite. `num` décale le tour d'un niveau à l'autre : un niveau qui n'a
 * qu'un hôte montre l'une ou l'autre espèce selon son numéro. `from` absent (voyage de Nima) : toutes les allures.
 */
function dress(entities: EntityDef[], num: number, allowed: (look: WorldLook) => boolean): EntityDef[] {
  const turn = new Map<WorldLook, number>();
  const order = entities.map((e, i) => ({ e, i })).filter(({ e }) => !e.look && BY_HOST.has(e.type)).sort((a, b) => a.e.x - b.e.x || a.e.y - b.e.y);
  const looks = new Map<number, WorldLook>();
  for (const { e, i } of order) {
    const look = BY_HOST.get(e.type)!;
    if (!allowed(look)) continue;
    const n = turn.get(look) ?? 0;
    turn.set(look, n + 1);
    if ((n + num) % 2 === 0) looks.set(i, look);
  }
  return looks.size ? entities.map((e, i) => (looks.has(i) ? { ...e, look: looks.get(i) } : e)) : entities;
}

/** Niveau d'un monde (`wNN-MM`, hors gardiens), tout posé (ennemis en plus, mode Difficile compris) : ses nouvelles espèces. */
export function addLooks(lv: LevelData): LevelData {
  const m = /^w(\d\d)-(\d\d)$/.exec(lv.id);
  if (!m) return lv;
  const world = Number(m[1]), num = Number(m[2]);
  const entities = dress(lv.entities, num, look => WORLD_LOOKS[look].world === world && num >= WORLD_LOOKS[look].from);
  return entities === lv.entities ? lv : { ...lv, entities };
}

/** Voyage de Nima (carte bonus) : ses tronçons gardent les ennemis de leur monde, donc aussi leurs nouvelles espèces. */
export function addVoyageLooks<T extends { entities: EntityDef[] }>(lv: T): T {
  const entities = dress(lv.entities, 0, () => true);
  return entities === lv.entities ? lv : { ...lv, entities };
}
