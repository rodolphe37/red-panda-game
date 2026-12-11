// W02-08 « Le réseau des veines » : relais de résonance (guide § 8.2).
// Nouveauté : le relais des grottes (O09). La lanterne l'allume pour de bon ; une veine de lumière court jusqu'à son
// prisme, qui ne répond plus à la lanterne seule : il s'éveille quand tous ses relais brillent, et ses ponts restent.
// Déroulé : entrée → un relais, un prisme, un pont → balise → deux relais, dont un en hauteur (fragment 1 sur une
// corniche voisine) → balise → couloir de cristaux-pilons, deux relais entre eux → balise → relais sous un sol secret
// (coffre du fragment 2) et relais en hauteur → balise → relais facultatif : ses dalles montent au fragment 3 → portail.
import { LevelBuilder } from './builder';
import { balise, courant, crabes, gradins, lac, ombres, ombreStalactite, pilons, relais } from './chunks/caves';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0208() {
  const b = new LevelBuilder('w02-08', 'Le réseau des veines', 155, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  const G = top(10);
  const prism = (col: number) => b.add('prism', col * TILE, G);
  const relay = (col: number, y: number, target: { id: string }) => b.add('relay', col * TILE, y, { target: target.id });
  const bridge = (c0: number, c1: number, y: number, target: { id: string }, kind = 1) =>
    b.add('bridge', ((c0 + c1 + 1) / 2) * TILE, y, { w: (c1 - c0 + 1) * TILE, target: target.id, kind });
  const crusher = (col: number, period: number, phase = 0) => b.add('crusher', col * TILE, top(4), { h: G - top(4) - 126, period, phase });

  // A. Entrée.
  b.ground(0, 22, 10);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.fireflies(4, 8, G - 30);

  // B. Un relais, loin de son prisme : la veine montre le lien, le pont apparaît.
  const pa = prism(21);
  relay(12, G, pa);
  bridge(23, 28, G, pa);

  // C. Balise. Deux relais : l'un au sol, l'autre sur une corniche, par deux plateformes lumineuses.
  // Le fragment 1 est sur une dalle suspendue plus loin : un saut depuis la corniche.
  b.ground(29, 50, 10);
  b.add('checkpoint', 31.5 * TILE, G);
  const pb = prism(49.5);
  relay(34, G, pb);
  b.add('lumi', 37 * TILE, G - 70);
  b.add('lumi', 38.6 * TILE, G - 140);
  b.block(40, 42, 6, 6);
  relay(41, top(6), pb);
  b.block(45, 46, 5, 5);
  b.add('fragment', 45.9 * TILE, top(5) - 36, { index: 0 });
  bridge(51, 58, G, pb);

  // D. Balise. Couloir de trois cristaux-pilons ; deux relais dans les intervalles, il faut s'arrêter à chacun.
  b.ground(59, 80, 10);
  b.add('checkpoint', 61.5 * TILE, G);
  b.block(63, 77, 0, 3);
  crusher(65, 3.2, 0);
  crusher(70, 3.2, 0.33);
  crusher(75, 3.2, 0.66);
  const pc = prism(79.5);
  relay(67.5, G, pc);
  relay(72.5, G, pc);
  bridge(81, 86, G, pc);

  // E. Balise. Un relais sous un sol fissuré (la lanterne l'effrite ; coffre du fragment 2 dans la salle), un autre en
  // hauteur par deux plateformes lumineuses.
  b.ground(87, 110, 10);
  b.add('checkpoint', 89.5 * TILE, G);
  const pd = prism(110);
  for (const c of [99, 100, 101]) b.set(c, 10, SECRET);
  b.clear(95, 104, 11, 12);
  b.shade(95, 104, 11, 12);
  b.plank(98.6, 1.2, top(13) - 34);
  b.plank(100.3, 1.2, top(11) + 2);
  relay(103, top(13), pd);
  b.add('chest', 96.5 * TILE, top(13), { reward: 'fragment', index: 1 });
  b.add('lumi', 4930, G - 65);
  b.add('lumi', 5030, G - 140);
  b.block(106, 108, 6, 6);
  relay(107.5, top(6), pd);
  bridge(111, 118, G, pd);

  // F. Balise. Un relais facultatif : son prisme fait apparaître deux dalles vers la corniche du fragment 3.
  b.ground(119, 154, 10);
  b.add('checkpoint', 121.5 * TILE, G);
  const pe = prism(128);
  relay(125, G, pe);
  bridge(129, 130, G - 70, pe, 0);
  bridge(131, 132, G - 140, pe, 0);
  b.block(133, 136, 6, 6);
  b.add('fragment', 135 * TILE, top(6) - 36, { index: 2 });
  b.fireflies(133, 136, top(6) - 30, 'gold');
  b.add('crab', 142 * TILE, G, { minX: 139 * TILE, maxX: 145 * TILE });
  b.add('exit', 150 * TILE, G);

  b.dress(20208);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [63, [[relais, { v: 3 }], [balise], [pilons, { v: 2 }], [balise], [ombreStalactite, { v: 6 }], [lac, { v: 9 }], [balise], [ombres, { v: 5 }], [balise]]],
    [123, [[relais, { v: 1 }], [balise], [crabes, { v: 3 }], [courant, { v: 2 }], [balise], [pilons, { n: 3, v: 0 }], [balise], [gradins, { v: 1 }], [balise]]],
  ], 2087);
}
