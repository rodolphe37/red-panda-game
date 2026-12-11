// W03-01 « Les passerelles du matin » : premier niveau du village perché (phase 3).
// Le village est bâti dans les arbres : le sol est fait de planchers suspendus, le vide est dessous.
// Déroulé : plancher d'entrée → saut → ennemi → planches montantes → balise et coffre → planches fragiles
// → ennemi → plateforme suspendue qui monte → balise → descente → ennemi → dernier saut → portail.
// Ennemi : le scarabée de cuivre (EN10), qui file d'un bout à l'autre de sa patrouille.
import { LevelBuilder } from './builder';
import { balise, garde, lumis, nacelle, planches, pontsCordes, scarabees, trouees } from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0301() {
  const b = new LevelBuilder('w03-01', 'Les passerelles du matin', 140, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  /** Plancher suspendu : deux tuiles d'épaisseur. */
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);

  // A. Plancher d'entrée, puis un premier saut de deux tuiles.
  deck(0, 16, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(5, 10, top(10) - 30);
  b.arc(16, 19, top(10) - 40, 48);
  deck(19, 28, 10);
  b.add('beetle', 24 * TILE, top(10), { minX: 22.5 * TILE, maxX: 27 * TILE });

  // B. Planches qui montent vers la terrasse.
  b.plank(29.5, 3, top(10) - 34);
  b.fireflies(30, 31, top(10) - 34 - 30);
  b.plank(33.5, 3, top(10) - 82);
  b.fireflies(34, 35, top(10) - 82 - 30);
  deck(37, 48, 8);
  b.add('checkpoint', 39 * TILE, top(8));
  b.add('chest', 46 * TILE, top(8), { reward: 'fireflies' });
  // Fragment 1 : deux planches plus haut.
  b.plank(40.5, 2, top(8) - 72);
  b.plank(43.5, 2, top(8) - 144);
  b.add('fragment', 44.5 * TILE, top(8) - 144 - 36, { index: 0 });

  // C. Trois planches fragiles au-dessus du vide.
  // Un vide net les sépare du plancher : on ne doit pas croire qu'on y passe en marchant.
  b.add('fragile', 2476, top(8));
  b.add('fragile', 2632, top(8) + 16);
  b.add('fragile', 2788, top(8) + 32);
  deck(60, 72, 9);
  b.add('beetle', 66 * TILE, top(9), { minX: 63.5 * TILE, maxX: 71 * TILE });
  b.fireflies(61, 64, top(9) - 30);

  // D. Plateforme suspendue à ses cordes : elle monte jusqu'à la terrasse haute.
  b.add('mover', 74.6 * TILE, top(9) - 24, { kind: 3, dx: 0, dy: -(4 * TILE - 18), period: 6 });
  deck(76, 90, 5);
  b.add('checkpoint', 78 * TILE, top(5));
  // Fragment 2 : au-dessus de la terrasse.
  b.plank(83, 2, top(5) - 72);
  b.add('fragment', 84 * TILE, top(5) - 72 - 36, { index: 1 });
  b.fireflies(86, 89, top(5) - 30, 'gold');

  // E. Descente par deux planches.
  b.plank(91.5, 2.5, top(5) + 44);
  b.plank(95.5, 2.5, top(5) + 100);
  deck(99, 112, 8);
  b.add('beetle', 106 * TILE, top(8), { minX: 102.5 * TILE, maxX: 111 * TILE });

  // F. Dernier saut. Le fragment 3 est dans un coffre, sur une planche haute.
  b.arc(112, 115, top(8) - 40, 48);
  deck(115, 139, 8);
  b.add('checkpoint', 117 * TILE, top(8));
  b.plank(119.5, 2, top(8) - 72);
  b.plank(122.5, 3, top(8) - 140);
  b.add('chest', 124 * TILE, top(8) - 140, { reward: 'fragment', index: 2 });
  b.fireflies(127, 130, top(8) - 30);
  b.add('exit', 134 * TILE, top(8));

  // Feuillages, cordes et fanions de l'avant-plan : ils pendent du haut de l'écran.
  for (const [col, frame, scale] of [[9, 1, 0.8], [31, 0, 0.7], [52, 4, 0.7], [70, 2, 0.75], [94, 3, 0.7], [110, 1, 0.75], [128, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30301);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [40, [[scarabees, { v: 0 }], [balise], [pontsCordes, { v: 6 }], [trouees, { v: 19 }], [balise], [nacelle, { v: 8 }], [balise]]],
    [101, [[planches, { v: 12 }], [balise], [scarabees, { n: 2, v: 0 }], [lumis, { v: 13 }], [balise], [trouees, { v: 13 }], [balise], [garde, { v: 0 }], [balise]]],
  ], 3017);
}
