// Monde 5, chapitre 1 : le marais lunaire (W05-01 à W05-09), la nuit. Chaque niveau est assemblé à la main à partir des
// tronçons du marais (`chunks/marsh.ts`) : une balise entre deux épreuves (espacées ensuite par `checkpoints.ts`), chaque
// nouveauté d'abord seule, puis mêlée aux autres. W05-10 (le repos de Sélunacre, `w05-10.ts`) est l'arène du gardien.
//
//   W05-01 grenouille de nacre, nénuphars · W05-02 roseau marcheur, pontons · W05-03 mite lunaire, miroir lunaire
//   W05-04 lumière lunaire et ombres bloquantes · W05-05 lueur des profondeurs · W05-06 pierres-reflets
//   W05-07 dalles de lune · W05-08 chemin invisible · W05-09 : tout, une balise avant chaque épreuve
//
// Les variantes (`v`) sont tirées par `resolve` d'après l'identifiant du niveau : jamais deux fois la même dans un niveau.
// Chaque niveau a sa grotte sous la berge (bloc secret du marais, lanterne) et sa cachette du saule ; l'un des deux coffres
// ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  balise, berges, cachette, chemin, dallesLune, entree, grenouilleIlot, grenouilleNenuphar, grenouilles, grotte, lueurDalle,
  lueurs, miroir, mitePonton, mites, nenuphars, ombre, ombreLueur, pontons, reflets, roseauPontons, roseaux, sortie,
} from './chunks/marsh';
import type { Chunk, Opts } from './chunks/kit';

const MARSH = 'marsh' as const;

/** Une balise entre deux épreuves, l'entrée au début, le portail à la fin. */
function level(parts: [Chunk, Opts?][]): [Chunk, Opts?][] {
  const out: [Chunk, Opts?][] = [[entree]];
  parts.forEach((p, i) => { if (i) out.push([balise]); out.push(p); });
  out.push([sortie]);
  return out;
}

/** W05-01 « La berge argentée » : la grenouille de nacre, les nénuphars. */
export const buildW0501 = () => assemble('w05-01', 'La berge argentée', 40501, level([
  [berges, { frag: true }], [grenouilles], [nenuphars], [grotte], [berges], [grenouilleIlot], [dallesLune],
  [cachette, { plain: true }], [nenuphars, { frag: true }], [grenouilles, { n: 2 }], [grenouilleNenuphar], [dallesLune],
]), undefined, MARSH);

/** W05-02 « Les saules de brume » : le roseau marcheur, les pontons qui s'enfoncent. */
export const buildW0502 = () => assemble('w05-02', 'Les saules de brume', 40502, level([
  [roseaux], [pontons], [berges, { frag: true }], [roseaux, { n: 2 }], [grenouilles], [cachette], [pontons],
  [roseauPontons], [dallesLune, { frag: true }], [grenouilleIlot], [nenuphars], [grotte, { plain: true }], [grenouilleNenuphar],
]), undefined, MARSH);

/** W05-03 « Le miroir des eaux » : la mite lunaire, le miroir lunaire et son pont de reflets. */
export const buildW0503 = () => assemble('w05-03', 'Le miroir des eaux', 40503, level([
  [miroir, { frag: true }], [mites], [berges], [pontons], [mitePonton], [grotte], [miroir, { hard: true }], [roseaux],
  [nenuphars, { frag: true }], [mites, { n: 2 }], [cachette, { plain: true }], [grenouilleNenuphar], [roseauPontons],
]), undefined, MARSH);

/** W05-04 « La lampe de lune » : la lumière lunaire, débloquée ici, dissipe les ombres bloquantes. */
export const buildW0504 = () => assemble('w05-04', 'La lampe de lune', 40504, level([
  [ombre, { frag: true }], [mites], [miroir], [ombre], [grenouilles], [cachette], [pontons], [mitePonton], [berges],
  [grotte, { plain: true }], [roseaux], [dallesLune, { frag: true }], [grenouilleIlot], [nenuphars],
]), undefined, MARSH);

/** W05-05 « Les îlots mouvants » : la lueur des profondeurs, les nénuphars qui voyagent. */
export const buildW0505 = () => assemble('w05-05', 'Les îlots mouvants', 40505, level([
  [lueurs], [nenuphars, { frag: true }], [lueurDalle, { frag: true }], [grenouilleNenuphar], [ombreLueur], [nenuphars],
  [lueurs, { n: 2 }], [grotte], [pontons], [ombre], [mites], [cachette, { plain: true }], [roseauPontons], [miroir],
]), undefined, MARSH);

/** W05-06 « Le bois des murmures » : les pierres-reflets, les ombres. */
export const buildW0506 = () => assemble('w05-06', 'Le bois des murmures', 40506, level([
  [reflets, { frag: true }], [ombre], [mitePonton], [roseaux], [ombreLueur], [pontons], [grenouilleIlot], [cachette],
  [lueurs], [miroir, { hard: true }], [ombre], [berges, { frag: true }], [grotte, { plain: true }], [mites, { n: 2 }],
]), undefined, MARSH);

/** W05-07 « Les pierres de nacre » : résonance et lumière, les dalles de lune. */
export const buildW0507 = () => assemble('w05-07', 'Les pierres de nacre', 40507, level([
  [dallesLune, { frag: true }], [reflets], [lueurDalle, { frag: true }], [miroir], [grenouilles, { n: 2 }], [pontons],
  [grotte], [ombre], [dallesLune], [roseauPontons], [nenuphars], [mitePonton], [cachette, { plain: true }], [lueurs],
]), undefined, MARSH);

/** W05-08 « Le chemin invisible » : les dalles de lune en escalier, que seule la lanterne fait paraître. */
export const buildW0508 = () => assemble('w05-08', 'Le chemin invisible', 40508, level([
  [chemin, { frag: true }], [lueurs], [ombre], [nenuphars], [chemin], [grenouilleIlot], [reflets], [mites], [cachette],
  [pontons], [ombreLueur], [grotte, { plain: true }], [dallesLune, { frag: true }], [roseaux, { n: 2 }],
]), undefined, MARSH);

/** W05-09 « Les cinq lanternes » : tout ce que le marais a appris, une balise avant chaque épreuve. */
export const buildW0509 = () => assemble('w05-09', 'Les cinq lanternes', 40509, level([
  [grenouilles], [roseaux], [mites], [lueurs], [ombre], [miroir, { frag: true }], [nenuphars], [pontons],
  [chemin, { frag: true }], [reflets], [grenouilleNenuphar], [mitePonton], [grotte], [cachette, { plain: true }],
  [ombreLueur], [dallesLune],
]), undefined, MARSH);
