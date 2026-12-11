// W02-05 « Le lac souterrain » : sauts au-dessus de l'eau (guide § 8.2).
// Dalles, îlots de roche, plateformes mobiles de roche (horizontales et verticales), plateformes lumineuses, un pont
// de prisme, des stalactites au-dessus des trajets. Une balise sur chaque rive ou presque : tomber à l'eau ramène là.
// Déroulé : rive → dalles et îlot (balise) → plateforme mobile → îlot → rive, Éclatillon → grande plateforme mobile
// sous une stalactite → îlot → ascenseur vers la corniche (fragment 1 sur une dalle dessous) → rive (balise) → pont de
// prisme et plateformes lumineuses → rive (balise) → ascenseur du fragment 2 → deux plateformes mobiles et un îlot →
// rive, alcôve secrète en hauteur (fragment 3) → portail.
import { LevelBuilder } from './builder';
import { balise, crabes, dalles, lac, lumis, pontPrisme, stalactites, toupieDalles, toupies } from './chunks/caves';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0205() {
  const b = new LevelBuilder('w02-05', 'Le lac souterrain', 160, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  /** Plateforme mobile : 0 petite, 1 moyenne, 2 grande ; milieu du dessus au départ, déplacement, durée d'un aller-retour. */
  const mover = (col: number, y: number, kind: number, dx: number, dy: number, period: number) =>
    b.add('mover', col * TILE, y, { kind, dx, dy, period });
  /** Îlot de roche : colonnes c0 à c1, dessus en haut de la ligne `row`, jusqu'au fond. */
  const isle = (c0: number, c1: number, row = 9) => b.block(c0, c1, row, b.rows - 1);

  // A. Rive de départ.
  b.ground(0, 14, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);

  // B. Deux dalles, un îlot (balise), une plateforme mobile, un second îlot.
  b.water(15, 40, 10);
  b.plank(16.5, 1.5, top(10) - 8);
  b.plank(20, 1.5, top(10) - 8);
  isle(23, 26);
  b.add('checkpoint', 24.5 * TILE, top(9));
  mover(28.5, top(10) - 10, 1, 240, 0, 5);
  isle(36, 39);
  b.arc(27, 34, top(10) - 50, 30);

  // C. Rive, balise, Éclatillon.
  b.ground(41, 52, 10);
  b.add('checkpoint', 43.5 * TILE, top(10));
  b.add('eclatillon', 48.5 * TILE, top(10), { minX: 45.5 * TILE, maxX: 51.5 * TILE });

  // D. Sous la voûte : grande plateforme mobile sous une stalactite, îlot, ascenseur vers la corniche.
  // Le fragment 1 est sur une dalle sous la corniche, à hauteur de l'ascenseur au plus bas.
  b.water(53, 80, 10);
  b.block(56, 78, 0, 3);
  mover(56, top(10), 2, 288, 0, 6);
  b.add('spikes', 59.5 * TILE, top(4), { down: true, fall: true, frame: 0, scale: 1.4 });
  isle(65, 67);
  mover(70, top(10), 1, 0, -150, 4);
  b.block(72, 76, 6, 6);
  b.plank(73, 1.5, top(10) - 10);
  b.add('fragment', 73.75 * TILE, top(10) - 10 - 36, { index: 0 });
  b.plank(78, 1.5, top(10) - 8);
  b.fireflies(72, 76, top(6) - 30);

  // E. Rive (balise), pont de prisme de six secondes, plateformes lumineuses, îlot, dalle.
  b.ground(81, 100, 10);
  b.add('checkpoint', 83.5 * TILE, top(10));
  const pr = b.add('prism', 99.5 * TILE, top(10), { period: 6 });
  b.water(101, 120, 10);
  b.add('bridge', 104 * TILE, top(10), { w: 6 * TILE, target: pr.id, kind: 1 });
  b.add('lumi', 5208, top(10) - 10);
  b.add('lumi', 5368, top(10) - 30);
  isle(114, 116);
  b.plank(118, 1.5, top(10) - 10);
  b.add('spikes', 112.4 * TILE, top(4), { down: true, fall: true, frame: 2, scale: 1.4 });
  b.block(108, 113, 0, 3);

  // F. Rive (balise). Un ascenseur dans un petit bassin monte à la corniche du fragment 2 ; on passe dessous.
  b.ground(121, 133, 10);
  b.add('checkpoint', 123.5 * TILE, top(10));
  b.water(126, 128, 10);
  mover(127.5, top(10) + 10, 0, 0, -200, 5);
  b.block(129, 132, 5, 5);
  b.add('fragment', 131 * TILE, top(5) - 36, { index: 1 });
  b.fireflies(129, 132, top(5) - 30, 'gold');

  // G. Dernier lac : deux plateformes mobiles de part et d'autre d'un îlot.
  b.water(134, 146, 10);
  mover(135.5, top(10), 1, 144, 0, 3.5);
  isle(140, 141);
  mover(143, top(10), 1, 96, 0, 3);
  b.arc(134, 146, top(10) - 50, 24);

  // H. Rive. Alcôve secrète au-dessus du chemin : une plateforme lumineuse pour y monter, la lanterne effrite l'entrée.
  b.ground(147, 159, 10);
  b.block(149, 153, 4, 7);
  b.clear(150, 152, 5, 6);
  b.set(149, 5, SECRET);
  b.set(149, 6, SECRET);
  b.shade(150, 152, 5, 6);
  b.add('lumi', 148 * TILE, top(10) - 70);
  b.add('chest', 151.5 * TILE, top(7), { reward: 'fragment', index: 2 });
  b.add('exit', 156.5 * TILE, top(10));

  b.dress(20205);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [45, [[lac, { v: 12 }], [balise], [toupies, { v: 1 }], [balise], [toupieDalles, { v: 1 }], [dalles, { v: 1 }], [balise], [pontPrisme, { v: 4 }], [balise]]],
    [85, [[lac, { v: 0 }], [balise], [lumis, { v: 2 }], [stalactites, { foe: 'crab', v: 0 }], [balise], [crabes, { v: 4 }], [balise], [toupieDalles, { v: 0 }], [balise]]],
  ], 2057);
}
