// Ennemis en plus dans les mondes 4 à 9 (0.82.0, demandé par le joueur : « pas beaucoup d'ennemis dans les niveaux »).
// Les tronçons posent leurs ennemis avec leurs épreuves ; il restait de longs sols plats et calmes entre elles. Ici, après
// l'assemblage, une ronde courte d'un ennemi qui marche est posée sur ces sols, jusqu'à environ un ennemi toutes les
// TARGET colonnes. Seulement des ennemis du monde déjà rencontrés à ce stade (jamais avant le niveau qui les présente),
// loin des balises, du portail, des sauts, des attentes et de tout ce qui bouge ou se manie, et loin des autres ennemis.
// Le robot (`tools/robot/robot.js`) les franchit comme ceux des tronçons, sans étape écrite. Le monde 10 n'est pas touché
// (sauf en mode Difficile, comme les mondes 1 à 3 : un tiers d'ennemis en plus partout).
import { EMPTY, SOLID, TILE, type EntityDef, type EntityType, type LevelData } from './types';

/** Une colonne d'ennemi en moyenne toutes les TARGET colonnes ; au plus MAX_ADD de plus par niveau. */
const TARGET = 30, MAX_ADD = 6;
/** Écart minimal (colonnes) entre un ennemi posé ici et tout autre ennemi. */
const SPREAD = 12;
/** Demi-largeur de la ronde (colonnes) et marge de sol plat de chaque côté au-delà. */
/**
 * Demi-ronde, puis place laissée entre la ronde et les bouts de sa suite de sol libre (trou, mur, marche, épreuve) : du
 * côté d'où arrive le panda, de quoi laisser l'ennemi charger dans le vide sans être acculé, puis sauter par-dessus ; de
 * l'autre, de quoi retomber de ce saut sur le sol.
 */
const HALF = 1.5, EDGE_IN = 3, EDGE_OUT = 1.5;
/** Place en plus quand la suite commence au pied d'une marche : le panda en descend, retombe un peu plus loin, et ne peut
 *  pas reculer dessus devant un ennemi qui charge. */
const STEP_IN = 2;

/** Ennemis qui marchent, par monde, avec le niveau qui les présente. Mondes 1 à 3 et 10 : en mode Difficile seulement. */
const WALKERS: Record<number, [EntityType, number][]> = {
  1: [['roncebulle', 1], ['branchotin', 2], ['snail', 3]],
  2: [['crab', 2], ['slug', 11]],
  3: [['beetle', 1]],
  10: [['lantern', 1]],
  4: [['sheep', 11]],
  5: [['frog', 1], ['reed', 2], ['turtle', 12]],
  6: [['scorpion', 1], ['jerboa', 4], ['lizard', 11], ['jar', 12]],
  7: [['penguin', 1], ['pup', 11]],
  8: [['hermit', 1], ['urchin', 2], ['shrimp', 12]],
  9: [['lavasnail', 1], ['ant', 5], ['cauldron', 11]],
};

/** Ce qui compte comme ennemi (pour le compte et l'écart). */
const FOES = new Set<EntityType>([
  'eclatillon', 'crab', 'slug', 'mole', 'hog', 'crow', 'squirrel', 'spider', 'puppet', 'beetle', 'paperbird', 'windbag',
  'medusa', 'plume', 'skyfish', 'whirl', 'sheep', 'kite', 'frog', 'moth', 'reed', 'angler', 'dragonfly', 'turtle', 'scorpion',
  'snake', 'cactus', 'jerboa', 'lizard', 'jar', 'penguin', 'snowball', 'stoat', 'icicle', 'pup', 'snail', 'louse', 'seal',
  'spikes', 'hermit', 'urchin', 'puffer', 'anemone', 'gull', 'shrimp', 'lavasnail', 'soot', 'ant', 'cauldron', 'spark',
]);
/** Ce qui ne gêne pas une ronde : décor, lucioles, panneaux. */
const HARMLESS = new Set<EntityType>(['decor', 'animal', 'firefly', 'gold', 'hint', 'sign', 'flower']);
/** Marge (colonnes) autour des repères qu'une ronde laisse libres (l'eau remplit des trous, déjà hors du sol plat). */
const KEEP: Partial<Record<EntityType, number>> = { checkpoint: 6, exit: 9, chest: 4, power: 4, fragment: 3, water: 0 };

/**
 * Mode Difficile (`difficulty.ts`) : un tiers d'ennemis en plus, dans tous les mondes, après ceux du mode Normal ; même
 * règle de place, un écart minimal plus court (`HARD_SPREAD`).
 */
const HARD_MORE = 1 / 3, HARD_SPREAD = 8;

export function addFoes(lv: LevelData, hard = false): LevelData {
  const m = /^w(\d\d)-(\d\d)$/.exec(lv.id);
  if (!m || lv.theme === 'arena' || lv.boss) return lv;
  const world = Number(m[1]), num = Number(m[2]);
  if (!hard && (world < 4 || world > 9)) return lv;
  const kinds = WALKERS[world].filter(([, from]) => num >= from).map(([t]) => t);
  if (!kinds.length) return lv;
  const cols = lv.room?.cut ?? lv.cols, G = 10;
  const code = (c: number, r: number) => (c < 0 || c >= lv.cols || r < 0 || r >= lv.rows ? SOLID : lv.grid[r * lv.cols + c]);

  // Colonnes où une ronde peut passer : sol plein à la ligne 10, quatre lignes de vide au-dessus.
  const free = new Array<boolean>(cols).fill(false);
  for (let c = 0; c < cols; c++) free[c] = code(c, G) === SOLID && [6, 7, 8, 9].every(r => code(c, r) === EMPTY);
  const block = (x0: number, x1: number) => {
    for (let c = Math.max(0, Math.floor(x0 / TILE)); c <= Math.min(cols - 1, Math.floor(x1 / TILE)); c++) free[c] = false;
  };
  const foes: number[] = [];
  block(0, lv.spawn.x + 10 * TILE);
  for (const e of lv.entities) {
    if (HARMLESS.has(e.type)) continue;
    if (FOES.has(e.type)) { foes.push(e.x); block(Math.min(e.x, e.minX ?? e.x) - 3 * TILE, Math.max(e.x, e.maxX ?? e.x) + 3 * TILE); continue; }
    // Large : `x` est le milieu ou le bord gauche selon l'objet, une plateforme mobile court de `dx` en plus.
    const k = (KEEP[e.type] ?? 2) * TILE, w = (e.w ?? 0) + Math.abs(e.dx ?? 0);
    block(Math.min(e.x - w, e.minX ?? e.x) - k, Math.max(e.x + w, e.maxX ?? e.x) + k);
  }
  for (const p of lv.platforms) block(p.x - TILE, p.x + p.w + TILE);
  // Un saut, une attente, la lanterne : le robot y fait autre chose que marcher. Un trou se saute de son bord.
  for (const s of lv.plan ?? []) if (s.do !== 'go') block(s.x - TILE, s.x + 2 * TILE);
  if (lv.room) block(lv.room.col * TILE - 6 * TILE, lv.room.col * TILE + 7 * TILE);
  // Début d'un passage (`segments`) : le robot y entre comme à une balise ; un ennemi posé là le cueille à son arrivée
  // (mode Difficile, chapitre 1 des mondes 1 à 3, où les niveaux faits main sont allongés de passages).
  for (const s of lv.segments ?? []) block(s.x0 - 4 * TILE, s.x0 + 8 * TILE);

  // Places possibles : le milieu de chaque suite de colonnes libres assez longue pour la ronde et ses marges.
  const spots: number[] = [];
  const need = Math.ceil(EDGE_IN + 2 * HALF + EDGE_OUT);
  for (let c = 0; c < cols;) {
    if (!free[c]) { c++; continue; }
    const c0 = c;
    while (c < cols && free[c]) c++;
    const len = c - c0;
    // Une longue suite reçoit plusieurs places, espacées de SPREAD colonnes.
    const step = code(c0 - 1, G - 1) === SOLID ? STEP_IN : 0;
    for (let k = 0; len >= need + step && k * SPREAD + need + step <= len; k++) spots.push((c0 + k * SPREAD + step + EDGE_IN + HALF) * TILE);
  }

  const normal = world >= 4 && world <= 9 ? Math.min(MAX_ADD, Math.round(cols / TARGET) - foes.length) : 0;
  const added: EntityDef[] = [];
  // Mode Difficile : pas de ronde sur un point où le parcours s'arrête (`go`) : il faudrait s'y poser au milieu d'elle
  // (W08-04 : un oursin ajouté autour du dernier pas avant deux sauts, le robot sautait d'un côté à l'autre sans fin ;
  // W08-07 : un bernard-l'ermite). Les niveaux du mode Normal ne changent pas.
  const stops = (lv.plan ?? []).filter(s => s.do === 'go').map(s => s.x);
  const onStop = (x: number) => stops.some(g => Math.abs(g - x) < (HALF + 2) * TILE);
  const place = (want: number, spread: number, hardOnly = false) => {
    for (let i = 0; i < want; i++) {
      // La place la plus éloignée de tout ennemi.
      let best = -1, far = 0;
      for (const x of spots) {
        if (hardOnly && onStop(x)) continue;
        const d = Math.min(...[...foes, ...added.map(a => a.x)].map(f => Math.abs(f - x)), Infinity);
        if (d > far) { far = d; best = x; }
      }
      if (best < 0 || far < spread * TILE) break;
      const k = added.length;
      const type = kinds[(k + num) % kinds.length];
      added.push({ id: `extra-${k}`, type, x: best, y: G * TILE, minX: best - HALF * TILE, maxX: best + HALF * TILE });
    }
  };
  place(normal, SPREAD, hard);
  if (hard) place(Math.ceil((foes.length + added.length) * HARD_MORE), HARD_SPREAD, true);
  return added.length ? { ...lv, entities: [...lv.entities, ...added] } : lv;
}
