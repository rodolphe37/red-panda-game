// W01-09 « L'arbre aux mille balises » : combinaison de tout ce que la forêt a appris (guide § 8.2), une balise par
// épreuve. Déroulé : plateformes lumineuses au-dessus d'un vide → une falaise de cinq tuiles à grimper par une liane
// (fragment 1 en haut d'une liane de la canopée) → deux piliers fleuris → un tunnel fermé de terre fissurée, en
// roulade → une caisse sous une planche, puis une falaise → deux courants ascendants au-dessus d'un vide (fragment 2
// sur une planche, en haut du premier) → deux dalles à allumer ensemble : le sceau lève la herse → Roncebulle, une
// marche ; dans son flanc, une niche fermée d'un mur fissuré (lanterne) garde le fragment 3 → Branchotin → portail.
// Repères : saut 97 u ; fleur 203 u (rebond appuyé 307 u) ; caisse + saut 145 u ; plané 100 u/s de chute, 220 u/s
// d'avance ; retombé en boule, 380 u/s, la terre fissurée cède au-dessus de 260 u/s (freinage 120 u/s²).
import { LevelBuilder } from './builder';
import {
  balise, branchotins, courant, escargots, fleur, lumis, radeau, roncebulles, ronceButte, rondins, souches, trouees,
} from './chunks/forest';
import { lengthen } from './chunks/kit';
import { BREAKABLE, SECRET, TILE } from './types';

export function buildW0109() {
  const b = new LevelBuilder('w01-09', 'L\'arbre aux mille balises', 166, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);
  const mid = (col: number) => (col + 0.5) * TILE;
  const BOTTOM = top(14);

  /** Liane à la branche d'un tronc mort planté au bord d'un sol (voir W01-05). */
  const branchVine = (edge: number, side: -1 | 1, surface: number, bottom: number) => {
    const x = edge + side * 40;
    b.decor('tree', 4, (x - side * 80) / TILE, surface, { scale: 0.8, flip: side > 0 });
    return b.add('vine', x, surface - 118, { h: bottom - (surface - 118), flip: side > 0 });
  };
  /** Pilier de deux tuiles de large, une fleur au milieu (voir W01-07). */
  const pillar = (col: number, row: number) => {
    b.ground(col, col + 1, row);
    b.add('flower', (col + 1) * TILE, top(row));
  };
  /** Courant ascendant du fond du niveau jusqu'à `topY` (voir W01-06). */
  const wind = (col: number, topY: number, w = 120) => b.add('wind', mid(col), BOTTOM, { w, h: BOTTOM - topY });
  /** Rempart jusqu'au ciel, percé d'une herse de deux tuiles posée sur le sol `floorRow` (voir W01-04). */
  const rampart = (col: number, floorRow: number) => {
    b.block(col - 1, col + 1, 0, floorRow - 3);
    b.clear(col - 1, col + 1, floorRow - 2, floorRow - 1);
    b.shade(col - 1, col + 1, floorRow - 2, floorRow - 1);
    return b.door(col, floorRow);
  };

  // A. Entrée ; un vide de dix tuiles : trois plateformes lumineuses, qui n'existent qu'éclairées.
  b.ground(0, 14, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 10, G - 30);
  const p0 = 15 * TILE;
  b.add('lumi', p0 + 102, G - 10);
  b.add('lumi', p0 + 262, G - 30);
  b.add('lumi', p0 + 422, G - 10);
  for (const [dx, dy] of [[102, 10], [262, 30], [422, 10]]) b.add('firefly', p0 + dx, G - dy - 34);

  // B. Balise, puis une falaise de cinq tuiles : on grimpe à la liane. Sur le plateau, une liane de la canopée monte
  // jusqu'au fragment 1.
  b.ground(25, 34, 11);
  b.add('checkpoint', 26.5 * TILE, G);
  b.fireflies(28, 31, G - 30);
  const S1 = top(6);
  b.ground(35, 48, 6);
  branchVine(35 * TILE, -1, S1, G - 24);
  b.add('vine', mid(44), -140, { h: S1 - 60 + 140 });
  b.add('fragment', mid(44), 46, { index: 0 });
  for (let y = 120; y <= 220; y += 70) b.add('firefly', mid(44) + 34, y);

  // C. Balise ; deux piliers fleuris au-dessus d'un vide.
  b.add('checkpoint', 37.5 * TILE, S1);
  b.fireflies(39, 42, S1 - 30);
  pillar(51, 8);
  pillar(56, 7);
  b.arc(48, 51, S1 - 20, 40);
  b.arc(52, 56, top(8) - 120, 40);
  b.arc(57, 61, top(7) - 120, 40);

  // D. Balise ; six tuiles d'élan, puis un mur de terre fissurée ferme un tunnel : on y entre en roulade.
  const S2 = top(9);
  b.ground(61, 95, 9);
  b.add('checkpoint', 63.5 * TILE, S2);
  b.add('hint', 66 * TILE, S2, { frame: 0 });
  b.ground(70, 84, 5);
  b.clear(71, 84, 7, 8);
  b.block(70, 70, 7, 8, BREAKABLE);
  b.shade(70, 84, 7, 8);
  b.fireflies(72, 82, S2 - 30);
  b.fireflies(76, 78, S2 - 30, 'gold');

  // E. Balise ; une caisse, une planche à 125 u, une falaise de quatre tuiles.
  b.add('checkpoint', 86.5 * TILE, S2);
  b.add('crate', mid(89), S2);
  b.plank(93, 3, S2 - 125);
  b.fireflies(93, 95, S2 - 125 - 30);
  const S3 = top(5);
  b.ground(96, 108, 5);

  // F. Balise ; un vide et deux courants ascendants. Le premier monte plus haut : de son sommet, en planant vers la
  // droite, on se pose sur la planche du fragment 2.
  b.add('checkpoint', 98.5 * TILE, S3);
  b.fireflies(100, 105, S3 - 30);
  wind(111.5, 20);
  wind(117.5, 90);
  b.plank(113, 2, 92);
  b.add('fragment', 114 * TILE, 92 - 40, { index: 1 });
  for (const c of [111.5, 117.5]) for (let y = 180; y <= 420; y += 80) b.add('firefly', mid(c), y);
  b.arc(118, 122, 160, -40);

  // G. Balise ; deux dalles à allumer ensemble : le sceau lève la herse du rempart.
  const S4 = top(7);
  b.ground(122, 148, 7);
  b.add('checkpoint', 124.5 * TILE, S4);
  const gate = rampart(137, 7);
  const seal = b.add('seal', 134 * TILE, S4, { target: gate.id });
  b.add('slab', mid(127), S4, { target: seal.id });
  b.add('slab', mid(130.5), S4, { target: seal.id });
  b.fireflies(128, 129, S4 - 30);
  b.fireflies(131, 132, S4 - 30);

  // H. Balise, Roncebulle, puis une marche : dans son flanc, une niche fermée d'un mur fissuré (lanterne), avec le
  // fragment 3. Branchotin, portail.
  b.add('checkpoint', 139.5 * TILE, S4);
  b.add('roncebulle', 144 * TILE, S4, { minX: 141.5 * TILE, maxX: 147 * TILE });
  b.arc(142, 146, S4 - 60, 30);
  const S5 = top(9);
  b.ground(149, 165, 9);
  b.clear(145, 148, 8, 8);
  b.block(148, 148, 8, 8, SECRET);
  b.shade(145, 148, 8, 8);
  b.add('fragment', mid(146), S5 - 24, { index: 2 });
  b.fireflies(146, 147, S5 - 24, 'gold');
  b.add('hint', 150.6 * TILE, S5, { frame: 2 });
  b.add('branchotin', 155 * TILE, S5, { minX: 153 * TILE, maxX: 158 * TILE });
  b.arc(153, 157, S5 - 60, 40);
  b.decor('ruin', 0, 157.4, S5, { scale: 1.03 });
  b.decor('ruin', 0, 162.6, S5, { scale: 1.03, flip: true });
  b.add('animal', 158 * TILE, S5 - 90, { sheet: 'env_butterfly' });
  b.add('exit', 160 * TILE, S5);

  b.dress(909);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [28, [[lumis, { v: 9 }], [balise], [fleur, { v: 9 }], [balise], [ronceButte, { v: 6 }], [roncebulles, { n: 2, v: 6 }], [balise], [courant, { v: 2 }], [balise]]],
    [88, [[branchotins, { n: 2, v: 3 }], [balise], [rondins, { v: 8 }], [balise], [ronceButte, { v: 0 }], [escargots, { n: 2, v: 4 }], [balise], [radeau, { v: 1 }], [trouees, { v: 2 }], [balise], [souches, { v: 0 }], [balise]]],
  ], 1097);
}
