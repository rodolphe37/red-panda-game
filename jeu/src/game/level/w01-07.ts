// W01-07 « Les fleurs de ressort » : enchaînements de rebonds (guide § 8.2).
// Déroulé : une fleur pour monter d'un cran → une falaise de cinq tuiles qu'on ne passe qu'en rebond appuyé → balise →
// un grand vide de piliers fleuris, de fleur en fleur (fragment 1 sur une planche tout en haut, en rebond appuyé) →
// une île haute (rebond appuyé) où le coffre du fragment 3 attend → balise, escargot → deux fleurs à la suite pour
// monter sur un plateau → balise, Roncebulle → une descente de piliers fleuris (fragment 2 sur une planche basse, on
// en remonte par la fleur qui y pousse) → balise, Branchotin → une dernière falaise en rebond appuyé → portail.
// Repères : un saut monte de 97 u ; une fleur renvoie à 203 u (un peu plus de 4 tuiles) ; Saut tenu ou appuyé en la touchant
// (ou dans les 0,2 s qui suivent), à 307 u (6 tuiles). En plané, le panda tombe de 100 u/s et avance de 220 u/s, 1,5 s au plus.
import { LevelBuilder } from './builder';
import {
  balise, branchotins, courant, escargotFleur, escargots, fleur, roncebulles, ronceButte, rondins,
} from './chunks/forest';
import { lengthen } from './chunks/kit';
import { TILE } from './types';

export function buildW0107() {
  const b = new LevelBuilder('w01-07', 'Les fleurs de ressort', 150, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);
  const mid = (col: number) => (col + 0.5) * TILE;

  /** Pilier de deux tuiles de large, de la ligne `row` jusqu'en bas, une fleur au milieu. */
  const pillar = (col: number, row: number) => {
    b.ground(col, col + 1, row);
    b.add('flower', (col + 1) * TILE, top(row));
  };
  /** Lucioles en colonne au-dessus d'une fleur : elles montrent jusqu'où elle renvoie. */
  const column = (x: number, y0: number, y1: number) => { for (let y = y0; y >= y1; y -= 56) b.add('firefly', x, y); };

  // A. Entrée ; une fleur au pied d'une marche de trois tuiles, trop haute pour un saut.
  b.ground(0, 13, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 9, G - 30);
  b.add('flower', mid(11), G);
  column(mid(11), G - 60, G - 200);
  const S1 = top(8);
  b.ground(14, 23, 8);
  b.fireflies(15, 18, S1 - 30);
  b.add('animal', 17 * TILE, S1, { sheet: 'env_squirrel', flip: true });

  // Une falaise de cinq tuiles : la fleur seule renvoie à quatre ; Saut tenu en la touchant, on passe.
  b.add('flower', mid(21), S1);
  column(mid(21), S1 - 60, S1 - 290);
  const S2 = top(3);
  b.ground(24, 36, 3);

  // B. Balise, puis un grand vide : cinq piliers fleuris, de l'un à l'autre. Fragment 1 sur une planche au-dessus du
  // troisième : seul un rebond appuyé y mène.
  b.add('checkpoint', 26.5 * TILE, S2);
  b.fireflies(28, 33, S2 - 30);
  b.add('animal', 31 * TILE, S2 - 150, { sheet: 'env_bird' });
  pillar(40, 7);
  pillar(45, 8);
  pillar(50, 6);
  pillar(55, 8);
  pillar(60, 7);
  b.plank(49, 3, 70);
  b.add('fragment', 51 * TILE, 70 - 40, { index: 0 });
  b.arc(37, 40, S2, -60);
  b.arc(41, 45, top(7) - 120, 40);
  b.arc(46, 50, top(8) - 120, 40);
  b.arc(51, 55, top(6) - 120, 40);
  b.arc(56, 60, top(8) - 120, 40);

  // C. À l'arrivée, une fleur renvoie sur une île (en rebond appuyé) : le coffre du fragment 3 est dessus. Balise, escargot,
  // puis deux fleurs à la suite : celle du sol renvoie sur celle de la corniche, qui renvoie sur le plateau.
  const S3 = top(9);
  b.ground(63, 82, 9);
  b.add('flower', mid(66), S3);
  b.block(68, 71, 4, 4);
  b.add('chest', 70 * TILE, top(4), { reward: 'fragment', index: 2 });
  b.fireflies(68, 69, top(4) - 30, 'gold');
  b.add('checkpoint', 73.5 * TILE, S3);
  b.add('snail', 78 * TILE, S3, { minX: 76 * TILE, maxX: 80 * TILE });
  b.arc(76, 80, S3 - 60, 30);
  b.add('flower', mid(81), S3);
  b.block(83, 86, 7, 7);
  b.add('flower', mid(85), top(7));
  b.arc(81, 85, top(7) - 150, 40);
  const S4 = top(4);
  b.ground(88, 104, 4);
  b.fireflies(89, 91, S4 - 30);

  // D. Balise, Roncebulle sur le plateau.
  b.add('checkpoint', 90.5 * TILE, S4);
  b.add('roncebulle', 98 * TILE, S4, { minX: 94 * TILE, maxX: 102 * TILE });
  b.arc(95, 101, S4 - 60, 30);

  // E. Descente de piliers fleuris. Fragment 2 sur une planche basse, entre le deuxième et le troisième : on en
  // remonte par la fleur qui y pousse, en rebond appuyé, sur le troisième pilier.
  pillar(108, 6);
  pillar(113, 9);
  pillar(119, 6);
  b.plank(115, 2, 520);
  b.add('flower', 116 * TILE, 520);
  b.add('fragment', 115.5 * TILE, 520 - 110, { index: 1 });
  b.arc(105, 108, S4, -60);
  b.arc(110, 113, top(6) - 100, 40);
  // La courbe finit sur le pilier : son dernier point à 30 u au-dessus de lui, comme les autres lucioles posées.
  b.arc(115, 119, top(9) - 174, 60);
  b.arc(121, 124, top(6) - 80, 20);

  // F. Balise, Branchotin, puis une dernière falaise de cinq tuiles : rebond appuyé, et le portail.
  const S5 = top(9);
  b.ground(124, 140, 9);
  b.add('checkpoint', 126.5 * TILE, S5);
  b.add('branchotin', 133 * TILE, S5, { minX: 130 * TILE, maxX: 136 * TILE });
  b.arc(130, 135, S5 - 60, 40);
  b.add('flower', mid(139), S5);
  column(mid(139), S5 - 60, S5 - 290);
  const S6 = top(4);
  b.ground(141, 149, 4);
  b.decor('ruin', 0, 142.4, S6, { scale: 1.03 });
  b.decor('ruin', 0, 147.6, S6, { scale: 1.03, flip: true });
  b.add('animal', 143 * TILE, S6 - 90, { sheet: 'env_butterfly' });
  b.add('exit', 145 * TILE, S6);

  b.dress(707);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [75, [[fleur, { v: 1 }], [balise], [escargots, { n: 2, v: 4 }], [balise], [ronceButte, { v: 4 }], [fleur, { v: 0 }], [balise], [rondins, { v: 6 }], [balise]]],
    [128, [[courant, { v: 10 }], [balise], [escargotFleur, { v: 1 }], [roncebulles, { v: 4 }], [balise], [branchotins, { v: 4 }], [balise], [courant, { v: 1 }], [balise]]],
  ], 1077);
}
