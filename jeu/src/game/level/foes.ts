// Ennemis en plus dans les mondes 4 à 9 (0.82.0, demandé par le joueur : « pas beaucoup d'ennemis dans les niveaux »).
// Les tronçons posent leurs ennemis avec leurs épreuves ; il restait de longs sols plats et calmes entre elles. Ici, après
// l'assemblage, une ronde courte d'un ennemi qui marche est posée sur ces sols, jusqu'à environ un ennemi toutes les
// TARGET colonnes. Seulement des ennemis du monde déjà rencontrés à ce stade (jamais avant le niveau qui les présente),
// loin des balises, du portail, des sauts, des attentes et de tout ce qui bouge ou se manie, et loin des autres ennemis.
// Le robot (`tools/robot/robot.js`) les franchit comme ceux des tronçons, sans étape écrite. Les mondes 1 à 3 et 10 ne sont
// pas touchés en mode Normal. En mode Difficile (`addHardFoes`, 0.93.3), tous les mondes : voir plus bas.
import { HEART_SITES } from './heart';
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
/** Ennemis qui soufflent de loin (`WB_REACH` + `WB_SEE` du niveau) : écart à tenir avec le parcours, en cases. */
const BLOWS = new Set<EntityType>(['plume', 'windbag']), BLOW = 8;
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
  // Ajoutés en 0.93.3 (mondes 1, 3 et 10 : comptés en Difficile seulement, ils n'y sont pas en Normal dans les mondes 4 à 9).
  'roncebulle', 'branchotin', 'lantern', 'ashmoth', 'shroud', 'glass', 'wisp',
]);
/** Ce qui ne gêne pas une ronde : décor, lucioles, panneaux. */
const HARMLESS = new Set<EntityType>(['decor', 'animal', 'firefly', 'gold', 'hint', 'sign', 'flower']);
/** Marge (colonnes) autour des repères qu'une ronde laisse libres (l'eau remplit des trous, déjà hors du sol plat). */
const KEEP: Partial<Record<EntityType, number>> = { checkpoint: 6, exit: 9, chest: 4, power: 4, fragment: 3, water: 0 };

export function addFoes(lv: LevelData, hard = false, mapCol = (c: number) => c): LevelData {
  const m = /^w(\d\d)-(\d\d)$/.exec(lv.id);
  if (!m || lv.theme === 'arena' || lv.boss) return lv;
  const world = Number(m[1]), num = Number(m[2]);
  if (hard) return addHardFoes(lv, world, mapCol);
  if (world < 4 || world > 9) return lv;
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

  const normal = Math.min(MAX_ADD, Math.round(cols / TARGET) - foes.length);
  const added: EntityDef[] = [];
  const place = (want: number, spread: number) => {
    for (let i = 0; i < want; i++) {
      // La place la plus éloignée de tout ennemi.
      let best = -1, far = 0;
      for (const x of spots) {
        const d = Math.min(...[...foes, ...added.map(a => a.x)].map(f => Math.abs(f - x)), Infinity);
        if (d > far) { far = d; best = x; }
      }
      if (best < 0 || far < spread * TILE) break;
      const k = added.length;
      const type = kinds[(k + num) % kinds.length];
      added.push({ id: `extra-${k}`, type, x: best, y: G * TILE, minX: best - HALF * TILE, maxX: best + HALF * TILE });
    }
  };
  place(normal, SPREAD);
  return added.length ? { ...lv, entities: [...lv.entities, ...added] } : lv;
}

/**
 * Mode Difficile (`difficulty.ts`, refait en 0.93.3 à la demande du joueur : « quasiment pas d'ennemis », « un seul type
 * d'ennemis », « dans tous les niveaux il faut qu'il y ait tous les types d'ennemis », propres à chaque monde). Le parcours
 * double (`hard.ts`) : un tiers d'ennemis en plus des seuls ennemis existants laissait la densité du mode Normal (W01-01 :
 * 7 roncebulles sur 830 colonnes). Désormais, dans chaque niveau hors arène :
 *  - chaque espèce du monde (`HARD_KINDS`), chapitre 2 compris, au moins une fois ;
 *  - au total, ennemis du niveau compris, au moins un toutes les `HARD_TARGET` colonnes (un tiers de plus que la cible
 *    du mode Normal des mondes 4 à 9, `TARGET`), tant qu'il reste de la place.
 * Chaque espèce est posée comme dans ses tronçons (sa ronde, `l` cases avant son poste et `r` après ; une poutre au-dessus
 * de l'araignée et du poupon-poulie), sur un sol plat et calme, avec les mêmes marges que plus haut, loin des points où le
 * parcours s'arrête (W08-04, W08-07 : un oursin, un bernard-l'ermite autour d'un pas, le robot sautait sans fin), hors de
 * la place de l'escalier du cœur caché. Dans un niveau fait main allongé (`segments`), le robot ne joue que les passages :
 * un ennemi posé hors d'eux reçoit le sien, de sa marge d'arrivée à sa marge de sortie, pour être éprouvé aussi.
 */
type Recipe = { l: number; r: number; beam?: number; post?: true };
const R = (l: number, r: number): Recipe => ({ l, r });
/** Comme posé dans les tronçons (`chunks/*.ts`) ; `beam` : ligne de la poutre d'où pend le fil ou la corde. */
export const HARD_KINDS: Record<number, [EntityType, Recipe][]> = {
  1: [['roncebulle', R(3, 3)], ['branchotin', R(2.5, 2)], ['snail', R(2, 2)], ['hog', R(2.5, 1)], ['crow', R(1.5, 7.5)]],
  2: [['eclatillon', R(2, 2.5)], ['crab', R(2, 2)], ['slug', R(1.25, 1.25)], ['mole', R(5.5, 1.5)]],
  3: [['beetle', R(3, 2.5)], ['squirrel', R(0, 0)], ['spider', { l: 0, r: 0, beam: 5 }], ['puppet', { l: 0, r: 0, beam: 4 }],
    ['windbag', { l: 0, r: 0, post: true }], ['paperbird', R(2.5, 4)], ['branchotin', R(2.5, 2)]],
  4: [['medusa', R(0, 0)], ['skyfish', R(2.5, 4)], ['plume', { l: 0, r: 0, post: true }], ['whirl', R(2, 2.5)], ['sheep', R(2.5, 1)], ['kite', R(1.5, 7.5)]],
  5: [['frog', R(2, 2.5)], ['reed', R(3, 2.5)], ['moth', R(2.5, 3)], ['angler', R(5.5, 1.5)], ['dragonfly', R(1.5, 7.5)], ['turtle', R(2, 2.5)]],
  6: [['scorpion', R(2.5, 1)], ['snake', R(5.5, 1.5)], ['jerboa', R(2, 2.5)], ['cactus', R(2, 2.5)], ['lizard', R(2.5, 2)], ['jar', R(2.5, 1)]],
  7: [['penguin', R(2.5, 1)], ['stoat', R(5.5, 1.5)], ['icicle', R(0, 0)], ['snowball', R(2, 2.5)], ['pup', R(2.5, 2)]],
  8: [['hermit', R(4.5, 2)], ['urchin', R(2.5, 1)], ['anemone', R(0, 0)], ['puffer', R(0, 0)], ['gull', R(1.5, 7.5)], ['shrimp', R(2, 2.5)]],
  9: [['lavasnail', R(4.5, 2)], ['soot', R(2.5, 3)], ['ant', R(3, 2.5)], ['cauldron', R(2, 2.5)], ['spark', R(2.5, 4)]],
  10: [['lantern', R(3, 2.5)], ['ashmoth', R(2.5, 3)], ['shroud', R(2.5, 1)], ['glass', R(2, 2.5)], ['wisp', R(2.5, 3.5)]],
};
/** Un ennemi toutes les HARD_TARGET colonnes au moins ; HARD_GAP cases libres au moins entre deux rondes. */
export const HARD_TARGET = 22;
const HARD_GAP = 4;

function addHardFoes(lv: LevelData, world: number, mapCol: (c: number) => number): LevelData {
  const kinds = HARD_KINDS[world];
  if (!kinds) return lv;
  const cols = lv.room?.cut ?? lv.cols, G = 10;
  const grid = lv.grid.slice();
  const code = (c: number, r: number) => (c < 0 || c >= lv.cols || r < 0 || r >= lv.rows ? SOLID : grid[r * lv.cols + c]);
  const free = new Array<boolean>(cols).fill(false);
  for (let c = 0; c < cols; c++) free[c] = code(c, G) === SOLID && [6, 7, 8, 9].every(r => code(c, r) === EMPTY);
  const block = (x0: number, x1: number) => {
    for (let c = Math.max(0, Math.floor(x0 / TILE)); c <= Math.min(cols - 1, Math.floor(x1 / TILE)); c++) free[c] = false;
  };
  const zones: [number, number][] = [];
  block(0, lv.spawn.x + 10 * TILE);
  for (const e of lv.entities) {
    if (HARMLESS.has(e.type)) continue;
    if (FOES.has(e.type)) {
      zones.push([Math.min(e.x, e.minX ?? e.x), Math.max(e.x, e.maxX ?? e.x)]);
      block(Math.min(e.x, e.minX ?? e.x) - 3 * TILE, Math.max(e.x, e.maxX ?? e.x) + 3 * TILE);
      continue;
    }
    const k = (KEEP[e.type] ?? 2) * TILE, w = (e.w ?? 0) + Math.abs(e.dx ?? 0);
    block(Math.min(e.x - w, e.minX ?? e.x) - k, Math.max(e.x + w, e.maxX ?? e.x) + k);
  }
  for (const p of lv.platforms) block(p.x - TILE, p.x + p.w + TILE);
  for (const s of lv.plan ?? []) if (s.do !== 'go') block(s.x - TILE, s.x + 2 * TILE);
  // Pas de poste d'ennemi près d'un point où le parcours s'arrête : il faudrait s'y poser au milieu de sa ronde.
  const stops = (lv.plan ?? []).filter(s => s.do === 'go').map(s => s.x / TILE);
  // Tous les points où le panda touche le sol (arrêt, appel, réception d'un saut) : une ronde n'en approche pas à moins
  // de sa portée plus `HALF + 2` cases ; un ennemi qui souffle (plume, ballotin), à moins de `BLOW` cases (0.93.3 : le
  // robot se faisait repousser à la réception d'un saut, W04-05).
  const blowers = lv.entities.filter(e => BLOWS.has(e.type)).map(e => e.x / TILE);
  const marks = (lv.plan ?? []).flatMap(s => [s.x, s.to, s.via, s.t].filter((v): v is number => v != null)).map(v => v / TILE);
  if (lv.room) block(lv.room.col * TILE - 6 * TILE, lv.room.col * TILE + 7 * TILE);
  const heart = HEART_SITES[lv.id];
  if (heart) { const c = mapCol(heart.col); block((c - 6) * TILE, (c + 14) * TILE); }
  // Niveau fait main allongé : ni à l'entrée d'un passage (le robot y part), ni à sa sortie (il y a fini).
  for (const s of lv.segments ?? []) { block(s.x0 - 4 * TILE, s.x0 + 8 * TILE); block(s.x1 - 3 * TILE, s.x1 + 2 * TILE); }
  // Rien d'autre que du décor sous une poutre (une luciole dans le bois ne s'attraperait plus).
  const things = lv.entities.filter(e => e.type !== 'decor' && e.type !== 'animal');

  const count = new Map<EntityType, number>(kinds.map(([t]) => [t, 0]));
  for (const e of lv.entities) if (count.has(e.type)) count.set(e.type, count.get(e.type)! + 1);
  const total = () => zones.length;
  const want = Math.max(0, Math.round(cols / HARD_TARGET) - total());
  const added: EntityDef[] = [];
  /** Place de l'espèce `t` la plus éloignée de toute autre ronde, ou null. */
  const spot = (t: EntityType, rc: Recipe): number | null => {
    const l = Math.max(rc.l, 1), r = Math.max(rc.r, 1);
    let best: number | null = null, far = -1;
    for (let c = 0; c < cols;) {
      if (!free[c]) { c++; continue; }
      const c0 = c;
      while (c < cols && free[c]) c++;
      const step = code(c0 - 1, G - 1) === SOLID ? STEP_IN : 0;
      for (let x = c0 + step + EDGE_IN + l; x + r + EDGE_OUT <= c; x += 0.5) {
        if (rc.beam && x % 1 !== 0.5) continue;
        if (stops.some(g => Math.abs(g - x) < HALF + 2)) continue;
        const reach = BLOWS.has(t) ? BLOW : Math.max(l, r) + HALF + 2;
        if (marks.some(g => Math.abs(g - x) < reach)) continue;
        // Ni près d'un ennemi qui souffle : il repousserait le panda contre la ronde (mouton entre deux plumes, W04-02).
        if (blowers.some(g => Math.abs(g - x) < BLOW + 3 + Math.max(l, r))) continue;
        if (rc.beam && !beamFits(x, rc.beam)) continue;
        const d = Math.min(Infinity, ...zones.map(([a, b]) => Math.max(a / TILE - (x + r), (x - l) - b / TILE)));
        if (d > far) { far = d; best = x; }
      }
    }
    return best;
  };
  /** La poutre (trois cases à la ligne `row`, au-dessus du poste `x`) : rien de plein ni d'objet de la ligne au-dessus jusqu'au sol. */
  const beamFits = (x: number, row: number) => {
    const k = Math.floor(x);
    for (let c = k - 1; c <= k + 1; c++) for (let r = row - 1; r < G; r++) if (code(c, r) !== EMPTY) return false;
    const x0 = (k - 1) * TILE - 20, x1 = (k + 2) * TILE + 20, y0 = (row - 1) * TILE, y1 = (row + 1) * TILE + 20;
    if (things.some(e => e.x > x0 && e.x < x1 && e.y > y0 && e.y < y1)) return false;
    return !lv.platforms.some(p => p.x < x1 && p.x + p.w > x0 && p.y > y0 - TILE && p.y < G * TILE);
  };
  const put = (t: EntityType, rc: Recipe, x: number) => {
    const k = added.length, X = x * TILE, extra: Partial<EntityDef> = {};
    if (rc.beam) {
      const c = Math.floor(x);
      for (let cc = c - 1; cc <= c + 1; cc++) grid[rc.beam * lv.cols + cc] = SOLID;
      extra.h = G * TILE - (rc.beam + 1) * TILE;
      if (t === 'puppet') extra.phase = (k * 0.45) % 1;
    }
    added.push({ id: `extra-${k}`, type: t, x: X, y: G * TILE, ...(rc.post ? {} : { minX: X - rc.l * TILE, maxX: X + rc.r * TILE }), ...extra });
    zones.push([X - Math.max(rc.l, 1) * TILE, X + Math.max(rc.r, 1) * TILE]);
    if (BLOWS.has(t)) blowers.push(x);
    block(X - (Math.max(rc.l, 1) + HARD_GAP) * TILE, X + (Math.max(rc.r, 1) + HARD_GAP) * TILE);
    count.set(t, count.get(t)! + 1);
  };
  // D'abord chaque espèce absente du niveau, puis la moins présente, jusqu'à la densité voulue.
  const order = () => [...kinds].sort((a, b) => count.get(a[0])! - count.get(b[0])!);
  for (const [t, rc] of kinds) {
    if (count.get(t)) continue;
    const x = spot(t, rc);
    if (x != null) put(t, rc, x);
  }
  for (let i = added.length; i < want; i++) {
    let done = false;
    for (const [t, rc] of order()) {
      const x = spot(t, rc);
      if (x != null) { put(t, rc, x); done = true; break; }
    }
    if (!done) break;
  }
  if (!added.length) return lv;
  // Le passage de chaque ennemi posé hors des passages (niveau fait main allongé), pour le robot.
  let segments = lv.segments;
  if (segments) {
    const own = added.filter(e => !segments!.some(s => s.x0 < Math.min(e.x, e.minX ?? e.x) && s.x1 > Math.max(e.x, e.maxX ?? e.x)))
      // Sortie un peu en deçà du bout du sol libre : au ras d'un trou, le robot s'arrêtait au bord sans l'atteindre.
      .map(e => ({ x0: Math.min(e.x, e.minX ?? e.x, e.x - TILE) - (EDGE_IN - 1.5) * TILE, x1: Math.max(e.x, e.maxX ?? e.x, e.x + TILE) + (EDGE_OUT - 0.75) * TILE }));
    segments = [...segments, ...own].sort((a, b) => a.x0 - b.x0);
  }
  return { ...lv, grid, entities: [...lv.entities, ...added], ...(segments ? { segments } : {}) };
}
