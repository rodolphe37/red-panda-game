// Généré par `npm run niveaux` (scripts/make-levels.mjs) — ne pas modifier à la main.
// Monde 2, chapitre 2 : les niveaux des places 2 à 4 et 6 à 8, assemblés à partir des tronçons faits main
// (guide § 8.4 et § 10.11). Le tirage est figé ici : la liste des tronçons de chaque niveau et leurs réglages.
import { balise, courant, crabes, dalles, eclats, entree, falaise, lac, limaces, lumis, ombres, pilons, pontPrisme, relais, salleSecrete, sortie, stalactites, taupes, toupies } from '../chunks/caves';
import { assemble } from '../chunks/kit';

/** W02-12 « Les galeries creusées » : rang 62, essai 0, 149 colonnes, difficulté 16. */
export const buildW0212 = () => assemble('w02-12', 'Les galeries creusées', 20412, [
  [entree],
  [salleSecrete],
  [balise],
  [limaces, { n: 2, frag: true }],
  [balise],
  [dalles],
  [balise],
  [stalactites, { frag: true }],
  [balise],
  [taupes, { n: 2 }],
  [balise],
  [pontPrisme],
  [sortie],
], 'dusk');

/** W02-13 « Le lac au crépuscule » : rang 63, essai 0, 167 colonnes, difficulté 19. */
export const buildW0213 = () => assemble('w02-13', 'Le lac au crépuscule', 20413, [
  [entree],
  [salleSecrete],
  [balise],
  [lac],
  [balise],
  [taupes, { n: 2 }],
  [balise],
  [limaces, { n: 2, frag: true }],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [crabes],
  [balise],
  [toupies, { n: 2 }],
  [sortie],
], 'dusk');

/** W02-14 « Les corniches de gelée » : rang 64, essai 0, 164 colonnes, difficulté 21. */
export const buildW0214 = () => assemble('w02-14', 'Les corniches de gelée', 20414, [
  [entree],
  [ombres],
  [balise],
  [salleSecrete],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [falaise],
  [balise],
  [taupes, { n: 2 }],
  [balise],
  [falaise, { frag: true }],
  [balise],
  [eclats, { n: 2 }],
  [sortie],
], 'dusk');

/** W02-16 « La veine endormie » : rang 66, essai 0, 174 colonnes, difficulté 21. */
export const buildW0216 = () => assemble('w02-16', 'La veine endormie', 20416, [
  [entree],
  [pontPrisme, { frag: true }],
  [balise],
  [salleSecrete],
  [balise],
  [toupies, { n: 2 }],
  [balise],
  [taupes, { n: 2 }],
  [balise],
  [limaces, { n: 2, frag: true }],
  [balise],
  [crabes],
  [balise],
  [relais],
  [sortie],
], 'dusk');

/** W02-17 « Les pilons du soir » : rang 67, essai 0, 199 colonnes, difficulté 27. */
export const buildW0217 = () => assemble('w02-17', 'Les pilons du soir', 20417, [
  [entree],
  [taupes],
  [balise],
  [falaise, { frag: true }],
  [balise],
  [ombres],
  [balise],
  [eclats],
  [balise],
  [pilons, { n: 3, frag: true }],
  [balise],
  [salleSecrete],
  [balise],
  [pilons, { n: 3, foe: 'top', hard: true }],
  [balise],
  [stalactites, { n: 3, foe: 'crab' }],
  [sortie],
], 'dusk');

/** W02-18 « La faille aux taupes » : rang 68, essai 0, 188 colonnes, difficulté 22. */
export const buildW0218 = () => assemble('w02-18', 'La faille aux taupes', 20418, [
  [entree],
  [limaces, { frag: true }],
  [balise],
  [taupes],
  [balise],
  [falaise],
  [balise],
  [crabes],
  [balise],
  [pilons, { n: 3 }],
  [balise],
  [courant, { frag: true }],
  [balise],
  [salleSecrete],
  [balise],
  [taupes, { n: 2 }],
  [sortie],
], 'dusk');
