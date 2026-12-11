// W03-11 « Les ressorts du couchant » : découverte du chapitre 2 du village perché, au crépuscule (guide § 8.4, place 1).
// Fait main. Deux nouveautés, chacune seule d'abord, sur un long plancher, juste après une balise et avec sa consigne
// écrite : l'écureuil à ressort (il bondit sur place quand le panda approche : on passe dessous pendant qu'il est en
// l'air) et l'araignée de laiton (pendue sous sa poutre, elle descend sur qui s'arrête sous elle).
// Déroulé : entrée → un écureuil → balise → trouées (fragment 1) → planches → balise → une araignée → balise → pont de
// cordes → nacelle → grenier secret (fragment 2) → balise → plateformes lumineuses (fragment 3) → la garde → portail.
import {
  araignees, balise, ballotins, ecureuilPont, ecureuils, entree, escalier, garde, grenier, lumis, nacelle, oiseaux,
  oiseauTrouee, planches, pontsCordes, poupons, scarabeePont, scarabees, sortie, trouees,
} from './chunks/village';
import { assemble } from './chunks/kit';

export const buildW0311 = () => assemble('w03-11', 'Les ressorts du couchant', 30311, [
  [entree],
  [ecureuils, { v: 0 }],
  [balise],
  [scarabees, { v: 1 }],
  [pontsCordes, { v: 4 }],
  [balise],
  [ecureuils, { v: 3 }],
  [escalier, { v: 0 }],
  [balise],
  [trouees, { frag: true, v: 2 }],
  [planches, { v: 0 }],
  [balise],
  [araignees, { v: 0 }],
  [balise],
  [oiseaux, { v: 0 }],
  [nacelle, { v: 0 }],
  [balise],
  [araignees, { v: 1 }],
  [ballotins, { v: 4 }],
  [balise],
  [pontsCordes, { v: 0 }],
  [nacelle, { v: 1 }],
  [grenier, { v: 0 }],
  [balise],
  [poupons, { v: 0 }],
  [ecureuilPont, { v: 6 }],
  [balise],
  [planches, { v: 8 }],
  [ecureuilPont, { v: 0 }],
  [balise],
  [lumis, { frag: true, v: 2 }],
  [balise],
  [scarabees, { n: 2, v: 0 }],
  [scarabeePont, { v: 3 }],
  [balise],
  [oiseauTrouee, { v: 0 }],
  [balise],
  [garde, { v: 0 }],
  [sortie],
], 'dusk', 'village');
