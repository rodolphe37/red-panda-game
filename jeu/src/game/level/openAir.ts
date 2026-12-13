// Air libre, pour le bocal à lucioles (décidé par le joueur le 13 décembre 2026) : le bocal n'attire que les lucioles à
// l'air libre, jamais celles d'une cache encore fermée par un bloc fissuré (lanterne ou roulade) ou un passage secret.
// Une tuile est à l'air libre si elle est vide (ou porte : une porte n'est pas une cache) et reliée, de tuile vide en tuile
// vide par les côtés, au départ du panda, au haut ou au bas du niveau. Utilisé par LevelScene et `scripts/check-levels.mjs`.
import { DOOR, EMPTY, TILE } from './types';

/** 1 pour chaque tuile à l'air libre, rangées à la suite (`row * cols + col`). */
export function openAirMap(grid: ArrayLike<number>, cols: number, rows: number, spawn: { x: number; y: number }) {
  const air = new Uint8Array(cols * rows), stack: number[] = [];
  const seed = (c: number, r: number) => {
    if (c < 0 || c >= cols || r < 0 || r >= rows) return;
    const i = r * cols + c, code = grid[i];
    if (air[i] || (code !== EMPTY && code !== DOOR)) return;
    air[i] = 1; stack.push(i);
  };
  for (let c = 0; c < cols; c++) { seed(c, 0); seed(c, rows - 1); }
  // Le départ (pieds du panda) : utile dans une grotte fermée en haut et en bas.
  const sc = Math.floor(spawn.x / TILE), sr = Math.floor((spawn.y - 1) / TILE);
  seed(sc, sr); seed(sc, sr - 1);
  while (stack.length) {
    const i = stack.pop()!, c = i % cols, r = (i - c) / cols;
    seed(c - 1, r); seed(c + 1, r); seed(c, r - 1); seed(c, r + 1);
  }
  return air;
}

/** Vrai si le point (x, y) est à l'air libre. Hors du niveau : ouvert en haut et en bas, mur à gauche et à droite. */
export function inOpenAir(air: Uint8Array, cols: number, rows: number, x: number, y: number) {
  const c = Math.floor(x / TILE), r = Math.floor(y / TILE);
  if (r < 0 || r >= rows) return true;
  if (c < 0 || c >= cols) return false;
  return air[r * cols + c] === 1;
}
