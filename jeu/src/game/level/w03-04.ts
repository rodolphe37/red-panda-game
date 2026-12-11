// W03-04 « La tour des relais » : déblocage du lien des sentiers (guide § 6 et § 8.2).
// Nouveauté : l'onde de la lanterne actionne les leviers à portée, même hors d'atteinte ; les relais du village,
// allumés par la lanterne, mettent les poulies en marche.
// Déroulé : levier sur une planche trop haute → poulie → balise, deux relais pour la seconde poulie → plancher
// du sommet (balise), plané vers la planche du fragment 1, échelle → levier haut perché, nacelle → balise, deux
// relais pour la dernière poulie → plancher haut (coffre du fragment 2), plané vers la planche du fragment 3 (ou, d'en bas,
// rebond sur le cloporte-tonnelet) → portail.
import { LevelBuilder } from './builder';
import {
  balise, ballotins, branchotins, escalier, grenier, lumis, nacelle as nacelleTroncon, oiseaux, pontsCordes, poupons,
  scarabees,
} from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0304() {
  const b = new LevelBuilder('w03-04', 'La tour des relais', 132, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);
  const beam = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row);
  /** Plateforme suspendue : avec `beamRow`, sa poulie pend sous la poutre ; sinon ses cordes montent hors de vue. */
  const lift = (col: number, y: number, dy: number, period: number, beamRow?: number) =>
    b.add('mover', col * TILE, y, { kind: 3, dx: 0, dy, period, h: beamRow === undefined ? undefined : y - (top(beamRow + 1) + 33) });
  const nacelle = (col: number, y: number, dx: number, h: number, period: number) => b.add('mover', col * TILE, y, { kind: 4, dx, dy: 0, period, h });
  /** Levier posé sur une planche haute : la main n'y arrive pas, l'onde de la lanterne si. */
  const highLever = (col: number, y: number, target: { id: string }) => {
    b.plank(col - 0.75, 1.5, y);
    b.add('lever', col * TILE, y, { target: target.id });
  };
  const relay = (col: number, y: number, target: { id: string }) => b.add('relay', col * TILE, y, { target: target.id });
  const ladder = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 1, h });

  // A. Entrée. Le levier est sur une planche trop haute : l'onde de la lanterne l'actionne.
  deck(0, 16, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 7, top(10) - 30);
  beam(17, 20, 2);
  const l1 = lift(18.7, top(10), -4 * TILE, 6, 2);
  highLever(12, top(10) - 120, l1);
  for (let y = top(10) - 60; y > top(6); y -= 50) b.add('firefly', 18.7 * TILE, y);

  // B. Balise. Deux relais, au début et au bout du plancher : la seconde poulie monte au sommet.
  deck(21, 36, 6);
  b.add('checkpoint', 22.5 * TILE, top(6));
  const l2 = lift(38.7, top(6), -4 * TILE, 6);
  relay(25.5, top(6), l2);
  relay(34, top(6), l2);
  b.add('beetle', 29.5 * TILE, top(6), { minX: 27 * TILE, maxX: 32 * TILE });

  // C. Sommet de la tour (balise). Au bout, un plané vers la planche du fragment 1 ; l'échelle redescend.
  deck(41, 55, 2);
  b.add('checkpoint', 42.5 * TILE, top(2));
  b.fireflies(44, 50, top(2) - 30);
  b.plank(60, 1.5, 200);
  b.add('fragment', 60.75 * TILE, 200 - 36, { index: 0 });
  ladder(56.5, top(2), 6 * TILE);

  // D. Plancher du milieu. Un levier haut perché pour la nacelle.
  deck(54, 76, 8);
  b.add('checkpoint', 59 * TILE, top(8));
  b.add('windbag', 66 * TILE, top(8));
  const n1 = nacelle(77.6, top(8), 6 * TILE, 150, 7);
  highLever(72, top(8) - 114, n1);
  b.arc(78, 84, top(8) - 60, 20);

  // E. Balise. Deux relais pour la dernière poulie.
  deck(86, 101, 8);
  b.add('checkpoint', 87.5 * TILE, top(8));
  const l3 = lift(102.5, top(8), -5 * TILE, 6);
  relay(90, top(8), l3);
  relay(97.5, top(8), l3);
  b.add('puppet', 94 * TILE, top(8));

  // F. Plancher haut : coffre du fragment 2 ; au bout, un plané vers la planche du fragment 3, puis on descend.
  deck(104, 118, 3);
  b.add('chest', 115.5 * TILE, top(3), { reward: 'fragment', index: 1 });
  b.fireflies(106, 110, top(3) - 30);
  b.plank(123, 1.5, 280);
  b.add('fragment', 123.75 * TILE, 280 - 36, { index: 2 });

  // G. Plancher bas, portail.
  deck(110, 131, 9);
  b.add('checkpoint', 112 * TILE, top(9));
  b.fireflies(118, 121, top(9) - 30);
  // Sous la planche du fragment 3, un cloporte-tonnelet (idée du joueur ; escargot en 0.67.0) : sauter sur son dos le
  // fait se rouler en tonneau, qui renvoie le panda assez haut pour atteindre la planche. Second chemin, pour qui a
  // manqué le plané.
  b.add('louse', 121.5 * TILE, top(9), { minX: 120.5 * TILE, maxX: 122.5 * TILE });
  b.add('exit', 127.5 * TILE, top(9));

  for (const [col, frame, scale] of [[8, 1, 0.8], [30, 4, 0.7], [64, 2, 0.75], [94, 3, 0.7], [120, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30304);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [62, [[poupons, { v: 4 }], [balise], [ballotins, { v: 0 }], [balise], [escalier, { v: 4 }], [lumis, { v: 6 }], [balise], [grenier, { plain: true, v: 0 }], [balise]]],
    // Après la planche du fragment 3 (posé en 121 jusqu'à la 0.66.4, il la séparait du plancher haut d'où l'on plane).
    [125, [[oiseaux, { v: 4 }], [balise], [pontsCordes, { n: 2, v: 3 }], [scarabees, { n: 2, v: 0 }], [balise], [nacelleTroncon, { v: 12 }], [balise], [branchotins, { v: 0 }], [balise]]],
  ], 3047);
}
