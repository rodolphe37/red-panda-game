// W03-02 « Les ateliers du vent » : leviers et poulies (guide § 8.2).
// Nouveautés : la plateforme suspendue à sa poulie, arrêtée tant qu'on n'a pas actionné son levier ; la nacelle qui
// roule sous un câble ; l'échelle et la corde du village (on y grimpe comme aux lianes).
// Déroulé : plancher d'entrée, levier → la poulie monte à l'atelier (balise) → levier → nacelle au-dessus du vide →
// balise, échelle vers un grenier (fragment 1) → plancher bas (balise) → levier, seconde poulie → corde jusqu'à une
// planche haute (fragment 2) → levier, longue nacelle → balise, plancher sous l'atelier (coffre du fragment 3) et
// échelle pour remonter → portail.
import { LevelBuilder } from './builder';
import {
  balise, nacelle as nacelleTroncon, planches, pontsCordes, poupons, scarabeePont, scarabees, trouees,
} from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0302() {
  const b = new LevelBuilder('w03-02', 'Les ateliers du vent', 142, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const mid = (col: number) => (col + 0.5) * TILE;
  /** Plancher suspendu : deux tuiles d'épaisseur. */
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);
  /** Poutre d'une tuile où s'accrochent poulies, cordes et roues. */
  const beam = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row);
  /** Plateforme suspendue à une poulie : milieu x (colonne), dessus au départ, montée (u, négatif), poulie accrochée sous la ligne `beamRow`. */
  const lift = (col: number, y: number, dy: number, beamRow: number, period = 6) =>
    b.add('mover', col * TILE, y, { kind: 3, dx: 0, dy, period, h: y - (top(beamRow + 1) + 33) });
  const nacelle = (col: number, y: number, dx: number, h: number, period: number) => b.add('mover', col * TILE, y, { kind: 4, dx, dy: 0, period, h });
  const lever = (col: number, y: number, target: { id: string }) => b.add('lever', col * TILE, y, { target: target.id });
  const gear = (col: number, y: number, scale = 1, flip = false, sheet = 'vg_gear') => b.add('decor', col * TILE, y, { sheet, frame: 0, scale, flip });
  const ladder = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 1, h });
  const rope = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 0, h });

  // A. Plancher d'entrée. Le levier met en marche la poulie qui monte à l'atelier.
  deck(0, 14, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);
  beam(15, 17, 2);
  const l1 = lift(16.5, top(10), -4 * TILE, 2);
  lever(11.5, top(10), l1);
  // La grande roue du mécanisme (P13), à moitié dans le plancher : elle tourne quand la poulie est en marche.
  b.add('decor', 13.7 * TILE, top(10) - 12, { sheet: 'vg_bigwheel', scale: 1.4, target: l1.id });
  for (let y = top(10) - 60; y > top(6); y -= 50) b.add('firefly', mid(16), y);

  // B. L'atelier : balise, un Poupon-poulie. Un levier pour la nacelle.
  deck(18, 33, 6);
  b.add('checkpoint', 19.5 * TILE, top(6));
  b.add('puppet', 26 * TILE, top(6));
  b.add('chest', 24 * TILE, top(6), { reward: 'fireflies' });
  const n1 = nacelle(35.3, top(6), 5.5 * TILE, 160, 7);
  lever(31.5, top(6), n1);
  b.arc(35, 40, top(6) - 60, 20);

  // C. Balise. Une échelle monte au grenier : fragment 1.
  deck(42, 56, 6);
  b.add('checkpoint', 43.5 * TILE, top(6));
  deck(48, 53, 2);
  ladder(47.5, top(2), 4 * TILE);
  b.add('fragment', 52 * TILE, top(2) - 40, { index: 0 });
  b.fireflies(49, 51, top(2) - 30, 'gold');
  gear(52.5, top(4), 0.7, true);

  // D. Plancher bas (on y saute), balise. Levier, seconde poulie vers le plancher haut.
  deck(59, 75, 10);
  b.add('checkpoint', 61.5 * TILE, top(10));
  b.add('beetle', 68 * TILE, top(10), { minX: 65 * TILE, maxX: 71 * TILE });
  beam(76, 79, 1);
  const l2 = lift(77.5, top(10), -5 * TILE, 1, 7);
  lever(73.5, top(10), l2);
  b.add('decor', 75.2 * TILE, top(10) - 12, { sheet: 'vg_bigwheel', scale: 1.4, flip: true, target: l2.id });
  for (let y = top(10) - 60; y > top(5); y -= 50) b.add('firefly', mid(77), y);

  // E. Plancher haut. Une corde pend de la poutre : en haut, un saut vers la planche du fragment 2.
  deck(79, 95, 5);
  b.add('checkpoint', 81.5 * TILE, top(5));
  beam(88, 90, 0);
  rope(89.5, top(1), top(5) - top(1) - 10);
  b.plank(90.8, 2, 120);
  b.add('fragment', 91.8 * TILE, 120 - 36, { index: 1 });

  // F. Levier : longue nacelle au-dessus du vide.
  const n2 = nacelle(97.2, top(5), 10 * TILE, 150, 10);
  lever(94, top(5), n2);
  b.arc(98, 106, top(5) - 60, 20);

  // G. Balise. Au bout du plancher, on peut descendre sous l'atelier : le coffre du fragment 3, et une échelle pour
  // remonter.
  deck(109, 120, 5);
  b.add('checkpoint', 110.5 * TILE, top(5));
  deck(113, 126, 10);
  b.add('chest', 115.5 * TILE, top(10), { reward: 'fragment', index: 2 });
  b.fireflies(117, 119, top(10) - 30);
  ladder(121.5, top(5), 5 * TILE);
  gear(118, top(7), 0.7, true, 'vg_pulley');

  // H. Dernier plancher, portail.
  deck(124, 141, 5);
  b.add('puppet', 130 * TILE, top(5), { phase: 0.5 });
  b.fireflies(127, 131, top(5) - 30);
  b.add('exit', 137 * TILE, top(5));

  for (const [col, frame, scale] of [[9, 1, 0.8], [40, 0, 0.7], [70, 2, 0.75], [104, 3, 0.7], [134, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30302);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  // 0.68.0 : passage déplacé (colonne 13 → 8) : il séparait le levier et la poulie qu'il met en marche, laissés à 80 cases l'un
  // de l'autre depuis la 0.58.0 ; `splice` refuse désormais une telle coupure.
  return lengthen(b.build(), [
    [8, [[poupons, { v: 6 }], [balise], [scarabees, { v: 6 }], [nacelleTroncon, { v: 8 }], [balise], [trouees, { v: 12 }], [balise]]],
    [63, [[pontsCordes, { v: 0 }], [balise], [poupons, { n: 2, v: 6 }], [planches, { v: 0 }], [balise], [scarabees, { v: 4 }], [balise], [scarabeePont, { v: 0 }], [balise]]],
  ], 3027);
}
