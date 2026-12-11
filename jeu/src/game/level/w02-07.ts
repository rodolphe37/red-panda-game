// W02-07 « Le couloir des échos » : cristaux mobiles télégraphiés (guide § 8.2).
// Nouveauté : le cristal-pilon. Une colonne de cristal pend sous le plafond, s'illumine, tombe jusqu'au sol, puis
// remonte lentement : on passe pendant qu'il remonte ou qu'il attend en haut. Plafonds à quatre lignes : sous un
// cristal au repos, même un saut ne touche pas sa pointe.
// Déroulé : entrée → un cristal seul → balise → couloir de trois cristaux en vague (fragment 1 sous le deuxième, d'un
// saut) → pont de prisme sous un cristal → balise, toupie de quartz, stalactite → grande plateforme mobile sous deux
// cristaux → balise → plateformes lumineuses (fragment 2) → deux cristaux → dalles sous un cristal → balise → salle
// sous un sol secret (fragment 3) → dernier cristal, luciole d'ombre → portail.
import { LevelBuilder } from './builder';
import { balise, courant, dalles, eclatPointes, gradins, ombres, pilons, stalactites, toupies } from './chunks/caves';
import { lengthen } from './chunks/kit';
import { SECRET, TILE } from './types';

export function buildW0207() {
  const b = new LevelBuilder('w02-07', 'Le couloir des échos', 150, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  /** Plafond des colonnes c0 à c1 (lignes 0 à 3 : bas à 192 u). */
  const ceiling = (c0: number, c1: number) => b.block(c0, c1, 0, 3);
  /** Cristal-pilon sous le plafond à 192 u ; course jusqu'au sol `floorY` (pointe à 318 u au repos). */
  const crusher = (col: number, floorY: number, period: number, phase = 0) =>
    b.add('crusher', col * TILE, top(4), { h: floorY - top(4) - 126, period, phase });

  // A. Entrée.
  b.ground(0, 40, 10);
  b.spawn = { x: 2.5 * TILE, y: top(10) };
  b.fireflies(4, 8, top(10) - 30);

  // B. Un cristal seul : on le regarde tomber, on passe quand il remonte.
  ceiling(15, 21);
  crusher(18.5, top(10), 3.2);

  // C. Balise. Trois cristaux en vague. Le fragment 1 flotte sous le deuxième : un saut, pendant qu'il est en haut.
  b.add('checkpoint', 24.5 * TILE, top(10));
  ceiling(27, 38);
  crusher(29.5, top(10), 3.6, 0);
  crusher(32.5, top(10), 3.6, 0.33);
  crusher(35.5, top(10), 3.6, 0.66);
  b.add('fragment', 32.5 * TILE, top(10) - 92, { index: 0 });

  // D. Pont de prisme au-dessus du vide, un cristal au milieu.
  const pr = b.add('prism', 39.5 * TILE, top(10));
  b.add('bridge', 44 * TILE, top(10), { w: 6 * TILE, target: pr.id, kind: 1 });
  ceiling(40, 47);
  crusher(43.5, top(10), 3);

  // E. Balise, toupie de quartz (son trajet s'arrête avant la stalactite), stalactite qui se détache.
  b.ground(47, 62, 10);
  b.add('checkpoint', 49.5 * TILE, top(10));
  b.add('top', 54 * TILE, top(10), { minX: 51.5 * TILE, maxX: 56.5 * TILE });
  b.block(57, 62, 0, 3);
  b.add('spikes', 60.5 * TILE, top(4), { down: true, fall: true, frame: 1, scale: 1.4 });

  // F. Le lac : une grande plateforme mobile passe sous deux cristaux. On avance ou recule sur elle pour les éviter.
  b.water(63, 78, 10);
  b.add('mover', 64.8 * TILE, top(10), { kind: 2, dx: 528, dy: 0, period: 9 });
  ceiling(63, 78);
  crusher(68, top(10), 4, 0);
  crusher(74, top(10), 4, 0.5);

  // G. Balise. Deux plateformes lumineuses vers la corniche du fragment 2. Puis deux cristaux.
  b.ground(79, 99, 10);
  b.add('checkpoint', 81.5 * TILE, top(10));
  b.add('lumi', 84 * TILE, top(10) - 80);
  b.add('lumi', 86 * TILE, top(10) - 160);
  b.block(88, 90, 5, 5);
  b.add('fragment', 89.5 * TILE, top(5) - 36, { index: 1 });
  ceiling(92, 99);
  crusher(94, top(10), 2.8, 0);
  crusher(97, top(10), 2.8, 0.5);

  // H. Trois dalles sur l'eau, un cristal au-dessus de la deuxième.
  b.water(100, 110, 10);
  ceiling(100, 110);
  b.plank(101.5, 1.5, top(10) - 8);
  b.plank(104.5, 1.5, top(10) - 8);
  b.plank(107.5, 1.5, top(10) - 8);
  crusher(105.25, top(10) - 8, 3.4);

  // I. Balise. Un sol fissuré que la lanterne effrite : dessous, une salle et son coffre ; deux dalles pour remonter.
  b.ground(111, 149, 10);
  b.add('checkpoint', 113.5 * TILE, top(10));
  for (const c of [122, 123, 124]) b.set(c, 10, SECRET);
  b.clear(118, 128, 11, 12);
  b.shade(118, 128, 11, 12);
  b.plank(121.6, 1.2, top(13) - 34);
  b.plank(123.3, 1.2, top(11) + 2);
  b.add('chest', 119.5 * TILE, top(13), { reward: 'fragment', index: 2 });
  b.fireflies(125, 127, top(13) - 30);

  // J. Dernier cristal, luciole d'ombre, portail.
  ceiling(131, 135);
  crusher(133, top(10), 3);
  b.add('shade', 139.5 * TILE, top(10), { minX: 137 * TILE, maxX: 142 * TILE });
  b.add('exit', 145 * TILE, top(10));

  b.dress(20207);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [51, [[pilons, { v: 6 }], [balise], [ombres, { v: 4 }], [balise], [eclatPointes, { v: 3 }], [dalles, { v: 4 }], [balise], [gradins, { v: 1 }], [balise]]],
    [115, [[pilons, { foe: 'top', v: 6 }], [balise], [courant, { v: 0 }], [toupies, { v: 3 }], [balise], [stalactites, { v: 6 }], [balise], [ombres, { v: 0 }], [balise]]],
  ], 2077);
}
