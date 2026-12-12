// Monde 9, chapitre 2 : les forges endormies au crépuscule (W09-11 à W09-19). Chaque niveau est assemblé à la main à partir
// des tronçons des forges (`chunks/forge.ts`) : une balise entre deux épreuves, chaque nouveauté d'abord seule, puis mêlée
// à ce que le chapitre 1 a appris (le cœur de braise est acquis depuis W09-04). W09-20 (le golem de lave froide,
// `w09-20.ts`) est l'arène du mini-gardien.
//
//   W09-11 chaudron sautillant · W09-12 étincelle errante · W09-13 chaudrons, roches tièdes, dalles
//   W09-14 étincelles, tapis de laiton · W09-15 cœur de braise, coulées, chaudrons · W09-16 forges, grilles, étincelles
//   W09-17 pistons, cheminées, tout le bestiaire · W09-18 et W09-19 : tout, de plus en plus serré
//
// Chaque niveau a sa galerie sous le basalte et sa cachette de la colonne ; l'un des deux coffres ne donne que des lucioles
// (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  becs, braise, braises, cachette, chaudronBecs, chaudronRoches, chaudrons, cheminees, coulees, dalles, escargotDalle,
  escargots, etincelles, etincelleTapis, etincelleVapeur, forges, fourmiRoches, fourmis, geysers, grotte, marteaux,
  marteauTapis, pistons, pistonsMarteau, roches, suieGeyser, suies, tapis, vannes, vapeurs,
} from './chunks/forge';
import { level } from './w09';

const FORGE = 'forge' as const;

/** W09-11 « Les chaudrons du soir » : le chaudron sautillant, seul puis par deux. */
export const buildW0911 = () => assemble('w09-11', 'Les chaudrons du soir', 40911, level([
  [chaudrons], [coulees, { frag: true }], [chaudrons, { n: 2 }], [dalles], [grotte], [chaudronRoches], [escargots],
  [cachette, { plain: true }], [geysers, { frag: true }], [chaudronBecs], [marteaux], [vannes],
]), 'dusk', FORGE);

/** W09-12 « Les étincelles » : l'étincelle errante, seule puis par deux. */
export const buildW0912 = () => assemble('w09-12', 'Les étincelles', 40912, level([
  [etincelles], [dalles, { frag: true }], [etincelles, { n: 2 }], [roches], [cachette], [chaudrons], [etincelleTapis],
  [suies], [grotte, { plain: true }], [braise, { frag: true }], [etincelleVapeur], [fourmis],
]), 'dusk', FORGE);

/** W09-13 « Les roches du couchant » : chaudrons, roches tièdes et dalles. */
export const buildW0913 = () => assemble('w09-13', 'Les roches du couchant', 40913, level([
  [chaudronRoches], [dalles, { frag: true }], [roches], [chaudrons, { n: 2 }], [grotte], [escargotDalle], [etincelles],
  [roches], [cachette, { plain: true }], [vannes, { frag: true }], [chaudrons], [coulees],
]), 'dusk', FORGE);

/** W09-14 « Les tapis du soir » : étincelles et tapis de laiton. */
export const buildW0914 = () => assemble('w09-14', 'Les tapis du soir', 40914, level([
  [etincelleTapis], [tapis, { frag: true }], [etincelles, { n: 2 }], [marteauTapis], [cachette], [tapis],
  [chaudrons], [vapeurs], [grotte, { plain: true }], [dalles, { frag: true }], [fourmis], [etincelles],
]), 'dusk', FORGE);

/** W09-15 « Les becs du crépuscule » : le cœur de braise, les coulées annoncées et les chaudrons. */
export const buildW0915 = () => assemble('w09-15', 'Les becs du crépuscule', 40915, level([
  [braise, { frag: true }], [chaudronBecs], [becs], [chaudrons], [grotte], [geysers], [becs, { n: 3 }],
  [etincelles], [cachette, { plain: true }], [braise], [coulees, { frag: true }], [chaudronRoches],
]), 'dusk', FORGE);

/** W09-16 « Les forges du soir » : forges à rallumer, grilles de vapeur, étincelles. */
export const buildW0916 = () => assemble('w09-16', 'Les forges du soir', 40916, level([
  [forges, { frag: true }], [etincelleVapeur], [vapeurs], [braises], [cachette], [forges], [chaudrons],
  [vapeurs, { n: 3 }], [grotte, { plain: true }], [etincelles], [vannes, { frag: true }], [marteaux],
]), 'dusk', FORGE);

/** W09-17 « Les cheminées du soir » : pistons, cheminées, et tout le bestiaire des forges. */
export const buildW0917 = () => assemble('w09-17', 'Les cheminées du soir', 40917, level([
  [pistons, { hard: true }], [cheminees, { frag: true }], [suieGeyser], [chaudrons], [grotte], [pistonsMarteau],
  [etincelles], [braises], [cachette, { plain: true }], [fourmiRoches], [pistons, { n: 3, frag: true }], [escargots],
]), 'dusk', FORGE);

/** W09-18 « Les forges mêlées » : tout, de plus en plus serré. */
export const buildW0918 = () => assemble('w09-18', 'Les forges mêlées', 40918, level([
  [chaudronBecs], [tapis, { frag: true }], [etincelleVapeur], [roches], [braise], [cachette], [becs, { hard: true }],
  [etincelleTapis], [forges], [grotte, { plain: true }], [cheminees, { frag: true }], [chaudrons, { n: 2 }],
  [vapeurs, { hard: true }],
]), 'dusk', FORGE);

/** W09-19 « Le dernier soir des forges » : tout ce que les forges ont appris, au crépuscule, une balise avant chaque épreuve. */
export const buildW0919 = () => assemble('w09-19', 'Le dernier soir des forges', 40919, level([
  [chaudrons], [etincelles], [escargots], [suies], [marteaux], [fourmis], [roches],
  [geysers, { frag: true }], [braise], [becs], [forges, { frag: true }], [tapis], [vapeurs], [cheminees], [grotte],
  [cachette, { plain: true }], [pistons],
]), 'dusk', FORGE);
