// W02-02 « Le tunnel des reflets » : stalactites et plafonds (guide § 8.2).
// Nouveauté : la stalactite qui se détache. Des gravillons la signalent ; quand le panda passe dessous, elle tremble
// puis tombe. Qui avance passe, qui s'arrête dessous est touché. En tombant, elle brise la roche fissurée.
// Déroulé : entrée calme → une stalactite seule (démonstration) → balise → galerie de trois stalactites et cheminée
// du fragment 1 → bassin aux dalles → balise → voûte basse aux pointes et Éclatillon (ne pas sauter, lanterne) →
// plateformes lumineuses sous une stalactite → balise → galerie de quatre stalactites et Éclatillon → bassin et
// fragment 2 entre deux stalactites → balise → salle secrète ouverte par une stalactite → premier crabe-géode → portail.
// Plafonds : assez hauts pour sauter partout sauf dans la voûte aux pointes (une marge d'au moins 40 u au-dessus du saut).
import { LevelBuilder } from './builder';
import { balise, dalles, eclatPointes, eclats, lumis, pointes, salleSecrete, stalactites } from './chunks/caves';
import { lengthen } from './chunks/kit';
import { BREAKABLE, TILE } from './types';

export function buildW0202() {
  const b = new LevelBuilder('w02-02', 'Le tunnel des reflets', 152, 14);
  b.theme = 'caves';
  const top = (row: number) => row * TILE;
  /** Stalactite qui se détache, accrochée sous le plafond dont le bas est en haut de la ligne `row`. */
  const drop = (col: number, row: number, frame = 0) => b.add('spikes', col * TILE, top(row), { down: true, fall: true, frame, scale: 1.4 });

  // A. Entrée de la galerie.
  b.ground(0, 46, 11);
  b.spawn = { x: 2.5 * TILE, y: top(11) };
  b.fireflies(5, 9, top(11) - 30);

  // B. Démonstration : une seule stalactite, sous un plafond haut. Les lucioles invitent à passer dessous sans s'arrêter.
  b.block(12, 22, 0, 4);
  drop(17.5, 5, 0);
  b.fireflies(14, 21, top(11) - 30);

  // C. Balise, puis une galerie de trois stalactites. Le fragment 1 est en haut d'une cheminée, par trois dalles.
  b.add('checkpoint', 25.5 * TILE, top(11));
  b.block(28, 45, 0, 4);
  b.clear(38, 41, 1, 4);
  drop(30.5, 5, 1);
  drop(33.5, 5, 2);
  drop(44, 5, 0);
  b.plank(35.5, 1.5, top(11) - 80);
  b.plank(38.5, 1.5, top(11) - 160);
  b.plank(40, 1.5, top(11) - 238);
  b.add('fragment', 40.75 * TILE, top(11) - 238 - 36, { index: 0 });
  b.fireflies(29, 34, top(11) - 30);

  // D. Bassin : trois dalles, une stalactite au-dessus de la deuxième. On saute sans attendre.
  b.water(47, 55, 11);
  b.block(46, 57, 0, 4);
  b.plank(48, 1.5, top(11) - 8);
  b.plank(51, 1.5, top(11) - 8);
  b.plank(54, 1.5, top(11) - 8);
  drop(51.75, 5, 1);
  b.arc(47, 50, top(11) - 56, 30);
  b.arc(52, 55, top(11) - 56, 30);

  // E. Balise, puis la voûte basse : des pointes au plafond, un Éclatillon dessous. Pas de saut ici : la lanterne le calme.
  b.ground(56, 74, 10);
  b.add('checkpoint', 58.5 * TILE, top(10));
  b.block(61, 71, 0, 6);
  b.add('spikes', 63 * TILE, top(7), { down: true, frame: 0 });
  b.add('spikes', 66.5 * TILE, top(7), { down: true, frame: 1 });
  b.add('spikes', 69.5 * TILE, top(7), { down: true, frame: 2 });
  b.add('eclatillon', 67 * TILE, top(10), { minX: 62.5 * TILE, maxX: 70.5 * TILE });
  b.fireflies(62, 64, top(10) - 26);

  // F. Le gouffre : trois plateformes lumineuses. Une stalactite au-dessus du bord : on allume, et on part.
  b.block(72, 77, 0, 3);
  drop(73.5, 4, 2);
  b.add('lumi', 3700, top(10) + 10);
  b.add('lumi', 3860, top(10) + 30);
  b.add('lumi', 4020, top(10) + 10);
  b.arc(76, 84, top(10) - 30, 40);

  // G. Balise, galerie de quatre stalactites et un Éclatillon. Coffre de lucioles entre deux stalactites.
  b.ground(86, 108, 10);
  b.add('checkpoint', 88.5 * TILE, top(10));
  b.block(91, 107, 0, 3);
  drop(93.5, 4, 0);
  drop(97.5, 4, 1);
  drop(101.5, 4, 2);
  drop(105.5, 4, 0);
  b.add('eclatillon', 99.5 * TILE, top(10), { minX: 95 * TILE, maxX: 104.5 * TILE });
  b.add('chest', 103.5 * TILE, top(10), { reward: 'fireflies' });

  // H. Second bassin : stalactites au-dessus des dalles 2 et 3, le fragment 2 sur une dalle haute entre elles.
  b.water(109, 118, 10);
  b.block(108, 120, 0, 3);
  b.plank(110, 1.5, top(10) - 8);
  b.plank(113, 1.5, top(10) - 8);
  b.plank(116, 1.5, top(10) - 8);
  drop(113.75, 4, 1);
  drop(116.75, 4, 2);
  b.plank(114.6, 1.2, top(10) - 95);
  b.add('fragment', 115.2 * TILE, top(10) - 95 - 36, { index: 1 });

  // I. Balise. Salle secrète sous de la roche fissurée : la stalactite au-dessus la brise en tombant.
  // On remonte par deux dalles placées sous le trou (trois tuiles de large).
  b.ground(119, 151, 9);
  b.clear(119, 120, 9, 9); // une marche au sortir du bassin
  b.add('checkpoint', 121.5 * TILE, top(9));
  b.block(125, 137, 0, 2);
  drop(131.5, 3, 0);
  b.clear(126, 136, 10, 12);
  for (const c of [130, 131, 132]) b.set(c, 9, BREAKABLE);
  b.plank(130, 1.2, top(13) - 64);
  b.plank(131.6, 1.2, top(10) + 2);
  b.add('chest', 127.5 * TILE, top(13), { reward: 'fragment', index: 2 });
  b.fireflies(133, 135, top(13) - 30);
  b.shade(126, 136, 10, 12);

  // J. Premier crabe-géode (EN06), en terrain dégagé : il marche de côté, se fige en voyant le panda, puis pince en se
  // jetant vers lui. On recule pendant l'avertissement, on passe pendant qu'il se repose ; la lanterne le calme.
  b.add('crab', 141 * TILE, top(9), { minX: 138 * TILE, maxX: 144 * TILE });
  b.fireflies(138, 141, top(9) - 30);
  b.add('exit', 147 * TILE, top(9));

  b.dress(20202);
  // Allongé (0.58.0) : deux passages en tronçons, chacun fini par une balise, posés juste après une balise du
  // niveau d'origine (ou à son début), qui glisse intacte vers la droite. Le robot joue chaque passage.
  return lengthen(b.build(), [
    [42, [[stalactites, { v: 2 }], [balise], [dalles, { v: 10 }], [eclats, { v: 4 }], [balise], [pointes, { v: 1 }], [balise]]],
    [90, [[stalactites, { foe: 'crab', v: 3 }], [balise], [salleSecrete, { plain: true, v: 1 }], [lumis, { v: 12 }], [balise], [eclats, { v: 1 }], [balise], [eclatPointes, { v: 0 }], [balise]]],
  ], 2027);
}
