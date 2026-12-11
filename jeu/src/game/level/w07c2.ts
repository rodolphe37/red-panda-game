// Monde 7, chapitre 2 : les cimes de givre au crépuscule (W07-11 à W07-19). Chaque niveau est assemblé à la main à partir
// des tronçons des cimes (`chunks/snow.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule, puis mêlée à
// ce que le chapitre 1 a appris (la chaleur de la lanterne est acquise depuis W07-04). W07-20 (le bouquetin de glace,
// `w07-20.ts`) est l'arène du mini-gardien.
//
//   W07-11 phoque de givre · W07-12 flocon tournoyant · W07-13 phoques, dalles, ponts de neige
//   W07-14 flocons, hermines, avalanche · W07-15 phoques, flocons, murs de glace · W07-16 chemin de givre, glaçons, glace
//   W07-17 avalanches, boules de neige, flocons · W07-18 et W07-19 : tout, de plus en plus serré
//
// Chaque niveau a sa grotte sous la neige et sa cachette du sapin ; l'un des deux coffres ne donne que des lucioles
// (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  avalanches, boulePics, boules, cachette, cheminGivre, dalles, dallesGivre, floconAvalanche, floconPonts, flocons,
  glaconIlot, glacons, glissade, glissadePingouin, grotte, herminePonts, hermines, lacs, mecanisme, murGlace, murHermine,
  phoqueDalle, phoqueFlocon, phoqueIlot, phoqueMur, phoques, pics, pingouinDalle, pingouins, pontsNeige,
} from './chunks/snow';
import { level } from './w07';

const PEAKS = 'peaks' as const;

/** W07-11 « Les phoques du soir » : le phoque de givre, seul puis par deux. */
export const buildW0711 = () => assemble('w07-11', 'Les phoques du soir', 40711, level([
  [phoques], [lacs, { frag: true }], [phoques, { n: 2 }], [dalles], [grotte], [phoqueDalle], [pontsNeige],
  [cachette, { plain: true }], [pingouins], [dallesGivre, { frag: true }], [phoqueMur], [pics], [hermines],
]), 'dusk', PEAKS);

/** W07-12 « Les flocons du couchant » : le flocon tournoyant, seul puis par deux. */
export const buildW0712 = () => assemble('w07-12', 'Les flocons du couchant', 40712, level([
  [flocons], [dalles, { frag: true }], [flocons, { n: 2 }], [pontsNeige], [floconPonts], [grotte, { plain: true }],
  [phoqueIlot], [hermines], [murGlace, { frag: true }], [phoques], [cachette], [avalanches], [glaconIlot],
]), 'dusk', PEAKS);

/** W07-13 « La cordée du soir » : phoques et flocons, dalles et ponts de neige. */
export const buildW0713 = () => assemble('w07-13', 'La cordée du soir', 40713, level([
  [phoqueDalle], [pontsNeige, { v: 1 }], [flocons], [glissade, { frag: true }], [floconPonts], [cachette],
  [phoques, { v: 1 }], [dalles, { frag: true }], [pingouinDalle], [grotte, { plain: true }], [phoqueIlot], [pics],
  [herminePonts],
]), 'dusk', PEAKS);

/** W07-14 « Le vent du soir » : flocons, hermines, avalanches. */
export const buildW0714 = () => assemble('w07-14', 'Le vent du soir', 40714, level([
  [floconAvalanche], [hermines, { n: 2 }], [flocons], [glissade, { frag: true }], [phoqueFlocon], [grotte],
  [herminePonts], [lacs, { frag: true }], [phoques], [cachette, { plain: true }], [floconPonts], [glacons],
  [boulePics],
]), 'dusk', PEAKS);

/** W07-15 « La chaleur du couchant » : phoques et flocons, la chaleur de la lanterne. */
export const buildW0715 = () => assemble('w07-15', 'La chaleur du couchant', 40715, level([
  [phoqueMur], [flocons, { n: 2 }], [murGlace, { frag: true }], [phoques], [mecanisme], [cachette], [murHermine],
  [phoqueFlocon], [dallesGivre, { frag: true }], [glissadePingouin], [grotte, { plain: true }], [floconPonts], [lacs],
]), 'dusk', PEAKS);

/** W07-16 « Le chemin des braises » : chemin de givre, glaçons ailés, glace glissante. */
export const buildW0716 = () => assemble('w07-16', 'Le chemin des braises', 40716, level([
  [cheminGivre, { frag: true }], [glacons, { n: 2 }], [glissade], [phoques], [glaconIlot], [mecanisme], [cachette],
  [flocons], [glissadePingouin], [grotte, { plain: true }], [cheminGivre, { frag: true }], [phoqueIlot], [boules],
]), 'dusk', PEAKS);

/** W07-17 « Les cimes grondantes » : avalanches, boules de neige, flocons. */
export const buildW0717 = () => assemble('w07-17', 'Les cimes grondantes', 40717, level([
  [avalanches, { hard: true }], [boules, { n: 2 }], [floconAvalanche], [phoqueDalle], [grotte], [boulePics],
  [dallesGivre, { frag: true }], [phoqueFlocon], [avalanches], [cachette, { plain: true }], [flocons, { n: 2 }],
  [murGlace, { frag: true }], [phoques, { n: 2 }],
]), 'dusk', PEAKS);

/** W07-18 « Les neiges mêlées » : tout, de plus en plus serré. */
export const buildW0718 = () => assemble('w07-18', 'Les neiges mêlées', 40718, level([
  [phoqueIlot], [floconPonts], [murHermine], [pingouinDalle], [cheminGivre, { frag: true }], [phoqueMur], [cachette],
  [floconAvalanche], [herminePonts], [mecanisme], [glissade, { frag: true }], [grotte, { plain: true }],
  [phoqueFlocon], [boulePics], [glacons, { n: 2 }],
]), 'dusk', PEAKS);

/** W07-19 « Le dernier soir des cimes » : tout le crépuscule à la suite, une balise avant chaque épreuve. */
export const buildW0719 = () => assemble('w07-19', 'Le dernier soir des cimes', 40719, level([
  [phoques, { n: 2 }], [flocons, { n: 2 }], [phoqueDalle], [floconAvalanche], [murGlace, { frag: true }], [phoqueMur],
  [pontsNeige], [cheminGivre, { frag: true }], [floconPonts], [glaconIlot], [mecanisme], [phoqueFlocon], [grotte],
  [cachette, { plain: true }], [boules, { n: 2 }], [avalanches, { hard: true }], [phoqueIlot],
]), 'dusk', PEAKS);
