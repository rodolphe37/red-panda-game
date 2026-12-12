// Monde 10, chapitre 1 : le sanctuaire des lanternes perdues (W10-01 à W10-09). Chaque niveau est assemblé à la main à
// partir des tronçons du sanctuaire (`chunks/sanctuary.ts`) : une balise entre deux épreuves (espacées ensuite par
// `checkpoints.ts`), chaque nouveauté d'abord seule, puis mêlée aux autres. Les trois niveaux des échos (W10-05 à
// W10-07) rappellent les habitants de la forêt, des grottes et du village (`chunks/forest.ts`, `caves.ts`,
// `village.ts`, dont les images sont toujours chargées), sur la pierre du sanctuaire. W10-10 (la rencontre de Lumaëlle,
// `w10-10.ts`) est l'arène de la gardienne.
//
//   W10-01 lanterne errante, dalles, pics · W10-02 papillon de cendre, plateformes lumineuses
//   W10-03 mémoire des lanternes (ponts de lumière) · W10-04 statuette éveillée, dalles de mémoire
//   W10-05 échos de la forêt, voile d'oubli · W10-06 échos des grottes, pendules
//   W10-07 échos du village, portes rondes, lanternes ancestrales · W10-08 dalles qui s'effondrent, tout le bestiaire
//   W10-09 : tout, une balise avant chaque épreuve
//
// Le sanctuaire est le plus peuplé des mondes : une douzaine d'habitants au moins par niveau, comme au village.
// Les variantes (`v`) sont tirées par `resolve` d'après l'identifiant du niveau : jamais deux fois la même dans un niveau.
// Chaque niveau a sa galerie sous les dalles (bloc secret du sanctuaire, lanterne) et sa cachette du rideau ; l'un des
// deux coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  ancestrales, balise, bassins, cachette, dalles, effondrees, entree, escalier, grotte, lanterneDalle, lanternes,
  lanternesPics, lumieres, papillonEffondrees, papillonPics, papillons, penduleVoile, pendules, pics, ponts, portes,
  sortie, souvenance, souvenirs, statuettePont, statuettes, statuetteSouvenirs, voiles,
} from './chunks/sanctuary';
import { branchotins, corbeaux, escargots, garde as gardeForet, herissonButte, herissons, roncebulles } from './chunks/forest';
import { eclats, limaceTaupe, ombres, taupes, toupies } from './chunks/caves';
import { araignees, ecureuils, oiseaux, scarabees } from './chunks/village';
import type { Chunk, Opts } from './chunks/kit';

const SANCTUARY = 'sanctuary' as const;

/** Une balise entre deux épreuves, l'entrée au début, le portail à la fin. */
export function level(parts: [Chunk, Opts?][]): [Chunk, Opts?][] {
  const out: [Chunk, Opts?][] = [[entree]];
  parts.forEach((p, i) => { if (i) out.push([balise]); out.push(p); });
  out.push([sortie]);
  return out;
}

/** W10-01 « Le seuil du sanctuaire » : la lanterne errante, les dalles qui font la navette, les pics de cristal. */
export const buildW1001 = () => assemble('w10-01', 'Le seuil du sanctuaire', 41001, level([
  [lanternes, { n: 2 }], [bassins, { frag: true, foe: 'lantern' }], [pics, { foe: 'lantern' }], [lanterneDalle], [dalles],
  [grotte], [lanternes, { n: 3 }], [lanternesPics], [cachette, { plain: true }], [dalles, { frag: true, foe: 'lantern' }],
  [lanterneDalle], [bassins, { foe: 'lantern' }],
]), undefined, SANCTUARY);

/** W10-02 « Les ponts de lumière » : le papillon de cendre, les plateformes lumineuses que la lanterne fait paraître. */
export const buildW1002 = () => assemble('w10-02', 'Les ponts de lumière', 41002, level([
  [papillons], [lumieres, { frag: true }], [lanternes, { n: 2 }], [bassins, { foe: 'ashmoth' }], [cachette],
  [pics, { foe: 'ashmoth' }], [papillonPics], [lumieres, { foe: 'ashmoth' }], [lanterneDalle], [grotte, { plain: true }],
  [dalles, { frag: true, foe: 'lantern' }], [papillons, { n: 3 }],
]), undefined, SANCTUARY);

/** W10-03 « La mémoire des lanternes » : la mémoire des lanternes, débloquée ici, rallume les lanternes-souvenirs. */
export const buildW1003 = () => assemble('w10-03', 'La mémoire des lanternes', 41003, level([
  [ponts, { frag: true }], [lanternes, { n: 2 }], [papillons], [ponts, { foe: 'ashmoth' }], [lanternesPics], [grotte],
  [souvenance, { foe: 'lantern' }], [papillons, { n: 2 }], [cachette, { plain: true }], [papillonPics],
  [souvenance, { frag: true }], [lanternes, { n: 3 }], [lumieres, { foe: 'lantern' }],
]), undefined, SANCTUARY);

/** W10-04 « La salle des souvenirs » : la statuette éveillée, les dalles de mémoire qui se défont sous le poids. */
export const buildW1004 = () => assemble('w10-04', 'La salle des souvenirs', 41004, level([
  [statuettes], [souvenirs, { foe: 'statue' }], [bassins, { foe: 'statue' }], [papillons, { n: 2 }], [grotte],
  [statuetteSouvenirs], [lanternes, { n: 2 }], [ponts, { frag: true }], [cachette, { plain: true }], [statuettePont],
  [souvenirs, { foe: 'lantern' }], [papillonPics], [souvenance, { frag: true }], [statuettes, { n: 3 }],
]), undefined, SANCTUARY);

/** W10-05 « Les échos de la forêt » : le voile d'oubli, et les habitants de la forêt revenus en souvenir. */
export const buildW1005 = () => assemble('w10-05', 'Les échos de la forêt', 41005, level([
  [voiles], [herissons, { n: 2 }], [bassins, { frag: true }], [corbeaux, { n: 2 }], [pics, { foe: 'shroud' }], [grotte],
  [escargots], [branchotins, { n: 2 }], [ponts, { foe: 'shroud' }], [cachette, { plain: true }], [gardeForet],
  [roncebulles], [herissonButte], [dalles, { frag: true, foe: 'shroud' }], [voiles, { n: 3 }],
]), undefined, SANCTUARY);

/** W10-06 « Les échos des grottes » : les pendules, et les habitants des grottes revenus en souvenir. */
export const buildW1006 = () => assemble('w10-06', 'Les échos des grottes', 41006, level([
  [pendules], [taupes], [eclats], [ponts, { frag: true }], [ombres], [pendules, { n: 2, foe: 'statue' }], [cachette],
  [toupies, { n: 2 }], [penduleVoile], [limaceTaupe], [grotte, { plain: true }], [statuettes, { n: 2 }],
  [bassins, { frag: true, foe: 'shroud' }], [taupes, { n: 2 }],
]), undefined, SANCTUARY);

/** W10-07 « Les échos du village » : les portes rondes, les lanternes ancestrales, et les habitants du village. */
export const buildW1007 = () => assemble('w10-07', 'Les échos du village', 41007, level([
  [portes, { frag: true }], [scarabees, { n: 2 }], [ecureuils], [ancestrales, { foe: 'shroud' }], [oiseaux, { n: 2 }],
  [grotte], [araignees], [portes, { foe: 'statue' }], [ecureuils, { n: 2 }], [cachette, { plain: true }], [scarabees],
  [ancestrales, { frag: true }], [voiles, { n: 2 }], [oiseaux],
]), undefined, SANCTUARY);

/** W10-08 « La galerie des contrées » : les dalles qui s'effondrent, et tout le bestiaire du sanctuaire. */
export const buildW1008 = () => assemble('w10-08', 'La galerie des contrées', 41008, level([
  [effondrees, { foe: 'statue' }], [papillonEffondrees], [statuettes, { n: 2 }], [lanternesPics], [penduleVoile], [grotte],
  [effondrees, { frag: true }], [voiles, { n: 2 }], [statuettePont], [cachette, { plain: true }],
  [papillons, { n: 2 }], [souvenance, { frag: true }], [lanternes, { n: 2 }], [pendules, { foe: 'lantern' }],
]), undefined, SANCTUARY);

/** W10-09 « L'escalier des lueurs » : tout ce que le sanctuaire a appris, une balise avant chaque épreuve. */
export const buildW1009 = () => assemble('w10-09', 'L\'escalier des lueurs', 41009, level([
  [lanternes, { n: 2 }], [papillons, { n: 2 }], [statuettes, { n: 2 }], [voiles, { n: 2 }], [pics, { foe: 'lantern' }],
  [escalier, { frag: true }], [ponts, { foe: 'ashmoth' }], [souvenirs, { foe: 'statue' }], [pendules, { foe: 'shroud' }],
  [effondrees, { foe: 'lantern' }], [portes], [ancestrales, { frag: true }], [lumieres], [grotte], [cachette, { plain: true }],
  [escalier], [statuetteSouvenirs],
]), undefined, SANCTUARY);
