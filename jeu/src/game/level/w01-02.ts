// W01-02 « Les racines dorées » : les mécanismes de la phase 2.
// Déroulé : coffre → îlot mobile au-dessus d'un bassin → Branchotin → balise → plateformes fragiles
// → plateforme suspendue → levier et porte → balise → plateformes lumineuses → balise → grotte secrète → ennemis → portail.
// Sauts obligatoires : 2 tuiles d'écart au plus, 1,5 tuile de hauteur au plus.
import { LevelBuilder } from './builder';
import { balise, branchotins, buttes, lumis, planches, radeau, roncebulles, rondins, trouees } from './chunks/forest';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0102() {
  const b = new LevelBuilder('w01-02', 'Les racines dorées', 150, 14);
  const top = (row: number) => row * TILE;

  // A. Entrée : un panneau, puis un premier coffre à ouvrir.
  b.ground(0, 38, 11);
  b.spawn = { x: 2.5 * TILE, y: top(11) };
  b.add('sign', 5 * TILE, top(11), { frame: 0 });
  b.fireflies(6, 8, top(11) - 30);
  b.add('chest', 11.5 * TILE, top(11), { reward: 'fireflies' });
  b.add('animal', 14 * TILE, top(11), { sheet: 'env_squirrel', flip: true });

  // B. Bassin : un îlot fait la navette d'une rive à l'autre.
  b.water(16, 22, 11);
  b.add('mover', 17.5 * TILE, top(11) - 10, { kind: 1, dx: 4 * TILE, dy: 0, period: 5.5 });
  b.fireflies(17, 21, top(11) - 64);
  b.add('animal', 19.5 * TILE, top(11) - 190, { sheet: 'env_bird' });

  // C. Premier Branchotin : il prévient, puis charge. Balise avant le vide.
  b.fireflies(24, 26, top(11) - 30);
  b.add('branchotin', 31 * TILE, top(11), { minX: 27.5 * TILE, maxX: 35 * TILE });
  b.arc(29, 33, top(11) - 60, 40);
  b.add('checkpoint', 37 * TILE, top(11));

  // D. Trois plateformes fragiles au-dessus du vide ; le fragment 1 demande un saut de plus.
  b.add('fragile', 1972, top(11) - 10);
  b.add('fragile', 2140, top(11) - 40);
  b.add('fragile', 2308, top(11) - 70);
  b.add('firefly', 1972, top(11) - 60);
  b.add('firefly', 2308, top(11) - 120);
  b.add('fragment', 2140, top(11) - 40 - 122, { index: 0 });
  b.ground(51, 58, 10);
  b.fireflies(52, 55, top(10) - 30);

  // E. Plateforme suspendue : elle monte le long de la falaise.
  b.ground(59, 76, 6);
  b.add('mover', 57.6 * TILE, top(10) - 24, { kind: 3, dx: 0, dy: -(4 * TILE - 18), period: 6 });
  for (let i = 0; i < 4; i++) b.add('firefly', 57.6 * TILE, top(10) - 90 - i * 44);

  // F. Plateau : une Roncebulle garde le levier qui ouvre la porte du rempart.
  b.fireflies(60, 62, top(6) - 30);
  b.add('roncebulle', 63.5 * TILE, top(6), { minX: 61 * TILE, maxX: 65.5 * TILE });
  b.block(69, 71, 0, 5);
  // La porte est au milieu du rempart : un renfoncement d'une tuile de chaque côté.
  b.clear(69, 71, 4, 5);
  const door = b.door(70, 6);
  b.shade(69, 71, 4, 5);
  b.add('lever', 67 * TILE, top(6), { target: door.id });
  b.decor('ruin', 3, 66, top(6), { scale: 0.83 });
  b.decor('ruin', 1, 68.1, top(6), { scale: 1 });

  // G. Balise, pierre-indice, puis le vide : les plateformes lumineuses n'existent qu'éclairées par la lanterne.
  b.add('checkpoint', 73.4 * TILE, top(6));
  b.add('hint', 75.6 * TILE, top(6), { frame: 0 });
  b.add('lumi', 3800, top(6) + 12);
  b.add('lumi', 3960, top(6) + 38);
  b.add('lumi', 4120, top(6) + 64);
  b.add('lumi', 4280, top(6) + 88);
  // Fragment 2 : sur une plateforme lumineuse plus haute.
  b.add('lumi', 4120, top(6) - 26);
  b.add('fragment', 4120, top(6) - 26 - 36, { index: 1 });
  b.add('firefly', 3960, top(6) + 38 - 34);
  b.add('firefly', 4280, top(6) + 88 - 34);

  // H. Colline aux racines dorées : une grotte secrète cache le coffre du fragment 3.
  b.ground(91, 125, 8);
  b.add('checkpoint', 93 * TILE, top(8));
  b.add('hint', 95.4 * TILE, top(8), { frame: 2 });
  b.plank(96, 3, top(8) - 72);
  b.block(99, 104, 5, 7);
  b.clear(100, 103, 6, 7);
  b.block(99, 99, 6, 7, SECRET);
  b.shade(99, 103, 6, 7);
  b.add('chest', 102.2 * TILE, top(8), { reward: 'fragment', index: 2 });
  b.fireflies(96, 98, top(8) - 72 - 30);
  b.fireflies(100, 103, top(5) - 30, 'gold');

  // I. Dernier passage : un Branchotin, puis une Roncebulle.
  b.fireflies(106, 108, top(8) - 30);
  b.add('branchotin', 111.5 * TILE, top(8), { minX: 108 * TILE, maxX: 115.5 * TILE });
  b.arc(110, 114, top(8) - 60, 40);
  b.add('roncebulle', 120.5 * TILE, top(8), { minX: 117.5 * TILE, maxX: 124.5 * TILE });
  b.arc(118, 122, top(8) - 60, 40);

  // J. Un dernier saut, puis le portail.
  b.arc(125, 128, top(8) - 30, 50);
  b.ground(128, 149, 9);
  b.fireflies(131, 136, top(9) - 30);
  b.decor('ruin', 0, 140.4, top(9), { scale: 1.03 });
  b.decor('ruin', 0, 145.6, top(9), { scale: 1.03, flip: true });
  b.decor('ruin', 4, 138, top(9), { scale: 1 });
  b.add('animal', 134 * TILE, top(9) - 80, { sheet: 'env_butterfly' });
  b.add('animal', 120 * TILE, top(8) - 260, { sheet: 'env_bird' });
  b.add('exit', 143 * TILE, top(9));

  b.dress(202);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [53, [[buttes, { v: 9 }], [balise], [branchotins, { v: 5 }], [trouees, { v: 9 }], [balise], [roncebulles, { v: 0 }], [balise]]],
    [94, [[radeau, { v: 6 }], [balise], [lumis, { v: 8 }], [planches, { v: 6 }], [balise], [branchotins, { v: 0 }], [rondins, { v: 6 }], [balise], [radeau, { v: 0 }], [balise]]],
  ], 1027);
}
