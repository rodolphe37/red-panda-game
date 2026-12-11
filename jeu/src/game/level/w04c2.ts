// Monde 4, chapitre 2 : les îles-nuages au crépuscule (W04-11 à W04-19). Chaque niveau est assemblé à la main à partir
// des tronçons des îles-nuages (`chunks/clouds.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule,
// puis mêlée à ce que le chapitre 1 a appris. W04-20 (le nid de la grande méduse, `w04-20.ts`) est l'arène de la
// mini-gardienne.
//
//   W04-11 mouton-nuage · W04-12 cerf-volant vivant · W04-13 moutons, nuages solides, rafales
//   W04-14 cerfs-volants, poissons-volants · W04-15 le troupeau, méduses, liane · W04-16 trouées et tourbillons
//   W04-17 aurores et plumettes · W04-18 et W04-19 : tout, de plus en plus serré
//
// Longueur : 391 à 537 colonnes depuis la 0.69.0 (un tiers de plus ; `v` choisit la variante de chaque tronçon, voir
// `kit.ts`, jamais deux fois la même dans un niveau). Chaque niveau a sa grotte sous l'îlot et ses dalles
// lumineuses ; trois fragments par niveau (`plain` : le coffre ne donne que des lucioles).
import { assemble } from './chunks/kit';
import {
  aurore, balise, cachette, cerfsVolants, cerfVolantVide, courant, dalles, entree, grotte, ilots, liane, marelle,
  meduses, medusesMarche, moutonNuages, moutons, navette, nuages, plumettes, poissonNuages, poissons, rafale, sortie,
  tourbillons, troupeau,
} from './chunks/clouds';

const SKY = 'clouds' as const;

/** W04-11 « Les bergeries du couchant » : le mouton-nuage, seul puis par deux. */
export const buildW0411 = () => assemble('w04-11', 'Les bergeries du couchant', 40411, [
  [entree], [moutons, { v: 0 }], [balise], [ilots, { frag: true, v: 0 }], [balise], [moutons, { v: 4 }], [balise],
  [navette, { v: 8 }], [balise], [grotte, { v: 0 }], [balise], [moutonNuages, { v: 3 }], [balise],
  [cachette, { plain: true, v: 0 }], [balise], [dalles, { v: 13 }], [balise], [nuages, { v: 12 }], [balise],
  [moutonNuages, { v: 0 }], [balise], [courant, { frag: true, v: 8 }], [balise], [meduses, { v: 1 }], [balise],
  [courant, { v: 2 }], [balise], [navette, { v: 0 }], [balise], [ilots, { v: 9 }], [sortie],
], 'dusk', SKY);

/** W04-12 « Les cerfs-volants du soir » : le cerf-volant vivant, seul puis par deux. */
export const buildW0412 = () => assemble('w04-12', 'Les cerfs-volants du soir', 40412, [
  [entree], [cerfsVolants, { v: 0 }], [balise], [nuages, { v: 3 }], [balise], [cerfsVolants, { v: 1 }], [balise],
  [ilots, { frag: true, v: 3 }], [balise], [cerfVolantVide, { v: 0 }], [balise], [dalles, { v: 1 }], [balise],
  [grotte, { plain: true, v: 1 }], [balise], [poissons, { v: 0 }], [balise], [cerfVolantVide, { v: 1 }], [balise],
  [cachette, { v: 1 }], [balise], [moutons, { v: 4 }], [balise], [moutonNuages, { v: 3 }], [balise],
  [courant, { frag: true, v: 0 }], [balise], [navette, { v: 9 }], [balise], [moutonNuages, { v: 0 }], [balise],
  [moutons, { v: 5 }], [sortie],
], 'dusk', SKY);

/** W04-13 « Les prés venteux » : moutons, nuages solides et rafales. */
export const buildW0413 = () => assemble('w04-13', 'Les prés venteux', 40413, [
  [entree], [moutons, { v: 0 }], [balise], [rafale, { v: 3 }], [balise], [nuages, { v: 9 }], [balise],
  [moutons, { n: 2, v: 0 }], [balise], [ilots, { frag: true, v: 9 }], [balise], [rafale, { hard: true, v: 0 }],
  [balise], [grotte, { v: 0 }], [balise], [dalles, { v: 8 }], [balise], [cerfsVolants, { v: 3 }], [balise],
  [cerfVolantVide, { v: 4 }], [balise], [cachette, { plain: true, v: 0 }], [balise], [nuages, { v: 12 }], [balise],
  [aurore, { frag: true, v: 2 }], [balise], [cerfsVolants, { v: 0 }], [balise], [marelle, { v: 1 }], [balise],
  [moutonNuages, { v: 0 }], [sortie],
], 'dusk', SKY);

/** W04-14 « Le vent des ficelles » : cerfs-volants, poissons-volants et rafales. */
export const buildW0414 = () => assemble('w04-14', 'Le vent des ficelles', 40414, [
  [entree], [cerfsVolants, { v: 6 }], [balise], [poissons, { n: 2, v: 4 }], [balise], [rafale, { v: 4 }], [balise],
  [cerfVolantVide, { v: 0 }], [balise], [liane, { frag: true, v: 1 }], [balise], [cerfsVolants, { n: 2, v: 4 }],
  [balise], [dalles, { v: 9 }], [balise], [grotte, { plain: true, v: 1 }], [balise], [nuages, { v: 4 }], [balise],
  [rafale, { hard: true, v: 4 }], [balise], [cachette, { v: 1 }], [balise], [moutons, { v: 4 }], [balise],
  [cerfVolantVide, { v: 2 }], [balise], [courant, { frag: true, v: 0 }], [balise], [moutonNuages, { v: 0 }], [balise],
  [navette, { v: 0 }], [sortie],
], 'dusk', SKY);

/** W04-15 « Le troupeau des brumes » : moutons et cerfs-volants ensemble, méduses, liane. */
export const buildW0415 = () => assemble('w04-15', 'Le troupeau des brumes', 40415, [
  [entree], [troupeau, { v: 0 }], [balise], [meduses, { n: 2, v: 6 }], [balise], [moutonNuages, { v: 4 }], [balise],
  [liane, { frag: true, v: 8 }], [balise], [moutons, { n: 2, v: 0 }], [balise], [nuages, { v: 2 }], [balise],
  [troupeau, { v: 1 }], [balise], [grotte, { v: 0 }], [balise], [dalles, { frag: true, v: 0 }], [balise],
  [cerfsVolants, { n: 2, v: 1 }], [balise], [cachette, { plain: true, v: 0 }], [balise], [meduses, { v: 6 }],
  [balise], [cerfVolantVide, { v: 1 }], [balise], [cerfsVolants, { v: 0 }], [balise], [moutonNuages, { v: 6 }],
  [sortie],
], 'dusk', SKY);

/** W04-16 « Les ponts du crépuscule » : trouées, tourbillons et cerfs-volants. */
export const buildW0416 = () => assemble('w04-16', 'Les ponts du crépuscule', 40416, [
  [entree], [cerfVolantVide, { v: 0 }], [balise], [tourbillons, { n: 2, v: 0 }], [balise], [medusesMarche, { v: 4 }],
  [balise], [nuages, { v: 3 }], [balise], [moutons, { v: 0 }], [balise], [ilots, { frag: true, v: 4 }], [balise],
  [cerfVolantVide, { v: 4 }], [balise], [grotte, { plain: true, v: 1 }], [balise], [tourbillons, { v: 0 }], [balise],
  [dalles, { v: 1 }], [balise], [navette, { v: 2 }], [balise], [troupeau, { v: 1 }], [balise], [cachette, { v: 1 }],
  [balise], [troupeau, { v: 0 }], [balise], [courant, { frag: true, v: 12 }], [balise], [medusesMarche, { v: 0 }],
  [balise], [poissonNuages, { v: 4 }], [sortie],
], 'dusk', SKY);

/** W04-17 « Les aurores du soir » : souffle des aurores, plumettes d'orage, moutons. */
export const buildW0417 = () => assemble('w04-17', 'Les aurores du soir', 40417, [
  [entree], [aurore, { frag: true, v: 2 }], [balise], [moutons, { n: 2, v: 4 }], [balise], [marelle, { v: 4 }],
  [balise], [plumettes, { n: 2, v: 4 }], [balise], [courant, { v: 1 }], [balise], [cerfsVolants, { v: 4 }], [balise],
  [dalles, { v: 0 }], [balise], [grotte, { v: 0 }], [balise], [rafale, { hard: true, v: 4 }], [balise],
  [troupeau, { v: 4 }], [balise], [cachette, { plain: true, v: 0 }], [balise], [aurore, { frag: true, v: 0 }],
  [balise], [plumettes, { v: 4 }], [balise], [moutons, { v: 4 }], [balise], [troupeau, { v: 0 }], [balise],
  [nuages, { v: 18 }], [sortie],
], 'dusk', SKY);

/** W04-18 « Les nuées pourpres » : tout le chapitre, serré. */
export const buildW0418 = () => assemble('w04-18', 'Les nuées pourpres', 40418, [
  [entree], [troupeau, { v: 6 }], [balise], [poissons, { n: 2, v: 3 }], [balise], [poissonNuages, { v: 4 }], [balise],
  [cerfVolantVide, { v: 4 }], [balise], [rafale, { hard: true, v: 1 }], [balise], [liane, { frag: true, v: 1 }],
  [balise], [moutons, { n: 2, v: 1 }], [balise], [tourbillons, { v: 0 }], [balise], [grotte, { plain: true, v: 1 }],
  [balise], [aurore, { v: 8 }], [balise], [dalles, { frag: true, v: 9 }], [balise], [cerfsVolants, { n: 2, v: 0 }],
  [balise], [meduses, { n: 2, v: 4 }], [balise], [cachette, { v: 1 }], [balise], [poissonNuages, { v: 0 }], [balise],
  [troupeau, { v: 5 }], [sortie],
], 'dusk', SKY);

/** W04-19 « La dernière bergerie » : tout ce que les îles-nuages ont appris, à la suite. */
export const buildW0419 = () => assemble('w04-19', 'La dernière bergerie', 40419, [
  [entree], [moutons, { v: 4 }], [balise], [cerfsVolants, { v: 4 }], [balise], [moutonNuages, { v: 0 }], [balise],
  [meduses, { v: 1 }], [balise], [poissons, { v: 0 }], [balise], [plumettes, { v: 0 }], [balise],
  [tourbillons, { v: 0 }], [balise], [rafale, { hard: true, v: 4 }], [balise], [nuages, { v: 2 }], [balise],
  [liane, { frag: true, v: 8 }], [balise], [moutonNuages, { v: 1 }], [balise], [dalles, { frag: true, v: 0 }],
  [balise], [aurore, { v: 8 }], [balise], [grotte, { plain: true, v: 0 }], [balise], [troupeau, { v: 4 }], [balise],
  [moutons, { n: 2, v: 0 }], [balise], [cerfVolantVide, { v: 4 }], [balise], [cachette, { v: 0 }], [balise],
  [marelle, { v: 1 }], [balise], [troupeau, { v: 0 }], [sortie],
], 'dusk', SKY);
