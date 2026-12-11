// Cabanes du village et objets en bois (0.71.1). Bois sur bois, un coffre, une balise, un levier ou une caisse posé
// devant une cabane du décor ne se voit plus (coffre de W03-05, balises de W03-05 et d'ailleurs). Une fois le niveau
// fini (allongé, balises espacées, cloportes posés), chaque cabane qui en cache un est décalée au plus près sur son
// plancher. Contrôlé par check-levels.
import { EMPTY, SOLID, TILE, type EntityDef, type EntityType, type LevelData } from './types';

/** Demi-largeur dessinée de chaque cabane (`vg_house`, image de 300 px, mesurée), avant échelle. */
const HOUSE_HALF = [138, 125, 147, 140, 122];
/** Échelle de dessin des cabanes et leur hauteur (LevelScene, FOOT.vg_house). */
const HOUSE_DRAW = 0.66, HOUSE_H = 384;
/** Décalage le plus grand, en cases ; au-delà, la cabane est retirée. */
const MAX_SHIFT = 6;
/** Échelle la plus petite d'une cabane réduite pour tenir sur un plancher court (`dress` les tire de 0,9 à 1,15). */
const MIN_SCALE = 0.75;

/**
 * Objets en bois qu'une cabane ne doit jamais cacher, tels qu'ils sont dessinés (mesurés) : débord à gauche et à droite
 * de leur repère, hauteur. La lanterne de la balise pend à droite de son poteau.
 */
export const HOUSE_FREE: Partial<Record<EntityType, [left: number, right: number, height: number]>> = {
  chest: [48, 48, 90], checkpoint: [52, 91, 220], lever: [59, 57, 127], crate: [30, 30, 50],
};

/**
 * Une cabane posée en `x` (milieu), `y` (pied) cache-t-elle cet objet ? Vrai si leurs dessins se recouvrent en largeur
 * et en hauteur (une cabane posée sur un toit au-dessus d'un coffre ne le cache pas).
 */
export function houseHides(x: number, y: number, frame: number, scale: number, o: Pick<EntityDef, 'type' | 'x' | 'y'>) {
  const size = HOUSE_FREE[o.type];
  if (!size) return false;
  const half = (HOUSE_HALF[frame] ?? 150) * HOUSE_DRAW * scale;
  return x + half > o.x - size[0] && x - half < o.x + size[1] && y > o.y - size[2] && y - HOUSE_H * HOUSE_DRAW * scale < o.y;
}

/** Décale (ou, sans place, retire) chaque cabane du village qui cache un objet en bois. */
export function clearHouses(lv: LevelData): LevelData {
  if (lv.theme !== 'village') return lv;
  const keep = lv.entities.filter(e => HOUSE_FREE[e.type]);
  /** Ligne du sol en `col` : une tuile pleine avec trois cases libres au-dessus (comme `dress`). */
  const surface = (col: number) => {
    if (col < 0 || col >= lv.cols) return -1;
    for (let r = 3; r < lv.rows; r++) {
      if (lv.grid[r * lv.cols + col] !== SOLID) continue;
      for (let k = 1; k <= 3; k++) if (lv.grid[(r - k) * lv.cols + col] !== EMPTY) return -1;
      return r;
    }
    return -1;
  };
  const gone = new Set<EntityDef>();
  for (const h of lv.entities) {
    if (h.type !== 'decor' || h.sheet !== 'vg_house') continue;
    const frame = h.frame ?? 0, scale0 = h.scale ?? 1;
    const hidden = (x: number, scale: number) => keep.find(o => houseHides(x, h.y, frame, scale, o));
    const o = hidden(h.x, scale0);
    if (!o) continue;
    // Au plus près, par quarts de case, d'abord du côté où elle était ; sur le même plancher, sous toute sa largeur.
    // Sur un plancher trop court, un peu plus petite (jusqu'à MIN_SCALE) ; retirée seulement si rien ne convient.
    const side = h.x >= o.x ? 1 : -1, row = h.y / TILE;
    const fits = (x: number, scale: number) => !hidden(x, scale) && [-1, 0, 1].every(d => surface(Math.floor(x / TILE) + d) === row);
    const place = (scale: number) => {
      for (let d = 0.25; d <= MAX_SHIFT; d += 0.25) {
        const x = [h.x + side * d * TILE, h.x - side * d * TILE].find(k => fits(k, scale));
        if (x !== undefined) return x;
      }
      return undefined;
    };
    let moved = false;
    for (let scale = scale0; scale >= MIN_SCALE - 1e-6 && !moved; scale -= 0.05) {
      const x = place(scale);
      if (x !== undefined) { h.x = x; h.scale = scale; moved = true; }
    }
    if (!moved) gone.add(h);
  }
  if (gone.size) lv.entities.splice(0, lv.entities.length, ...lv.entities.filter(e => !gone.has(e)));
  return lv;
}
