// W03-06 « Les greniers fleuris » : combinaisons intérieures (guide § 8.2).
// Trois greniers, trois petites énigmes : une fleur pour monter au grenier du levier qui lève la herse ; une caisse à
// pousser d'une étagère (le fragment) à l'autre (la sortie haute) ; un levier enfermé dans un placard,
// que l'onde de la lanterne actionne à travers la cloison.
// Déroulé : entrée → grenier 1 : fleur, soupente (fragment 1, levier), herse → balise, fleur vers le grenier 2 →
// grenier 2 : caisse sous l'étagère du fragment 2, poussée vers la sortie haute → balise, échelle → grenier 3 : échelle vers la soupente
// (coffre du fragment 3), placard du levier, herse → portail.
import { LevelBuilder } from './builder';
import {
  balise, ballotins, escalier, grenier, oiseauTrouee, oiseaux, planches, pontsCordes, poupons, scarabees, trouees,
} from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0306() {
  const b = new LevelBuilder('w03-06', 'Les greniers fleuris', 132, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const mid = (col: number) => (col + 0.5) * TILE;
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);
  const ladder = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 1, h });
  const pot = (col: number, row: number, frame: number) => b.add('decor', col * TILE, top(row), { sheet: 'vg_item', frame, scale: 0.9 });

  // A. Entrée.
  deck(0, 10, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);

  // B. Grenier 1. La fleur fait monter à la soupente : le fragment 1 et le levier de la herse.
  deck(11, 48, 10);
  b.block(11, 34, 1, 2);
  b.block(34, 34, 3, 7);
  const door1 = b.door(34, 10);
  b.shade(12, 33, 3, 9);
  b.add('flower', 23 * TILE, top(10));
  deck(25, 31, 6);
  b.add('fragment', 27 * TILE, top(6) - 40, { index: 0 });
  b.add('lever', 30 * TILE, top(6), { target: door1.id });
  b.fireflies(14, 19, top(10) - 30);
  pot(16, 10, 4);

  // C. Balise. Une fleur au bout du plancher : le rebond appuyé porte jusqu'au grenier 2.
  b.add('checkpoint', 36.5 * TILE, top(10));
  b.add('windbag', 41 * TILE, top(10));
  b.add('flower', 47 * TILE, top(10));
  b.arc(47, 51, top(6) - 40, 50);

  // D. Grenier 2. La caisse est à l'entrée, sous l'étagère du fragment 2 ; poussée jusqu'à l'autre étagère, elle
  // mène à la sortie haute (trop haute pour un saut depuis le plancher). Le panda arrive sur le plancher, à gauche de
  // la caisse : il a la place de la pousser (0.71.1 : un seuil d'une tuile, au ras du dessus de la caisse, l'en empêchait).
  // Poussée vers l'entrée, elle tombe au plancher d'en bas et revient à sa place (`home`).
  deck(50, 70, 6);
  b.block(50, 72, 0, 0);
  b.block(71, 72, 3, 7);
  b.shade(51, 70, 1, 5);
  b.add('checkpoint', 52.5 * TILE, top(6));
  b.add('crate', mid(51), top(6), { home: true });
  b.plank(51, 1.6, top(6) - 125);
  b.add('fragment', 51.8 * TILE, top(6) - 125 - 36, { index: 1 });
  b.plank(64, 5, top(6) - 125);
  b.fireflies(64, 68, top(6) - 125 - 30);
  pot(68.5, 6, 2);

  // E. Dehors, au niveau des toits (balise). Une échelle redescend au grenier 3.
  deck(73, 90, 3);
  b.add('checkpoint', 74.5 * TILE, top(3));
  b.add('paperbird', 82 * TILE, top(3), { minX: 78 * TILE, maxX: 87 * TILE });
  b.fireflies(77, 80, top(3) - 30);
  ladder(91.5, top(3), 7 * TILE);

  // F. Grenier 3. Échelle vers la soupente (coffre du fragment 3) ; le levier est enfermé dans un placard :
  // l'onde de la lanterne passe la cloison.
  deck(86, 131, 10);
  b.block(92, 115, 0, 3);
  b.shade(93, 113, 4, 9);
  deck(94, 99, 6);
  ladder(93.5, top(6), 4 * TILE);
  b.add('chest', 98 * TILE, top(6), { reward: 'fragment', index: 2 });
  // Le placard, accolé à la soupente sous le toit : on passe dessous.
  b.block(100, 103, 4, 7);
  b.clear(101, 102, 4, 5);
  b.block(114, 114, 4, 7);
  const door2 = b.door(114, 10);
  b.add('lever', 102 * TILE, top(6), { target: door2.id });
  b.add('beetle', 109 * TILE, top(10), { minX: 107.5 * TILE, maxX: 112 * TILE });
  pot(101, 10, 5);

  // G. Sortie, portail.
  b.add('checkpoint', 117 * TILE, top(10));
  b.fireflies(119, 123, top(10) - 30);
  b.add('exit', 127.5 * TILE, top(10));

  for (const [col, frame, scale] of [[6, 1, 0.8], [42, 4, 0.7], [80, 2, 0.75], [124, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30306);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [38, [[grenier, { plain: true, v: 0 }], [balise], [ballotins, { v: 6 }], [balise], [oiseauTrouee, { v: 4 }], [oiseaux, { v: 3 }], [balise], [planches, { v: 13 }], [balise]]],
    [118, [[scarabees, { n: 2, v: 1 }], [balise], [poupons, { n: 2, v: 0 }], [pontsCordes, { v: 4 }], [balise], [trouees, { v: 2 }], [balise], [escalier, { v: 0 }], [balise]]],
  ], 3067);
}
