// Généré par `npm run niveaux` (scripts/make-levels.mjs) — ne pas modifier à la main.
// Monde 1, chapitre 2 : les niveaux des places 2 à 4 et 6 à 8, assemblés à partir des tronçons faits main
// (guide § 8.4 et § 10.11). Le tirage est figé ici : la liste des tronçons de chaque niveau et leurs réglages.
import { balise, branchotins, corbeauVide, corbeaux, courant, entree, garde, herissons, lumis, planches, radeau, rondins, sortie, terrier, trouees } from '../chunks/forest';
import { assemble } from '../chunks/kit';

/** W01-12 « Les châtaigniers du soir » : rang 12, essai 0, 145 colonnes, difficulté 15. */
export const buildW0112 = () => assemble('w01-12', 'Les châtaigniers du soir', 20212, [
  [entree],
  [trouees, { frag: true }],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [corbeaux, { n: 2 }],
  [balise],
  [radeau],
  [balise],
  [terrier],
  [balise],
  [herissons, { n: 2 }],
  [sortie],
], 'dusk', 'forest');

/** W01-13 « La mare aux corbeaux » : rang 13, essai 0, 169 colonnes, difficulté 18. */
export const buildW0113 = () => assemble('w01-13', 'La mare aux corbeaux', 20213, [
  [entree],
  [radeau],
  [balise],
  [planches, { frag: true }],
  [balise],
  [branchotins, { n: 2 }],
  [balise],
  [herissons, { n: 2 }],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [terrier],
  [balise],
  [corbeaux, { n: 2 }],
  [sortie],
], 'dusk', 'forest');

/** W01-14 « Les buttes hérissées » : rang 14, essai 0, 160 colonnes, difficulté 17. */
export const buildW0114 = () => assemble('w01-14', 'Les buttes hérissées', 20214, [
  [entree],
  [planches],
  [balise],
  [trouees, { frag: true }],
  [balise],
  [herissons],
  [balise],
  [corbeauVide],
  [balise],
  [courant, { frag: true }],
  [balise],
  [terrier],
  [balise],
  [herissons, { n: 2 }],
  [sortie],
], 'dusk', 'forest');

/** W01-16 « Le vent des souches » : rang 16, essai 0, 162 colonnes, difficulté 18. */
export const buildW0116 = () => assemble('w01-16', 'Le vent des souches', 20216, [
  [entree],
  [terrier],
  [balise],
  [trouees, { frag: true }],
  [balise],
  [courant, { frag: true }],
  [balise],
  [corbeauVide],
  [balise],
  [herissons],
  [balise],
  [corbeaux, { n: 2 }],
  [balise],
  [lumis],
  [sortie],
], 'dusk', 'forest');

/** W01-17 « Le gué des lucioles » : rang 17, essai 0, 182 colonnes, difficulté 20. */
export const buildW0117 = () => assemble('w01-17', 'Le gué des lucioles', 20217, [
  [entree],
  [rondins, { frag: true }],
  [balise],
  [radeau],
  [balise],
  [herissons],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [branchotins, { n: 2 }],
  [balise],
  [corbeauVide],
  [balise],
  [terrier],
  [balise],
  [garde],
  [sortie],
], 'dusk', 'forest');

/** W01-18 « Le bois des sentinelles » : rang 18, essai 0, 194 colonnes, difficulté 21. */
export const buildW0118 = () => assemble('w01-18', 'Le bois des sentinelles', 20218, [
  [entree],
  [branchotins],
  [balise],
  [planches, { frag: true }],
  [balise],
  [courant, { frag: true }],
  [balise],
  [corbeaux, { n: 2 }],
  [balise],
  [garde],
  [balise],
  [herissons, { n: 2 }],
  [balise],
  [terrier],
  [balise],
  [corbeauVide],
  [sortie],
], 'dusk', 'forest');
