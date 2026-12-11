// W03-05 « Les plateformes de l'horloger » : mouvement vertical (guide § 8.2).
// Les plateformes de l'horloger montent et descendent seules, réglées en décalé comme les rouages d'une horloge :
// on attend la bonne, on saute de l'une à l'autre.
// Déroulé : entrée → escalier de trois plateformes décalées → balise, plateforme qui plonge vers l'atelier du bas
// (coffre du fragment 1) → échelle → balise, deux plateformes en opposition jusqu'au plancher du sommet (fragment 2) →
// descente → balise, vague de trois plateformes (fragment 3 au-dessus de la dernière) → portail.
import { LevelBuilder } from './builder';
import {
  balise, ballotins, branchotins, garde, lumis, nacelle, oiseaux, planches, poupons, scarabees, trouees,
} from './chunks/village';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0305() {
  const b = new LevelBuilder('w03-05', 'Les plateformes de l\'horloger', 132, 14);
  b.theme = 'village';
  const top = (row: number) => row * TILE;
  const deck = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row + 1);
  const beam = (c0: number, c1: number, row: number) => b.block(c0, c1, row, row);
  /** Plateforme de l'horloger : départ en `y`, course `dy`, cycle, décalage ; avec `beamRow`, poulie sous la poutre. */
  const lift = (col: number, y: number, dy: number, period: number, phase: number, beamRow?: number) =>
    b.add('mover', col * TILE, y, { kind: 3, dx: 0, dy, period, phase, h: beamRow === undefined ? undefined : y - (top(beamRow + 1) + 33) });
  const gear = (col: number, y: number, scale = 1, flip = false) => b.add('decor', col * TILE, y, { sheet: 'vg_gear', frame: 0, scale, flip });
  const ladder = (col: number, topY: number, h: number) => b.add('vine', col * TILE, topY, { kind: 1, h });

  // A. Entrée de l'horlogerie.
  deck(0, 12, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);

  // B. Escalier de trois plateformes : chacune un tiers de tour en retard sur la précédente.
  beam(13, 23, 1);
  lift(14.6, top(10), -4 * TILE, 6, 0, 1);
  lift(17.9, top(10), -4 * TILE, 6, 1 / 3, 1);
  lift(21.2, top(10), -4 * TILE, 6, 2 / 3, 1);
  gear(16.25, top(2), 0.7);
  gear(19.55, top(2), 0.7, true);
  b.arc(14, 22, top(6) - 40, 30);

  // C. Balise. Une plateforme plonge vers l'atelier du bas : le coffre du fragment 1 est au fond, à gauche.
  deck(24, 36, 6);
  b.add('checkpoint', 25.5 * TILE, top(6));
  b.add('beetle', 31 * TILE, top(6), { minX: 29 * TILE, maxX: 34 * TILE });
  lift(38.5, top(6), 6 * TILE, 7, 0);
  deck(40, 52, 12);
  b.add('chest', 41 * TILE, top(12), { reward: 'fragment', index: 0 });
  b.fireflies(43, 47, top(12) - 30);
  b.add('paperbird', 47 * TILE, top(12), { minX: 43 * TILE, maxX: 50 * TILE });

  // D. Échelle vers le plancher du milieu (balise). Deux plateformes en opposition : quand l'une est en haut, l'autre
  // est en bas ; on passe de la première à la seconde, qui monte au sommet.
  ladder(52.5, top(7), 5 * TILE);
  deck(53, 66, 7);
  b.add('checkpoint', 55 * TILE, top(7));
  gear(60, top(9), 0.9);
  beam(66, 69, 0);
  lift(68.5, top(7), -3 * TILE, 5, 0, 0);
  lift(70.8, top(6), -4 * TILE, 5, 0.5);

  // E. Plancher du sommet : fragment 2 gardé par un ballotin de vent. On redescend en sautant.
  deck(73, 90, 2);
  b.add('checkpoint', 74.5 * TILE, top(2));
  b.add('windbag', 81 * TILE, top(2));
  b.add('fragment', 87.5 * TILE, top(2) - 40, { index: 1 });
  b.fireflies(75, 78, top(2) - 30);

  // F. Balise. Vague de trois plateformes au-dessus du vide ; le fragment 3 au-dessus de la dernière, en haut.
  deck(92, 110, 10);
  b.add('checkpoint', 94 * TILE, top(10));
  gear(100, top(7), 1.1);
  lift(112.5, top(10), -3 * TILE, 4.5, 0);
  lift(115.2, top(10), -3 * TILE, 4.5, 0.25);
  lift(117.9, top(10), -3 * TILE, 4.5, 0.5);
  b.add('fragment', 117.9 * TILE, top(7) - 100, { index: 2 });

  // G. Dernier plancher, portail.
  deck(120, 131, 8);
  b.fireflies(122, 125, top(8) - 30);
  b.add('exit', 127.5 * TILE, top(8));

  for (const [col, frame, scale] of [[8, 1, 0.8], [33, 4, 0.7], [62, 2, 0.75], [97, 3, 0.7], [124, 0, 0.7]] as const) {
    b.add('decor', col * TILE, top(0) - 12, { sheet: 'vg_fg', frame, layer: 'front', scale });
  }
  b.dress(30305);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [11, [[trouees, { v: 9 }], [balise], [nacelle, { v: 8 }], [balise], [garde, { v: 4 }], [oiseaux, { v: 0 }], [balise], [planches, { v: 9 }], [balise]]],
    [95, [[ballotins, { v: 0 }], [balise], [poupons, { v: 1 }], [lumis, { v: 1 }], [balise], [scarabees, { v: 4 }], [balise], [branchotins, { v: 0 }], [balise]]],
  ], 3057);
}
