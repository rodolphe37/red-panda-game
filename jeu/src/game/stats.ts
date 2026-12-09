// Chiffres de la progression : onglet « Aventure » des réglages, fenêtre « Quelle progression garder ? ».
import { LEVELS } from './level';
import type { SaveData } from './save';

export type Stats = {
  levelsDone: number; levelsTotal: number;
  guardians: number; guardiansTotal: number;
  fragments: number; fragmentsTotal: number;
  noHurt: number;
  fireflies: number;
  /** Somme des meilleurs temps des niveaux terminés, en secondes. */
  time: number;
};

export function computeStats(save: SaveData): Stats {
  const s: Stats = { levelsDone: 0, levelsTotal: LEVELS.length, guardians: 0, guardiansTotal: 0, fragments: 0, fragmentsTotal: 0, noHurt: 0, fireflies: 0, time: 0 };
  for (const l of LEVELS) {
    const r = save.levels[l.id];
    if (l.guardian) s.guardiansTotal++;
    else s.fragmentsTotal += 3;
    if (!r?.done) continue;
    s.levelsDone++;
    if (l.guardian) s.guardians++;
    else s.fragments += (r.fragments ?? []).filter(Boolean).length;
    if (r.noHurt) s.noHurt++;
    s.fireflies += r.bestFireflies ?? 0;
    s.time += r.bestTime ?? 0;
  }
  return s;
}

/** 1 : `a` va plus loin que `b` ; -1 : l'inverse ; 0 : à égalité. Les niveaux terminés d'abord, puis les fragments. */
export function ahead(a: SaveData, b: SaveData): number {
  const x = computeStats(a);
  const y = computeStats(b);
  return Math.sign(x.levelsDone - y.levelsDone) || Math.sign(x.fragments - y.fragments);
}
