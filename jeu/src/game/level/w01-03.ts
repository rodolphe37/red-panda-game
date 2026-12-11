// W01-03 « Le ruisseau des feuilles » : passerelles et rebonds (guide § 8.2).
// Déroulé (§ 8.3) : entrée calme, une pierre sur un petit bassin → premier escargot de mousse (un saut sur son dos ou la
// lanterne le font rentrer dans sa coquille, qui fait rebondir) → balise → gué de pierres et tronc → fleur vers le plateau → balise
// → pont de corde gardé par un escargot → passage secret → balise → long gué avec un îlot → deux escargots → portail.
// Sauts obligatoires : 2 tuiles d'écart au plus (≈ 75 u entre deux appuis ici), 1,5 tuile de hauteur au plus.
import { LevelBuilder } from './builder';
import { balise, escargots, fleur, planches, radeau, rondins, souches, trouees } from './chunks/forest';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

/** Taille d'un pixel de la planche du ruisseau en unités de jeu : échelle d'affichage 1, rendu × 2. */
const K = 0.5;
/** Pièces de la planche `creek` : image, ligne de marche dans la cellule (px), bords marchables (px ; centre de la cellule = 168). */
const PIECES = {
  stone: { f: 0, top: 80, x0: 100, x1: 238 },
  stones: { f: 1, top: 86, x0: 50, x1: 292 },
  log: { f: 2, top: 66, x0: 70, x1: 280 },
  bridgeL: { f: 3, top: 66, x0: 120, x1: 299 },
  bridgeM: { f: 4, top: 74, x0: 56, x1: 278 },
  bridgeR: { f: 5, top: 66, x0: 36, x1: 205 },
} as const;
type Piece = keyof typeof PIECES;

export function buildW0103() {
  const b = new LevelBuilder('w01-03', 'Le ruisseau des feuilles', 150, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);

  /** Pose une pièce du ruisseau dont le bord marchable gauche est en `left` (u) ; renvoie son bord droit. */
  const piece = (name: Piece, left: number, surface: number, solid = true) => {
    const p = PIECES[name];
    const cx = left - (p.x0 - 168) * K, w = (p.x1 - p.x0) * K;
    b.decor('creek', p.f, cx / TILE, surface - 2.5 + (142 - p.top) * K);
    if (solid) b.platforms.push({ x: left, y: surface, w, style: 'none' });
    return left + w;
  };
  /** Pont de corde : extrémité gauche, `mids` travées, extrémité droite ; une seule ligne de marche. */
  const bridge = (left: number, surface: number, mids: number) => {
    let cur = piece('bridgeL', left, surface, false);
    for (let i = 0; i < mids; i++) cur = piece('bridgeM', cur - 10, surface, false);
    cur = piece('bridgeR', cur - 10, surface, false);
    b.platforms.push({ x: left, y: surface, w: cur - left, style: 'none' });
    return cur;
  };

  // A. Entrée calme, puis une seule pierre au milieu d'un petit bassin.
  b.ground(0, 11, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 10, G - 30);
  b.water(12, 15, 11);
  piece('stone', 14 * TILE - 28, G - 4);
  b.add('firefly', 14 * TILE - 28 + 34, G - 4 - 60);
  b.add('animal', 9 * TILE, G, { sheet: 'env_squirrel' });

  // B. Premier escargot de mousse. Au-dessus de lui, une planche trop haute pour un saut :
  // fragment 3, atteint en rebondissant sur sa coquille (fermée d'un saut sur son dos ou par la lanterne).
  b.ground(16, 31, 11);
  b.add('hint', 18.4 * TILE, G, { frame: 0 });
  b.add('snail', 24 * TILE, G, { minX: 20.5 * TILE, maxX: 27.5 * TILE });
  b.fireflies(20, 21, G - 30);
  b.plank(22.5, 3, G - 150);
  b.fireflies(23, 24, G - 150 - 30, 'gold');
  b.add('fragment', 25 * TILE, G - 150 - 36, { index: 2 });

  // C. Balise, puis le gué : trois pierres, un tronc, deux pierres qui montent.
  b.add('checkpoint', 30.5 * TILE, G);
  const wa = 32 * TILE;
  let x = piece('stones', wa + 70, G - 4);
  b.fireflies(33, 35, G - 4 - 30);
  const logL = x + 72;
  x = piece('log', logL, G - 14);
  b.add('firefly', logL + 42, G - 14 - 30);
  // Fragment 1 : visible mais difficile, au-dessus de l'eau, au sommet d'un saut pris depuis le tronc.
  b.add('fragment', x + 40, G - 14 - 112, { index: 0 });
  x = piece('stone', x + 74, G - 20);
  b.add('firefly', x - 27, G - 20 - 30);
  x = piece('stone', x + 72, G - 30);
  b.add('firefly', x - 27, G - 30 - 30);
  x = piece('stones', x + 70, G - 20);
  b.fireflies(Math.floor((x - 80) / TILE), Math.floor((x - 10) / TILE), G - 20 - 30);
  const wb = Math.ceil((x + 64) / TILE);
  b.water(32, wb - 1, 11);
  b.add('animal', (wa + x) / 2, G - 220, { sheet: 'env_bird' });

  // D. Une fleur élastique vers le plateau de la balise.
  b.ground(wb, wb + 9, 11);
  b.fireflies(wb + 1, wb + 2, G - 30);
  b.add('flower', (wb + 6.5) * TILE, G);
  for (let i = 1; i <= 3; i++) b.add('firefly', (wb + 6.5) * TILE, G - 40 - i * 44);
  const pl = wb + 8;
  b.ground(pl, pl + 11, 8);
  b.fireflies(pl + 1, pl + 3, top(8) - 30, 'gold');
  b.add('checkpoint', (pl + 5) * TILE, top(8));
  b.add('animal', (pl + 8) * TILE, top(8) - 90, { sheet: 'env_butterfly' });
  // Descente en deux marches vers le pont.
  b.ground(pl + 12, pl + 13, 9);
  b.ground(pl + 14, pl + 16, 11);

  // E. Pont de corde au-dessus d'un bassin, gardé par un escargot : lanterne ou roulade rapide.
  const wc = pl + 17;
  b.water(wc, wc + 6, 11);
  const bl = wc * TILE - 30;
  const br = bridge(bl, G, 2);
  b.add('snail', (bl + br) / 2, G, { minX: bl + 40, maxX: br - 40 });
  b.arc(wc, wc + 6, G - 60, 30);
  const wd = Math.ceil((br - 30) / TILE);

  // F. Une butte de racines : un mur fissuré cache le coffre du fragment 2 (lanterne).
  b.ground(wd, wd + 19, 11);
  b.fireflies(wd + 1, wd + 3, G - 30);
  b.add('hint', (wd + 4.4) * TILE, G, { frame: 2 });
  b.plank(wd + 5, 2, G - 74);
  b.block(wd + 7, wd + 12, 8, 10);
  b.clear(wd + 8, wd + 11, 9, 10);
  b.block(wd + 7, wd + 7, 9, 10, SECRET);
  b.shade(wd + 7, wd + 11, 9, 10);
  b.add('chest', (wd + 10.2) * TILE, G, { reward: 'fragment', index: 1 });
  b.fireflies(wd + 8, wd + 11, top(8) - 30);
  b.fireflies(wd + 8, wd + 10, G - 30, 'gold');
  b.add('checkpoint', (wd + 16) * TILE, G);

  // G. Long gué : pierres, un îlot qui fait la navette, un tronc, une fleur sur la rive pour le chemin du haut.
  const we = wd + 20;
  x = piece('stone', we * TILE + 70, G - 6);
  b.add('firefly', x - 27, G - 6 - 30);
  const isleL = x + 110;
  b.add('mover', isleL, G - 10, { kind: 1, dx: 3 * TILE, dy: 0, period: 5 });
  b.fireflies(Math.floor(isleL / TILE), Math.floor(isleL / TILE) + 3, G - 74);
  x = piece('log', isleL + 3 * TILE + 58 + 72, G - 12);
  b.fireflies(Math.floor((x - 80) / TILE), Math.floor((x - 20) / TILE), G - 12 - 30);
  x = piece('stones', x + 72, G - 6);
  const wf = Math.ceil((x + 64) / TILE);
  b.water(we, wf - 1, 11);
  // Chemin du haut, facultatif : une planche de lucioles dorées au-dessus du gué, depuis le tronc.
  b.plank(Math.floor(isleL / TILE) + 4, 2, G - 100);
  b.fireflies(Math.floor(isleL / TILE) + 4, Math.floor(isleL / TILE) + 5, G - 130, 'gold');

  // H. Deux escargots, puis un dernier saut vers le portail.
  b.ground(wf, 149, 11);
  b.add('snail', (wf + 7) * TILE, G, { minX: (wf + 5) * TILE, maxX: (wf + 10) * TILE });
  b.arc(wf + 5, wf + 9, G - 60, 40);
  b.add('snail', (wf + 14) * TILE, G, { minX: (wf + 12) * TILE, maxX: (wf + 17) * TILE, flip: true });
  b.arc(wf + 12, wf + 16, G - 60, 40);
  b.ground(wf + 20, 149, 10);
  b.fireflies(wf + 20, wf + 22, top(10) - 30);
  b.decor('ruin', 0, 140.4, top(10), { scale: 1.03 });
  b.decor('ruin', 0, 145.6, top(10), { scale: 1.03, flip: true });
  b.add('animal', 136 * TILE, top(10) - 80, { sheet: 'env_butterfly' });
  b.add('exit', 143 * TILE, top(10));

  b.dress(303);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [54, [[escargots, { v: 0 }], [balise], [rondins, { v: 8 }], [fleur, { v: 5 }], [balise], [trouees, { v: 5 }], [balise]]],
    [100, [[radeau, { v: 12 }], [balise], [escargots, { n: 2, v: 0 }], [planches, { v: 9 }], [balise], [fleur, { v: 4 }], [balise], [souches, { v: 5 }], [balise]]],
  ], 1037);
}
