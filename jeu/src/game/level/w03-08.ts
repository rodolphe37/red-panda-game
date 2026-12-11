// W03-08 « Les toits d'ambre » : roulade sur les toits, puis plané entre les maisons (guide § 8.2).
// On court sur les toits au soleil couchant : de grands vides à planer d'un toit à l'autre, une marche d'où l'on
// retombe en boule pour traverser le mur fissuré sous une maison, des fleurs pour remonter sur les toits hauts.
// Déroulé : toit de départ, plané → balise, marche et roulade sous la maison → balise, fleur vers le toit haut,
// seconde fleur vers la cheminée du fragment 1 → grand plané → balise, scarabée, niche fissurée au pied du toit
// (fragment 2, en roulade vers la gauche) → balise, fleur vers le dernier toit → plané au-dessus de la planche du
// fragment 3 → portail.
import { LevelBuilder } from './builder';
import { balise, ballotins, garde, lumis, oiseaux, planches, pontsCordes, scarabees, trouees } from './chunks/village';
import { lengthen } from './chunks/kit';
import { BREAKABLE, TILE } from './types';

export function buildW0308() {
  const b = new LevelBuilder('w03-08', 'Les toits d\'ambre', 140, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const mid = (col: number) => (col + 0.5) * TILE;
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);

  // A. Toit de départ, puis un vide de cinq tuiles à planer.
  deck(0, 14, 5);
  b.spawn = { x: 2.5 * TILE, y: top(5) };
  b.fireflies(4, 9, top(5) - 30);
  b.arc(15, 19, top(5) + 10, 40);

  // B. Balise. Une marche de deux tuiles : en retombant en boule, le panda file dans le mur fissuré sous la maison
  // (trop haute pour un saut).
  deck(20, 28, 7);
  b.add('checkpoint', 21.5 * TILE, top(7));
  deck(29, 48, 9);
  b.block(34, 44, 5, 6);
  b.block(34, 34, 7, 8, BREAKABLE);
  b.shade(35, 44, 7, 8);
  b.fireflies(36, 43, top(9) - 30);
  // La courbe part du bord de la marche : son premier point juste au-dessus du plancher, pas dedans.
  b.arc(28, 32, top(7) - 20, -40);

  // C. Balise. Fleur vers le toit haut ; une seconde fleur, sur le toit, mène en haut de la cheminée (fragment 1).
  b.add('checkpoint', 45.5 * TILE, top(9));
  b.add('flower', 47.5 * TILE, top(9));
  deck(51, 64, 5);
  b.block(58, 59, 2, 4);
  b.add('flower', 56 * TILE, top(5));
  b.add('fragment', 59 * TILE, top(2) - 40, { index: 0 });
  b.fireflies(60, 63, top(5) - 30);

  // D. Grand plané vers le toit bas.
  b.arc(65, 69, top(5) + 20, 50);

  // E. Balise, scarabée de cuivre. Au pied du toit, une niche fermée de terre fissurée : en roulade vers la gauche (fragment 2).
  b.block(70, 84, 8, 10);
  b.add('checkpoint', 71.5 * TILE, top(8));
  b.add('beetle', 77 * TILE, top(8), { minX: 74.5 * TILE, maxX: 81 * TILE });
  b.clear(80, 84, 9, 9);
  b.block(84, 84, 9, 9, BREAKABLE);
  b.shade(80, 84, 9, 9);
  b.add('fragment', mid(81), top(10) - 24, { index: 1 });
  // Lunettes ailées (0.59.0, `game/powers.ts`) : au fond de la niche fissurée, derrière le fragment.
  b.add('power', 80.5 * TILE, top(10) - 24, { power: 'goggles' });
  b.fireflies(82, 83, top(10) - 24, 'gold');

  // F. Balise. Une fleur au bout du toit bas : elle porte au dernier toit, seul chemin vers le portail.
  deck(85, 113, 10);
  b.add('checkpoint', 87 * TILE, top(10));
  b.add('windbag', 100 * TILE, top(10));
  b.fireflies(90, 94, top(10) - 30);
  b.add('flower', 112 * TILE, top(10));

  // G. Dernier toit (balise), puis on plane vers le portail ; le fragment 3 sur une planche, en chemin.
  deck(116, 124, 5);
  b.add('checkpoint', 117.5 * TILE, top(5));
  b.plank(129.5, 1.5, 370);
  b.add('fragment', 130.25 * TILE, 370 - 36, { index: 2 });
  deck(126, 139, 10);
  b.fireflies(127, 129, top(10) - 30);
  b.add('exit', 135 * TILE, top(10));

  for (const [col, frame, scale] of [[10, 1, 0.8], [40, 4, 0.7], [62, 2, 0.75], [92, 3, 0.7], [121, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30308);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [31, [[ballotins, { v: 4 }], [balise], [trouees, { v: 18 }], [balise], [garde, { v: 4 }], [scarabees, { v: 4 }], [balise], [planches, { v: 13 }], [balise]]],
    [88, [[oiseaux, { n: 2, v: 0 }], [balise], [pontsCordes, { n: 2, v: 6 }], [lumis, { v: 8 }], [balise], [ballotins, { v: 0 }], [balise], [garde, { v: 1 }], [balise]]],
  ], 3087);
}
