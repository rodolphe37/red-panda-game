// Généré par `npm run niveaux` (scripts/make-levels.mjs) — ne pas modifier à la main.
// Monde 3, chapitre 2 : les niveaux des places 2 à 4 et 6 à 8, assemblés à partir des tronçons faits main
// (guide § 8.4 et § 10.11). Le tirage est figé ici : la liste des tronçons de chaque niveau et leurs réglages.
import { araigneeTrouee, araignees, balise, branchotins, ecureuilEtroit, ecureuils, entree, garde, grenier, lumis, nacelle, planches, pontsCordes, sortie, trouees } from '../chunks/village';
import { assemble } from '../chunks/kit';

/** W03-12 « Les ressorts du soir » : rang 112, essai 0, 146 colonnes, difficulté 16. */
export const buildW0312 = () => assemble('w03-12', 'Les ressorts du soir', 20612, [
  [entree],
  [trouees, { frag: true }],
  [balise],
  [lumis],
  [balise],
  [pontsCordes, { n: 2, frag: true }],
  [balise],
  [ecureuils, { n: 2 }],
  [balise],
  [grenier],
  [balise],
  [araignees, { n: 2 }],
  [sortie],
], 'dusk', 'village');

/** W03-13 « Les nacelles du couchant » : rang 113, essai 0, 158 colonnes, difficulté 17. */
export const buildW0313 = () => assemble('w03-13', 'Les nacelles du couchant', 20613, [
  [entree],
  [planches, { frag: true }],
  [balise],
  [nacelle],
  [balise],
  [branchotins],
  [balise],
  [grenier],
  [balise],
  [ecureuils, { n: 2 }],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [araignees, { n: 2 }],
  [sortie],
], 'dusk', 'village');

/** W03-14 « Les ponts aux araignées » : rang 114, essai 0, 161 colonnes, difficulté 18. */
export const buildW0314 = () => assemble('w03-14', 'Les ponts aux araignées', 20614, [
  [entree],
  [planches, { frag: true }],
  [balise],
  [trouees],
  [balise],
  [araignees, { n: 2 }],
  [balise],
  [pontsCordes, { n: 2, frag: true }],
  [balise],
  [araigneeTrouee],
  [balise],
  [grenier],
  [balise],
  [lumis],
  [sortie],
], 'dusk', 'village');

/** W03-16 « Les greniers à ressorts » : rang 116, essai 0, 158 colonnes, difficulté 18. */
export const buildW0316 = () => assemble('w03-16', 'Les greniers à ressorts', 20616, [
  [entree],
  [ecureuils],
  [balise],
  [ecureuilEtroit],
  [balise],
  [araignees, { n: 2 }],
  [balise],
  [planches, { frag: true }],
  [balise],
  [araigneeTrouee],
  [balise],
  [grenier],
  [balise],
  [lumis, { frag: true }],
  [sortie],
], 'dusk', 'village');

/** W03-17 « Les poutres de l'horloger » : rang 117, essai 0, 192 colonnes, difficulté 22. */
export const buildW0317 = () => assemble('w03-17', 'Les poutres de l\'horloger', 20617, [
  [entree],
  [nacelle],
  [balise],
  [grenier],
  [balise],
  [ecureuilEtroit],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [araigneeTrouee],
  [balise],
  [pontsCordes, { n: 2, frag: true }],
  [balise],
  [ecureuils, { n: 2 }],
  [balise],
  [garde],
  [sortie],
], 'dusk', 'village');

/** W03-18 « Le guet des toits » : rang 118, essai 0, 185 colonnes, difficulté 20. */
export const buildW0318 = () => assemble('w03-18', 'Le guet des toits', 20618, [
  [entree],
  [araignees],
  [balise],
  [trouees, { frag: true }],
  [balise],
  [nacelle],
  [balise],
  [garde],
  [balise],
  [ecureuilEtroit],
  [balise],
  [branchotins, { n: 2 }],
  [balise],
  [grenier],
  [balise],
  [lumis, { frag: true }],
  [sortie],
], 'dusk', 'village');
