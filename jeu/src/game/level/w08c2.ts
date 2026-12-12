// Monde 8, chapitre 2 : la lagune des coraux au crépuscule (W08-11 à W08-19). Chaque niveau est assemblé à la main à
// partir des tronçons de la lagune (`chunks/lagoon.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule,
// puis mêlée à ce que le chapitre 1 a appris (la bulle d'air est acquise depuis W08-04). W08-20 (le crabe-ermite géant,
// `w08-20.ts`) est l'arène du mini-gardien.
//
//   W08-11 mouette de corail · W08-12 crevette sauteuse · W08-13 mouettes, radeaux, marée
//   W08-14 crevettes, courants · W08-15 bulle d'air, mouettes, crevettes · W08-16 récif, coraux à rallumer, nacre
//   W08-17 courants, oursins, anémones, poissons-globes · W08-18 et W08-19 : tout, de plus en plus serré
//
// Chaque niveau a sa grotte sous le sable et sa cachette du palmier ; l'un des deux coffres ne donne que des lucioles
// (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  anemoneCourant, anemoneRochers, anemones, bassins, bulle, cachette, cheminNacre, colonnes, courants, crevetteBassin,
  crevetteGlobe, crevetteIlot, crevettes, ermiteRadeau, ermites, globeBulle, globes, grotte, mouetteBulle, mouetteCourant,
  mouetteCrevette, mouetteRadeau, mouettes, nacre, nappes, oursinBassin, oursins, radeaux, recif, rochers,
} from './chunks/lagoon';
import { level } from './w08';

const LAGOON = 'lagoon' as const;

/** W08-11 « Les mouettes du soir » : la mouette de corail, seule puis par deux. */
export const buildW0811 = () => assemble('w08-11', 'Les mouettes du soir', 40811, level([
  [mouettes], [nappes, { frag: true }], [mouettes, { n: 2 }], [radeaux], [grotte], [mouetteRadeau], [ermites],
  [cachette, { plain: true }], [mouetteCourant], [bassins, { frag: true }], [oursins], [mouetteBulle], [rochers],
]), 'dusk', LAGOON);

/** W08-12 « Les crevettes du couchant » : la crevette sauteuse, seule puis par deux. */
export const buildW0812 = () => assemble('w08-12', 'Les crevettes du couchant', 40812, level([
  [crevettes], [radeaux, { frag: true }], [crevettes, { n: 2 }], [nappes, { frag: true }], [crevetteIlot],
  [grotte, { plain: true }], [mouettes], [anemones], [crevetteGlobe], [ermiteRadeau], [cachette], [colonnes],
  [crevetteBassin],
]), 'dusk', LAGOON);

/** W08-13 « La marée du soir » : mouettes et crevettes, radeaux et bassins à marée. */
export const buildW0813 = () => assemble('w08-13', 'La marée du soir', 40813, level([
  [mouetteRadeau], [bassins, { v: 1 }], [crevetteBassin], [nappes, { frag: true }], [mouetteCrevette], [cachette],
  [oursinBassin], [radeaux, { frag: true }], [crevettes], [grotte, { plain: true }], [mouettes, { v: 1 }], [bassins],
  [crevetteIlot],
]), 'dusk', LAGOON);

/** W08-14 « Les courants du couchant » : crevettes, courants marins, mouettes au bout du courant. */
export const buildW0814 = () => assemble('w08-14', 'Les courants du couchant', 40814, level([
  [mouetteCourant], [crevettes, { n: 2 }], [courants], [bulle, { frag: true }], [crevetteIlot], [grotte],
  [anemoneCourant], [nappes, { frag: true }], [mouettes], [cachette, { plain: true }], [courants, { hard: true }],
  [crevetteGlobe], [rochers],
]), 'dusk', LAGOON);

/** W08-15 « Les bulles du soir » : la bulle d'air, mouettes et crevettes. */
export const buildW0815 = () => assemble('w08-15', 'Les bulles du soir', 40815, level([
  [mouetteBulle], [crevettes, { v: 1 }], [bulle, { frag: true }], [mouettes, { n: 2 }], [globeBulle], [cachette],
  [crevetteGlobe], [colonnes, { frag: true }], [mouetteCrevette], [grotte, { plain: true }], [bulle], [crevetteIlot],
  [mouetteRadeau],
]), 'dusk', LAGOON);

/** W08-16 « Le récif au couchant » : coraux à rallumer, dalles de nacre, mouettes et crevettes. */
export const buildW0816 = () => assemble('w08-16', 'Le récif au couchant', 40816, level([
  [recif, { frag: true }], [mouettes, { n: 2 }], [nacre], [crevetteBassin], [recif], [cachette], [mouetteCourant],
  [cheminNacre, { frag: true }], [crevettes, { n: 2 }], [grotte, { plain: true }], [colonnes], [mouetteBulle], [globes],
]), 'dusk', LAGOON);

/** W08-17 « Les vagues du soir » : courants, oursins, anémones et poissons-globes, avec mouettes et crevettes. */
export const buildW0817 = () => assemble('w08-17', 'Les vagues du soir', 40817, level([
  [courants, { hard: true }], [oursins, { n: 2 }], [mouetteCourant], [crevetteGlobe], [grotte], [anemoneRochers],
  [bassins, { frag: true }], [mouetteCrevette], [anemoneCourant], [cachette, { plain: true }], [crevettes, { n: 2 }],
  [nacre, { frag: true }], [mouettes, { n: 2 }],
]), 'dusk', LAGOON);

/** W08-18 « Les coraux mêlés » : tout, de plus en plus serré. */
export const buildW0818 = () => assemble('w08-18', 'Les coraux mêlés', 40818, level([
  [crevetteIlot], [mouetteRadeau], [anemones, { n: 2 }], [mouetteBulle], [recif, { frag: true }], [crevetteBassin],
  [cachette], [mouetteCourant], [oursinBassin], [colonnes], [cheminNacre, { frag: true }], [grotte, { plain: true }],
  [crevetteGlobe], [mouetteCrevette], [globes, { n: 2 }],
]), 'dusk', LAGOON);

/** W08-19 « Le dernier soir de la lagune » : tout le crépuscule à la suite, une balise avant chaque épreuve. */
export const buildW0819 = () => assemble('w08-19', 'Le dernier soir de la lagune', 40819, level([
  [mouettes, { n: 2 }], [crevettes, { n: 2 }], [mouetteRadeau], [crevetteBassin], [bulle, { frag: true }],
  [mouetteCourant], [radeaux], [recif, { frag: true }], [crevetteIlot], [mouetteBulle], [nacre], [crevetteGlobe],
  [grotte], [cachette, { plain: true }], [courants, { hard: true }], [mouetteCrevette], [ermites, { n: 2 }],
]), 'dusk', LAGOON);
