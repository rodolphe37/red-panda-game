// W02-04 « Les dalles de lumière » : plateformes temporaires (guide § 8.2).
// Plateformes lumineuses (six secondes) et ponts de prisme à durée, de plus en plus serrés.
// Déroulé : entrée → escalier de plateformes lumineuses sans danger (on retombe au sol) → balise sur le plateau →
// ponts de cinq secondes au-dessus du vide → balise → lac aux plateformes lumineuses et îlot de roche, sous une
// stalactite → balise, première toupie de quartz → montée au fragment 2 en plateformes lumineuses → gouffre d'un pont de cinq secondes (trop
// long pour le plané) → balise → cabane : dalles de prisme pour passer dessus, mur secret pour entrer (fragment 3) → portail.
import { LevelBuilder } from './builder';
import { balise, crabes, eclats, gradins, lumis, pontPrisme, stalactites, toupies } from './chunks/caves';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0204() {
  const b = new LevelBuilder('w02-04', 'Les dalles de lumière', 150, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  const prism = (col: number, row: number, period?: number) => b.add('prism', col * TILE, top(row), period ? { period } : {});
  const bridge = (c0: number, c1: number, y: number, target: { id: string }, kind = 1) =>
    b.add('bridge', ((c0 + c1 + 1) / 2) * TILE, y, { w: (c1 - c0 + 1) * TILE, target: target.id, kind });

  // A. Entrée.
  b.ground(0, 24, 11);
  b.spawn = { x: 2.5 * TILE, y: top(11) };
  b.fireflies(5, 9, top(11) - 30);

  // B. Escalier de trois plateformes lumineuses vers le plateau. Une chute ramène au sol, sans dommage.
  b.add('lumi', 936, top(11) - 58);
  b.add('lumi', 1036, top(11) - 128);
  b.add('lumi', 1136, top(11) - 198);
  b.ground(25, 36, 6);
  b.add('fragment', 1036, top(11) - 128 - 100, { index: 0 }); // un saut sur place depuis la deuxième plateforme

  // C. Balise. Un prisme de cinq secondes, deux ponts au-dessus du vide : on ne traîne pas.
  b.add('checkpoint', 27.5 * TILE, top(6));
  const q1 = prism(35.5, 6, 5);
  bridge(37, 41, top(6), q1);
  bridge(43, 47, top(6), q1);
  b.arc(37, 47, top(6) - 30, 30);
  b.ground(48, 58, 6);

  // D. Balise, descente, puis le lac : plateformes lumineuses, un îlot de roche, une stalactite au-dessus.
  b.add('checkpoint', 50.5 * TILE, top(6));
  b.ground(59, 65, 10);
  b.water(66, 85, 10);
  b.block(74, 76, 9, 13);
  b.add('lumi', 3260, top(10) + 10);
  b.add('lumi', 3420, top(10) - 10);
  b.add('lumi', 3820, top(10) - 10);
  b.add('lumi', 3980, top(10) + 10);
  b.block(68, 73, 0, 4);
  b.add('spikes', 71.25 * TILE, top(5), { down: true, fall: true, frame: 2, scale: 1.4 });
  b.arc(77, 85, top(10) - 40, 36);

  // E. Balise. Le fragment 2 sur une corniche, par trois plateformes lumineuses à rallumer en montant.
  b.ground(86, 103, 10);
  b.add('checkpoint', 88.5 * TILE, top(10));
  // Première toupie de quartz (EN08) : elle va et vient le long de ses balises, au pied des plateformes lumineuses.
  b.add('top', 94 * TILE, top(10), { minX: 91 * TILE, maxX: 97 * TILE });
  b.add('lumi', 4440, top(10) - 75);
  b.add('lumi', 4560, top(10) - 150);
  b.add('lumi', 4680, top(10) - 220);
  b.block(99, 101, 4, 4);
  b.add('fragment', 100.5 * TILE, top(4) - 36, { index: 1 });
  b.fireflies(99, 101, top(4) - 30, 'gold');

  // F. Le gouffre : douze tuiles, un seul pont de cinq secondes. Trop long pour le plané.
  const r = prism(102.5, 10, 5);
  bridge(104, 115, top(10), r);
  b.fireflies(105, 114, top(10) - 30);

  // G. Balise. La cabane barre le chemin : un prisme et ses dalles pour passer dessus ; la lanterne ouvre son mur.
  b.ground(116, 149, 10);
  b.add('checkpoint', 118.5 * TILE, top(10));
  const h = prism(120, 10);
  bridge(121, 122, top(10) - 72, h, 0);
  bridge(122.6, 123.6, top(10) - 144, h, 0);
  b.block(124, 129, 6, 9);
  b.clear(125, 128, 8, 9);
  b.set(124, 8, SECRET);
  b.set(124, 9, SECRET);
  b.shade(125, 128, 8, 9);
  b.add('chest', 127 * TILE, top(10), { reward: 'fragment', index: 2 });

  // H. Dernier Éclatillon, portail.
  b.add('eclatillon', 137 * TILE, top(10), { minX: 133 * TILE, maxX: 140 * TILE });
  b.fireflies(132, 135, top(10) - 30);
  b.add('exit', 145 * TILE, top(10));

  b.dress(20204);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  // 0.68.0 : passage déplacé (colonne 121 → 120) : il séparait le prisme et ses ponts de cristal, laissés à 80 cases l'un
  // de l'autre depuis la 0.58.0 ; `splice` refuse désormais une telle coupure.
  return lengthen(b.build(), [
    [61, [[toupies, { v: 4 }], [balise], [lumis, { v: 7 }], [pontPrisme, { v: 4 }], [balise], [eclats, { v: 3 }], [balise]]],
    [120, [[toupies, { n: 2, v: 4 }], [balise], [gradins, { v: 5 }], [crabes, { v: 6 }], [balise], [stalactites, { v: 0 }], [balise], [gradins, { v: 4 }], [balise]]],
  ], 2047);
}
