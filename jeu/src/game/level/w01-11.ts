// W01-11 « Le sentier des bogues » : découverte du chapitre 2 de la forêt, au crépuscule (guide § 8.4, place 1).
// Fait main. Deux nouveautés, chacune vue d'abord sans danger, depuis des planches, avec sa consigne écrite : le
// hérisson-bogues (il se met en boule et fonce une fois droit devant, puis reste au bout de son chemin) et le
// corbeau-brindilles (perché sur sa souche, il pique là où il a vu le panda ; il ne blesse que pendant le piqué).
// Déroulé : orée → planche au-dessus d'un hérisson → un hérisson sur le sentier → balise → trouées (fragment 1) →
// planches en escalier → balise → planches au-dessus d'un corbeau → un corbeau dans son pré → balise → rondins sur la
// mare → corbeau au bord d'une trouée → terrier secret (fragment 2) → balise → plateformes lumineuses (fragment 3) →
// portail.
import {
  balise, branchotins, buttes, corbeauVide, corbeaux, entree, escargots, fleur, herissonButte, herissons, lumis,
  planches, radeau, roncebulles, rondins, sortie, souches, terrier, trouees,
} from './chunks/forest';
import { assemble, type Chunk } from './chunks/kit';

/** Planche au-dessus d'un hérisson : il fonce dessous sans pouvoir atteindre le panda, qui le regarde faire. */
const pontHerisson: Chunk = {
  id: 'pontHerisson',
  fiche: { worlds: [1], mechanics: ['hérisson'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 14,
  build(s) {
    s.ground(0, 13);
    s.plank(3, 7.5, s.G - 62);
    s.fireflies(4, 9, s.G - 62 - 30);
    s.foe('hog', 8.5, 5, 9.5);
    s.jump(2.4, 3.6);
    s.go(13);
  },
};

/**
 * Planches au-dessus du pré d'un corbeau : il pique au sol, sous le panda, sans l'atteindre. Une marche, puis une longue
 * planche assez haute pour que le corbeau posé sur sa souche passe dessous.
 */
const pontCorbeau: Chunk = {
  id: 'pontCorbeau',
  fiche: { worlds: [1], mechanics: ['corbeau'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 16,
  build(s) {
    s.ground(0, 15);
    s.plank(1.8, 1.5, s.G - 56);
    s.plank(4, 9, s.G - 104);
    s.fireflies(5, 12, s.G - 104 - 30);
    s.foe('crow', 8.5, 3.5, 14.5);
    s.jump(1.3, 2.55);
    s.jump(3.0, 4.8);
    s.go(15.5);
  },
};

export const buildW0111 = () => assemble('w01-11', 'Le sentier des bogues', 20111, [
  [entree],
  [pontHerisson],
  [herissons, { v: 0 }],
  [balise],
  [trouees, { frag: true, v: 12 }],
  [planches, { power: 'feather', v: 0 }],
  [balise],
  [roncebulles, { v: 0 }],
  [buttes, { v: 9 }],
  [balise],
  [herissons, { v: 1 }],
  [escargots, { v: 4 }],
  [balise],
  [pontCorbeau],
  [corbeaux, { v: 0 }],
  [balise],
  [rondins, { v: 2 }],
  [fleur, { v: 0 }],
  [balise],
  [corbeaux, { v: 1 }],
  [radeau, { v: 0 }],
  [balise],
  [corbeauVide, { v: 4 }],
  [terrier, { v: 1 }],
  [balise],
  [branchotins, { v: 0 }],
  [herissonButte, { v: 4 }],
  [balise],
  [buttes, { v: 2 }],
  [herissonButte, { v: 6 }],
  [balise],
  [souches, { v: 3 }],
  [balise],
  [lumis, { frag: true, v: 0 }],
  [sortie],
], 'dusk', 'forest');
