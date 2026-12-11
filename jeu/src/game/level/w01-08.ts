// W01-08 « Le chemin des lucioles » : détours, terre fissurée à briser en roulade, caisse à pousser (guide § 8.2).
// Déroulé : une caisse à pousser sous une planche trop haute pour un saut → un plateau → balise, on descend : un mur
// de terre fissurée ferme un tunnel, on y entre en roulade → balise ; une niche fissurée au pied d'une marche cache
// le fragment 1 (roulade vers la gauche) → Roncebulle, une seconde caisse sous une planche → plateau, balise ; au bout,
// un abri au mur fissuré (lanterne) garde le coffre du fragment 3 → un vide de planches et d'une fleur (fragment 2
// sur une planche au-dessus de la fleur, en rebond appuyé) → balise, Branchotin → portail.
// Repères : un saut monte de 97 u ; debout sur la caisse (48 u), on atteint 145 u. Une planche à 125 u n'est donc
// accessible que par la caisse. Retombé en boule (Bas tenu en l'air), le panda file à 380 u/s : la terre fissurée
// cède au-delà de 260 u/s, soit dans les six tuiles qui suivent la retombée (la roulade freine de 120 u/s²). Le mur du
// tunnel est à sept tuiles du bord de la marche : en la descendant en boule, on passe ; sinon, on prend de l'élan sur
// le replat et on saute en boule.
import { LevelBuilder } from './builder';
import {
  balise, branchotins, courant, escargotFleur, escargots, fleur, lumis, planches, radeau, roncebulles, terrier,
} from './chunks/forest';
import { lengthen } from './chunks/kit';
import { BREAKABLE, SECRET, TILE } from './types';

export function buildW0108() {
  const b = new LevelBuilder('w01-08', 'Le chemin des lucioles', 150, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);
  const mid = (col: number) => (col + 0.5) * TILE;

  // A. Entrée ; une caisse, une planche à 125 u au-dessus du sol, puis une falaise de quatre tuiles : on pousse la caisse
  // sous la planche, on monte dessus, puis sur la planche, puis sur la falaise.
  b.ground(0, 22, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 8, G - 30);
  b.add('crate', mid(11), G);
  b.fireflies(13, 17, G - 30);
  b.plank(19, 3, G - 125);
  b.fireflies(19, 21, G - 125 - 30);
  const S1 = top(7);
  b.ground(23, 40, 7);
  b.add('animal', 21 * TILE, G, { sheet: 'env_squirrel', flip: true });

  // B. Balise, puis une marche de deux tuiles vers le bas : en retombant en boule, le panda file droit dans le mur de
  // terre fissurée qui ferme un tunnel. Au-dessus, un massif trop haut pour un saut.
  b.add('checkpoint', 25.5 * TILE, S1);
  b.fireflies(28, 33, S1 - 30);
  b.add('hint', 37 * TILE, S1, { frame: 0 });
  const S2 = top(9);
  b.ground(41, 70, 9);
  b.ground(48, 60, 5);
  b.clear(49, 60, 7, 8);
  b.block(48, 48, 7, 8, BREAKABLE);
  b.shade(48, 60, 7, 8);
  // La courbe part du bord de la marche : son premier point juste au-dessus de l'herbe, pas dans la terre.
  b.arc(40, 44, S1 - 20, -40);
  b.fireflies(45, 47, S2 - 30);
  b.fireflies(50, 58, S2 - 30);
  b.fireflies(51, 54, S2 - 30, 'gold');
  b.add('animal', 54 * TILE, top(5), { sheet: 'env_bird' });

  // C. Balise ; une marche descend vers la droite. Dans son flanc, une niche fermée de terre fissurée : le fragment 1 y
  // attend. On y entre en roulade, vers la gauche, depuis le bas de la marche.
  b.add('checkpoint', 62.5 * TILE, S2);
  b.fireflies(64, 68, S2 - 30);
  b.ground(71, 96, 11);
  b.clear(66, 70, 10, 10);
  b.block(70, 70, 10, 10, BREAKABLE);
  b.shade(66, 70, 10, 10);
  b.add('fragment', mid(67), G - 24, { index: 0 });
  b.fireflies(68, 69, G - 24, 'gold');

  // D. Balise, Roncebulle, puis une seconde caisse : la planche est au pied d'une falaise de trois tuiles.
  b.add('checkpoint', 73.5 * TILE, G);
  b.add('roncebulle', 79 * TILE, G, { minX: 76 * TILE, maxX: 82 * TILE });
  b.arc(76, 81, G - 60, 30);
  b.add('crate', mid(85), G);
  b.plank(92, 3, G - 125);
  b.fireflies(92, 94, G - 125 - 30);
  const S3 = top(8);
  b.ground(95, 104, 8);

  // E. Balise sur le plateau ; au bout, un abri ouvert sur le vide : la lanterne effrite son mur, le coffre du fragment
  // 3 est dedans.
  b.add('checkpoint', 96.5 * TILE, S3);
  b.add('hint', 98.6 * TILE, S3, { frame: 2 });
  b.block(100, 104, 5, 7);
  b.clear(101, 104, 6, 7);
  b.block(100, 100, 6, 7, SECRET);
  b.shade(100, 104, 6, 7);
  b.add('chest', 102.4 * TILE, S3, { reward: 'fragment', index: 2 });
  b.fireflies(101, 102, S3 - 30, 'gold');

  // F. Un vide : deux planches, un pilier à fleur, une planche ; fragment 2 sur une planche haute, au-dessus de la fleur.
  b.plank(108, 2, 400);
  b.ground(113, 114, 9);
  b.add('flower', 114 * TILE, top(9));
  b.plank(118, 3, 380);
  b.plank(112, 3, 140);
  b.add('fragment', 113.5 * TILE, 140 - 40, { index: 1 });
  b.arc(105, 108, S3 - 20, 40);
  b.arc(109, 113, 330, 30);
  b.arc(115, 118, 330, 40);
  b.arc(120, 124, 330, 30);

  // G. Balise, Branchotin, portail.
  const S4 = top(10);
  b.ground(124, 149, 10);
  b.add('checkpoint', 126.5 * TILE, S4);
  b.add('branchotin', 133 * TILE, S4, { minX: 130 * TILE, maxX: 137 * TILE });
  b.arc(130, 136, S4 - 60, 40);
  b.fireflies(139, 141, S4 - 30);
  b.decor('ruin', 0, 142.4, S4, { scale: 1.03 });
  b.decor('ruin', 0, 147.6, S4, { scale: 1.03, flip: true });
  b.add('animal', 140 * TILE, S4 - 90, { sheet: 'env_butterfly' });
  b.add('exit', 145 * TILE, S4);

  b.dress(808);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [64, [[terrier, { plain: true, v: 1 }], [balise], [branchotins, { n: 2, v: 6 }], [balise], [radeau, { v: 2 }], [lumis, { v: 8 }], [balise], [fleur, { v: 6 }], [balise]]],
    [128, [[roncebulles, { n: 2, v: 6 }], [balise], [courant, { v: 10 }], [planches, { v: 13 }], [balise], [escargots, { v: 1 }], [balise], [escargotFleur, { v: 0 }], [balise]]],
  ], 1087);
}
