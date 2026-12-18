// Carte bonus (0.96.1) : aucun décor posé au sol ne touche un relais, un coffre, un panneau, une colonne de vent ni
// l'arche de sortie, et aucun n'est coincé sous une plateforme. `dress` écarte déjà le décor des objets de son tronçon,
// mais les relais, les courants et l'arche d'un niveau bonus sont posés après lui, une fois les trois étages assemblés :
// des encriers se retrouvaient dans l'arche de sortie ou dans une colonne de vent, des lampes mêlées à un relais.
// Chaque décor gênant est décalé au plus près sur son sol (retiré seulement s'il n'a aucune place). Les encombrements
// sont mesurés sur les images (`decorBoxes.ts`). Contrôlé par `scripts/check-levels.mjs`.
import { DECOR_BOX, KEEP_BOX } from './decorBoxes';
import { EMPTY, SOLID, TILE, type EntityDef, type Platform } from './types';

/** Ce qu'il faut d'un niveau : sa grille, ses plateformes, ses entités. */
export type Dressed = { cols: number; rows: number; grid: Uint8Array; platforms: Platform[]; entities: EntityDef[] };
/** Rectangle en u. */
type Box = { x0: number; x1: number; y0: number; y1: number; what: string };

/** Jour laissé entre un décor et un objet à garder dégagé (u). */
const GAP = 8;
/** Décalage le plus grand (cases) ; au-delà, le décor est retiré. */
const MAX_SHIFT = 6;
/** Pas de la recherche (u). */
const STEP = 12;
/** Demi-largeur prise pour une plateforme mobile, une planche fragile ou lumineuse (la plus large fait 2,5 cases). */
const MOVER_HALF = 64;
/** Décors qui ne sont pas posés au sol (ils filent dans le ciel). */
const AIRBORNE = new Set(['b08_comet']);

const NAMES: Partial<Record<EntityDef['type'], string>> = {
  checkpoint: 'un relais', chest: 'un coffre', sign: 'un panneau', exit: 'l\'arche de sortie', wind: 'une colonne de vent',
  mover: 'une plateforme mobile', fragile: 'une plateforme fragile', lumi: 'une plateforme lumineuse',
  tunnel: 'un tunnel', pipe: 'un tuyau', jam: 'une flaque de confiture',
};

/** Encombrement dessiné d'un décor posé en `x` : [gauche, droite, hauteur] de son image, à son échelle, retourné ou non. */
export function decorBox(e: Pick<EntityDef, 'sheet' | 'frame' | 'scale' | 'flip'>): [number, number, number] {
  const frames = DECOR_BOX[e.sheet ?? 'veg'], b = frames?.[e.frame ?? 0] ?? frames?.[0] ?? [60, 60, 120];
  const s = e.scale ?? 1;
  return e.flip ? [b[1] * s, b[0] * s, b[2] * s] : [b[0] * s, b[1] * s, b[2] * s];
}

/** Zones qu'un décor ne doit pas toucher : chaque objet de jeu tel qu'il est dessiné, les plateformes et leur course. */
function zones(lv: Dressed): Box[] {
  const out: Box[] = [];
  for (const e of lv.entities) {
    const what = NAMES[e.type];
    if (!what) continue;
    if (e.type === 'checkpoint' || e.type === 'chest' || e.type === 'sign' || e.type === 'exit') {
      const [l, r, h] = KEEP_BOX[e.type];
      out.push({ x0: e.x - l, x1: e.x + r, y0: e.y - h, y1: e.y, what });
    } else if (e.type === 'wind') {
      const w = e.w ?? 96, h = e.h ?? 320;
      out.push({ x0: e.x - w / 2, x1: e.x + w / 2, y0: e.y - h, y1: e.y, what });
    } else if (e.type === 'mover' || e.type === 'fragile' || e.type === 'lumi') {
      // La plateforme et toute sa course ; rien dessous sur une case (elle porte parfois une poulie, une ombre).
      const xa = Math.min(e.x, e.x + (e.dx ?? 0)), xb = Math.max(e.x, e.x + (e.dx ?? 0));
      const ya = Math.min(e.y, e.y + (e.dy ?? 0)), yb = Math.max(e.y, e.y + (e.dy ?? 0));
      out.push({ x0: xa - MOVER_HALF, x1: xb + MOVER_HALF, y0: ya - 12, y1: yb + TILE, what });
    } else if (e.type === 'tunnel' || e.type === 'pipe') {
      out.push({ x0: e.x - 60, x1: e.x + (e.w ?? 0) + 60, y0: e.y - 4 * TILE, y1: e.y, what });
    } else if (e.type === 'jam') {
      const w = e.w ?? 3 * TILE;
      out.push({ x0: e.x - w / 2, x1: e.x + w / 2, y0: e.y - 30, y1: e.y, what });
    }
  }
  for (const p of lv.platforms) out.push({ x0: p.x, x1: p.x + p.w, y0: p.y - 4, y1: p.y + 24, what: 'une plateforme' });
  return out;
}

/** Vrai pour un décor posé au sol, derrière le panda. */
const grounded = (e: EntityDef) => e.type === 'decor' && e.layer === 'back' && !AIRBORNE.has(e.sheet ?? '');

/**
 * Ce qui gêne un décor posé en (`x`, `e.y`) : l'objet qu'il touche, la case pleine au-dessus de son pied, ou rien
 * (`null`). `others` : les autres décors au sol, que celui-ci ne doit pas recouvrir en se décalant.
 */
function trouble(lv: Dressed, keep: Box[], e: EntityDef, x: number, others?: EntityDef[]): string | null {
  const [l, r, h] = decorBox(e), x0 = x - l, x1 = x + r, y0 = e.y - h, y1 = e.y;
  for (const z of keep) if (x1 + GAP > z.x0 && x0 - GAP < z.x1 && y1 > z.y0 && y0 < z.y1) return z.what;
  // Rien de plein sur la hauteur du dessin (bloc suspendu, marche, plafond).
  const row = Math.round(e.y / TILE);
  for (let c = Math.floor(x0 / TILE); c <= Math.floor((x1 - 1) / TILE); c++) {
    for (let rr = Math.floor(y0 / TILE); rr < row; rr++) {
      if (c < 0 || c >= lv.cols || rr < 0) continue;
      if (lv.grid[rr * lv.cols + c] !== EMPTY) return 'un bloc au-dessus de lui';
    }
  }
  if (others) {
    // En se décalant : un sol plein et plat sous toute sa largeur, et aucun autre décor recouvert.
    for (let c = Math.floor(x0 / TILE); c <= Math.floor((x1 - 1) / TILE); c++) {
      if (c < 0 || c >= lv.cols || lv.grid[row * lv.cols + c] !== SOLID) return 'pas de sol';
    }
    for (const o of others) {
      if (o === e || Math.abs(o.y - e.y) > TILE) continue;
      const [ol, or] = decorBox(o);
      if (x1 > o.x - ol && x0 < o.x + or) return 'un autre décor';
    }
  }
  return null;
}

/** Décors au sol qui touchent un objet de jeu ou sont coincés sous un bloc : pour le contrôle des niveaux. */
export function decorClashes(lv: Dressed): { decor: EntityDef; why: string }[] {
  const keep = zones(lv), out: { decor: EntityDef; why: string }[] = [];
  for (const e of lv.entities) {
    if (!grounded(e)) continue;
    const why = trouble(lv, keep, e, e.x);
    if (why) out.push({ decor: e, why });
  }
  return out;
}

/**
 * Décale chaque décor au sol qui touche un objet de jeu (ou qui est coincé sous un bloc) au plus près sur son sol, d'abord
 * du côté où il est déjà ; sans place à moins de `MAX_SHIFT` cases, il est retiré. Modifie `lv.entities`.
 */
export function clearDecor(lv: Dressed): void {
  const keep = zones(lv), decors = lv.entities.filter(grounded), gone = new Set<EntityDef>();
  for (const e of decors) {
    if (!trouble(lv, keep, e, e.x)) continue;
    const others = decors.filter(o => !gone.has(o));
    let found: number | null = null;
    for (let d = STEP; d <= MAX_SHIFT * TILE && found === null; d += STEP) {
      for (const x of [e.x + d, e.x - d]) if (!trouble(lv, keep, e, x, others)) { found = x; break; }
    }
    if (found === null) gone.add(e);
    else e.x = found;
  }
  if (gone.size) for (let i = lv.entities.length - 1; i >= 0; i--) if (gone.has(lv.entities[i])) lv.entities.splice(i, 1);
}
