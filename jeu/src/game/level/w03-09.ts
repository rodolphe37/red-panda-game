// W03-09 « Le grand atelier » : relais, leviers, plateformes (guide § 8.2), avant le nid de Brindacier.
// Tout le village, une fois chacun : levier haut perché et poulie, ponts de cordes, relais, échelle, plateformes de
// l'horloger, herse et levier à distance, fleur et plané.
// Déroulé : levier haut perché, poulie → balise, deux ponts de cordes → balise, deux relais pour la poulie du sommet ;
// sous le plancher, l'échelle mène à l'atelier du bas (coffre du fragment 1) → balise, vague de trois plateformes qui
// descendent → balise, atelier à la herse (levier haut perché) → deux ponts → balise, fleur vers la soupente
// (fragment 2), plané vers la planche du fragment 3 → portail.
import { LevelBuilder } from './builder';
import {
  balise, ballotins, branchotins, escalier, grenier, nacelle, oiseauTrouee, oiseaux, pontsCordes, poupons, scarabees,
} from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0309() {
  const b = new LevelBuilder('w03-09', 'Le grand atelier', 150, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);
  const beam = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row);
  const lift = (col: number, y: number, dy: number, period: number, phase = 0, beamRow?: number) =>
    b.add('mover', col * TILE, y, { kind: 3, dx: 0, dy, period, phase, h: beamRow === undefined ? undefined : y - (top(beamRow + 1) + 33) });
  const highLever = (col: number, y: number, target: { id: string }) => {
    b.plank(col - 0.75, 1.5, y);
    b.add('lever', col * TILE, y, { target: target.id });
  };
  const relay = (col: number, y: number, target: { id: string }) => b.add('relay', col * TILE, y, { target: target.id });
  /** Pont de cordes après un plancher qui finit en colonne `end` ; le plancher suivant commence en `end + 5`. */
  const bridgeAfter = (end: number, row: number) => b.add('fragile', (end + 1) * TILE + 97, top(row), { kind: 1 });
  const ladder = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 1, h });
  const gear = (col: number, y: number, scale = 1, flip = false) => b.add('decor', col * TILE, y, { sheet: 'vg_gear', frame: 0, scale, flip });

  // A. Entrée : le levier est haut perché, l'onde de la lanterne l'actionne ; la poulie monte à l'atelier.
  deck(0, 12, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 7, top(10) - 30);
  beam(13, 16, 2);
  const l1 = lift(14.6, top(10), -4 * TILE, 6, 0, 2);
  highLever(9, top(10) - 120, l1);
  gear(12.4, top(3), 0.7, true);

  // B. Balise, scarabée de cuivre, puis deux ponts de cordes.
  deck(17, 30, 6);
  b.add('checkpoint', 18.5 * TILE, top(6));
  b.add('beetle', 25 * TILE, top(6), { minX: 22 * TILE, maxX: 28 * TILE });
  bridgeAfter(30, 6);
  deck(35, 36, 6);
  bridgeAfter(36, 6);

  // C. Balise. Deux relais pour la poulie du sommet. Un trou dans le plancher : l'échelle descend à l'atelier du bas
  // (coffre du fragment 1).
  deck(41, 47, 6);
  deck(50, 56, 6);
  b.add('checkpoint', 42.5 * TILE, top(6));
  const l2 = lift(58.6, top(6), -4 * TILE, 6);
  relay(44, top(6), l2);
  relay(54, top(6), l2);
  ladder(49, top(6), 5 * TILE);
  deck(40, 57, 11);
  b.add('chest', 55 * TILE, top(11), { reward: 'fragment', index: 0 });
  b.add('paperbird', 54 * TILE, top(11), { minX: 51 * TILE, maxX: 56.5 * TILE });
  b.fireflies(51, 54, top(11) - 30);
  gear(53, top(8), 0.8);

  // D. Le sommet (balise). Une vague de trois plateformes de l'horloger redescend vers le grand atelier.
  deck(61, 75, 2);
  b.add('checkpoint', 62.5 * TILE, top(2));
  b.add('windbag', 69 * TILE, top(2));
  b.fireflies(63, 65, top(2) - 30);
  lift(77.6, top(2), 6 * TILE, 6, 0);
  lift(80.3, top(2), 6 * TILE, 6, 0.25);
  lift(83, top(2), 6 * TILE, 6, 0.5);

  // E. Balise. Le grand atelier : la herse ne se lève qu'au levier haut perché, sous le toit.
  deck(85, 112, 8);
  b.add('checkpoint', 86.5 * TILE, top(8));
  b.block(89, 100, 0, 3);
  b.shade(89, 99, 4, 7);
  b.block(100, 100, 4, 5);
  const door = b.door(100, 8);
  highLever(96, top(8) - 114, door);
  gear(92, top(4), 0.8);
  b.fireflies(90, 94, top(8) - 30);

  // F. Deux ponts de cordes.
  bridgeAfter(112, 8);
  deck(117, 118, 8);
  bridgeAfter(118, 8);

  // G. Balise. Une fleur mène à la soupente (fragment 2) ; de là, un plané vers la planche du fragment 3.
  deck(123, 149, 8);
  b.add('checkpoint', 124.5 * TILE, top(8));
  b.add('flower', 128.5 * TILE, top(8));
  deck(131, 135, 3);
  b.add('fragment', 134 * TILE, top(3) - 40, { index: 1 });
  b.fireflies(132, 133, top(3) - 30, 'gold');
  b.plank(140.5, 1.5, 260);
  b.add('fragment', 141.25 * TILE, 260 - 36, { index: 2 });
  b.add('exit', 146 * TILE, top(8));

  for (const [col, frame, scale] of [[8, 1, 0.8], [33, 4, 0.7], [64, 2, 0.75], [108, 3, 0.7], [138, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30309);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  // 0.68.0 : passage déplacé (colonne 11 → 8) : il séparait le levier et la poulie qu'il met en marche, laissés à 80 cases l'un
  // de l'autre depuis la 0.58.0 ; `splice` refuse désormais une telle coupure.
  return lengthen(b.build(), [
    [8, [[poupons, { n: 2, v: 5 }], [balise], [oiseaux, { v: 4 }], [balise], [escalier, { v: 6 }], [nacelle, { v: 12 }], [balise], [scarabees, { n: 2, v: 0 }], [balise]]],
    [103, [[ballotins, { n: 2, v: 4 }], [balise], [branchotins, { v: 0 }], [balise], [pontsCordes, { n: 2, v: 6 }], [grenier, { plain: true, v: 1 }], [balise], [oiseaux, { n: 2, v: 5 }], [balise], [oiseauTrouee, { v: 0 }], [balise]]],
  ], 3097);
}
