// Monde 8, chapitre 1 : la lagune des coraux (W08-01 à W08-09), en plein jour. Chaque niveau est assemblé à la main à
// partir des tronçons de la lagune (`chunks/lagoon.ts`) : une balise entre deux épreuves (espacées ensuite par
// `checkpoints.ts`), chaque nouveauté d'abord seule, puis mêlée aux autres. W08-10 (le repos de Corallène, `w08-10.ts`)
// est l'arène de la gardienne.
//
//   W08-01 bernard-l'ermite, radeaux · W08-02 marée basse, oursin roulant · W08-03 bulles porteuses, anémone claqueuse
//   W08-04 bulle d'air de la lanterne, poisson-globe · W08-05 courant marin · W08-06 coraux à rallumer, dalles de nacre
//   W08-07 marée haute · W08-08 jardin d'anémones, chemin de nacre · W08-09 : tout, une balise avant chaque épreuve
//
// Les variantes (`v`) sont tirées par `resolve` d'après l'identifiant du niveau : jamais deux fois la même dans un niveau.
// Chaque niveau a sa grotte sous le sable (bloc secret de la lagune, lanterne) et sa cachette du palmier ; l'un des deux
// coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  anemoneCourant, anemoneRochers, anemones, balise, bassins, bulle, cachette, cheminNacre, colonnes, courants, entree,
  ermiteRadeau, ermites, globeBulle, globes, grotte, nacre, nappes, oursinBassin, oursins, radeaux, recif, rochers, sortie,
} from './chunks/lagoon';
import type { Chunk, Opts } from './chunks/kit';

const LAGOON = 'lagoon' as const;

/** Une balise entre deux épreuves, l'entrée au début, le portail à la fin. */
export function level(parts: [Chunk, Opts?][]): [Chunk, Opts?][] {
  const out: [Chunk, Opts?][] = [[entree]];
  parts.forEach((p, i) => { if (i) out.push([balise]); out.push(p); });
  out.push([sortie]);
  return out;
}

/** W08-01 « La plage rose » : le bernard-l'ermite, les radeaux qui font la navette. */
export const buildW0801 = () => assemble('w08-01', 'La plage rose', 40801, level([
  [nappes, { frag: true }], [ermites], [radeaux], [grotte], [nappes], [ermiteRadeau], [rochers],
  [cachette, { plain: true }], [radeaux, { frag: true }], [ermites, { n: 2 }], [rochers],
]), undefined, LAGOON);

/** W08-02 « La marée basse » : les bassins à marée, l'oursin roulant. */
export const buildW0802 = () => assemble('w08-02', 'La marée basse', 40802, level([
  [bassins, { frag: true }], [oursins], [nappes], [bassins], [ermites], [cachette], [oursinBassin],
  [radeaux, { frag: true }], [rochers], [oursins, { n: 2 }], [grotte, { plain: true }], [nappes], [ermiteRadeau],
]), undefined, LAGOON);

/** W08-03 « Les bulles porteuses » : les colonnes de bulles qui portent le panda, l'anémone claqueuse. */
export const buildW0803 = () => assemble('w08-03', 'Les bulles porteuses', 40803, level([
  [colonnes, { frag: true }], [anemones], [nappes], [colonnes], [oursins], [grotte], [bassins], [anemoneRochers],
  [radeaux], [cachette, { plain: true }], [anemones, { n: 2 }], [ermites], [nappes, { frag: true }],
]), undefined, LAGOON);

/** W08-04 « La bulle d'air » : la bulle d'air, débloquée ici, flotte sur l'eau ; le poisson-globe. */
export const buildW0804 = () => assemble('w08-04', 'La bulle d\'air', 40804, level([
  [bulle, { frag: true }], [globes], [nappes], [globeBulle], [anemones], [cachette], [bulle], [bassins], [colonnes],
  [grotte, { plain: true }], [oursins], [radeaux, { frag: true }], [globes, { n: 2 }], [rochers],
]), undefined, LAGOON);

/** W08-05 « Les courants » : le courant marin, qu'on attend accroupi. */
export const buildW0805 = () => assemble('w08-05', 'Les courants', 40805, level([
  [courants], [globes], [bulle, { frag: true }], [courants, { hard: true }], [anemoneCourant], [grotte], [bassins],
  [ermiteRadeau], [colonnes, { frag: true }], [oursins], [cachette, { plain: true }], [globeBulle], [rochers],
]), undefined, LAGOON);

/** W08-06 « Le récif aux arches » : les coraux à rallumer, qui mettent la planche en marche ; les dalles de nacre. */
export const buildW0806 = () => assemble('w08-06', 'Le récif aux arches', 40806, level([
  [recif, { frag: true }], [oursins], [nacre], [courants], [recif], [anemones], [cachette], [bulle], [nacre],
  [ermites], [grotte, { plain: true }], [globeBulle], [colonnes, { frag: true }], [globes],
]), undefined, LAGOON);

/** W08-07 « La marée haute » : des bassins partout, et la bulle d'air pour les nappes trop larges. */
export const buildW0807 = () => assemble('w08-07', 'La marée haute', 40807, level([
  [bassins, { frag: true }], [oursinBassin], [bulle], [bassins], [courants], [grotte], [globes], [recif],
  [nappes, { frag: true }], [anemoneRochers], [cachette, { plain: true }], [globeBulle], [nacre],
]), undefined, LAGOON);

/** W08-08 « Le jardin d'anémones » : les anémones, et le chemin de nacre que seule la lanterne fait paraître. */
export const buildW0808 = () => assemble('w08-08', 'Le jardin d\'anémones', 40808, level([
  [cheminNacre, { frag: true }], [anemones], [courants], [anemones, { n: 2 }], [cachette], [anemoneCourant], [bulle],
  [nacre, { frag: true }], [anemoneRochers], [grotte, { plain: true }], [recif], [colonnes], [globes],
]), undefined, LAGOON);

/** W08-09 « L'épave fleurie » : tout ce que la lagune a appris, une balise avant chaque épreuve. */
export const buildW0809 = () => assemble('w08-09', 'L\'épave fleurie', 40809, level([
  [ermites], [oursins], [anemones], [globes], [bassins], [colonnes, { frag: true }], [bulle], [courants],
  [recif, { frag: true }], [nacre], [cheminNacre], [radeaux], [grotte], [cachette, { plain: true }], [rochers],
  [ermiteRadeau],
]), undefined, LAGOON);
