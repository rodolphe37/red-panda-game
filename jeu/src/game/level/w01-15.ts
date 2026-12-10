// W01-15 « Le grand châtaignier » : niveau signature du chapitre 2 de la forêt (guide § 8.4, place 5). Fait main.
// Le parcours remarquable : le courant de la forêt monte le long du grand châtaignier jusqu'à une galerie haute, sur
// ses racines, où un hérisson-bogues puis un corbeau-brindilles gardent le chemin. Le grand secret : le tronc est creux.
// Fermée par une paroi fissurée que la lanterne effrite, la galerie basse revient sous le chemin sur dix-sept tuiles,
// pleine de lucioles dorées, jusqu'au coffre du fragment 2.
// Déroulé : orée → deux hérissons → balise → plateformes lumineuses (fragment 1) → balise → le grand châtaignier →
// balise → courant et tertre (fragment 3) → balise → corbeau au bord d'une trouée → la garde de la clairière → balise →
// deux branchotins → portail.
import { SECRET } from './types';
import { balise, branchotins, buttes, corbeauVide, corbeaux, courant, entree, escargots, fleur, garde, herissons, lumis, radeau, roncebulles, rondins, sortie, trouees, gardien } from './chunks/forest';
import { assemble, type Chunk } from './chunks/kit';

const chataignier: Chunk = {
  id: 'chataignier',
  fiche: { worlds: [1], mechanics: ['courant', 'hérisson', 'corbeau', 'secret', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  width: () => 31,
  build(s) {
    // Le courant monte du fond jusqu'au-dessus de la galerie haute.
    s.ground(0, 2);
    s.add('wind', 4.5, s.bottom, { w: 130, h: s.bottom - (s.top(5) - 90) });
    for (let y = s.top(5) - 30; y < s.G; y += 60) s.add('firefly', 4.5, y);
    // Galerie haute (lignes 5 et 6) : le chemin. Dessous, le tronc creux, fermé à gauche par le bois plein et à droite
    // par une paroi fissurée.
    s.ground(6, 30);
    s.block(6, 24, 5, 6);
    s.block(6, 6, 7, 9);
    s.block(24, 24, 7, 9, SECRET);
    s.shade(7, 23, 7, 9);
    s.foe('hog', 12, 9.5, 13, s.top(5));
    s.arc(9, 12, s.top(5) - 56, 30);
    s.foe('crow', 17.5, 16.5, 23.5, s.top(5));
    s.fireflies(17, 19, s.top(5) - 100);
    // Le tronc creux : des lucioles dorées, et le coffre tout au fond.
    s.fireflies(9, 22, s.G - 30, 'gold');
    s.fireflies(10, 21, s.G - 84, 'gold');
    s.chest(8, s.G);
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

export const buildW0115 = () => assemble('w01-15', 'Le grand châtaignier', 20115, [
  [entree],
  [herissons, { n: 2 }],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [roncebulles],
  [fleur],
  [balise],
  [corbeaux, { n: 2 }],
  [rondins],
  [gardien, { warden: 'mg02' }],
  [chataignier],
  [balise],
  [escargots, { n: 2 }],
  [radeau],
  [balise],
  [herissons],
  [buttes],
  [balise],
  [courant, { frag: true }],
  [balise],
  [branchotins],
  [trouees],
  [balise],
  [lumis],
  [corbeaux],
  [balise],
  [corbeauVide],
  [garde],
  [balise],
  [courant],
  [herissons, { n: 2 }],
  [balise],
  [branchotins, { n: 2 }],
  [sortie],
], 'dusk', 'forest');
