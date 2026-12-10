// Monde 4, chapitre 2 : les îles-nuages au crépuscule (W04-11 à W04-19). Chaque niveau est assemblé à la main à partir
// des tronçons des îles-nuages (`chunks/clouds.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule,
// puis mêlée à ce que le chapitre 1 a appris. W04-20 (le nid de la grande méduse, `w04-20.ts`) est l'arène de la
// mini-gardienne.
//
//   W04-11 mouton-nuage · W04-12 cerf-volant vivant · W04-13 moutons, nuages solides, rafales
//   W04-14 cerfs-volants, poissons-volants · W04-15 le troupeau, méduses, liane · W04-16 trouées et tourbillons
//   W04-17 aurores et plumettes · W04-18 et W04-19 : tout, de plus en plus serré
//
// Longueur : au moins autant que le chapitre 1 (302 à 376 colonnes). Chaque niveau a sa grotte sous l'îlot et ses dalles
// lumineuses ; trois fragments par niveau (`plain` : le coffre ne donne que des lucioles).
import { assemble } from './chunks/kit';
import {
  aurore, balise, cachette, cerfsVolants, cerfVolantVide, courant, dalles, entree, grotte, ilots, liane, meduses, moutons,
  navette, nuages, plumettes, poissons, rafale, sortie, tourbillons, troupeau,
} from './chunks/clouds';

const SKY = 'clouds' as const;

/** W04-11 « Les bergeries du couchant » : le mouton-nuage, seul puis par deux. */
export const buildW0411 = () => assemble('w04-11', 'Les bergeries du couchant', 40411, [
  [entree], [moutons], [balise], [ilots, { frag: true }], [balise], [moutons], [balise], [navette], [balise], [grotte],
  [balise], [moutons, { n: 2 }], [balise], [cachette, { plain: true }], [balise], [dalles], [balise], [nuages], [balise],
  [moutons], [balise], [courant, { frag: true }], [balise], [meduses], [balise], [moutons, { n: 2 }], [balise], [navette],
  [balise], [ilots], [sortie],
], 'dusk', SKY);

/** W04-12 « Les cerfs-volants du soir » : le cerf-volant vivant, seul puis par deux. */
export const buildW0412 = () => assemble('w04-12', 'Les cerfs-volants du soir', 40412, [
  [entree], [cerfsVolants], [balise], [nuages], [balise], [cerfsVolants], [balise], [ilots, { frag: true }], [balise],
  [cerfsVolants, { n: 2 }], [balise], [dalles], [balise], [grotte, { plain: true }], [balise], [poissons], [balise],
  [cerfVolantVide], [balise], [cachette], [balise], [moutons], [balise], [cerfsVolants, { n: 2 }], [balise],
  [courant, { frag: true }], [balise], [navette], [balise], [cerfsVolants], [sortie],
], 'dusk', SKY);

/** W04-13 « Les prés venteux » : moutons, nuages solides et rafales. */
export const buildW0413 = () => assemble('w04-13', 'Les prés venteux', 40413, [
  [entree], [moutons], [balise], [rafale], [balise], [nuages], [balise], [moutons, { n: 2 }], [balise],
  [ilots, { frag: true }], [balise], [rafale, { hard: true }], [balise], [grotte], [balise], [dalles], [balise],
  [cerfsVolants], [balise], [moutons], [balise], [cachette, { plain: true }], [balise], [nuages], [balise],
  [aurore, { frag: true }], [balise], [moutons, { n: 2 }], [balise], [rafale], [sortie],
], 'dusk', SKY);

/** W04-14 « Le vent des ficelles » : cerfs-volants, poissons-volants et rafales. */
export const buildW0414 = () => assemble('w04-14', 'Le vent des ficelles', 40414, [
  [entree], [cerfsVolants], [balise], [poissons, { n: 2 }], [balise], [rafale], [balise], [cerfVolantVide], [balise],
  [liane, { frag: true }], [balise], [cerfsVolants, { n: 2 }], [balise], [dalles], [balise], [grotte, { plain: true }],
  [balise], [poissons], [balise], [rafale, { hard: true }], [balise], [cachette], [balise], [moutons], [balise],
  [cerfsVolants], [balise], [courant, { frag: true }], [balise], [navette], [sortie],
], 'dusk', SKY);

/** W04-15 « Le troupeau des brumes » : moutons et cerfs-volants ensemble, méduses, liane. */
export const buildW0415 = () => assemble('w04-15', 'Le troupeau des brumes', 40415, [
  [entree], [troupeau], [balise], [meduses, { n: 2 }], [balise], [liane, { frag: true }], [balise], [moutons, { n: 2 }],
  [balise], [nuages], [balise], [troupeau], [balise], [grotte], [balise], [dalles, { frag: true }], [balise],
  [cerfsVolants, { n: 2 }], [balise], [cachette, { plain: true }], [balise], [meduses], [balise], [liane], [balise],
  [troupeau], [sortie],
], 'dusk', SKY);

/** W04-16 « Les ponts du crépuscule » : trouées, tourbillons et cerfs-volants. */
export const buildW0416 = () => assemble('w04-16', 'Les ponts du crépuscule', 40416, [
  [entree], [cerfVolantVide], [balise], [tourbillons, { n: 2 }], [balise], [nuages], [balise], [moutons], [balise],
  [ilots, { frag: true }], [balise], [cerfVolantVide], [balise], [grotte, { plain: true }], [balise], [tourbillons],
  [balise], [dalles], [balise], [navette], [balise], [troupeau], [balise], [cachette], [balise], [cerfVolantVide],
  [balise], [courant, { frag: true }], [balise], [tourbillons, { n: 2 }], [sortie],
], 'dusk', SKY);

/** W04-17 « Les aurores du soir » : souffle des aurores, plumettes d'orage, moutons. */
export const buildW0417 = () => assemble('w04-17', 'Les aurores du soir', 40417, [
  [entree], [aurore, { frag: true }], [balise], [moutons, { n: 2 }], [balise], [plumettes, { n: 2 }], [balise],
  [aurore], [balise], [cerfsVolants], [balise], [dalles], [balise], [grotte], [balise], [rafale, { hard: true }],
  [balise], [troupeau], [balise], [cachette, { plain: true }], [balise], [aurore, { frag: true }], [balise],
  [plumettes], [balise], [moutons], [balise], [nuages], [sortie],
], 'dusk', SKY);

/** W04-18 « Les nuées pourpres » : tout le chapitre, serré. */
export const buildW0418 = () => assemble('w04-18', 'Les nuées pourpres', 40418, [
  [entree], [troupeau], [balise], [poissons, { n: 2 }], [balise], [cerfVolantVide], [balise], [rafale, { hard: true }],
  [balise], [liane, { frag: true }], [balise], [moutons, { n: 2 }], [balise], [tourbillons], [balise],
  [grotte, { plain: true }], [balise], [aurore], [balise], [dalles, { frag: true }], [balise], [cerfsVolants, { n: 2 }],
  [balise], [meduses, { n: 2 }], [balise], [cachette], [balise], [troupeau], [sortie],
], 'dusk', SKY);

/** W04-19 « La dernière bergerie » : tout ce que les îles-nuages ont appris, à la suite. */
export const buildW0419 = () => assemble('w04-19', 'La dernière bergerie', 40419, [
  [entree], [moutons], [balise], [cerfsVolants], [balise], [meduses], [balise], [poissons], [balise], [plumettes],
  [balise], [tourbillons], [balise], [rafale, { hard: true }], [balise], [nuages], [balise], [liane, { frag: true }],
  [balise], [dalles, { frag: true }], [balise], [aurore], [balise], [grotte, { plain: true }], [balise], [troupeau],
  [balise], [moutons, { n: 2 }], [balise], [cerfVolantVide], [balise], [cachette], [balise], [troupeau], [sortie],
], 'dusk', SKY);
