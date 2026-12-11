// W03-07 « Le pont des rubans » : passerelles fragiles (guide § 8.2).
// Nouveauté : le pont de cordes du village. Il craque sous le panda, cède un peu moins d'une seconde plus tard, et se
// raccroche après quelques secondes : on le traverse sans s'arrêter.
// Déroulé : un pont seul → balise, chaîne de trois ponts → corde vers un pont haut (fragment 1) → pont, plateforme de
// l'horloger vers les ponts du haut (balise) → deux ponts, le fragment 2 au-dessus du second → balise, échelle →
// plancher du bas (coffre du fragment 3), dernier pont → portail.
import { LevelBuilder } from './builder';
import {
  balise, ballotins, nacelle, oiseaux, pontsCordes, poupons, scarabeePont, scarabees, trouees,
} from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0307() {
  const b = new LevelBuilder('w03-07', 'Le pont des rubans', 140, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);
  const beam = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row);
  /** Pont de cordes après un plancher qui finit en colonne `end` ; le plancher suivant commence en `end + 5`. */
  const bridgeAfter = (end: number, row: number) => {
    const x = (end + 1) * TILE + 97;
    b.add('fragile', x, top(row), { kind: 1 });
    return x;
  };
  /** Dalle basculante (P12) au milieu du vide qui suit un plancher fini en colonne `end`. */
  const tiltAfter = (end: number, row: number) => b.add('tilt', (end + 1) * TILE + 96, top(row));
  const rope = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 0, h });
  const ladder = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 1, h });

  // A. Entrée, puis un pont seul.
  deck(0, 12, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);
  bridgeAfter(12, 10);

  // B. Balise. Un pont, puis deux dalles basculantes, entre de petits planchers.
  deck(17, 26, 10);
  b.add('checkpoint', 19 * TILE, top(10));
  b.fireflies(21, 25, top(10) - 30);
  bridgeAfter(26, 10);
  deck(31, 32, 10);
  tiltAfter(32, 10);
  deck(37, 38, 10);
  tiltAfter(38, 10);

  // C. Balise. Une corde monte vers un pont haut : le fragment 1 est sur le petit plancher au bout.
  deck(43, 56, 10);
  b.add('checkpoint', 44.5 * TILE, top(10));
  b.add('beetle', 53 * TILE, top(10), { minX: 51.5 * TILE, maxX: 55 * TILE });
  beam(49, 51, 1);
  rope(50, top(2), top(10) - top(2) - 10);
  b.add('fragile', 2535, top(5), { kind: 1 });
  deck(55, 56, 5);
  b.add('fragment', 55.8 * TILE, top(5) - 40, { index: 0 });

  // D. Un pont, puis une plateforme de l'horloger monte aux ponts du haut.
  bridgeAfter(56, 10);
  deck(61, 62, 10);
  b.add('mover', 65 * TILE, top(10), { kind: 3, dx: 0, dy: -5 * TILE, period: 6 });
  for (let y = top(10) - 60; y > top(5); y -= 50) b.add('firefly', 65 * TILE, y);

  // E. Balise. Deux ponts : le fragment 2 au-dessus du second, d'un saut sans s'arrêter.
  deck(67, 84, 5);
  b.add('checkpoint', 68.5 * TILE, top(5));
  b.add('paperbird', 77 * TILE, top(5), { minX: 73 * TILE, maxX: 81 * TILE });
  bridgeAfter(84, 5);
  deck(89, 90, 5);
  const x2 = bridgeAfter(90, 5);
  b.add('fragment', x2, top(5) - 95, { index: 1 });

  // F. Balise. L'échelle descend au plancher du bas : coffre du fragment 3 sous le plancher haut, dernier pont.
  deck(95, 110, 5);
  b.add('checkpoint', 96.5 * TILE, top(5));
  b.fireflies(98, 104, top(5) - 30);
  ladder(111.5, top(5), 5 * TILE);
  deck(98, 116, 10);
  b.add('chest', 100 * TILE, top(10), { reward: 'fragment', index: 2 });
  b.add('windbag', 106 * TILE, top(10));
  bridgeAfter(116, 10);

  // G. Portail.
  deck(121, 139, 10);
  b.add('checkpoint', 123 * TILE, top(10));
  b.fireflies(126, 130, top(10) - 30);
  b.add('exit', 134 * TILE, top(10));

  // Rubans et fanions qui pendent au premier plan.
  for (const [col, frame, scale] of [[8, 1, 0.8], [29, 4, 0.7], [52, 2, 0.75], [79, 3, 0.7], [104, 1, 0.7], [128, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30307);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [46, [[pontsCordes, { n: 2, v: 4 }], [balise], [oiseaux, { v: 6 }], [balise], [scarabeePont, { v: 4 }], [scarabees, { v: 4 }], [balise], [nacelle, { v: 8 }], [balise]]],
    [124, [[pontsCordes, { v: 0 }], [balise], [ballotins, { n: 2, v: 4 }], [trouees, { v: 2 }], [balise], [poupons, { v: 0 }], [balise], [scarabeePont, { v: 6 }], [balise]]],
  ], 3077);
}
