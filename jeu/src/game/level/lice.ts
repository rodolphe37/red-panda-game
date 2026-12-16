/**
 * Cloporte-tonnelet (EN61, 0.68.0) dans les niveaux du village, sauf ceux des gardiens (W03-10, W03-20) : demandé par le
 * joueur, un habitant du village sur lequel rebondir, comme l'escargot de mousse. Deux par niveau (trois au-delà de
 * `LONG` colonnes), sur un sol plat et libre, loin de l'entrée, du portail, des autres ennemis et des pièges. Une place
 * d'où le rebond atteint un plancher plus haut (100 à 230 u au-dessus) passe avant les autres : le tonneau y sert de
 * marchepied. Tirage sans hasard : le même niveau reçoit toujours les mêmes cloportes. Un cloporte posé à la main (W03-04,
 * sous le dernier fragment) compte dans le nombre et éloigne les autres.
 */
import { EMPTY, SOLID, TILE, type EntityDef, type LevelData } from './types';

const LONG = 330;
/** Ronde de trois cases, au milieu d'un sol plat qui la dépasse d'au moins `EDGE` cases de chaque côté : jamais au bord
 *  d'un vide ni contre un mur, là où le panda retombe d'un saut. 5 cases d'abord ; 4, puis 3 si le niveau manque de
 *  grands sols plats (les niveaux faits main du chapitre 1). */
const EDGES = [5, 4, 3];
/** Ni à moins de `FROM_PLAN` cases d'un saut prévu (départ, arrivée, rebond) du chemin du niveau. */
const FROM_PLAN = 6;
const FROM_SPAWN = 15, FROM_EXIT = 15, BETWEEN = 60;
/** Rien d'autre que des lucioles, de l'or, un fragment ou du décor à moins de `CLEAR` cases (balise : `CP_CLEAR`).
 *  Un niveau où aucune place ne reste à ces distances (un récapitulatif chargé, comme W03-19 allongé en 0.69.0) voit un
 *  de ses scarabées devenir cloporte : sa place a déjà été pensée pour un ennemi qui marche au sol, et aucun niveau du
 *  village ne reste sans cloporte. */
const CLEAR = 7, CP_CLEAR = 8;
const FREE_TYPES = new Set(['firefly', 'gold', 'fragment', 'decor', 'animal']);
const BOUNCE_LOW = 100, BOUNCE_HIGH = 230;

type Spot = { c0: number; c1: number; row: number; edge: number; score: number };

export function placeLice(lv: LevelData, hard = false): LevelData {
  const at = (c: number, r: number) => (r < 0 ? EMPTY : lv.grid[r * lv.cols + c]);
  // Sol libre de chaque colonne : une tuile pleine sous au moins trois tuiles vides.
  const surface = (c: number) => {
    for (let r = 3; r < lv.rows; r++) {
      if (at(c, r) !== SOLID) continue;
      for (let k = 1; k <= 3; k++) if (at(c, r - k) !== EMPTY) return -1;
      return r;
    }
    return -1;
  };
  const exitX = lv.entities.find(e => e.type === 'exit')?.x ?? lv.cols * TILE;
  const busy = lv.entities.filter(e => !FREE_TYPES.has(e.type));
  const placed = lv.entities.filter(e => e.type === 'louse');
  const want = (lv.cols > LONG ? 3 : 2) - placed.length;
  if (want <= 0) return lv;

  // Sols plats : suites de colonnes au même niveau. Chaque fenêtre de 3 + 2 × `edge` cases dans une suite est une place
  // possible ; la ronde en occupe les trois cases du milieu.
  const runs: { c0: number; c1: number; row: number }[] = [];
  for (let c = 0; c < lv.cols;) {
    const row = surface(c);
    let end = c;
    while (end + 1 < lv.cols && row >= 0 && surface(end + 1) === row) end++;
    if (row >= 0) runs.push({ c0: c, c1: end, row });
    c = end + 1;
  }
  const spotsWith = (edge: number) => runs.flatMap(r => {
    const out: Spot[] = [];
    for (let s = r.c0; s + 2 + 2 * edge <= r.c1; s++) out.push({ c0: s, c1: s + 2 + 2 * edge, row: r.row, edge, score: 0 });
    return out;
  });

  const jumps = (lv.plan ?? []).filter(st => st.do !== 'go' && st.do !== 'stop')
    .flatMap(st => [st.x, st.to, st.via].filter((v): v is number => v !== undefined));
  const free = (sp: Spot) => {
    const mid = (sp.c0 + sp.c1 + 1) / 2 * TILE, y = sp.row * TILE;
    if (mid - lv.spawn.x < FROM_SPAWN * TILE || exitX - mid < FROM_EXIT * TILE || mid < lv.spawn.x) return false;
    if (jumps.some(x => Math.abs(x - mid) < FROM_PLAN * TILE)) return false;
    // Pas à l'entrée d'un passage (`segments`) : le robot y part comme d'une balise, la ronde l'y toucherait (0.93.3).
    if (hard && (lv.segments ?? []).some(s => mid > s.x0 - 4 * TILE && mid < s.x0 + 8 * TILE)) return false;
    return !busy.some(e => {
      const reach = (e.type === 'checkpoint' ? CP_CLEAR : CLEAR) * TILE;
      const lo = (e.minX ?? e.x) - reach, hi = (e.maxX ?? e.x) + reach;
      return mid > lo && mid < hi && Math.abs(e.y - y) < 5 * TILE;
    });
  };
  // Un plancher (planche ou sol) au-dessus de la ronde, à portée du rebond et pas plus bas : le tonneau y mène.
  const reachable = (sp: Spot) => {
    const y = sp.row * TILE, a = (sp.c0 + sp.edge) * TILE, b = (sp.c1 - sp.edge + 1) * TILE;
    if (lv.platforms.some(p => p.x < b && p.x + p.w > a && y - p.y >= BOUNCE_LOW && y - p.y <= BOUNCE_HIGH)) return true;
    for (let col = sp.c0 + sp.edge; col <= sp.c1 - sp.edge; col++) {
      for (let r = 1; r < sp.row; r++) {
        if (at(col, r) === SOLID && at(col, r - 1) === EMPTY && y - r * TILE >= BOUNCE_LOW && y - r * TILE <= BOUNCE_HIGH) return true;
      }
    }
    return false;
  };
  // Plafond trop bas au-dessus de la ronde : le rebond s'y cognerait.
  const roomy = (sp: Spot) => {
    for (let col = sp.c0 + sp.edge; col <= sp.c1 - sp.edge; col++) for (let k = 1; k <= 3; k++) if (at(col, sp.row - k) !== EMPTY) return false;
    return true;
  };

  // Les plus grandes marges d'abord ; à marge égale, une place d'où le rebond mène plus haut.
  const ok = EDGES.flatMap(edge => {
    const list = spotsWith(edge).filter(sp => free(sp) && roomy(sp));
    for (const sp of list) sp.score = reachable(sp) ? 1 : 0;
    return list.sort((p, q) => q.score - p.score || p.c0 - q.c0);
  });

  const chosen: EntityDef[] = [];
  const taken = placed.map(e => e.x);
  for (const sp of ok) {
    if (chosen.length >= want) break;
    const mid = (sp.c0 + sp.c1 + 1) / 2 * TILE;
    if (taken.some(x => Math.abs(x - mid) < BETWEEN * TILE)) continue;
    taken.push(mid);
    chosen.push({
      id: `louse-${String(chosen.length + placed.length + 1).padStart(3, '0')}`, type: 'louse', x: mid, y: sp.row * TILE,
      minX: mid - 1.5 * TILE, maxX: mid + 1.5 * TILE, flip: chosen.length % 2 === 1,
    });
  }
  if (chosen.length || placed.length) return { ...lv, entities: [...lv.entities, ...chosen] };

  // Aucune place : le scarabée le plus dégagé (loin des sauts prévus et des autres ennemis), sur un sol plat sous un
  // plafond libre, devient cloporte, à sa place, avec la ronde de trois cases des autres.
  const room = (e: EntityDef) => {
    const c = Math.floor(e.x / TILE), row = Math.round(e.y / TILE);
    if (surface(c) !== row || surface(c - 1) !== row || surface(c + 1) !== row) return -1;
    const others = busy.filter(o => o !== e).map(o => Math.abs(o.x - e.x));
    return Math.min(...others, ...jumps.map(x => Math.abs(x - e.x)), Infinity);
  };
  const beetle = lv.entities.filter(e => e.type === 'beetle').map(e => ({ e, room: room(e) }))
    .filter(b => b.room >= 0).sort((p, q) => q.room - p.room)[0]?.e;
  if (!beetle) return lv;
  return {
    ...lv,
    entities: lv.entities.map(e => e !== beetle ? e : {
      id: 'louse-001', type: 'louse', x: e.x, y: e.y, minX: e.x - 1.5 * TILE, maxX: e.x + 1.5 * TILE, flip: e.flip,
    }),
  };
}
