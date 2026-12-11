// W02-03 « La chambre des prismes » : déblocage de la résonance (guide § 4.4 et § 8.2).
// Nouveauté : la lanterne fait résonner les prismes O10. Un prisme qui résonne fait apparaître ses ponts de cristal et
// réveille les prismes voisins (portée PRISM_CHAIN, 340 u) ; certains s'éteignent après quelques secondes.
// Déroulé : entrée calme → fosse sans danger sous un premier pont → balise → prisme en hauteur réveillé par un autre
// (fragment 1) → gouffre franchi par une chaîne de trois prismes → balise → ponts à durée sous une stalactite →
// balise → îlot du fragment 2 (prisme à durée) et crabe-géode que la résonance calme → lac aux prismes en chaîne → balise → chambre secrète
// en hauteur (fragment 3) → portail.
import { LevelBuilder } from './builder';
import { balise, crabes, dalles, eclats, pontPrisme, salleSecrete, stalactites } from './chunks/caves';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0203() {
  const b = new LevelBuilder('w02-03', 'La chambre des prismes', 152, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  /** Prisme posé au sol (colonne du milieu, ligne du sol) ; `period` : durée de la résonance, sinon il reste allumé. */
  const prism = (col: number, row: number, period?: number) => b.add('prism', col * TILE, top(row), period ? { period } : {});
  /** Pont de cristal des colonnes c0 à c1, dessus à `y`, qui apparaît quand son prisme résonne. */
  const bridge = (c0: number, c1: number, y: number, target: { id: string }, kind = 1) =>
    b.add('bridge', ((c0 + c1 + 1) / 2) * TILE, y, { w: (c1 - c0 + 1) * TILE, target: target.id, kind });

  // A. Entrée.
  b.ground(0, 20, 11);
  b.spawn = { x: 2.5 * TILE, y: top(11) };
  b.fireflies(5, 9, top(11) - 30);

  // B. Premier prisme. La fosse dessous est sans danger (on en ressort à gauche) ; le pont mène à la rive haute.
  const p0 = prism(17.5, 11);
  b.ground(21, 25, 13);
  bridge(21, 25, top(11), p0);
  b.arc(21, 25, top(11) - 40, 30);

  // C. Balise. Un prisme en hauteur, hors de portée : le prisme du bas le réveille, et ses dalles montent au fragment 1.
  b.ground(26, 44, 10);
  b.add('checkpoint', 28.5 * TILE, top(10));
  const p1 = prism(32.5, 10);
  b.block(37, 39, 7, 7);
  const p2 = prism(37.6, 7);
  bridge(34, 35, top(10) - 72, p2, 0);
  b.add('fragment', 39 * TILE, top(7) - 36, { index: 0 });
  void p1;

  // D. Le gouffre : trois prismes en chaîne, l'un sur un pilier au milieu du vide, le dernier sur l'autre rive.
  const p3 = prism(44, 10);
  b.block(50, 51, 10, 13);
  const p4 = prism(50.5, 10);
  const p5 = prism(57.5, 10);
  bridge(45, 49, top(10), p3);
  bridge(52, 56, top(10), p5);
  void p4;
  b.arc(45, 49, top(10) - 40, 26);
  b.arc(52, 56, top(10) - 40, 26);

  // E. Balise, puis des ponts qui ne durent que sept secondes, sous une stalactite qui se détache.
  b.ground(57, 64, 10);
  b.add('checkpoint', 59.5 * TILE, top(10));
  const p6 = prism(64.6, 10, 7); // hors de portée du prisme de la rive : il ne s'allume pas trop tôt
  bridge(65, 68, top(10), p6);
  bridge(70, 73, top(10) - 24, p6);
  b.block(66, 74, 0, 4);
  b.add('spikes', 71.5 * TILE, top(5), { down: true, fall: true, frame: 1, scale: 1.4 });
  b.fireflies(65, 68, top(10) - 30);

  // F. Balise. L'îlot du fragment 2 : un prisme de cinq secondes, deux dalles pour y monter. Sous l'îlot, un crabe-géode :
  // il est sensible à la résonance, et tout son trajet est à portée du prisme (PRISM_CHAIN) ; quand le prisme résonne,
  // l'onde le fait rentrer sous sa carapace.
  b.ground(76, 108, 10);
  b.add('checkpoint', 78.5 * TILE, top(10));
  b.add('crab', 97 * TILE, top(10), { minX: 94.5 * TILE, maxX: 99 * TILE });
  const p7 = prism(92, 10, 5);
  bridge(93, 94, top(10) - 80, p7, 0);
  bridge(96, 97, top(10) - 150, p7, 0);
  b.block(98, 101, 6, 6);
  b.add('fragment', 100 * TILE, top(6) - 36, { index: 1 });
  b.fireflies(98, 101, top(6) - 30, 'gold');

  // G. Le lac : trois prismes de six secondes en chaîne (rive, pilier, pilier), chacun avec son pont.
  b.water(109, 124, 10);
  b.block(114, 115, 9, 13);
  b.block(120, 121, 9, 13);
  const p9 = prism(108.5, 10, 6);
  const p10 = prism(114.5, 9, 6);
  const p11 = prism(120.5, 9, 6);
  bridge(109, 113, top(10), p9);
  bridge(116, 119, top(10), p10);
  bridge(122, 124, top(10), p11);
  b.arc(109, 113, top(10) - 40, 24);
  b.arc(116, 119, top(10) - 40, 24);

  // H. Balise. Chambre secrète en hauteur : un prisme fait apparaître la dalle, la lanterne effrite l'entrée.
  b.ground(125, 151, 10);
  b.add('checkpoint', 127.5 * TILE, top(10));
  const p12 = prism(130, 10);
  bridge(131, 133, top(10) - 72, p12, 0);
  b.block(134, 139, 4, 7); // on passe dessous
  b.clear(135, 138, 5, 6);
  b.set(134, 5, SECRET);
  b.set(134, 6, SECRET);
  b.add('chest', 137.5 * TILE, top(7), { reward: 'fragment', index: 2 });
  b.add('hint', 132.4 * TILE, top(10), { frame: 0 });
  b.shade(135, 138, 5, 6);

  // I. Dernier Éclatillon, portail.
  b.add('eclatillon', 143 * TILE, top(10), { minX: 140.5 * TILE, maxX: 145.5 * TILE });
  b.fireflies(141, 144, top(10) - 30);
  b.add('exit', 148 * TILE, top(10));

  b.dress(20203);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [61, [[pontPrisme, { v: 1 }], [balise], [crabes, { v: 6 }], [stalactites, { v: 3 }], [balise], [dalles, { v: 10 }], [balise]]],
    [129, [[pontPrisme, { hard: true, v: 1 }], [balise], [eclats, { n: 2, v: 6 }], [salleSecrete, { plain: true, v: 0 }], [balise], [stalactites, { foe: 'crab', v: 3 }], [balise], [crabes, { v: 4 }], [balise]]],
  ], 2037);
}
