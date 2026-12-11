// W02-15 « Le puits des mille reflets » : niveau signature du chapitre 2 des grottes (guide § 8.4, place 5). Fait main.
// Le parcours remarquable : un puits où souffle le courant de la faille, et deux galeries l'une sur l'autre. Celle du
// haut est le chemin : une taupe de géode puis une toupie de quartz, sans plafond. Celle du bas est le grand secret :
// fermée par une paroi fissurée que la lanterne effrite, elle revient sous le chemin sur dix-sept tuiles, pleine de
// lucioles dorées (les mille reflets), jusqu'au coffre du fragment 2.
// Déroulé : entrée → deux limaces → balise → couloir de pilons, une limace entre eux (fragment 1 sous le deuxième) →
// balise → le puits et ses deux galeries → balise → relais et pont (fragment 3 au-dessus de la corniche) → balise →
// taupe → corniche de gelée → balise → trois stalactites et un crabe-géode → portail.
import { SECRET } from './types';
import {
  balise, courant, crabes, dalles, eclatPointes, eclats, entree, falaise, gardien, lac, limaces, limaceTaupe, ombres,
  pilons, pointes, pontPrisme, relais, sortie, stalactites, taupes, toupies,
} from './chunks/caves';
import { assemble, type Chunk } from './chunks/kit';

const puits: Chunk = {
  id: 'puits',
  fiche: { worlds: [2], mechanics: ['courant', 'taupe', 'toupie', 'secret', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  width: () => 31,
  build(s) {
    // Le puits : le courant monte du fond jusqu'au-dessus de la galerie haute.
    s.ground(0, 2);
    s.add('wind', 4.5, s.bottom, { w: 130, h: s.bottom - (s.top(5) - 90) });
    for (let y = s.top(5) - 30; y < s.G; y += 60) s.add('firefly', 4.5, y);
    // Galerie haute (lignes 5 et 6) : le chemin. Dessous, la galerie basse, fermée à gauche par la roche et à droite
    // par une paroi fissurée.
    s.ground(6, 30);
    s.block(6, 24, 5, 6);
    s.block(6, 6, 7, 9);
    s.block(24, 24, 7, 9, SECRET);
    s.shade(7, 23, 7, 9);
    s.foe('mole', 13, 8.5, 15.5, s.top(5));
    s.fireflies(9, 15, s.top(5) - 30);
    s.foe('top', 20, 17.6, 22.4, s.top(5));
    s.fireflies(18, 22, s.top(5) - 100);
    // Galerie basse : les mille reflets, et le coffre tout au fond.
    s.fireflies(9, 22, s.G - 30, 'gold');
    s.fireflies(10, 21, s.G - 84, 'gold');
    s.chest(8, s.G);
    // Lanterne-lotus (0.59.0, `game/powers.ts`) : juste derrière la paroi fissurée ; le détour du robot passe dessus.
    s.add('power', 23.4, s.G - 34, { power: 'lotus' });
    s.rise(2.3, 4.5, s.top(5) - 12, 7.2);
    s.go(27);
    s.opt(() => {
      s.pulse(25.9);
      s.open(8);
      s.go(27);
    });
    s.go(30.5);
  },
};

export const buildW0215 = () => assemble('w02-15', 'Le puits des mille reflets', 20215, [
  [entree],
  [limaces, { n: 2, v: 1 }],
  [balise],
  [pointes, { v: 1 }],
  [balise],
  [falaise, { v: 4 }],
  [toupies, { v: 0 }],
  [balise],
  [lac, { v: 2 }],
  [taupes, { v: 4 }],
  [balise],
  [pilons, { foe: 'slug', frag: true, v: 4 }],
  [gardien, { warden: 'mg05' }],
  [ombres, { v: 1 }],
  [dalles, { v: 8 }],
  [balise],
  [eclats, { n: 2, v: 0 }],
  [balise],
  [puits],
  [balise],
  [eclatPointes, { v: 4 }],
  [balise],
  [courant, { v: 1 }],
  [limaces, { v: 0 }],
  [balise],
  [pontPrisme, { hard: true, v: 4 }],
  [balise],
  [relais, { frag: true, v: 0 }],
  [balise],
  [taupes, { v: 1 }],
  [falaise, { v: 0 }],
  [balise],
  [crabes, { v: 1 }],
  [limaceTaupe, { v: 0 }],
  [balise],
  [pilons, { n: 3, v: 4 }],
  [balise],
  [limaceTaupe, { v: 5 }],
  [balise],
  [stalactites, { n: 3, foe: 'crab', v: 0 }],
  [sortie],
], 'dusk');
