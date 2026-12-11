// W02-01 « La galerie des échos » : premier niveau des grottes de cristal (phase 3).
// Déroulé : entrée calme → pointes au sol → premier Éclatillon → bassin souterrain → balise → voûte basse aux
// stalactites (ne pas sauter) → corniche de l'Éclatillon → marches → balise → gouffre aux plateformes lumineuses
// → balise → champ de pointes → îlot du coffre → portail.
// Sauts obligatoires : 2 tuiles d'écart au plus, 1,5 tuile de hauteur au plus.
import { LevelBuilder } from './builder';
import { balise, courant, dalles, eclats, lumis, pointes, salleSecrete } from './chunks/caves';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0201() {
  const b = new LevelBuilder('w02-01', 'La galerie des échos', 150, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;

  // A. Entrée de la galerie.
  b.ground(0, 30, 11);
  b.spawn = { x: 2.5 * TILE, y: top(11) };
  b.fireflies(5, 10, top(11) - 30);
  b.add('hint', 13 * TILE, top(11), { frame: 1 });

  // B. Premières pointes : un saut suffit. Puis le premier Éclatillon, qui bondit vers le panda.
  b.add('spikes', 19.5 * TILE, top(11), { frame: 0 });
  b.arc(18, 21, top(11) - 50, 44);
  b.add('eclatillon', 26 * TILE, top(11), { minX: 23 * TILE, maxX: 29.5 * TILE });

  // C. Bassin souterrain : deux dalles de roche pour le traverser.
  b.water(31, 36, 11);
  b.plank(32, 1.5, top(11) - 8);
  b.plank(34.5, 1.5, top(11) - 8);
  b.arc(31, 36, top(11) - 56, 30);

  // D. Balise. Le fragment 1 est au-dessus de l'entrée de la voûte, par deux dalles.
  b.ground(37, 58, 10);
  b.add('checkpoint', 39 * TILE, top(10));
  b.plank(40.5, 2, top(10) - 70);
  b.plank(43, 2, top(10) - 140);
  b.add('fragment', 44 * TILE, top(10) - 140 - 36, { index: 0 });
  // Voûte basse : trois tuiles de haut, des stalactites au plafond. On avance sans sauter.
  b.block(46, 56, 0, 6);
  b.add('spikes', 48.5 * TILE, top(7), { down: true, frame: 0 });
  b.add('spikes', 51.5 * TILE, top(7), { down: true, frame: 1 });
  b.add('spikes', 54.5 * TILE, top(7), { down: true, frame: 2 });
  b.fireflies(47, 55, top(10) - 26);

  // E. Un trou, puis la corniche d'un Éclatillon : la lanterne ou une roulade le calme.
  b.arc(58, 61, top(10) - 40, 46);
  b.ground(61, 76, 10);
  b.add('eclatillon', 68.5 * TILE, top(10), { minX: 64 * TILE, maxX: 73 * TILE });
  b.fireflies(63, 66, top(10) - 30);

  // F. Deux marches, une balise et un coffre.
  b.ground(77, 80, 9);
  b.ground(81, 92, 8);
  b.add('checkpoint', 83 * TILE, top(8));
  b.add('chest', 87 * TILE, top(8), { reward: 'fireflies' });
  b.add('hint', 90.6 * TILE, top(8), { frame: 0 });

  // G. Le gouffre : quatre plateformes lumineuses, que la lanterne fait apparaître. Le fragment 2 est sur une cinquième.
  b.add('lumi', 4568, top(8) + 12);
  b.add('lumi', 4728, top(8) + 38);
  b.add('lumi', 4888, top(8) + 64);
  b.add('lumi', 5048, top(8) + 88);
  b.add('lumi', 4888, top(8) - 26);
  b.add('fragment', 4888, top(8) - 26 - 40, { index: 1 });
  b.add('gold', 4728, top(8) + 38 - 34);

  // H. Balise, champ de pointes, Éclatillon.
  b.ground(107, 149, 10);
  b.add('checkpoint', 109 * TILE, top(10));
  b.add('spikes', 113.5 * TILE, top(10), { frame: 1 });
  b.arc(112, 115, top(10) - 50, 44);
  b.add('spikes', 117.5 * TILE, top(10), { frame: 2, flip: true });
  b.arc(116, 119, top(10) - 50, 44);

  // I. Fragment 3 : un coffre sur un îlot de roche, atteint par deux dalles. On passe aussi dessous.
  b.plank(121.5, 2, top(10) - 70);
  b.plank(124, 1.5, top(10) - 138);
  b.block(126, 129, 6, 6);
  b.add('chest', 127.6 * TILE, top(6), { reward: 'fragment', index: 2 });
  b.add('eclatillon', 135.5 * TILE, top(10), { minX: 131 * TILE, maxX: 139.5 * TILE });
  b.fireflies(131, 134, top(10) - 30);
  b.add('exit', 144 * TILE, top(10));

  b.dress(20201);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [40, [[dalles, { v: 6 }], [balise], [eclats, { v: 0 }], [pointes, { v: 2 }], [balise], [lumis, { v: 2 }], [balise]]],
    [110, [[pointes, { v: 3 }], [balise], [eclats, { n: 2, v: 0 }], [salleSecrete, { plain: true, v: 0 }], [balise], [dalles, { v: 7 }], [balise], [courant, { v: 11 }], [balise]]],
  ], 2017);
}
