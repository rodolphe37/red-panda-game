// W01-06 « Le vallon des vents » : déblocage du plané (guide § 8.2). Plus de compte de planés à partir d'ici.
// Déroulé : un vide trop large pour un saut, qu'on franchit en planant → une falaise de cinq tuiles : un courant
// ascendant monte du puits à son pied → balise, escargot → le vallon : trois courants au-dessus d'un grand vide, de l'un
// à l'autre (fragment 1 sur une planche basse, au fond) → balise, Roncebulle → un courant pour monter sur un plateau, où
// une cabane au mur fissuré garde le coffre du fragment 3 → longue descente en plané
// relancée par un courant (fragment 2 sur une planche, en revenant vers la gauche du haut du courant) → balise,
// Branchotin → un dernier courant jusqu'au portail.
// Repères : un saut monte de 97 u ; en plané, le panda tombe de 100 u/s et avance de 220 u/s pendant 1,5 s au plus.
// Dans un courant, il monte en planant et reste en surplace en haut, le haut de son corps au haut de la colonne.
// Au pied d'un mur, le courant remplit tout le puits : en poussant vers le mur, on reste dedans jusqu'en haut.
import { LevelBuilder } from './builder';
import {
  balise, branchotins, courant, escargotFleur, escargots, roncebulles, rondins, souches, trouees,
} from './chunks/forest';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0106() {
  const b = new LevelBuilder('w01-06', 'Le vallon des vents', 150, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);
  const mid = (col: number) => (col + 0.5) * TILE;
  const BOTTOM = top(14);

  /** Courant ascendant centré sur `col`, du fond du niveau jusqu'à `topY`. */
  const wind = (col: number, topY: number, w = 110) => b.add('wind', mid(col), BOTTOM, { w, h: BOTTOM - topY });

  // A. Entrée ; un vide de cinq tuiles : trop large pour un saut, on plane.
  b.ground(0, 12, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 9, G - 30);
  b.arc(12, 18, G - 40, 70);
  b.ground(18, 26, 11);
  b.fireflies(20, 24, G - 30);
  b.add('animal', 22 * TILE, G - 200, { sheet: 'env_bird' });

  // B. Une falaise de cinq tuiles ; à son pied, un puits d'où monte un courant.
  const S1 = top(6);
  wind(28.5, S1 - 90, 4 * TILE);
  b.ground(31, 44, 6);
  for (let y = S1 - 40; y < G; y += 60) b.add('firefly', mid(28.5), y);

  // C. Balise, escargot, puis le vallon : trois courants au-dessus d'un grand vide. Fragment 1 sur une planche basse,
  // au fond : il faut y descendre en planant, puis remonter par le courant suivant.
  b.add('checkpoint', 33.5 * TILE, S1);
  b.add('snail', 40 * TILE, S1, { minX: 37.5 * TILE, maxX: 43 * TILE });
  b.arc(38, 42, S1 - 60, 30);
  wind(48.5, 150, 130);
  wind(56.5, 150, 130);
  wind(64.5, 150, 130);
  b.plank(51, 2, 520);
  b.add('fragment', 52 * TILE, 520 - 40, { index: 0 });
  for (const c of [48.5, 56.5, 64.5]) for (let y = 200; y <= 400; y += 100) b.add('firefly', mid(c), y);
  b.arc(49, 56, 200, -40);
  b.arc(57, 64, 200, -40);
  b.add('animal', 60 * TILE, 120, { sheet: 'env_bird', flip: true });

  // D. Balise, Roncebulle, puis un courant le long d'un mur jusqu'au plateau. Sur le plateau, un abri ouvert vers la
  // droite : la lanterne effrite son mur fissuré, on le traverse, le coffre du fragment 3 est dedans.
  const S2 = top(9);
  b.ground(71, 88, 9);
  b.add('checkpoint', 73.5 * TILE, S2);
  b.add('roncebulle', 80 * TILE, S2, { minX: 77 * TILE, maxX: 84 * TILE });
  b.arc(77, 83, S2 - 60, 30);
  const S3 = top(3);
  wind(89.5, S3 - 90, 2 * TILE);
  b.ground(91, 100, 3);
  for (let y = S2 - 40; y > S3; y -= 60) b.add('firefly', mid(89.5), y);
  b.fireflies(92, 93, S3 - 30);
  b.add('hint', 93.6 * TILE, S3, { frame: 2 });
  b.block(95, 99, 0, 2);
  b.clear(96, 99, 1, 2);
  b.block(95, 95, 1, 2, SECRET);
  b.shade(95, 99, 1, 2);
  b.add('chest', 97.4 * TILE, S3, { reward: 'fragment', index: 2 });
  b.fireflies(96, 97, S3 - 30, 'gold');

  // E. Longue descente en plané au-dessus d'un vide, relancée par un courant. Fragment 2 sur une planche à gauche du
  // haut de ce courant : on y revient en planant vers la gauche.
  wind(110.5, 60);
  b.plank(105, 2, 160);
  b.add('fragment', 106 * TILE, 160 - 40, { index: 1 });
  b.arc(101, 109, S3, -60);
  for (let y = 120; y <= 360; y += 80) b.add('firefly', mid(110.5), y);
  b.arc(112, 118, 200, -60);

  // F. Balise, Branchotin, puis un dernier courant jusqu'au portail, sur la falaise.
  const S4 = top(10);
  b.ground(119, 132, 10);
  b.add('checkpoint', 121 * TILE, S4);
  b.add('branchotin', 127 * TILE, S4, { minX: 124 * TILE, maxX: 130.5 * TILE });
  b.arc(124, 129, S4 - 60, 40);
  const S5 = top(6);
  wind(134, S5 - 90, 3 * TILE);
  b.ground(136, 149, 6);
  b.fireflies(137, 140, S5 - 30);
  b.decor('ruin', 0, 140.4, S5, { scale: 1.03 });
  b.decor('ruin', 0, 145.6, S5, { scale: 1.03, flip: true });
  b.add('animal', 138 * TILE, S5 - 90, { sheet: 'env_butterfly' });
  b.add('exit', 143 * TILE, S5);

  b.dress(606);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [75, [[courant, { v: 0 }], [balise], [escargots, { v: 1 }], [balise], [escargotFleur, { v: 0 }], [rondins, { v: 3 }], [balise], [courant, { v: 1 }], [balise]]],
    [122, [[roncebulles, { v: 4 }], [balise], [souches, { v: 4 }], [branchotins, { v: 1 }], [balise], [trouees, { v: 14 }], [balise], [souches, { v: 0 }], [balise]]],
  ], 1067);
}
