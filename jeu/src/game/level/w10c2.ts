// Monde 10, chapitre 2 : le sanctuaire des lanternes perdues, la nuit (W10-11 à W10-19). Chaque niveau est assemblé à la
// main à partir des tronçons du sanctuaire (`chunks/sanctuary.ts`) : une balise entre deux épreuves, chaque nouveauté
// d'abord seule, puis mêlée à ce que le chapitre 1 a appris (la mémoire des lanternes est acquise depuis W10-03). Les
// habitants des autres contrées reviennent encore en souvenir. W10-20 (l'Écho des bois, `w10-20.ts`) est l'arène du
// mini-gardien.
//
//   W10-11 miroir errant · W10-12 lueur égarée · W10-13 pendules, miroirs · W10-14 ponts de lumière, lueurs
//   W10-15 dalles de mémoire, dalles qui s'effondrent · W10-16 lanternes ancestrales, portes rondes, échos
//   W10-17 tout le bestiaire du sanctuaire · W10-18 et W10-19 : tout, de plus en plus serré
//
// Une douzaine d'habitants au moins par niveau. Chaque niveau a sa galerie sous les dalles et sa cachette du rideau ;
// l'un des deux coffres ne donne que des lucioles (`plain`) : trois fragments par niveau.
import { assemble } from './chunks/kit';
import {
  ancestrales, bassins, cachette, dalles, effondrees, escalier, grotte, lanternes, lanternesPics, lueurDalle, lueurPics,
  lueurs, lumieres, miroirPendule, miroirs, miroirSouvenirs, papillonEffondrees, papillons, penduleVoile, pendules, pics,
  ponts, portes, souvenance, souvenirs, statuettePont, statuettes, statuetteSouvenirs, voileAncestrales, voiles,
} from './chunks/sanctuary';
import { corbeaux, herissons } from './chunks/forest';
import { ombres, taupes } from './chunks/caves';
import { araignees, ecureuils } from './chunks/village';
import { level } from './w10';

const SANCTUARY = 'sanctuary' as const;

/** W10-11 « Les miroirs de la nuit » : le miroir errant, seul puis par deux. */
export const buildW1011 = () => assemble('w10-11', 'Les miroirs de la nuit', 41011, level([
  [miroirs], [bassins, { frag: true, foe: 'glass' }], [lanternes, { n: 2 }], [grotte], [miroirSouvenirs],
  [statuettes, { n: 2 }], [cachette, { plain: true }], [ponts, { frag: true, foe: 'glass' }], [miroirPendule],
  [papillons, { n: 2 }], [miroirs, { n: 3 }],
]), 'dusk', SANCTUARY);

/** W10-12 « Les lueurs égarées » : la lueur égarée, seule puis par deux. */
export const buildW1012 = () => assemble('w10-12', 'Les lueurs égarées', 41012, level([
  [lueurs], [dalles, { frag: true, foe: 'wisp' }], [miroirs, { n: 2 }], [cachette], [lueurDalle], [voiles, { n: 2 }],
  [grotte, { plain: true }], [lumieres, { frag: true, foe: 'glass' }], [lueurPics], [lanternes, { n: 2 }],
  [lueurs, { n: 3 }],
]), 'dusk', SANCTUARY);

/** W10-13 « Les pendules de minuit » : les pendules et les miroirs errants. */
export const buildW1013 = () => assemble('w10-13', 'Les pendules de minuit', 41013, level([
  [pendules], [miroirs], [effondrees, { frag: true, foe: 'glass' }], [miroirPendule], [lueurs, { n: 2 }], [grotte],
  [pendules, { n: 2, hard: true, foe: 'lantern' }], [statuettes, { n: 2 }], [cachette, { plain: true }], [penduleVoile],
  [souvenance, { frag: true, foe: 'wisp' }], [miroirs, { n: 2 }], [lanternes, { n: 2 }],
]), 'dusk', SANCTUARY);

/** W10-14 « Les ponts de la nuit » : les ponts de lumière des lanternes-souvenirs, et les lueurs égarées. */
export const buildW1014 = () => assemble('w10-14', 'Les ponts de la nuit', 41014, level([
  [ponts, { frag: true, foe: 'wisp' }], [lueurs, { n: 2 }], [souvenance, { foe: 'statue' }], [miroirs, { n: 2 }], [cachette],
  [statuettePont], [lueurDalle], [papillons, { n: 2 }], [grotte, { plain: true }], [ponts, { hard: true, frag: true }],
  [voiles, { n: 2 }], [lueurs], [statuettes],
]), 'dusk', SANCTUARY);

/** W10-15 « Les dalles oubliées » : les dalles de mémoire et celles qui s'effondrent, sous les miroirs. */
export const buildW1015 = () => assemble('w10-15', 'Les dalles oubliées', 41015, level([
  [souvenirs, { foe: 'glass' }], [miroirSouvenirs], [effondrees, { frag: true, foe: 'wisp' }], [papillonEffondrees],
  [lueurs, { n: 2 }], [grotte], [statuetteSouvenirs], [miroirs, { n: 2 }], [cachette, { plain: true }],
  [effondrees, { frag: true }], [lanternes, { n: 2 }], [souvenirs, { foe: 'lantern' }], [voiles, { n: 2 }],
]), 'dusk', SANCTUARY);

/** W10-16 « Les échos de la nuit » : les lanternes ancestrales, les portes rondes, et les habitants des contrées. */
export const buildW1016 = () => assemble('w10-16', 'Les échos de la nuit', 41016, level([
  [ancestrales, { frag: true }], [herissons, { n: 2 }], [taupes, { n: 2 }], [voileAncestrales], [ecureuils, { n: 2 }],
  [cachette], [portes], [corbeaux, { n: 2 }], [ombres], [grotte, { plain: true }], [araignees],
  [portes, { frag: true }], [miroirs, { n: 2 }], [lueurs, { n: 2 }],
]), 'dusk', SANCTUARY);

/** W10-17 « Le grand cortège » : tout le bestiaire du sanctuaire, deux par deux. */
export const buildW1017 = () => assemble('w10-17', 'Le grand cortège', 41017, level([
  [lanternes, { n: 3 }], [escalier, { frag: true }], [papillons, { n: 2 }], [statuettes, { n: 3 }], [grotte],
  [voiles, { n: 3 }], [miroirs, { n: 2 }], [lueurs, { n: 3 }], [cachette, { plain: true }], [lanternesPics],
  [dalles, { frag: true }], [miroirPendule], [lueurPics],
]), 'dusk', SANCTUARY);

/** W10-18 « Les souvenirs mêlés » : tout, de plus en plus serré. */
export const buildW1018 = () => assemble('w10-18', 'Les souvenirs mêlés', 41018, level([
  [voileAncestrales], [effondrees, { frag: true, foe: 'glass' }], [lueurDalle], [pendules, { n: 2, hard: true, foe: 'wisp' }],
  [miroirSouvenirs], [cachette], [papillonEffondrees], [statuettePont], [souvenance, { foe: 'statue' }],
  [grotte, { plain: true }], [escalier, { frag: true, foe: 'lantern' }], [penduleVoile], [miroirs, { n: 2 }],
  [lueurs, { n: 2 }],
]), 'dusk', SANCTUARY);

/** W10-19 « La dernière nuit du sanctuaire » : tout ce que le sanctuaire a appris, une balise avant chaque épreuve. */
export const buildW1019 = () => assemble('w10-19', 'La dernière nuit du sanctuaire', 41019, level([
  [miroirs, { n: 2 }], [lueurs, { n: 2 }], [lanternes, { n: 2 }], [papillons], [statuettes, { n: 2 }],
  [voiles], [pics, { foe: 'glass' }], [ponts, { frag: true, foe: 'wisp' }], [souvenirs, { foe: 'lantern' }],
  [effondrees, { foe: 'statue' }], [pendules, { foe: 'ashmoth' }], [lumieres, { frag: true }], [portes], [ancestrales],
  [grotte], [cachette, { plain: true }], [escalier],
]), 'dusk', SANCTUARY);
