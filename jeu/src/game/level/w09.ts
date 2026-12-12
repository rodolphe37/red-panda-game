// Monde 9, chapitre 1 : les forges endormies (W09-01 à W09-09), au pied du volcan. Chaque niveau est assemblé à la main à
// partir des tronçons des forges (`chunks/forge.ts`) : une balise entre deux épreuves (espacées ensuite par
// `checkpoints.ts`), chaque nouveauté d'abord seule, puis mêlée aux autres. W09-10 (le repos de Braséole, `w09-10.ts`)
// est l'arène de la gardienne.
//
//   W09-01 escargot de lave, dalles · W09-02 geysers, boule de suie · W09-03 roches tièdes, marteau-pilon
//   W09-04 cœur de braise de la lanterne · W09-05 coulées annoncées, pistons, fourmi de cuivre
//   W09-06 forges à rallumer, vannes · W09-07 tapis de laiton, grilles de vapeur · W09-08 cheminées, dalles de braise
//   W09-09 : tout, une balise avant chaque épreuve
//
// Les variantes (`v`) sont tirées par `resolve` d'après l'identifiant du niveau : jamais deux fois la même dans un niveau.
// Chaque niveau a sa galerie sous le basalte (bloc secret des forges, lanterne) et sa cachette de la colonne ; l'un des deux
// coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  balise, becs, braise, braises, cachette, cheminees, coulees, dalles, entree, escargotDalle, escargots, forges, fourmiRoches,
  fourmis, geysers, grotte, marteaux, marteauTapis, pistons, pistonsMarteau, roches, sortie, suieGeyser, suies, tapis, vannes,
  vapeurs,
} from './chunks/forge';
import type { Chunk, Opts } from './chunks/kit';

const FORGE = 'forge' as const;

/** Une balise entre deux épreuves, l'entrée au début, le portail à la fin. */
export function level(parts: [Chunk, Opts?][]): [Chunk, Opts?][] {
  const out: [Chunk, Opts?][] = [[entree]];
  parts.forEach((p, i) => { if (i) out.push([balise]); out.push(p); });
  out.push([sortie]);
  return out;
}

/** W09-01 « Le pied du volcan » : l'escargot de lave, les dalles qui font la navette sur la lave. */
export const buildW0901 = () => assemble('w09-01', 'Le pied du volcan', 40901, level([
  [coulees, { frag: true }], [escargots], [dalles], [grotte], [coulees], [escargotDalle], [vannes],
  [cachette, { plain: true }], [dalles, { frag: true }], [escargots, { n: 2 }], [braises],
]), undefined, FORGE);

/** W09-02 « Les geysers » : les geysers dont le jet de vapeur porte le panda, la boule de suie. */
export const buildW0902 = () => assemble('w09-02', 'Les geysers', 40902, level([
  [geysers, { frag: true }], [suies], [coulees], [geysers], [escargots], [grotte], [dalles], [suieGeyser],
  [vannes], [cachette, { plain: true }], [suies, { n: 2 }], [escargotDalle], [coulees, { frag: true }],
]), undefined, FORGE);

/** W09-03 « Les roches tièdes » : les roches qui fondent sous le poids puis durcissent, le marteau-pilon. */
export const buildW0903 = () => assemble('w09-03', 'Les roches tièdes', 40903, level([
  [roches], [marteaux], [coulees, { frag: true }], [roches], [suies], [cachette], [geysers], [marteaux, { n: 2 }],
  [dalles], [grotte, { plain: true }], [escargotDalle], [escargots], [vannes, { frag: true }],
]), undefined, FORGE);

/** W09-04 « Le cœur de braise » : le cœur de braise de la lanterne, débloqué ici, réveille les geysers endormis. */
export const buildW0904 = () => assemble('w09-04', 'Le cœur de braise', 40904, level([
  [braise, { frag: true }], [marteaux], [roches], [braise], [suies], [cachette], [dalles], [coulees],
  [grotte, { plain: true }], [escargots], [geysers, { frag: true }], [marteaux, { n: 2 }], [vannes],
]), undefined, FORGE);

/** W09-05 « Les coulées annoncées » : les becs de lave sous les plafonds, les pistons de forge, la fourmi de cuivre. */
export const buildW0905 = () => assemble('w09-05', 'Les coulées annoncées', 40905, level([
  [becs], [fourmis], [coulees, { frag: true }], [pistons], [becs, { n: 3 }], [grotte], [fourmiRoches], [braise],
  [pistons, { frag: true }], [suies], [cachette, { plain: true }], [fourmis, { n: 2 }], [pistonsMarteau],
]), undefined, FORGE);

/** W09-06 « Les forges éteintes » : les forges que le cœur de braise rallume, et la dalle qu'elles mettent en marche. */
export const buildW0906 = () => assemble('w09-06', 'Les forges éteintes', 40906, level([
  [forges, { frag: true }], [fourmis], [braises], [becs], [forges], [marteaux], [cachette], [vannes], [roches],
  [grotte, { plain: true }], [braise], [pistons, { frag: true }], [escargots],
]), undefined, FORGE);

/** W09-07 « Les tapis de laiton » : les tapis qui emportent le panda, les grilles de vapeur. */
export const buildW0907 = () => assemble('w09-07', 'Les tapis de laiton', 40907, level([
  [tapis, { frag: true }], [vapeurs], [roches], [vannes], [marteauTapis], [grotte], [vapeurs, { n: 3 }], [forges],
  [tapis, { hard: true, frag: true }], [fourmis], [cachette, { plain: true }], [becs], [suies],
]), undefined, FORGE);

/** W09-08 « Les cheminées » : les dalles de braise que seule la lanterne fait paraître, sous les cheminées. */
export const buildW0908 = () => assemble('w09-08', 'Les cheminées', 40908, level([
  [cheminees, { frag: true }], [pistons], [geysers], [braises], [vapeurs], [cachette], [suieGeyser], [tapis],
  [braises, { frag: true }], [fourmiRoches], [grotte, { plain: true }], [cheminees], [becs],
]), undefined, FORGE);

/** W09-09 « La grande enclume » : tout ce que les forges ont appris, une balise avant chaque épreuve. */
export const buildW0909 = () => assemble('w09-09', 'La grande enclume', 40909, level([
  [escargots], [suies], [marteaux], [fourmis], [roches], [geysers, { frag: true }], [braise], [becs],
  [forges, { frag: true }], [tapis], [vapeurs], [cheminees], [grotte], [cachette, { plain: true }], [pistons],
  [escargotDalle],
]), undefined, FORGE);
