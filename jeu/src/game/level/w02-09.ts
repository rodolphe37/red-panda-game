// W02-09 « La cathédrale minérale » : séquence mixte, avant l'arène de Prismal (guide § 8.2).
// Tout ce que les grottes ont appris, une fois chacun, avec une balise entre deux épreuves.
// Déroulé : entrée → galerie de stalactites et Éclatillon → lac : plateforme mobile (fragment 1 d'un saut depuis elle),
// îlot (balise) et pont de prisme → balise → couloir de cristaux-pilons et ses deux relais → pont → balise → courant
// ascendant le long d'un pilier, plateau (balise ; fragment 2 par une plateforme lumineuse), vide à planer →
// balise → salle sous une roche fissurée, ouverte par une stalactite (fragment 3), luciole d'ombre → balise → deux
// relais, dont un en hauteur, pour le dernier pont au-dessus de l'eau → crabe-géode → portail.
// Les quatre ennemis des grottes y sont, une fois chacun : Éclatillon (B), toupie (E), luciole d'ombre (F), crabe (H).
import { LevelBuilder } from './builder';
import {
  balise, courant, eclats, lac, ombres, pilons, pontPrisme, relais, stalactites, toupieDalles, toupies,
} from './chunks/caves';
import { lengthen } from './chunks/kit';
import { BREAKABLE, TILE } from './types';

export function buildW0209() {
  const b = new LevelBuilder('w02-09', 'La cathédrale minérale', 172, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  const mid = (col: number) => (col + 0.5) * TILE;
  const G = top(10);
  const BOTTOM = top(14);
  const drop = (col: number, row: number, frame = 0) => b.add('spikes', col * TILE, top(row), { down: true, fall: true, frame, scale: 1.4 });
  const relay = (col: number, y: number, target: { id: string }) => b.add('relay', col * TILE, y, { target: target.id });
  const bridge = (c0: number, c1: number, y: number, target: { id: string }, kind = 1) =>
    b.add('bridge', ((c0 + c1 + 1) / 2) * TILE, y, { w: (c1 - c0 + 1) * TILE, target: target.id, kind });
  const crusher = (col: number, period: number, phase = 0) => b.add('crusher', col * TILE, top(4), { h: G - top(4) - 126, period, phase });

  // A. Entrée sous la grande voûte.
  b.ground(0, 32, 10);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.fireflies(4, 8, G - 30);

  // B. Galerie de trois stalactites, un Éclatillon entre elles.
  b.block(14, 30, 0, 3);
  drop(18.5, 4, 0);
  drop(23.5, 4, 1);
  drop(28.5, 4, 2);
  b.add('eclatillon', 21 * TILE, G, { minX: 19.5 * TILE, maxX: 25 * TILE });
  b.arc(14, 18, G - 40, 30);

  // C. Lac : plateforme mobile (le fragment 1 d'un saut depuis elle), îlot à la balise, prisme et pont de six secondes.
  b.water(33, 51, 10);
  b.add('mover', 34.5 * TILE, G - 10, { kind: 1, dx: 240, dy: 0, period: 5 });
  b.add('fragment', 37 * TILE, G - 10 - 100, { index: 0 });
  b.block(42, 45, 9, b.rows - 1);
  b.add('checkpoint', 43 * TILE, top(9));
  const pa = b.add('prism', 44.8 * TILE, top(9), { period: 6 });
  bridge(46, 51, G, pa);

  // D. Balise. Couloir de deux cristaux-pilons ; un relais dans chaque intervalle, le prisme au bout, puis le pont.
  b.ground(52, 72, 10);
  b.add('checkpoint', 54.5 * TILE, G);
  b.block(58, 70, 0, 3);
  crusher(60, 3.2, 0);
  crusher(65, 3.2, 0.5);
  const pb = b.add('prism', 71.5 * TILE, G);
  relay(62.5, G, pb);
  relay(67.5, G, pb);
  bridge(73, 78, G, pb);

  // E. Balise. Le courant longe le pilier jusqu'au plateau (balise) ; une plateforme lumineuse y mène au fragment 2.
  // Puis un vide de cinq tuiles, à planer.
  b.ground(79, 90, 10);
  b.add('checkpoint', 81.5 * TILE, G);
  b.add('top', 86 * TILE, G, { minX: 84 * TILE, maxX: 88.5 * TILE });
  b.add('wind', mid(92), BOTTOM, { w: 130, h: BOTTOM - (top(5) - 90) });
  for (let y = top(5) - 30; y < G; y += 60) b.add('firefly', mid(92), y);
  b.block(94, 99, 5, 13);
  b.add('checkpoint', 95.5 * TILE, top(5));
  b.add('lumi', 97.5 * TILE, top(5) - 70);
  b.add('fragment', 97.5 * TILE, top(5) - 70 - 100, { index: 1 });
  b.arc(100, 104, top(5) + 10, 40);

  // F. Balise. Une stalactite d'avertissement, puis celle qui brise la roche fissurée : salle du fragment 3.
  b.ground(105, 150, 10);
  b.add('checkpoint', 107.5 * TILE, G);
  b.block(112, 128, 0, 3);
  drop(115.5, 4, 1);
  drop(122.5, 4, 0);
  for (const c of [121, 122, 123]) b.set(c, 10, BREAKABLE);
  b.clear(117, 127, 11, 12);
  b.shade(117, 127, 11, 12);
  b.plank(120.6, 1.2, top(13) - 34);
  b.plank(122.3, 1.2, top(11) + 2);
  b.add('chest', 118.5 * TILE, top(13), { reward: 'fragment', index: 2 });
  b.fireflies(124, 126, top(13) - 30);
  b.add('shade', 131 * TILE, G, { minX: 129 * TILE, maxX: 134 * TILE });

  // G. Balise. Deux relais pour le dernier prisme : l'un au sol, l'autre sur une corniche par deux plateformes lumineuses.
  b.add('checkpoint', 136.5 * TILE, G);
  const pc = b.add('prism', 150 * TILE, G);
  relay(138.5, G, pc);
  b.add('lumi', 141 * TILE, G - 70);
  b.add('lumi', 142.6 * TILE, G - 140);
  b.block(144, 146, 6, 6);
  relay(145, top(6), pc);
  b.water(151, 158, 10);
  bridge(151, 158, G, pc);

  // H. Rive du portail.
  b.ground(159, 171, 10);
  b.fireflies(161, 164, G - 30, 'gold');
  b.add('crab', 163 * TILE, G, { minX: 160.5 * TILE, maxX: 165 * TILE });
  b.add('exit', 167 * TILE, G);

  b.dress(20209);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [56, [[pilons, { n: 3, foe: 'top', hard: true, v: 1 }], [balise], [relais, { v: 0 }], [balise], [toupieDalles, { v: 5 }], [ombres, { v: 2 }], [balise], [stalactites, { n: 3, foe: 'crab', v: 4 }], [balise]]],
    [109, [[pontPrisme, { hard: true, v: 3 }], [balise], [courant, { v: 8 }], [balise], [toupieDalles, { v: 4 }], [toupies, { n: 2, v: 0 }], [balise], [lac, { v: 0 }], [eclats, { n: 2, v: 0 }], [balise], [relais, { v: 1 }], [balise]]],
  ], 2097);
}
