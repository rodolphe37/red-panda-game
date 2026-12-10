// Monde 4, chapitre 1 : les îles-nuages (W04-01 à W04-09), au jour. Chaque niveau est assemblé à la main à partir des
// tronçons des îles-nuages (`chunks/clouds.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule, puis
// mêlée aux autres. W04-10 (le vol de Nimbélis, `w04-10.ts`) est l'arène de la gardienne.
//
//   W04-01 méduse de nuage · W04-02 poisson-volant, nuages solides · W04-03 rafales, plumette d'orage
//   W04-04 souffle des aurores · W04-05 liane élastique, tourbillon de coton · W04-06 à W04-09 : tout, de plus en plus serré
//
// Longueur (0.63.0) : 302 à 376 colonnes, au moins autant que les mondes 1 à 3 (273 à 380). Chaque niveau a sa grotte
// sous l'îlot (bloc secret W04-18, lanterne) et, à partir de W04-01, ses dalles lumineuses (W04-07) ; quand il a aussi la
// cachette du courant, l'un des deux coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import { aurore, balise, cachette, courant, dalles, entree, grotte, ilots, liane, meduses, navette, nuages, plumettes, poissons, rafale, sortie, tourbillons } from './chunks/clouds';

const SKY = 'clouds' as const;

/** W04-01 « Les îlots de coton » : la méduse de nuage, seule puis par deux. */
export const buildW0401 = () => assemble('w04-01', 'Les îlots de coton', 40401, [
  [entree], [ilots, { frag: true }], [balise], [meduses], [balise], [navette], [balise], [grotte], [balise], [ilots],
  [balise], [meduses, { n: 2 }], [balise], [cachette, { plain: true }], [balise], [dalles], [balise], [courant, { frag: true }],
  [balise], [navette], [balise], [meduses, { n: 2 }], [balise], [courant], [balise], [ilots], [balise], [navette],
  [sortie],
], undefined, SKY);

/** W04-02 « Les arches du ciel » : le poisson-volant et les nuages solides. */
export const buildW0402 = () => assemble('w04-02', 'Les arches du ciel', 40402, [
  [entree], [nuages], [balise], [poissons], [balise], [ilots, { frag: true }], [balise], [dalles], [balise],
  [nuages], [balise], [poissons, { n: 2 }], [balise], [cachette], [balise], [meduses], [balise], [navette], [balise],
  [grotte, { plain: true }], [balise], [ilots], [balise], [poissons], [balise], [courant, { frag: true }], [balise], [navette],
  [balise], [nuages], [sortie],
], undefined, SKY);

/** W04-03 « Le moulin des nuages » : les rafales annoncées par leur panneau, et la plumette d'orage. */
export const buildW0403 = () => assemble('w04-03', 'Le moulin des nuages', 40403, [
  [entree], [rafale], [balise], [plumettes], [balise], [ilots, { frag: true }], [balise], [nuages], [balise],
  [rafale, { hard: true }], [balise], [dalles], [balise], [plumettes, { n: 2 }], [balise], [grotte], [balise],
  [poissons], [balise], [navette], [balise], [rafale], [balise], [ilots], [balise], [courant, { frag: true }],
  [balise], [plumettes], [sortie],
], undefined, SKY);

/** W04-04 « Le voile des aurores » : le souffle des aurores, débloqué ici. */
export const buildW0404 = () => assemble('w04-04', 'Le voile des aurores', 40404, [
  [entree], [aurore, { frag: true }], [balise], [meduses], [balise], [nuages], [balise], [aurore], [balise],
  [rafale], [balise], [dalles], [balise], [cachette, { plain: true }], [balise], [plumettes], [balise], [poissons, { n: 2 }],
  [balise], [meduses, { n: 2 }], [balise], [aurore, { frag: true }], [balise], [grotte], [balise],
  [rafale, { hard: true }], [sortie],
], undefined, SKY);

/** W04-05 « Les jardins suspendus » : la liane élastique et le tourbillon de coton. */
export const buildW0405 = () => assemble('w04-05', 'Les jardins suspendus', 40405, [
  [entree], [liane, { frag: true }], [balise], [tourbillons], [balise], [nuages], [balise], [liane], [balise],
  [tourbillons, { n: 2 }], [balise], [grotte, { plain: true }], [balise], [dalles], [balise], [aurore, { frag: true }], [balise],
  [poissons], [balise], [rafale], [balise], [ilots], [balise], [liane], [balise], [cachette], [balise],
  [tourbillons], [sortie],
], undefined, SKY);

/** W04-06 « Les nuées capricieuses » : nuages solides et méduses. */
export const buildW0406 = () => assemble('w04-06', 'Les nuées capricieuses', 40406, [
  [entree], [nuages], [balise], [meduses, { n: 2 }], [balise], [nuages], [balise], [ilots, { frag: true }], [balise],
  [rafale], [balise], [cachette, { plain: true }], [balise], [dalles, { frag: true }], [balise], [tourbillons], [balise], [courant],
  [balise], [grotte], [balise], [plumettes, { n: 2 }], [balise], [aurore], [balise], [nuages], [balise], [meduses],
  [sortie],
], undefined, SKY);

/** W04-07 « Le pont de pluie » : rafales doubles, poissons-volants, liane. */
export const buildW0407 = () => assemble('w04-07', 'Le pont de pluie', 40407, [
  [entree], [rafale, { hard: true }], [balise], [poissons, { n: 2 }], [balise], [liane, { frag: true }], [balise],
  [nuages], [balise], [plumettes, { n: 2 }], [balise], [grotte, { plain: true }], [balise], [navette], [balise],
  [aurore, { frag: true }], [balise], [tourbillons], [balise], [dalles], [balise], [rafale, { hard: true }],
  [balise], [cachette], [balise], [poissons], [sortie],
], undefined, SKY);

/** W04-08 « Les anneaux célestes » : courants, tourbillons, aurores. */
export const buildW0408 = () => assemble('w04-08', 'Les anneaux célestes', 40408, [
  [entree], [courant, { frag: true }], [balise], [tourbillons, { n: 2 }], [balise], [aurore], [balise],
  [meduses, { n: 2 }], [balise], [dalles], [balise], [nuages], [balise], [grotte], [balise],
  [rafale, { hard: true }], [balise], [liane, { frag: true }], [balise], [poissons, { n: 2 }], [balise], [aurore],
  [balise], [cachette, { plain: true }], [balise], [tourbillons], [sortie],
], undefined, SKY);

/** W04-09 « Le sommet des vents » : tout ce que les îles-nuages ont appris, à la suite. */
export const buildW0409 = () => assemble('w04-09', 'Le sommet des vents', 40409, [
  [entree], [meduses], [balise], [poissons], [balise], [plumettes], [balise], [tourbillons], [balise],
  [rafale, { hard: true }], [balise], [nuages], [balise], [liane, { frag: true }], [balise],
  [dalles, { frag: true }], [balise], [aurore], [balise], [grotte, { plain: true }], [balise], [navette], [balise],
  [meduses, { n: 2 }], [balise], [tourbillons, { n: 2 }], [balise], [poissons, { n: 2 }], [balise], [cachette],
  [balise], [aurore], [sortie],
], undefined, SKY);
