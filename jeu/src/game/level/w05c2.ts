// Monde 5, chapitre 2 : le marais lunaire au crépuscule (W05-11 à W05-19). Chaque niveau est assemblé à la main à partir
// des tronçons du marais (`chunks/marsh.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule, puis mêlée
// à ce que le chapitre 1 a appris (la lumière lunaire est acquise depuis W05-04). W05-20 (l'étang de la grenouille
// géante, `w05-20.ts`) est l'arène de la mini-gardienne.
//
//   W05-11 libellule d'argent · W05-12 tortue de vase · W05-13 libellules, nénuphars, pontons
//   W05-14 tortues, lueurs, miroir · W05-15 libellules, tortues, ombres · W05-16 chemin invisible, mites, dalles
//   W05-17 pierres-reflets, ombres, libellules · W05-18 et W05-19 : tout, de plus en plus serré
//
// Chaque niveau a sa grotte sous la berge et sa cachette du saule ; l'un des deux coffres ne donne que des lucioles
// (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import type { Chunk, Opts } from './chunks/kit';
import {
  balise, berges, cachette, chemin, dallesLune, entree, grenouilleIlot, grenouilleNenuphar, grenouilles, grotte,
  libelluleNenuphar, libelluleOmbre, libellules, libelluleTortue, lueurDalle, lueurs, miroir, mitePonton, mites,
  nenuphars, ombre, ombreLueur, pontons, reflets, roseauPontons, roseaux, sortie, tortueIlot, tortueLueur, tortuePontons,
  tortues,
} from './chunks/marsh';

const MARSH = 'marsh' as const;

/** Une balise entre deux épreuves, l'entrée au début, le portail à la fin. */
function level(parts: [Chunk, Opts?][]): [Chunk, Opts?][] {
  const out: [Chunk, Opts?][] = [[entree]];
  parts.forEach((p, i) => { if (i) out.push([balise]); out.push(p); });
  out.push([sortie]);
  return out;
}

/** W05-11 « Les libellules du soir » : la libellule d'argent, seule puis par deux. */
export const buildW0511 = () => assemble('w05-11', 'Les libellules du soir', 40511, level([
  [libellules], [berges, { frag: true }], [libellules, { n: 2 }], [nenuphars], [grotte], [libelluleNenuphar], [pontons],
  [cachette, { plain: true }], [grenouilles], [dallesLune, { frag: true }], [libelluleOmbre], [roseaux], [mites],
]), 'dusk', MARSH);

/** W05-12 « Les tortues de vase » : la tortue, seule puis par deux ; sa carapace fait rebondir. */
export const buildW0512 = () => assemble('w05-12', 'Les tortues de vase', 40512, level([
  [tortues], [nenuphars, { frag: true }], [tortues, { n: 2 }], [pontons], [tortuePontons], [grotte, { plain: true }],
  [tortueIlot], [lueurs], [miroir, { frag: true }], [roseaux], [cachette], [ombre], [grenouilleIlot],
]), 'dusk', MARSH);

/** W05-13 « Les nénuphars du couchant » : libellules, nénuphars et pontons. */
export const buildW0513 = () => assemble('w05-13', 'Les nénuphars du couchant', 40513, level([
  [libelluleNenuphar], [pontons], [tortueIlot], [nenuphars, { frag: true }], [libellules], [mitePonton], [grotte],
  [tortues], [roseauPontons], [cachette, { plain: true }], [ombre, { frag: true }], [grenouilleNenuphar], [lueurDalle],
  [libellules, { n: 2 }],
]), 'dusk', MARSH);

/** W05-14 « Les carapaces » : tortues, lueurs des profondeurs et miroir. */
export const buildW0514 = () => assemble('w05-14', 'Les carapaces', 40514, level([
  [tortueLueur], [miroir, { frag: true }], [tortues], [lueurs], [reflets], [tortuePontons], [cachette], [mites, { n: 2 }],
  [libelluleTortue], [grotte, { plain: true }], [dallesLune, { frag: true }], [ombreLueur], [tortueIlot], [berges],
]), 'dusk', MARSH);

/** W05-15 « Le soir des murmures » : libellules, tortues et ombres. */
export const buildW0515 = () => assemble('w05-15', 'Le soir des murmures', 40515, level([
  [libelluleTortue], [ombre, { frag: true }], [libelluleOmbre], [tortues, { n: 2 }], [grotte], [nenuphars], [libellules],
  [ombreLueur], [cachette, { plain: true }], [pontons], [reflets, { frag: true }], [tortueLueur], [mites],
  [grenouilles, { n: 2 }],
]), 'dusk', MARSH);

/** W05-16 « Le chemin des lucioles » : le chemin invisible, les mites et les dalles de lune. */
export const buildW0516 = () => assemble('w05-16', 'Le chemin des lucioles', 40516, level([
  [chemin, { frag: true }], [libellules, { n: 2 }], [mitePonton], [dallesLune], [tortues], [chemin], [grotte, { plain: true }],
  [libelluleNenuphar], [lueurDalle, { frag: true }], [roseauPontons], [cachette], [tortueIlot], [ombre], [mites],
]), 'dusk', MARSH);

/** W05-17 « Les reflets du couchant » : pierres-reflets, ombres et libellules. */
export const buildW0517 = () => assemble('w05-17', 'Les reflets du couchant', 40517, level([
  [reflets, { frag: true }], [libelluleOmbre], [miroir], [tortuePontons], [ombre], [libellules], [grotte],
  [dallesLune, { frag: true }], [tortueLueur], [cachette, { plain: true }], [reflets], [grenouilleIlot], [libelluleTortue],
  [nenuphars],
]), 'dusk', MARSH);

/** W05-18 « Les eaux mêlées » : tout ce que le marais a appris, plus serré. */
export const buildW0518 = () => assemble('w05-18', 'Les eaux mêlées', 40518, level([
  [libelluleNenuphar], [tortueLueur], [chemin, { frag: true }], [mitePonton], [libelluleOmbre], [tortues, { n: 2 }],
  [miroir], [grotte, { plain: true }], [ombreLueur], [roseauPontons], [libellules, { n: 2 }], [cachette], [lueurDalle],
  [tortueIlot], [berges, { frag: true }],
]), 'dusk', MARSH);

/** W05-19 « Le dernier soir » : tout, une balise avant chaque épreuve. */
export const buildW0519 = () => assemble('w05-19', 'Le dernier soir', 40519, level([
  [libellules], [tortues], [grenouilles], [roseaux], [mites], [lueurs], [ombre, { frag: true }], [miroir],
  [nenuphars, { frag: true }], [pontons], [reflets], [chemin], [libelluleTortue], [tortuePontons], [grotte],
  [cachette, { plain: true }], [libelluleOmbre],
]), 'dusk', MARSH);
