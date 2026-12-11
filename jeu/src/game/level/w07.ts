// Monde 7, chapitre 1 : les cimes de givre (W07-01 à W07-09), en plein jour. Chaque niveau est assemblé à la main à
// partir des tronçons des cimes (`chunks/snow.ts`) : une balise entre deux épreuves (espacées ensuite par
// `checkpoints.ts`), chaque nouveauté d'abord seule, puis mêlée aux autres. W07-10 (le repos de Givrelune, `w07-10.ts`)
// est l'arène de la gardienne.
//
//   W07-01 pingouin-luge, dalles · W07-02 hermine des congères, ponts de neige · W07-03 glace glissante, pics de glace
//   W07-04 chaleur de la lanterne, glaçon ailé · W07-05 avalanche · W07-06 boule de neige, mécanisme gelé, dalles de givre
//   W07-07 chemin de givre · W07-08 les murs de glace · W07-09 : tout, une balise avant chaque épreuve
//
// Les variantes (`v`) sont tirées par `resolve` d'après l'identifiant du niveau : jamais deux fois la même dans un niveau.
// Chaque niveau a sa grotte sous la neige (bloc secret des cimes, lanterne) et sa cachette du sapin ; l'un des deux
// coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  avalanches, balise, boulePics, boules, cachette, cheminGivre, dalles, dallesGivre, entree, glaconIlot, glacons, glissade,
  glissadePingouin, grotte, herminePonts, hermines, lacs, mecanisme, murGlace, murHermine, pics, pingouinDalle, pingouins,
  pontsNeige, sortie,
} from './chunks/snow';
import type { Chunk, Opts } from './chunks/kit';

const PEAKS = 'peaks' as const;

/** Une balise entre deux épreuves, l'entrée au début, le portail à la fin. */
export function level(parts: [Chunk, Opts?][]): [Chunk, Opts?][] {
  const out: [Chunk, Opts?][] = [[entree]];
  parts.forEach((p, i) => { if (i) out.push([balise]); out.push(p); });
  out.push([sortie]);
  return out;
}

/** W07-01 « Le col des pingouins » : le pingouin-luge, les dalles qui font la navette. */
export const buildW0701 = () => assemble('w07-01', 'Le col des pingouins', 40701, level([
  [lacs, { frag: true }], [pingouins], [dalles], [grotte], [lacs], [pingouinDalle], [pics],
  [cachette, { plain: true }], [dalles, { frag: true }], [pingouins, { n: 2 }], [pics],
]), undefined, PEAKS);

/** W07-02 « Les ponts de neige » : l'hermine des congères, les ponts de neige qui cèdent. */
export const buildW0702 = () => assemble('w07-02', 'Les ponts de neige', 40702, level([
  [hermines], [pontsNeige], [lacs, { frag: true }], [hermines, { n: 2 }], [pingouins], [cachette], [pontsNeige],
  [herminePonts], [dalles, { frag: true }], [pics], [pingouinDalle], [grotte, { plain: true }], [lacs],
]), undefined, PEAKS);

/** W07-03 « La glace qui glisse » : la glace glissante, les pics de glace. */
export const buildW0703 = () => assemble('w07-03', 'La glace qui glisse', 40703, level([
  [glissade, { frag: true }], [pics], [hermines], [pontsNeige], [glissadePingouin], [grotte], [glissade],
  [pingouins], [dalles, { frag: true }], [pics], [cachette, { plain: true }], [herminePonts], [lacs],
]), undefined, PEAKS);

/** W07-04 « La chaleur de la lanterne » : la chaleur, débloquée ici, fait fondre les murs de glace ; le glaçon ailé. */
export const buildW0704 = () => assemble('w07-04', 'La chaleur de la lanterne', 40704, level([
  [murGlace, { frag: true }], [glacons], [lacs], [murGlace], [pingouins], [cachette], [pontsNeige], [glaconIlot],
  [glissade], [grotte, { plain: true }], [hermines], [dalles, { frag: true }], [glacons, { n: 2 }], [dalles],
]), undefined, PEAKS);

/** W07-05 « L'avalanche annoncée » : l'avalanche, qu'on attend accroupi. */
export const buildW0705 = () => assemble('w07-05', 'L\'avalanche annoncée', 40705, level([
  [avalanches], [glacons], [lacs, { frag: true }], [avalanches, { hard: true }], [murHermine], [grotte], [pontsNeige],
  [pingouinDalle], [murGlace, { frag: true }], [pingouins], [cachette, { plain: true }], [glaconIlot], [glissade],
]), undefined, PEAKS);

/** W07-06 « Le mécanisme gelé » : la boule de neige, le mécanisme de bronze et les braseros, les dalles de givre. */
export const buildW0706 = () => assemble('w07-06', 'Le mécanisme gelé', 40706, level([
  [boules], [mecanisme], [dallesGivre, { frag: true }], [avalanches], [boules, { n: 2 }], [murGlace],
  [grotte, { plain: true }], [mecanisme], [boulePics], [dalles], [glacons], [dallesGivre], [cachette], [herminePonts],
  [glissade, { frag: true }],
]), undefined, PEAKS);

/** W07-07 « Le chemin de givre » : les dalles de givre en escalier, que seule la lanterne fait paraître. */
export const buildW0707 = () => assemble('w07-07', 'Le chemin de givre', 40707, level([
  [cheminGivre, { frag: true }], [boules], [murGlace], [avalanches], [cheminGivre], [glaconIlot], [cachette],
  [pontsNeige], [glissadePingouin], [mecanisme], [grotte, { plain: true }], [dallesGivre, { frag: true }],
  [hermines, { n: 2 }], [boulePics],
]), undefined, PEAKS);

/** W07-08 « Les murs de glace » : la chaleur de la lanterne partout, des murs et des mécanismes. */
export const buildW0708 = () => assemble('w07-08', 'Les murs de glace', 40708, level([
  [murGlace, { frag: true }], [murHermine], [boules], [murGlace], [avalanches, { hard: true }], [cachette], [murHermine],
  [mecanisme], [glacons], [dalles], [grotte, { plain: true }], [cheminGivre, { frag: true }], [pingouins, { n: 2 }],
  [pontsNeige],
]), undefined, PEAKS);

/** W07-09 « Le sommet des vents » : tout ce que les cimes ont appris, une balise avant chaque épreuve. */
export const buildW0709 = () => assemble('w07-09', 'Le sommet des vents', 40709, level([
  [pingouins], [hermines], [boules], [glacons], [avalanches], [murGlace, { frag: true }], [dalles], [pontsNeige],
  [cheminGivre, { frag: true }], [glissade], [herminePonts], [boulePics], [mecanisme], [grotte],
  [cachette, { plain: true }], [murHermine], [dallesGivre],
]), undefined, PEAKS);
