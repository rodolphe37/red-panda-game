// Monde 4, chapitre 1 : les îles-nuages (W04-01 à W04-09), au jour. Chaque niveau est assemblé à la main à partir des
// tronçons des îles-nuages (`chunks/clouds.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule, puis
// mêlée aux autres. W04-10 (le vol de Nimbélis, `w04-10.ts`) est l'arène de la gardienne.
//
//   W04-01 méduse de nuage · W04-02 poisson-volant, nuages solides · W04-03 rafales, plumette d'orage
//   W04-04 souffle des aurores · W04-05 liane élastique, tourbillon de coton · W04-06 à W04-09 : tout, de plus en plus serré
//
// Longueur : 302 à 376 colonnes en 0.63.0, 378 à 524 depuis la 0.69.0 (un tiers de plus, chaque tronçon sous une forme
// différente : `v` choisit la variante, voir `kit.ts`, jamais deux fois la même dans un niveau). Chaque niveau a sa grotte
// sous l'îlot (bloc secret W04-18, lanterne) et, à partir de W04-01, ses dalles lumineuses (W04-07) ; quand il a aussi la
// cachette du courant, l'un des deux coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  aurore, balise, cachette, courant, dalles, entree, grotte, ilots, liane, marelle, meduses, medusesMarche, navette,
  nuages, plumettes, poissonNuages, poissons, rafale, sortie, tourbillons,
} from './chunks/clouds';

const SKY = 'clouds' as const;

/** W04-01 « Les îlots de coton » : la méduse de nuage, seule puis par deux. */
export const buildW0401 = () => assemble('w04-01', 'Les îlots de coton', 40401, [
  [entree], [ilots, { frag: true, v: 2 }], [balise], [meduses, { v: 0 }], [balise], [navette, { v: 1 }], [balise],
  [grotte, { v: 1 }], [balise], [ilots, { v: 1 }], [balise], [courant, { v: 0 }], [balise],
  [cachette, { plain: true, v: 1 }], [balise], [dalles, { v: 1 }], [balise], [courant, { frag: true, v: 6 }],
  [balise], [navette, { v: 8 }], [balise], [meduses, { n: 2, v: 0 }], [balise], [medusesMarche, { v: 3 }], [balise],
  [dalles, { v: 0 }], [balise], [medusesMarche, { v: 2 }], [balise], [marelle, { v: 0 }], [sortie],
], undefined, SKY);

/** W04-02 « Les arches du ciel » : le poisson-volant et les nuages solides. */
export const buildW0402 = () => assemble('w04-02', 'Les arches du ciel', 40402, [
  [entree], [nuages, { v: 0 }], [balise], [poissons, { v: 0 }], [balise], [ilots, { frag: true, v: 0 }], [balise],
  [dalles, { v: 0 }], [balise], [nuages, { v: 12 }], [balise], [poissonNuages, { v: 1 }], [balise],
  [cachette, { v: 0 }], [balise], [meduses, { v: 1 }], [balise], [navette, { v: 0 }], [balise],
  [grotte, { plain: true, v: 0 }], [balise], [ilots, { v: 13 }], [balise], [poissons, { v: 4 }], [balise],
  [courant, { frag: true, v: 1 }], [balise], [navette, { v: 1 }], [balise], [marelle, { v: 1 }], [balise],
  [poissonNuages, { v: 0 }], [sortie],
], undefined, SKY);

/** W04-03 « Le moulin des nuages » : les rafales annoncées par leur panneau, et la plumette d'orage. */
export const buildW0403 = () => assemble('w04-03', 'Le moulin des nuages', 40403, [
  [entree], [rafale, { v: 0 }], [balise], [plumettes, { v: 0 }], [balise], [ilots, { frag: true, v: 1 }], [balise],
  [nuages, { v: 1 }], [balise], [rafale, { hard: true, v: 1 }], [balise], [dalles, { v: 3 }], [balise],
  [plumettes, { n: 2, v: 1 }], [balise], [grotte, { v: 1 }], [balise], [poissons, { v: 0 }], [balise],
  [navette, { v: 8 }], [balise], [medusesMarche, { v: 0 }], [balise], [ilots, { v: 0 }], [balise],
  [courant, { frag: true, v: 10 }], [balise], [poissonNuages, { v: 6 }], [balise], [nuages, { v: 0 }], [sortie],
], undefined, SKY);

/** W04-04 « Le voile des aurores » : le souffle des aurores, débloqué ici. */
export const buildW0404 = () => assemble('w04-04', 'Le voile des aurores', 40404, [
  [entree], [aurore, { frag: true, v: 0 }], [balise], [meduses, { v: 0 }], [balise], [marelle, { v: 4 }], [balise],
  [nuages, { v: 0 }], [balise], [navette, { v: 1 }], [balise], [rafale, { v: 4 }], [balise], [dalles, { v: 0 }],
  [balise], [cachette, { plain: true, v: 0 }], [balise], [plumettes, { v: 4 }], [balise], [poissons, { n: 2, v: 4 }],
  [balise], [meduses, { n: 2, v: 0 }], [balise], [aurore, { frag: true, v: 2 }], [balise], [grotte, { v: 0 }],
  [balise], [plumettes, { v: 5 }], [balise], [rafale, { hard: true, v: 0 }], [sortie],
], undefined, SKY);

/** W04-05 « Les jardins suspendus » : la liane élastique et le tourbillon de coton. */
export const buildW0405 = () => assemble('w04-05', 'Les jardins suspendus', 40405, [
  [entree], [liane, { frag: true, v: 0 }], [balise], [tourbillons, { v: 0 }], [balise], [aurore, { v: 0 }], [balise],
  [nuages, { v: 3 }], [balise], [liane, { v: 2 }], [balise], [marelle, { v: 0 }], [balise],
  [grotte, { plain: true, v: 1 }], [balise], [dalles, { v: 1 }], [balise], [aurore, { frag: true, v: 1 }], [balise],
  [poissons, { v: 4 }], [balise], [rafale, { v: 4 }], [balise], [ilots, { v: 1 }], [balise], [tourbillons, { v: 1 }],
  [balise], [cachette, { v: 1 }], [balise], [medusesMarche, { v: 6 }], [balise], [poissonNuages, { v: 0 }], [sortie],
], undefined, SKY);

/** W04-06 « Les nuées capricieuses » : nuages solides et méduses. */
export const buildW0406 = () => assemble('w04-06', 'Les nuées capricieuses', 40406, [
  [entree], [nuages, { v: 2 }], [balise], [meduses, { n: 2, v: 4 }], [balise], [liane, { v: 0 }], [balise],
  [nuages, { v: 3 }], [balise], [ilots, { frag: true, v: 0 }], [balise], [rafale, { v: 0 }], [balise],
  [cachette, { plain: true, v: 0 }], [balise], [dalles, { frag: true, v: 0 }], [balise], [tourbillons, { v: 4 }],
  [balise], [courant, { v: 12 }], [balise], [grotte, { v: 0 }], [balise], [plumettes, { n: 2, v: 6 }], [balise],
  [aurore, { v: 1 }], [balise], [tourbillons, { v: 0 }], [balise], [liane, { v: 8 }], [balise], [meduses, { v: 6 }],
  [sortie],
], undefined, SKY);

/** W04-07 « Le pont de pluie » : rafales doubles, poissons-volants, liane. */
export const buildW0407 = () => assemble('w04-07', 'Le pont de pluie', 40407, [
  [entree], [rafale, { hard: true, v: 6 }], [balise], [poissons, { n: 2, v: 6 }], [balise], [tourbillons, { v: 1 }],
  [balise], [liane, { frag: true, v: 1 }], [balise], [nuages, { v: 12 }], [balise], [plumettes, { n: 2, v: 4 }],
  [balise], [grotte, { plain: true, v: 1 }], [balise], [navette, { v: 1 }], [balise], [aurore, { frag: true, v: 8 }],
  [balise], [tourbillons, { v: 0 }], [balise], [dalles, { v: 9 }], [balise], [rafale, { hard: true, v: 0 }], [balise],
  [cachette, { v: 1 }], [balise], [marelle, { v: 6 }], [balise], [poissons, { v: 0 }], [sortie],
], undefined, SKY);

/** W04-08 « Les anneaux célestes » : courants, tourbillons, aurores. */
export const buildW0408 = () => assemble('w04-08', 'Les anneaux célestes', 40408, [
  [entree], [courant, { frag: true, v: 8 }], [balise], [tourbillons, { n: 2, v: 0 }], [balise],
  [poissonNuages, { v: 4 }], [balise], [aurore, { v: 8 }], [balise], [meduses, { n: 2, v: 4 }], [balise],
  [dalles, { v: 2 }], [balise], [nuages, { v: 0 }], [balise], [grotte, { v: 0 }], [balise],
  [rafale, { hard: true, v: 0 }], [balise], [liane, { frag: true, v: 2 }], [balise], [poissons, { n: 2, v: 3 }],
  [balise], [aurore, { v: 2 }], [balise], [cachette, { plain: true, v: 0 }], [balise], [poissonNuages, { v: 1 }],
  [balise], [tourbillons, { v: 0 }], [sortie],
], undefined, SKY);

/** W04-09 « Le sommet des vents » : tout ce que les îles-nuages ont appris, à la suite. */
export const buildW0409 = () => assemble('w04-09', 'Le sommet des vents', 40409, [
  [entree], [meduses, { v: 0 }], [balise], [poissons, { v: 0 }], [balise], [medusesMarche, { v: 3 }], [balise],
  [plumettes, { v: 1 }], [balise], [tourbillons, { v: 4 }], [balise], [rafale, { hard: true, v: 1 }], [balise],
  [nuages, { v: 3 }], [balise], [liane, { frag: true, v: 1 }], [balise], [dalles, { frag: true, v: 1 }], [balise],
  [aurore, { v: 8 }], [balise], [marelle, { v: 0 }], [balise], [grotte, { plain: true, v: 1 }], [balise],
  [navette, { v: 2 }], [balise], [meduses, { n: 2, v: 0 }], [balise], [tourbillons, { n: 2, v: 4 }], [balise],
  [poissons, { n: 2, v: 0 }], [balise], [cachette, { v: 1 }], [balise], [medusesMarche, { v: 2 }], [balise],
  [aurore, { v: 0 }], [sortie],
], undefined, SKY);
