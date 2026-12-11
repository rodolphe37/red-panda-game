// Monde 6, chapitre 1 : les dunes chantantes (W06-01 à W06-09), en plein jour. Chaque niveau est assemblé à la main à
// partir des tronçons des dunes (`chunks/dunes.ts`) : une balise entre deux épreuves (espacées ensuite par
// `checkpoints.ts`), chaque nouveauté d'abord seule, puis mêlée aux autres. W06-10 (le réveil de Dunaroc, `w06-10.ts`)
// est l'arène du gardien.
//
//   W06-01 scorpion de grès, corniches · W06-02 serpent des sables, sable qui s'écoule · W06-03 dunes-tremplins, épines
//   W06-04 écho des dunes, gerboise-ressort · W06-05 tempête de sable · W06-06 cactus-grelot, dalles de soleil
//   W06-07 chemin de soleil · W06-08 le puits des échos · W06-09 : tout, une balise avant chaque épreuve
//
// Les variantes (`v`) sont tirées par `resolve` d'après l'identifiant du niveau : jamais deux fois la même dans un niveau.
// Chaque niveau a sa grotte sous le sable (bloc secret des dunes, lanterne) et sa cachette du palmier ; l'un des deux
// coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  balise, cachette, cactus, cactusEpines, cheminSoleil, corniches, cuvettes, dallesSoleil, echo, echoSerpent, ecoulements,
  entree, epines, gerboiseIlot, gerboises, grotte, scorpionCorniche, scorpions, serpentEcoulement, serpents, sortie,
  tempete, tremplin, tremplinScorpion,
} from './chunks/dunes';
import type { Chunk, Opts } from './chunks/kit';

const DUNES = 'dunes' as const;

/** Une balise entre deux épreuves, l'entrée au début, le portail à la fin. */
export function level(parts: [Chunk, Opts?][]): [Chunk, Opts?][] {
  const out: [Chunk, Opts?][] = [[entree]];
  parts.forEach((p, i) => { if (i) out.push([balise]); out.push(p); });
  out.push([sortie]);
  return out;
}

/** W06-01 « La porte de l'oasis » : le scorpion de grès, les corniches qui font la navette. */
export const buildW0601 = () => assemble('w06-01', 'La porte de l\'oasis', 40601, level([
  [cuvettes, { frag: true }], [scorpions], [corniches], [grotte], [cuvettes], [scorpionCorniche], [epines],
  [cachette, { plain: true }], [corniches, { frag: true }], [scorpions, { n: 2 }], [epines],
]), undefined, DUNES);

/** W06-02 « Les sables qui s'écoulent » : le serpent des sables, le sable qui s'écoule. */
export const buildW0602 = () => assemble('w06-02', 'Les sables qui s\'écoulent', 40602, level([
  [serpents], [ecoulements], [cuvettes, { frag: true }], [serpents, { n: 2 }], [scorpions], [cachette], [ecoulements],
  [serpentEcoulement], [corniches, { frag: true }], [epines], [scorpionCorniche], [grotte, { plain: true }], [cuvettes],
]), undefined, DUNES);

/** W06-03 « Les dunes qui rebondissent » : les dunes-tremplins, les buissons d'épines. */
export const buildW0603 = () => assemble('w06-03', 'Les dunes qui rebondissent', 40603, level([
  [tremplin, { frag: true }], [epines], [serpents], [ecoulements], [tremplinScorpion], [grotte], [tremplin],
  [scorpions], [corniches, { frag: true }], [epines], [cachette, { plain: true }], [serpentEcoulement], [cuvettes],
]), undefined, DUNES);

/** W06-04 « L'écho des dunes » : l'écho, débloqué ici, lève les dalles de sable chantant ; la gerboise-ressort. */
export const buildW0604 = () => assemble('w06-04', 'L\'écho des dunes', 40604, level([
  [echo, { frag: true }], [gerboises], [cuvettes], [echo], [scorpions], [cachette], [ecoulements], [gerboiseIlot],
  [tremplin], [grotte, { plain: true }], [serpents], [corniches, { frag: true }], [gerboises, { n: 2 }], [corniches],
]), undefined, DUNES);

/** W06-05 « La tempête annoncée » : la tempête de sable, qu'on attend accroupi. */
export const buildW0605 = () => assemble('w06-05', 'La tempête annoncée', 40605, level([
  [tempete], [gerboises], [cuvettes, { frag: true }], [tempete, { hard: true }], [echoSerpent], [grotte], [ecoulements],
  [scorpionCorniche], [echo, { frag: true }], [scorpions], [cachette, { plain: true }], [gerboiseIlot], [tremplin],
]), undefined, DUNES);

/** W06-06 « La caravane endormie » : le cactus-grelot, les dalles de soleil. */
export const buildW0606 = () => assemble('w06-06', 'La caravane endormie', 40606, level([
  [cactus], [dallesSoleil, { frag: true }], [tempete], [cactus, { n: 2 }], [echo], [grotte, { plain: true }],
  [cactusEpines], [corniches], [gerboises], [dallesSoleil], [cachette], [serpentEcoulement], [tremplin, { frag: true }],
]), undefined, DUNES);

/** W06-07 « Le chemin de soleil » : les dalles de soleil en escalier, que seule la lanterne fait paraître. */
export const buildW0607 = () => assemble('w06-07', 'Le chemin de soleil', 40607, level([
  [cheminSoleil, { frag: true }], [cactus], [echo], [tempete], [cheminSoleil], [gerboiseIlot], [cachette],
  [ecoulements], [tremplinScorpion], [grotte, { plain: true }], [dallesSoleil, { frag: true }], [serpents, { n: 2 }],
  [cactusEpines],
]), undefined, DUNES);

/** W06-08 « Le puits des échos » : l'écho des dunes partout, des gués et des murs. */
export const buildW0608 = () => assemble('w06-08', 'Le puits des échos', 40608, level([
  [echo, { frag: true }], [echoSerpent], [cactus], [echo], [tempete, { hard: true }], [cachette], [echoSerpent],
  [gerboises], [corniches], [grotte, { plain: true }], [cheminSoleil, { frag: true }], [scorpions, { n: 2 }],
  [ecoulements],
]), undefined, DUNES);

/** W06-09 « Les six vents » : tout ce que les dunes ont appris, une balise avant chaque épreuve. */
export const buildW0609 = () => assemble('w06-09', 'Les six vents', 40609, level([
  [scorpions], [serpents], [cactus], [gerboises], [tempete], [echo, { frag: true }], [corniches], [ecoulements],
  [cheminSoleil, { frag: true }], [tremplin], [serpentEcoulement], [cactusEpines], [grotte], [cachette, { plain: true }],
  [echoSerpent], [dallesSoleil],
]), undefined, DUNES);
