// W02-06 « La faille violette » : plané et balises (guide § 8.2).
// De grands vides à franchir en planant, des courants ascendants qui montent du fond de la faille (éclats de cristal
// au lieu des feuilles de la forêt), une balise avant chaque traversée.
// Déroulé : entrée → premier vide plané → balise → courant le long d'une falaise → balise → grande traversée relancée
// par un courant (fragment 1 en haut du courant) → balise, première luciole d'ombre → ponts de prisme séparés par un vide → balise →
// montée de la faille par deux courants (fragment 2 au sommet) → balise → traversée sous les stalactites →
// rocher secret (fragment 3) → portail.
import { LevelBuilder } from './builder';
import {
  balise, courant, eclatPointes, eclats, lac, ombres, ombreStalactite, pontPrisme, toupies,
} from './chunks/caves';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0206() {
  const b = new LevelBuilder('w02-06', 'La faille violette', 160, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  const mid = (col: number) => (col + 0.5) * TILE;
  const BOTTOM = top(14);
  /** Courant ascendant centré sur `col`, du fond de la faille jusqu'à `topY`. */
  const wind = (col: number, topY: number, w = 110) => b.add('wind', mid(col), BOTTOM, { w, h: BOTTOM - topY });

  // A. Entrée, puis un vide de cinq tuiles : on plane (un saut seul n'y suffit pas).
  b.ground(0, 12, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);
  b.arc(12, 18, top(10) - 50, 50);

  // B. Balise. Le courant de la faille porte jusqu'en haut de la falaise.
  b.ground(18, 26, 10);
  b.add('checkpoint', 21.5 * TILE, top(10));
  wind(28.5, top(5) - 90, 4 * TILE);
  b.ground(31, 44, 5);
  for (let y = top(5) - 30; y < top(10); y += 60) b.add('firefly', mid(28.5), y);

  // C. Balise. Grande traversée : un courant au milieu relance le plané. Fragment 1 en haut du courant.
  b.add('checkpoint', 33.5 * TILE, top(5));
  wind(51.5, 150, 120);
  b.add('fragment', mid(51.5), 172, { index: 0 }); // à hauteur du panda porté en haut du courant
  b.arc(45, 50, top(5) - 20, 30);
  b.arc(53, 58, top(6), 20);

  // D. Balise, première luciole d'ombre (EN07) : elle attend au bout de son couloir, s'assombrit, puis le traverse d'un
  // trait à hauteur de tête ; on se baisse, ou on roule dessous. Deux ponts de prisme (six secondes), séparés par un vide à planer.
  b.ground(59, 71, 10);
  b.add('checkpoint', 61.5 * TILE, top(10));
  b.add('shade', 66 * TILE, top(10), { minX: 63 * TILE, maxX: 69 * TILE });
  const pr = b.add('prism', 70.5 * TILE, top(10), { period: 6 });
  b.add('bridge', 74 * TILE, top(10), { w: 4 * TILE, target: pr.id, kind: 1 });
  b.add('bridge', 83 * TILE, top(10), { w: 4 * TILE, target: pr.id, kind: 1 });
  b.arc(76, 80, top(10) - 50, 30);

  // E. Balise. La faille remonte : deux courants et deux piliers ; le fragment 2 au sommet du second courant.
  b.ground(85, 96, 10);
  b.add('checkpoint', 87.5 * TILE, top(10));
  // Chaque courant longe un pilier : en poussant contre lui, on reste dans le courant jusqu'en haut.
  wind(98, top(6) - 90, 130);
  b.block(100, 103, 6, 13);
  wind(105.5, top(3) - 90, 100);
  b.block(107, 112, 3, 13);
  b.add('fragment', mid(105.5), 110, { index: 1 });
  b.fireflies(107, 111, top(3) - 30, 'gold');

  // F. Balise. Dernière traversée sous les stalactites, un courant au milieu.
  b.ground(113, 128, 10);
  b.add('checkpoint', 118.5 * TILE, top(10)); // assez loin du pilier : on y retombe sur ses pieds
  b.block(130, 139, 0, 3);
  b.add('spikes', 133 * TILE, top(4), { down: true, fall: true, frame: 0, scale: 1.4 });
  b.add('spikes', 138 * TILE, top(4), { down: true, fall: true, frame: 2, scale: 1.4 });
  wind(134.5, 270, 110);
  b.arc(129, 139, top(10) - 70, 40);

  // G. Rive. Rocher secret : une plateforme lumineuse pour monter dessus, la lanterne effrite l'entrée (fragment 3).
  b.ground(140, 159, 10);
  b.block(146, 150, 7, 9);
  b.clear(147, 149, 8, 9);
  b.set(146, 8, SECRET);
  b.set(146, 9, SECRET);
  b.shade(147, 149, 8, 9);
  b.add('lumi', 144.5 * TILE, top(10) - 70);
  b.add('chest', 148.5 * TILE, top(10), { reward: 'fragment', index: 2 });
  // Boussole (0.59.0, `game/powers.ts`) : à l'entrée du rocher secret, devant le coffre.
  b.add('power', 147.35 * TILE, top(10) - 34, { power: 'compass' });
  b.add('exit', 155.5 * TILE, top(10));

  b.dress(20206);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [63, [[courant, { v: 1 }], [balise], [ombres, { v: 6 }], [balise], [eclatPointes, { v: 0 }], [lac, { v: 9 }], [balise], [toupies, { v: 6 }], [balise]]],
    [120, [[courant, { v: 0 }], [balise], [ombreStalactite, { v: 0 }], [pontPrisme, { hard: true, v: 2 }], [balise], [eclats, { n: 2, v: 1 }], [balise], [ombreStalactite, { v: 1 }], [balise]]],
  ], 2067);
}
