// W01-05 « Les lianes suspendues » : grimper, descendre, sauter d'une liane à l'autre (guide § 8.3).
// Déroulé : une falaise qu'on ne franchit qu'en grimpant → un vide traversé de liane en liane (fragment 1 tout en haut)
// → balise, escargot → deux lianes pour monter sur un plateau → un puits à descendre sur une liane, jusqu'à l'entrée
// d'un tunnel (fragment 3 dans un renfoncement, tout en bas) → balise → un grand vide de lianes (fragment 2 en haut
// de l'une d'elles) → balise, Branchotin → une dernière falaise à grimper → portail.
// Une liane accrochée à une branche commence 118 u au-dessus du sol où l'on saute en la quittant ; celles qui tombent
// de la canopée commencent hors de l'écran.
import { LevelBuilder } from './builder';
import { balise, branchotins, escargots, fleur, planches, ronceButte, rondins, trouees } from './chunks/forest';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0105() {
  const b = new LevelBuilder('w01-05', 'Les lianes suspendues', 150, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);
  const mid = (col: number) => (col + 0.5) * TILE;

  /**
   * Liane accrochée à la branche d'un tronc mort planté au bord d'un sol dont le dessus est `surface` ; elle pend à 40 u du
   * bord (`edge`, en u), du côté `side` (-1 : à gauche du sol, 1 : à droite), jusqu'à `bottom`.
   */
  const branchVine = (edge: number, side: -1 | 1, surface: number, bottom: number) => {
    const x = edge + side * 40;
    b.decor('tree', 4, (x - side * 80) / TILE, surface, { scale: 0.8, flip: side > 0 });
    return b.add('vine', x, surface - 118, { h: bottom - (surface - 118), flip: side > 0 });
  };
  /** Liane qui tombe de la canopée, hors de l'écran. */
  const canopyVine = (col: number, bottom: number) => b.add('vine', mid(col), -140, { h: bottom + 140 });
  /** Lucioles alignées sur une liane. */
  const climbLine = (x: number, y0: number, y1: number) => { for (let y = y0; y <= y1; y += 70) b.add('firefly', x + 34, y); };

  // A. Entrée ; une falaise de quatre tuiles : on ne passe qu'en grimpant à la liane.
  b.ground(0, 13, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 9, G - 30);
  b.ground(14, 24, 7);
  const S1 = top(7);
  branchVine(14 * TILE, -1, S1, G - 24);
  b.fireflies(16, 20, S1 - 30);
  b.add('animal', 18 * TILE, S1, { sheet: 'env_squirrel', flip: true });

  // B. Un vide : quatre lianes tombées de la canopée, de l'une à l'autre. Fragment 1 tout en haut de la troisième.
  canopyVine(26.5, 470);
  canopyVine(29.5, 450);
  canopyVine(32.5, 470);
  canopyVine(35.5, 440);
  b.add('fragment', mid(32.5), 52, { index: 0 });
  climbLine(mid(32.5), 120, 260);
  b.arc(26, 29, 330, 30);
  b.arc(29, 32, 330, 30);
  b.arc(32, 35, 330, 30);

  // C. Balise, un escargot, puis deux lianes pour monter sur le plateau : sol → corniche → plateau.
  b.ground(37, 58, 11);
  b.add('checkpoint', 39.5 * TILE, G);
  b.add('snail', 45 * TILE, G, { minX: 42.5 * TILE, maxX: 48 * TILE });
  b.arc(43, 47, G - 60, 30);
  b.block(52, 56, 7, 7);
  branchVine(52 * TILE, -1, top(7), G - 24);
  b.fireflies(53, 55, top(7) - 30);
  b.ground(59, 72, 4);
  const S2 = top(4);
  branchVine(59 * TILE, -1, S2, 380);
  b.fireflies(61, 70, S2 - 30);
  b.add('animal', 66 * TILE, S2, { sheet: 'env_bird' });

  // D. Le puits : le mur d'en face ne laisse qu'une entrée de tunnel, plus bas. On descend la liane, puis on saute dedans.
  // Tout en bas, un renfoncement sous le plateau garde le coffre du fragment 3.
  const shaftVine = 73 * TILE + 40;
  branchVine(73 * TILE, 1, S2, 640);
  climbLine(shaftVine, 250, 420);
  b.clear(69, 72, 10, 12);
  b.shade(69, 72, 10, 12);
  b.add('chest', 70.4 * TILE, top(13), { reward: 'fragment', index: 2 });
  b.fireflies(69, 70, top(13) - 30, 'gold');
  b.add('firefly', shaftVine, 560);
  b.block(76, 88, 0, 6);
  b.ground(76, 95, 9);
  b.shade(76, 88, 7, 8);
  const T = top(9);
  b.fireflies(77, 87, T - 30);

  // E. Balise, puis un grand vide : cinq lianes, plus ou moins longues. Fragment 2 en haut de la quatrième.
  b.add('checkpoint', 91 * TILE, T);
  b.add('hint', 93.5 * TILE, T, { frame: 0 });
  canopyVine(97.5, 470);
  canopyVine(100.5, 420);
  canopyVine(103.5, 500);
  canopyVine(106.5, 400);
  canopyVine(109.5, 470);
  b.add('fragment', mid(106.5), 52, { index: 1 });
  climbLine(mid(106.5), 120, 260);
  b.arc(97, 100, 360, 30);
  b.arc(100, 103, 340, 30);
  b.arc(103, 106, 360, 30);
  b.arc(106, 109, 340, 30);

  // F. Balise, Branchotin, puis une dernière falaise à grimper ; le portail est en haut.
  b.ground(112, 128, 11);
  b.add('checkpoint', 114.5 * TILE, G);
  b.add('branchotin', 121 * TILE, G, { minX: 118 * TILE, maxX: 125 * TILE });
  b.arc(119, 124, G - 60, 40);
  b.ground(129, 149, 8);
  const S3 = top(8);
  branchVine(129 * TILE, -1, S3, G - 24);
  b.fireflies(131, 136, S3 - 30);
  b.decor('ruin', 0, 140.4, S3, { scale: 1.03 });
  b.decor('ruin', 0, 145.6, S3, { scale: 1.03, flip: true });
  b.add('animal', 137 * TILE, S3 - 80, { sheet: 'env_butterfly' });
  b.add('exit', 143 * TILE, S3);

  b.dress(505);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [41, [[escargots, { v: 3 }], [balise], [rondins, { v: 0 }], [balise], [ronceButte, { v: 3 }], [branchotins, { v: 4 }], [balise], [fleur, { v: 8 }], [balise]]],
    [92, [[trouees, { v: 13 }], [balise], [branchotins, { n: 2, v: 0 }], [planches, { v: 1 }], [balise], [escargots, { v: 0 }], [balise], [ronceButte, { v: 2 }], [balise]]],
  ], 1057);
}
