// Monde 6, chapitre 2 : les dunes chantantes au crépuscule (W06-11 à W06-19). Chaque niveau est assemblé à la main à
// partir des tronçons des dunes (`chunks/dunes.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule, puis
// mêlée à ce que le chapitre 1 a appris (l'écho des dunes est acquis depuis W06-04). W06-20 (la dune du scarabée,
// `w06-20.ts`) est l'arène du mini-gardien.
//
//   W06-11 lézard-mirage · W06-12 cruche vivante · W06-13 lézards, corniches, sable qui s'écoule
//   W06-14 cruches, serpents, tempête · W06-15 lézards, cruches, écho · W06-16 chemin de soleil, gerboises, tremplins
//   W06-17 tempêtes, cactus, cruches · W06-18 et W06-19 : tout, de plus en plus serré
//
// Chaque niveau a sa grotte sous le sable et sa cachette du palmier ; l'un des deux coffres ne donne que des lucioles
// (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  cachette, cactus, cactusEpines, cheminSoleil, corniches, crucheEcoulement, crucheIlot, cruches, crucheTempete, cuvettes,
  dallesSoleil, echo, echoSerpent, ecoulements, epines, gerboiseIlot, gerboises, grotte, lezardCorniche, lezardCruche,
  lezardEcho, lezards, scorpionCorniche, scorpions, serpentEcoulement, serpents, tempete, tremplin, tremplinScorpion,
} from './chunks/dunes';
import { level } from './w06';

const DUNES = 'dunes' as const;

/** W06-11 « Les mirages du soir » : le lézard-mirage, seul puis par deux. */
export const buildW0611 = () => assemble('w06-11', 'Les mirages du soir', 40611, level([
  [lezards], [cuvettes, { frag: true }], [lezards, { n: 2 }], [corniches], [grotte], [lezardCorniche], [ecoulements],
  [cachette, { plain: true }], [scorpions], [dallesSoleil, { frag: true }], [lezardEcho], [epines], [serpents],
]), 'dusk', DUNES);

/** W06-12 « Les cruches du couchant » : la cruche vivante, seule puis par deux. */
export const buildW0612 = () => assemble('w06-12', 'Les cruches du couchant', 40612, level([
  [cruches], [corniches, { frag: true }], [cruches, { n: 2 }], [ecoulements], [crucheEcoulement], [grotte, { plain: true }],
  [crucheIlot], [serpents], [echo, { frag: true }], [lezards], [cachette], [tempete], [gerboiseIlot],
]), 'dusk', DUNES);

/** W06-13 « La caravane du soir » : lézards et cruches, corniches et sable qui s'écoule. */
export const buildW0613 = () => assemble('w06-13', 'La caravane du soir', 40613, level([
  [lezardCorniche], [ecoulements, { v: 1 }], [cruches], [tremplin, { frag: true }], [crucheEcoulement], [cachette],
  [lezards, { v: 1 }], [corniches, { frag: true }], [scorpionCorniche], [grotte, { plain: true }], [crucheIlot], [epines],
  [serpentEcoulement],
]), 'dusk', DUNES);

/** W06-14 « Le vent du soir » : cruches, serpents, tempêtes. */
export const buildW0614 = () => assemble('w06-14', 'Le vent du soir', 40614, level([
  [crucheTempete], [serpents, { n: 2 }], [tempete, { hard: true }], [echo, { frag: true }], [cruches], [grotte],
  [echoSerpent], [lezards], [cuvettes, { frag: true }], [cachette, { plain: true }], [crucheEcoulement], [gerboises],
  [tempete],
]), 'dusk', DUNES);

/** W06-15 « L'écho du couchant » : lézards, cruches, écho des dunes. */
export const buildW0615 = () => assemble('w06-15', 'L\'écho du couchant', 40615, level([
  [lezardEcho], [echo, { frag: true }], [lezardCruche], [crucheIlot], [echo], [cachette], [cactus], [lezardCorniche],
  [grotte, { plain: true }], [dallesSoleil, { frag: true }], [cruches, { n: 2 }], [echoSerpent], [ecoulements],
]), 'dusk', DUNES);

/** W06-16 « Le chemin des braises » : chemin de soleil, gerboises, tremplins. */
export const buildW0616 = () => assemble('w06-16', 'Le chemin des braises', 40616, level([
  [cheminSoleil, { frag: true }], [gerboises, { n: 2 }], [tremplinScorpion], [lezards], [cheminSoleil], [grotte],
  [gerboiseIlot], [cruches], [tremplin, { frag: true }], [cachette, { plain: true }], [dallesSoleil], [lezardCruche],
  [cactusEpines],
]), 'dusk', DUNES);

/** W06-17 « Les dunes grondantes » : tempêtes, cactus, cruches. */
export const buildW0617 = () => assemble('w06-17', 'Les dunes grondantes', 40617, level([
  [tempete, { hard: true }], [cactus, { n: 2 }], [crucheTempete], [cuvettes, { frag: true }], [cactusEpines],
  [cachette], [lezardEcho], [crucheIlot], [grotte, { plain: true }], [echo, { frag: true }], [serpentEcoulement],
  [lezards, { n: 2 }], [tempete],
]), 'dusk', DUNES);

/** W06-18 « Les sables mêlés » : tout ce que les dunes ont appris, plus serré. */
export const buildW0618 = () => assemble('w06-18', 'Les sables mêlés', 40618, level([
  [lezardCruche], [echoSerpent], [crucheEcoulement], [cheminSoleil, { frag: true }], [lezardCorniche], [crucheTempete],
  [grotte], [gerboiseIlot], [tremplinScorpion], [cachette, { plain: true }], [echo, { frag: true }], [crucheIlot],
  [cactus], [lezardEcho],
]), 'dusk', DUNES);

/** W06-19 « Le dernier soir des dunes » : tout, au crépuscule, une balise avant chaque épreuve. */
export const buildW0619 = () => assemble('w06-19', 'Le dernier soir des dunes', 40619, level([
  [lezards], [cruches], [scorpions], [serpents], [cactus], [gerboises], [tempete], [echo, { frag: true }],
  [corniches], [ecoulements], [cheminSoleil, { frag: true }], [tremplin], [lezardEcho], [crucheTempete], [grotte],
  [cachette, { plain: true }], [dallesSoleil],
]), 'dusk', DUNES);
