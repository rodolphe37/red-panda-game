// W03-15 « La tour du sonneur » : le niveau du milieu du chapitre 2 du village (place 5), fait main. Une tour d'escaliers
// de planches monte à la galerie du sonneur, où pend une araignée sous la charpente ; le fragment est au bout de la
// galerie, d'où l'on redescend. Puis l'écureuil d'un plancher étroit, deux araignées, le grenier secret, deux ponts de
// cordes et une nacelle.
import {
  araignees, araigneeTrouee, balise, ballotins, ecureuilEtroit, ecureuilPont, ecureuils, entree, garde, gardien,
  grenier, lumis, nacelle, oiseaux, planches, pontsCordes, poupons, scarabees, sortie, trouees,
} from './chunks/village';
import { assemble, type Chunk } from './chunks/kit';

/**
 * La tour : trois planches en escalier (72 u l'une de l'autre) montent à la galerie de la ligne 5. Sous la charpente de
 * la ligne 1, une araignée pend au-dessus de la galerie : on passe sans s'arrêter. Fragment au bout, puis on se laisse
 * tomber sur le plancher.
 */
const tour: Chunk = {
  id: 'tour',
  fiche: { worlds: [3], mechanics: ['saut', 'araignée'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 28,
  build(s) {
    s.block(0, 27, 10, 11);
    s.plank(3, 2, s.G - 72);
    s.plank(6, 2, s.G - 144);
    s.plank(9, 2, s.G - 216);
    s.block(12, 22, 5, 5);
    s.block(14, 16, 1, 1);
    s.add('spider', 15.5, s.top(5), { minX: s.x(15.5), maxX: s.x(15.5), h: s.top(5) - s.top(2) });
    s.fireflies(13, 14, s.top(5) - 30);
    s.fireflies(18, 20, s.top(5) - 30);
    s.fragment(22, s.top(5) - 40);
    s.jump(2.4, 4);
    s.jump(4.6, 7);
    s.jump(7.6, 10);
    s.jump(10.6, 13);
    s.go(22.4);
    s.go(27.5);
  },
};

export const buildW0315 = () => assemble('w03-15', 'La tour du sonneur', 30315, [
  [entree],
  [tour],
  [balise],
  [scarabees, { v: 0 }],
  [balise],
  [araigneeTrouee, { v: 0 }],
  [ecureuils, { v: 1 }],
  [balise],
  [araigneeTrouee, { v: 1 }],
  [trouees, { v: 2 }],
  [balise],
  [ecureuilEtroit, { v: 0 }],
  [balise],
  [oiseaux, { v: 4 }],
  [lumis, { v: 0 }],
  [gardien, { warden: 'mg08' }],
  [ballotins, { v: 0 }],
  [planches, { v: 2 }],
  [balise],
  [ecureuilPont, { v: 1 }],
  [balise],
  [araignees, { n: 2, v: 0 }],
  [grenier, { power: 'scarf', v: 0 }],
  [balise],
  [poupons, { n: 2, v: 4 }],
  [nacelle, { v: 0 }],
  [balise],
  [ecureuils, { n: 2, v: 1 }],
  [araignees, { v: 1 }],
  [balise],
  [pontsCordes, { n: 2, frag: true, v: 0 }],
  [nacelle, { v: 1 }],
  [balise],
  [garde, { v: 1 }],
  [balise],
  [ecureuilEtroit, { v: 6 }],
  [scarabees, { n: 2, v: 0 }],
  [sortie],
], 'dusk', 'village');
