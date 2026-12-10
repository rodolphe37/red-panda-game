// W03-11 « Les ressorts du couchant » : découverte du chapitre 2 du village perché, au crépuscule (guide § 8.4, place 1).
// Fait main. Deux nouveautés, chacune seule d'abord, sur un long plancher, juste après une balise et avec sa consigne
// écrite : l'écureuil à ressort (il bondit sur place quand le panda approche : on passe dessous pendant qu'il est en
// l'air) et l'araignée de laiton (pendue sous sa poutre, elle descend sur qui s'arrête sous elle).
// Déroulé : entrée → un écureuil → balise → trouées (fragment 1) → planches → balise → une araignée → balise → pont de
// cordes → nacelle → grenier secret (fragment 2) → balise → plateformes lumineuses (fragment 3) → la garde → portail.
import { araignees, balise, ballotins, ecureuils, entree, garde, grenier, lumis, nacelle, oiseaux, planches, pontsCordes, poupons, scarabees, sortie, trouees } from './chunks/village';
import { assemble } from './chunks/kit';

export const buildW0311 = () => assemble('w03-11', 'Les ressorts du couchant', 30311, [
  [entree],
  [ecureuils],
  [balise],
  [scarabees],
  [pontsCordes],
  [balise],
  [ecureuils],
  [trouees],
  [balise],
  [trouees, { frag: true }],
  [planches],
  [balise],
  [araignees],
  [balise],
  [oiseaux],
  [nacelle],
  [balise],
  [araignees],
  [ballotins],
  [balise],
  [pontsCordes],
  [nacelle],
  [grenier],
  [balise],
  [poupons],
  [ecureuils, { n: 2 }],
  [balise],
  [planches],
  [araignees],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [scarabees, { n: 2 }],
  [pontsCordes, { n: 2 }],
  [balise],
  [garde],
  [sortie],
], 'dusk', 'village');
