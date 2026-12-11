// W01-01 « Sentier des lucioles » : tranche verticale de la phase 1.
// Déroulé (guide § 8.3) : entrée calme → saut → plateformes → ennemi → balise → fleur élastique
// → îlots → passage secret → balise → dernier passage → portail.
// Sauts obligatoires : 2 tuiles d'écart au plus, 1,5 tuile de hauteur au plus.
import { LevelBuilder } from './builder';
import { balise, buttes, fleur, planches, roncebulles, terrier, trouees } from './chunks/forest';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0101() {
  const b = new LevelBuilder('w01-01', 'Sentier des lucioles', 166, 14);
  const top = (row: number) => row * TILE;

  // A. Entrée calme : marcher, ramasser.
  b.ground(0, 19, 11);
  b.spawn = { x: 2.5 * TILE, y: top(11) };
  b.fireflies(6, 11, top(11) - 30);

  // B. Premier saut (2 tuiles), puis trois plateformes fines.
  b.arc(19, 22, top(11) - 40, 50);
  b.ground(22, 33, 11);
  b.plank(25, 4, top(11) - 72);
  b.fireflies(26, 27, top(11) - 72 - 30);
  b.plank(30, 3, top(11) - 144);
  b.fireflies(30, 32, top(11) - 144 - 30);
  // Fragment 1 : visible mais difficile, sur une petite plateforme haute.
  b.plank(26, 2, top(11) - 216);
  b.add('fragment', 27 * TILE, top(11) - 216 - 36, { index: 0 });

  // C. Marche d'une tuile, puis la première Roncebulle.
  b.ground(34, 60, 10);
  b.fireflies(35, 38, top(10) - 30);
  b.add('roncebulle', 46 * TILE, top(10), { minX: 41 * TILE, maxX: 52 * TILE });
  b.arc(44, 48, top(10) - 60, 40);

  // D. Première balise, avant la séquence de sauts.
  b.add('checkpoint', 57 * TILE, top(10));

  // E. Deux trous, puis la fleur élastique pour franchir la falaise.
  b.arc(60, 63, top(10) - 40, 50);
  b.ground(63, 66, 10);
  b.arc(66, 69, top(10) - 30, 40);
  b.ground(69, 72, 11);
  b.add('flower', 71 * TILE, top(11));
  for (let i = 1; i <= 3; i++) b.add('firefly', 71 * TILE, top(11) - 40 - i * 44);
  b.ground(73, 78, 8);
  b.fireflies(75, 76, top(8) - 30, 'gold');
  b.ground(79, 90, 10);
  b.fireflies(81, 86, top(10) - 30);

  // F. Îlots flottants.
  b.block(93, 95, 10, 11);
  b.fireflies(93, 95, top(10) - 30);
  b.block(98, 100, 9, 10);
  b.fireflies(98, 100, top(9) - 30);
  b.plank(103, 3, top(9));
  b.fireflies(103, 105, top(9) - 30);

  // G. Passage secret : des blocs fissurés qui s'effritent sous la lanterne. Le fragment 2 est caché dedans.
  // Le creux ne fait qu'une tuile de profondeur, pour en ressortir d'un saut simple.
  b.ground(106, 125, 10);
  b.block(112, 114, 10, 10, SECRET);
  b.add('fragment', 113.5 * TILE, top(10) + 24, { index: 1 });
  b.fireflies(108, 110, top(10) - 30);
  b.fireflies(116, 118, top(10) - 30);
  b.add('checkpoint', 121 * TILE, top(10));

  // H. Dernier passage : Roncebulle, puis une fleur vers le fragment 3.
  b.arc(125, 128, top(10) - 40, 50);
  b.ground(128, 139, 10);
  b.add('roncebulle', 134 * TILE, top(10), { minX: 130 * TILE, maxX: 138 * TILE });
  b.arc(132, 136, top(10) - 60, 40);
  b.ground(140, 147, 9);
  b.fireflies(141, 144, top(9) - 30);
  b.add('flower', 146 * TILE, top(9));
  b.plank(148, 3, top(9) - 170);
  b.add('fragment', 149.5 * TILE, top(9) - 170 - 36, { index: 2 });

  // I. Portail final.
  b.ground(148, 165, 10);
  b.fireflies(151, 156, top(10) - 30);
  b.add('exit', 160 * TILE, top(10));

  // J. Phase 2 : un panneau, un coffre sur le plateau, une pierre-indice avant le passage secret, des ruines et des animaux.
  b.add('sign', 4.6 * TILE, top(11), { frame: 0 });
  b.add('chest', 77.4 * TILE, top(8), { reward: 'fireflies' });
  b.add('hint', 110.6 * TILE, top(10), { frame: 2 });
  b.decor('ruin', 4, 55.2, top(10), { scale: 1.03 });
  b.decor('ruin', 1, 88.5, top(10), { scale: 1 });
  b.decor('ruin', 3, 119, top(10), { scale: 0.92 });
  b.decor('ruin', 2, 153.5, top(10), { layer: 'far', scale: 1.7 });
  b.decor('ruin', 0, 157.4, top(10), { scale: 1.03 });
  b.decor('ruin', 0, 162.6, top(10), { scale: 1.03, flip: true });
  b.add('animal', 13.5 * TILE, top(11), { sheet: 'env_squirrel' });
  b.add('animal', 84 * TILE, top(10), { sheet: 'env_squirrel', flip: true });
  b.add('animal', 30 * TILE, top(11) - 300, { sheet: 'env_bird' });
  b.add('animal', 100 * TILE, top(9) - 250, { sheet: 'env_bird' });
  b.add('animal', 9 * TILE, top(11) - 60, { sheet: 'env_butterfly' });
  b.add('animal', 58.5 * TILE, top(10) - 70, { sheet: 'env_butterfly' });
  b.add('animal', 143 * TILE, top(9) - 70, { sheet: 'env_butterfly' });
  b.dress(101);

  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [58, [[buttes, { v: 19 }], [balise], [roncebulles, { v: 6 }], [balise], [trouees, { v: 15 }], [planches, { v: 12 }], [balise]]],
    [122, [[fleur, { v: 2 }], [balise], [roncebulles, { v: 4 }], [terrier, { plain: true, v: 0 }], [balise], [buttes, { v: 14 }], [balise], [trouees, { v: 3 }], [balise]]],
  ], 1017);
}
