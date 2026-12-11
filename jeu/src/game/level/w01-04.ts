// W01-04 « La clairière des lanternes » : l'impulsion de lanterne (guide § 8.2).
// Déroulé (§ 8.3) : un sceau endormi ouvre la première herse → plateformes lumineuses au-dessus d'un vide → balise
// → trois dalles à allumer ensemble pour libérer un sceau → Roncebulle, passage secret, Branchotin → balise
// → cabane fermée : trois dalles en escalier (facultatif, fragment) → balise → escargot → final : une dalle de chaque
// côté d'un vide franchi sur des plateformes lumineuses → herse → portail.
// Sauts obligatoires : 2 tuiles d'écart au plus, 1,5 tuile de hauteur au plus.
import { LevelBuilder } from './builder';
import {
  balise, branchotins, buttes, escargotFleur, escargots, lumis, planches, roncebulles, trouees,
} from './chunks/forest';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0104() {
  const b = new LevelBuilder('w01-04', 'La clairière des lanternes', 150, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);
  const mid = (col: number) => (col + 0.5) * TILE;

  /** Rempart jusqu'au ciel avec une herse de deux tuiles au milieu (même forme que dans W01-02). */
  const rampart = (col: number) => {
    b.block(col - 1, col + 1, 0, 8);
    b.clear(col - 1, col + 1, 9, 10);
    b.shade(col - 1, col + 1, 9, 10);
    return b.door(col, 11);
  };

  // A. Entrée calme ; un sceau endormi : la lanterne le réveille et la herse se lève.
  b.ground(0, 22, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 8, G - 30);
  const gate1 = rampart(15);
  b.add('seal', 11.5 * TILE, G, { target: gate1.id });
  b.decor('ruin', 3, 13.2, G, { scale: 0.8 });
  b.fireflies(17, 20, G - 30);
  b.add('animal', 19 * TILE, G, { sheet: 'env_squirrel', flip: true });

  // B. Un vide : trois plateformes lumineuses, qui n'existent qu'éclairées. Fragment 1 sur une quatrième, plus haute.
  b.add('hint', 21 * TILE, G, { frame: 0 });
  b.add('lumi', 1206, G - 10);
  b.add('lumi', 1366, G - 30);
  b.add('lumi', 1526, G - 16);
  b.add('lumi', 1366, G - 112);
  b.add('fragment', 1366, G - 112 - 36, { index: 0 });
  b.add('firefly', 1206, G - 10 - 34);
  b.add('firefly', 1526, G - 16 - 34);
  b.ground(33, 64, 11);

  // C. Balise, puis trois dalles à allumer en même temps : le sceau sort de ses lianes et lève la seconde herse.
  b.add('checkpoint', 35 * TILE, G);
  b.add('hint', 38 * TILE, G, { frame: 0 });
  const gate2 = rampart(59);
  const seal2 = b.add('seal', 55.5 * TILE, G, { target: gate2.id });
  for (const c of [41, 46, 51]) b.add('slab', mid(c), G, { target: seal2.id });
  b.fireflies(42, 44, G - 30);
  b.fireflies(47, 49, G - 30);
  b.arc(52, 54, G - 50, 30);
  b.add('animal', 48 * TILE, G - 230, { sheet: 'env_bird' });

  // D. Roncebulle, puis une butte : le mur fissuré cache le coffre du fragment 2. Branchotin derrière.
  b.ground(61, 100, 11);
  b.fireflies(61, 62, G - 30);
  b.add('roncebulle', 65.5 * TILE, G, { minX: 63.5 * TILE, maxX: 68 * TILE });
  b.arc(64, 67, G - 60, 30);
  b.add('hint', 69.4 * TILE, G, { frame: 2 });
  b.plank(70, 2, G - 74);
  b.block(72, 77, 8, 10);
  b.clear(73, 76, 9, 10);
  b.block(72, 72, 9, 10, SECRET);
  b.shade(72, 76, 9, 10);
  b.add('chest', 75.2 * TILE, G, { reward: 'fragment', index: 1 });
  // Bocal à lucioles (0.59.0, `game/powers.ts`) : juste derrière le passage secret, à côté du coffre.
  b.add('power', 73.6 * TILE, G - 34, { power: 'jar' });
  b.fireflies(73, 76, top(8) - 30);
  b.fireflies(74, 75, G - 30, 'gold');
  b.add('branchotin', 82 * TILE, G, { minX: 79.5 * TILE, maxX: 85 * TILE });
  b.arc(80, 84, G - 60, 40);

  // E. Balise, puis une cabane fermée. Le chemin passe par-dessus, sur deux planches : trois dalles en escalier
  // (sol, planche, planche) réveillent le sceau du toit, qui ouvre la porte de la cabane : fragment 3.
  b.add('checkpoint', 86.5 * TILE, G);
  b.plank(91, 2, G - 60);
  b.plank(94, 2, G - 120);
  b.block(97, 101, 8, 10);
  b.clear(98, 100, 9, 10);
  b.shade(98, 100, 9, 10);
  const hut = b.door(97, 11);
  const seal3 = b.add('seal', 99.5 * TILE, top(8), { target: hut.id });
  b.add('slab', mid(88.5), G, { target: seal3.id });
  b.add('slab', 92 * TILE, G - 60, { target: seal3.id });
  b.add('slab', 95 * TILE, G - 120, { target: seal3.id });
  b.add('chest', 99.2 * TILE, G, { reward: 'fragment', index: 2 });
  b.fireflies(98, 100, G - 30, 'gold');
  b.fireflies(91, 92, G - 60 - 70);
  b.fireflies(94, 95, G - 120 - 70);

  // F. Balise, un escargot, puis le final : une dalle sur chaque rive d'un vide traversé sur des plateformes lumineuses.
  b.ground(101, 114, 11);
  b.add('checkpoint', 104.5 * TILE, G);
  b.add('snail', 109 * TILE, G, { minX: 107 * TILE, maxX: 112 * TILE });
  b.arc(107, 111, G - 60, 30);
  const gate4 = rampart(131);
  const seal4 = b.add('seal', 127.5 * TILE, G, { target: gate4.id });
  b.add('slab', mid(113), G, { target: seal4.id });
  const p0 = 115 * TILE;
  b.add('lumi', p0 + 102, G - 10);
  b.add('lumi', p0 + 262, G - 24);
  b.add('lumi', p0 + 422, G - 10);
  b.add('firefly', p0 + 102, G - 10 - 34);
  b.add('firefly', p0 + 262, G - 24 - 34);
  b.add('firefly', p0 + 422, G - 10 - 34);
  b.ground(125, 149, 11);
  b.add('slab', mid(125.5), G, { target: seal4.id });

  // G. Derrière la dernière herse, le portail.
  b.fireflies(133, 137, G - 30);
  b.decor('ruin', 0, 140.4, G, { scale: 1.03 });
  b.decor('ruin', 0, 145.6, G, { scale: 1.03, flip: true });
  b.add('animal', 136 * TILE, G - 80, { sheet: 'env_butterfly' });
  b.add('exit', 143 * TILE, G);

  b.dress(404);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  // 0.68.0 : passage déplacé (colonne 54 → 41) : il séparait les dalles et le passage qu'elles ouvrent, laissés à 80 cases l'un
  // de l'autre depuis la 0.58.0 ; `splice` refuse désormais une telle coupure.
  return lengthen(b.build(), [
    [41, [[lumis, { v: 6 }], [balise], [roncebulles, { v: 2 }], [planches, { v: 11 }], [balise], [escargots, { v: 6 }], [trouees, { v: 18 }], [balise]]],
    [106, [[branchotins, { v: 1 }], [balise], [lumis, { v: 0 }], [buttes, { v: 12 }], [balise], [roncebulles, { n: 2, v: 0 }], [balise], [escargotFleur, { v: 3 }], [balise]]],
  ], 1047);
}
