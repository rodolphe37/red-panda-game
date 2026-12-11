// W03-03 « Le marché suspendu » : chariots et chemins alternatifs (guide § 8.2).
// Les chariots du marché (P11) roulent seuls sur leurs rails, les nacelles sous leurs câbles. Deux fois, le chemin se
// dédouble : en haut, plus difficile, un fragment ; en bas, plus sûr, des ennemis.
// Déroulé : entrée, échelle vers l'allée haute (fragment 1) ou allée basse (scarabée) → chariot → balise →
// corde vers les planches fragiles du haut (fragment 2) ou nacelle du bas → balise → nacelle qui monte au grenier
// (coffre du fragment 3) → dernier chariot → portail.
import { LevelBuilder } from './builder';
import {
  balise, ballotins, nacelle as nacelleTroncon, oiseauTrouee, oiseaux, pontsCordes, scarabees, trouees,
} from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0303() {
  const b = new LevelBuilder('w03-03', 'Le marché suspendu', 132, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);
  const beam = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row);
  const nacelle = (col: number, y: number, dx: number, dy: number, period: number, h?: number) =>
    b.add('mover', col * TILE, y, { kind: 4, dx, dy, period, h });
  /** Chariot sur son rail : il roule seul d'un bout à l'autre. */
  const cart = (col: number, y: number, dx: number, period: number) => b.add('mover', col * TILE, y, { kind: 5, dx, dy: 0, period });
  const ladder = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 1, h });
  const rope = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 0, h });
  const item = (col: number, row: number, frame: number, flip = false) => b.add('decor', col * TILE, top(row), { sheet: 'vg_item', frame, flip });

  // A. Entrée du marché. L'échelle mène à l'allée haute.
  deck(0, 17, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);
  item(7, 10, 1);
  ladder(15.5, top(5), 5 * TILE);

  // B. Allée haute : fragment 1 au bout. Allée basse : un scarabée de cuivre entre les étals, un coffre de lucioles.
  deck(16, 28, 5);
  b.fireflies(18, 24, top(5) - 30);
  b.add('fragment', 27.3 * TILE, top(5) - 40, { index: 0 });
  deck(20, 37, 10);
  b.add('beetle', 26 * TILE, top(10), { minX: 23.5 * TILE, maxX: 30 * TILE });
  b.add('chest', 35 * TILE, top(10), { reward: 'fireflies' });
  item(21, 10, 3);

  // C. Premier chariot : il roule seul, on monte quand il arrive.
  cart(39.52, top(10), 7.04 * TILE, 6);
  b.arc(40, 46, top(10) - 60, 20);

  // D. Balise. En haut, une corde puis trois planches fragiles (fragment 2) ; en bas, une seconde nacelle.
  deck(48, 64, 10);
  b.add('checkpoint', 49.5 * TILE, top(10));
  b.add('windbag', 61 * TILE, top(10));
  item(62, 10, 5, true);
  beam(55, 58, 1);
  rope(57, top(2), top(10) - top(2) - 10);
  deck(58, 64, 4);
  b.add('fragile', 66.5 * TILE, top(4));
  b.add('fragile', 69.5 * TILE, top(4));
  b.add('fragile', 72.5 * TILE, top(4));
  deck(75, 80, 4);
  b.add('fragment', 78 * TILE, top(4) - 40, { index: 1 });
  nacelle(66.6, top(10), 7 * TILE, 0, 6.5, 130);

  // E. Balise. Une nacelle monte et descend dans un trou du plancher : elle porte au grenier (coffre du fragment 3).
  deck(76, 86, 10);
  b.add('checkpoint', 78 * TILE, top(10));
  nacelle(88.5, top(10), 0, -6 * TILE, 7);
  deck(90, 100, 10);
  deck(90, 96, 4);
  b.add('chest', 94 * TILE, top(4), { reward: 'fragment', index: 2 });
  b.fireflies(91, 93, top(4) - 30, 'gold');
  b.add('paperbird', 96 * TILE, top(10), { minX: 92 * TILE, maxX: 99 * TILE });

  // F. Dernier chariot, portail.
  cart(102.33, top(10), 8.54 * TILE, 7);
  b.arc(103, 110, top(10) - 60, 20);
  deck(113, 131, 10);
  b.add('checkpoint', 115 * TILE, top(10));
  item(120, 10, 2);
  b.fireflies(121, 125, top(10) - 30);
  b.add('exit', 127 * TILE, top(10));

  for (const [col, frame, scale] of [[10, 1, 0.8], [33, 4, 0.7], [62, 2, 0.75], [92, 3, 0.7], [118, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30303);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [31, [[ballotins, { v: 3 }], [balise], [oiseaux, { v: 3 }], [nacelleTroncon, { v: 12 }], [balise], [pontsCordes, { v: 1 }], [balise]]],
    [83, [[oiseaux, { n: 2, v: 3 }], [balise], [scarabees, { v: 0 }], [ballotins, { v: 1 }], [balise], [trouees, { v: 13 }], [balise], [oiseauTrouee, { v: 0 }], [balise]]],
  ], 3037);
}
