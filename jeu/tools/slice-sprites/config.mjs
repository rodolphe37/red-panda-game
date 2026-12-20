// Planches à découper pour la tranche verticale W01 (phase 1).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BONUS_SHEETS, BONUS_IMAGES } from './config-bonus.mjs';
import { BONUS_FOE_SHEETS } from './config-bonus-foes.mjs';
import { SPECIES_SHEETS } from './config-especes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const REF_DIR = path.resolve(here, '../../../references');
export const OUT_DIR = path.resolve(here, '../../public/assets');

const PL = '01-animations-panda/';
const OB = '02-objets-decors-ui/';
const EN = '06-ennemis/';
const IL = '05-illustrations/';

// Panda : cellule 256 × 256, pieds sur y = 236 (guide § 10.7), échelle commune calculée sur l'aire de la silhouette.
const panda = (key, src, fps, loop, extra = {}) => ({
  key, src, out: 'characters/panda/' + key, cell: [256, 256], panda: true, anchor: 'feet', groundY: 236,
  meta: { fps, loop }, ...extra,
});

export const SHEETS = [
  panda('panda_idle', PL + 'PL02_attente_6_src.png', 6, true),
  panda('panda_walk', PL + 'PL03_marche_8_v3_src.png', 10, true),
  panda('panda_run', PL + 'PL01_course_8_v2_src.png', 14, true),
  panda('panda_startstop', PL + 'PL04_demarrage-freinage_6_v3_src.png', 12, false),
  panda('panda_jump', PL + 'PL05_saut_8_v3_src.png', 12, false),
  panda('panda_land', PL + 'PL06_reception_4_v2_src.png', 16, false),
  panda('panda_crouch', PL + 'PL07_accroupi_4_v2_src.png', 12, false),
  panda('panda_slide', PL + 'PL08_glissade_6_v2_src.png', 12, false),
  panda('panda_glide', PL + 'PL09_plane_6_src.png', 10, true),
  panda('panda_lantern', PL + 'PL12_lanterne_6_v2_src.png', 14, false),
  panda('panda_hurt', PL + 'PL15_choc_4_v2-profil_src.png', 10, false),
  panda('panda_respawn', PL + 'PL17_reapparition_4_v3_src.png', 8, false),
  panda('panda_victory', PL + 'PL18_victoire_8_v3_src.png', 10, false),
  panda('panda_roll', PL + 'PL26_roulade_6_v3_src.png', 16, true),
  panda('panda_climb', PL + 'PL10_grimper_6_src.png', 9, true),
  // Pousser (PL25 v2) : la caisse peinte est effacée de chaque image ; celle du jeu (O25) se pose à l'endroit des mains.
  // Seules les trois images d'appui (effort) sont gardées, en boucle.
  panda('panda_push', PL + 'PL25_pousser_6_v2_caisse-a-separer_src.png', 8, true, {
    erase: [[336, 240, 505, 438], [822, 236, 1006, 440], [1347, 236, 1535, 440], [343, 734, 530, 940], [865, 736, 1027, 938], [1360, 736, 1535, 940]],
    pick: [1, 2, 3],
  }),

  { key: 'firefly', src: OB + 'O01-O02_lucioles_12_v2.png', out: 'shared/objects/firefly', cell: [128, 128], anchor: 'center', meta: { fps: 10, loop: true } },
  { key: 'fragment', src: OB + 'O03_fragments-lumiere_18_v2.png', out: 'shared/objects/fragment', cell: [128, 128], anchor: 'center', meta: { fps: 10, loop: true } },
  { key: 'checkpoint', src: OB + 'O05_balise-checkpoint_9_v2.png', out: 'shared/objects/checkpoint', cell: [192, 256], anchor: 'feet', groundY: 252, meta: { fps: 10, loop: false } },
  // Balise de chaque monde (0.87.0, prompts-relais.md) : même grille et mêmes états que l'O05, lot « cp » chargé par le
  // niveau de son monde (`checkpointKey`). La forêt garde l'O05.
  // La lagune (lanterne qui dépasse loin à droite du socle) est un peu réduite pour tenir dans sa case sans rien rogner.
  ...[['02', 'grottes'], ['03', 'village'], ['04', 'nuages'], ['05', 'marais'], ['06', 'dunes'], ['07', 'cimes'], ['08', 'lagune', 0.96], ['09', 'forges'], ['10', 'sanctuaire']].map(([n, nom, mul]) => ({
    key: 'checkpoint_w' + n, src: OB + `O05-W${n}_balise-${nom}_v1.png`, out: `worlds/w${n}/checkpoint`,
    cell: [192, 256], anchor: 'feet', groundY: 252, pack: 'cp', meta: { fps: 10, loop: false }, ...(mul ? { scaleMul: mul } : {}),
  })),
  { key: 'portal_loop', src: OB + 'O06_portail-ouverture-boucle_12_v2_cadre-integre.png', out: 'shared/objects/portal_loop', cell: [320, 320], grid: [4, 3], minArea: 2000, anchor: 'feet', groundY: 316, meta: { fps: 10, loop: true } },
  { key: 'breakable', src: OB + 'TL06_terre-cassable_v2.png', out: 'worlds/w01/breakable', cell: [192, 192], anchor: 'center', minArea: 2000, meta: {} },
  { key: 'flower', src: OB + 'P05_fleur-elastique_6_v2_traits-a-retirer.png', out: 'worlds/w01/flower', cell: [192, 192], anchor: 'feet', groundY: 188, meta: { fps: 16, loop: false } },
  { key: 'lotus', src: OB + 'UI07_lotus-vigueur_4-etats_6-recharge_v2.png', out: 'shared/ui/lotus', cell: [192, 160], anchor: 'center', meta: {} },
  { key: 'roncebulle_roll', src: EN + 'EN01_roncebulle_roulement_8_v2_detoure.png', out: 'characters/enemies/roncebulle_roll', cell: [192, 192], anchor: 'feet', groundY: 188, meta: { fps: 12, loop: true } },
  { key: 'roncebulle_react', src: EN + 'EN01_roncebulle_avertissement-mise-a-l-abri_8_v2_detoure.png', out: 'characters/enemies/roncebulle_react', cell: [192, 192], anchor: 'feet', groundY: 188, meta: { fps: 10, loop: false } },
];

// Images simples : terrain et fonds. Les coordonnées viennent de l'analyse des composantes.
const TL01 = OB + 'TL01_terrain-W01_6_v2_voile-faible.png';
const TL02 = OB + 'TL02_plateformes-fines_6_v2.png';
export const IMAGES = [
  { key: 'ground_top', src: TL01, crop: { left: 25, top: 196, width: 503, height: 160 }, alphaFloor: 150, fadeBottom: 0.2, tileX: 0.18, height: 120, out: 'worlds/w01/ground_top' },
  { key: 'ground_fill', src: TL01, crop: { left: 612, top: 114, width: 346, height: 338 }, tileX: 0.2, tileY: 0.2, height: 192, out: 'worlds/w01/ground_fill' },
  { key: 'ground_cap_l', src: TL01, crop: { left: 1062, top: 168, width: 190, height: 266 }, alphaFloor: 70, fadeInner: { side: 'right', width: 0.5 }, height: 200, out: 'worlds/w01/ground_cap_l' },
  { key: 'ground_cap_r', src: TL01, crop: { left: 300, top: 608, width: 192, height: 266 }, alphaFloor: 70, fadeInner: { side: 'left', width: 0.46 }, height: 200, out: 'worlds/w01/ground_cap_r' },
  { key: 'ground_float', src: TL01, crop: { left: 555, top: 643, width: 495, height: 216 }, alphaFloor: 70, height: 160, out: 'worlds/w01/ground_float' },
  { key: 'plank_mid', src: TL02, crop: { left: 600, top: 222, width: 500, height: 122 }, alphaFloor: 70, tileX: 0.15, height: 54, out: 'worlds/w01/plank_mid' },
  { key: 'plank_l', src: TL02, crop: { left: 28, top: 152, width: 230, height: 200 }, alphaFloor: 70, height: 89, out: 'worlds/w01/plank_l' },
  { key: 'plank_r', src: TL02, crop: { left: 1515, top: 150, width: 230, height: 200 }, alphaFloor: 70, height: 89, out: 'worlds/w01/plank_r' },
  { key: 'bg_sky', src: OB + 'W01-13_couche1-sky_ciel-pastel_v2_non-raccordable.png', tileX: 0.15, height: 1080, jpg: true, out: 'worlds/w01/bg_sky' },
  { key: 'bg_far', src: OB + 'W01-13_couche2-far_v2.png', tileX: 0.12, height: 1080, out: 'worlds/w01/bg_far' },
  { key: 'bg_midfar', src: OB + 'W01-13_couche3-mid-far_v2.png', tileX: 0.12, height: 1080, out: 'worlds/w01/bg_midfar' },
  { key: 'bg_midnear', src: OB + 'W01-13_couche4-mid-near_v2.png', tileX: 0.12, height: 1080, out: 'worlds/w01/bg_midnear' },
  { key: 'portal_frame', src: OB + 'O06_portail-cadre_v2.png', height: 360, out: 'shared/objects/portal_frame' },
];

// ───────────────────────── Phase 2 (tri du 8 décembre 2026, guide § 12.6) ─────────────────────────
// `pack` : 'boss' = chargé seulement dans l'arène ; 'dom' = utilisé par l'interface React, jamais chargé par Phaser.

SHEETS.push(
  panda('panda_chest', PL + 'PL19_ouverture-coffre_6_v3_src.png', 8, false),
  panda('panda_party', PL + 'PL23_celebration_8_v3_src.png', 9, true),
  // Scène de fin : Nima a laissé sa lanterne dans la Grande Lanterne, ces planches le montrent sans elle.
  panda('panda_joy', PL + 'PL27_joie-fin_12_sans-lanterne_src.png', 12, true, { pack: 'dom' }),
  panda('panda_walk_free', PL + 'PL28_marche_8_sans-lanterne_src.png', 10, true, { pack: 'dom' }),
  panda('panda_run_free', PL + 'PL29_course_8_sans-lanterne_src.png', 14, true, { pack: 'dom' }),
  // Début de la scène de fin : la marche et le geste de lever la lanterne, dessinés comme la référence (mèches à l'arrière de la tête).
  panda('panda_walk_lantern', PL + 'PL31_marche-lanterne-fin_8_src.png', 10, true, { pack: 'dom' }),
  panda('panda_lift', PL + 'PL30_leve-lanterne-fin_8_src.png', 6, false, { pack: 'dom' }),
  panda('panda_interact', PL + 'PL13_interaction_4_v3_src.png', 10, false),

  { key: 'branchotin', src: EN + 'EN04_branchotin_avertissement-marche_10_v2.png', out: 'characters/enemies/branchotin', cell: [160, 160], padX: 10, anchor: 'feet', groundY: 156, minArea: 20000, meta: { fps: 12, loop: true } },
  // Escargot de mousse (EN02) : 0–3 reptation, 4 surprise, 5 rentrée, 6 caché, 7 antenne qui ressort.
  // Les deux signes jaunes de surprise peints à droite de l'image 5 sont effacés avant le découpage.
  { key: 'snail', src: EN + 'EN02_escargot-mousse_8_v2_signes-a-retirer.png', out: 'characters/enemies/snail', cell: [216, 184], anchor: 'feet', groundY: 180, minArea: 8000, erase: [[188, 752, 220, 796]], meta: { fps: 6, loop: true } },

  // Objets et mécanismes.
  // Caisse runique O25 : fermée, penchée, gemme allumée.
  { key: 'crate', src: OB + 'O25_caisse-runique_3_v2.png', out: 'shared/objects/crate', cell: [200, 200], anchor: 'feet', groundY: 196, minArea: 20000, meta: {} },
  { key: 'chest', src: OB + 'O07_coffre_9_v2.png', out: 'shared/objects/chest', cell: [192, 200], padX: 8, anchor: 'feet', alignX: 'feet', groundY: 196, minArea: 20000, meta: { fps: 12, loop: false } },
  // Herse du rempart (O26) : deux états, médaillon éteint puis allumé. Elle remplace la porte O14, qui se lisait comme une entrée.
  { key: 'gate', src: OB + 'O26_herse-rempart_2_v2.png', out: 'shared/objects/gate', cell: [152, 232], anchor: 'feet', groundY: 228, minArea: 20000, meta: {} },
  { key: 'lever', src: OB + 'O11-O12_levier-plaque_5_v2.png', out: 'shared/objects/lever', cell: [208, 192], pick: [0, 1, 2], anchor: 'feet', alignX: 'feet', groundY: 188, minArea: 20000, meta: {} },
  { key: 'relay', src: OB + 'O09_relais-lanterne_3-mondes_9_v2.png', out: 'shared/objects/relay', cell: [176, 240], pick: [0, 1, 2], anchor: 'feet', groundY: 236, minArea: 20000, meta: {} },
  // Relais des grottes (deuxième ligne de O09) et du village (troisième) : éteint, s'allumant, allumé.
  { key: 'relay_w2', src: OB + 'O09_relais-lanterne_3-mondes_9_v2.png', out: 'worlds/w02/relay', cell: [176, 240], pick: [3, 4, 5], anchor: 'feet', groundY: 236, minArea: 20000, meta: {} },
  { key: 'relay_w3', src: OB + 'O09_relais-lanterne_3-mondes_9_v2.png', out: 'worlds/w03/relay', cell: [176, 240], pick: [6, 7, 8], anchor: 'feet', groundY: 236, minArea: 20000, meta: {} },
  { key: 'sign', src: OB + 'O17-O18_panneaux-indices-secret_10_v2.png', out: 'shared/objects/sign', cell: [216, 200], pick: [0, 1, 2, 3], anchor: 'feet', groundY: 196, minArea: 20000, meta: {} },
  { key: 'hint', src: OB + 'O17-O18_panneaux-indices-secret_10_v2.png', out: 'shared/objects/hint', cell: [144, 120], pick: [4, 5, 6, 7, 8, 9], anchor: 'feet', groundY: 116, minArea: 20000, meta: {} },
  { key: 'secret', src: OB + 'TL09_passage-secret_3_v2.png', out: 'worlds/w01/secret', cell: [208, 208], anchor: 'center', minArea: 20000, meta: {} },
  { key: 'fragile', src: OB + 'P03_plateforme-fragile_6_v2.png', out: 'worlds/w01/fragile', crop: { left: 0, top: 230, width: 2172, height: 330 }, grid: [6, 1], anchor: 'grid', cell: [240, 219], minArea: 300, meta: { fps: 12, loop: false } },
  { key: 'lumi_on', src: OB + 'P04_plateforme-lumineuse_10_v2_transparent.png', out: 'worlds/w01/lumi_on', crop: { left: 0, top: 169, width: 2172, height: 110 }, grid: [6, 1], anchor: 'grid', cell: [300, 91], minArea: 6, alphaMin: 20, meta: { fps: 12, loop: false } },
  { key: 'lumi_off', src: OB + 'P04_plateforme-lumineuse_10_v2_transparent.png', out: 'worlds/w01/lumi_off', crop: { left: 0, top: 438, width: 2172, height: 110 }, grid: [6, 1], anchor: 'grid', cell: [300, 91], minArea: 6, alphaMin: 20, meta: { fps: 10, loop: false } },

  // Décor de la forêt.
  { key: 'tree', src: OB + 'W01-03_arbres_6_v2.png', out: 'worlds/w01/tree', cell: [480, 544], anchor: 'feet', groundY: 540, minArea: 20000, meta: {} },
  { key: 'veg', src: OB + 'W01-04_vegetation-basse_10_v2.png', out: 'worlds/w01/veg', cell: [176, 136], anchor: 'feet', groundY: 132, minArea: 8000, meta: {} },
  { key: 'mushroom', src: OB + 'W01-05_champignons_5_v2.png', out: 'worlds/w01/mushroom', cell: [176, 136], anchor: 'feet', groundY: 132, minArea: 8000, meta: {} },
  { key: 'ruin', src: OB + 'W01-11_ruines_6_v2.png', out: 'worlds/w01/ruin', cell: [296, 240], anchor: 'feet', groundY: 236, minArea: 20000, meta: {} },
  // Liane grimpable (W01-08) : 0 attache sur une branche, 1–2 tronçons du milieu, 3 bout. Filigranes « AI » et « Lumina » effacés,
  // ainsi que le bout de branche à gauche du nœud : la branche sort d'un tronc à droite, et finit dans le nœud.
  { key: 'vine', src: OB + 'W01-08_liane-grimpable_4_v2_filigrane-a-retirer.png', out: 'worlds/w01/vine', cell: [448, 768], anchor: 'top', topY: 0, minArea: 20000, scale: 0.5, erase: [[0, 0, 236, 205], [0, 205, 186, 720], [2440, 1490, 2640, 1584]], eraseWarm: [[186, 205, 262, 720]], fadeTop: { frames: [1, 2, 3], px: 110 }, fadeBottom: { frames: [0, 1, 2], px: 40 }, meta: {} },
  // Dalles lumineuses (TL07) : 0 éteinte, 1 allumée, 2 en extinction. Sceau de lumière (O08) : 0 endormi, 1 éveillé, 2 pris dans les lianes.
  { key: 'slab', src: OB + 'TL07_dalles-lumineuses_3_v2.png', out: 'worlds/w01/slab', cell: [240, 136], anchor: 'feet', groundY: 132, minArea: 20000, scale: 0.5, meta: {} },
  { key: 'seal', src: OB + 'O08_sceau-lumiere_3_v2.png', out: 'shared/objects/seal', cell: [304, 344], anchor: 'feet', groundY: 340, minArea: 20000, scale: 0.52, meta: {} },
  // Ruisseau et passerelles (W01-09) : 0 pierre, 1 trois pierres, 2 tronc, 3–5 pont (gauche, milieu, droite), 6–7 berges.
  // Échelle fixe 0,5 : la taille relative des pièces est gardée, les pieds de chaque pièce sur y = 142.
  { key: 'creek', src: OB + 'W01-09_ruisseau-passerelles_8_v2.png', out: 'worlds/w01/creek', cell: [336, 144], anchor: 'feet', groundY: 142, minArea: 20000, scale: 0.5, meta: {} },
  { key: 'isle', src: OB + 'W01-02_plateformes-terre-branches_6_v2.png', out: 'worlds/w01/isle', cell: [448, 136], anchor: 'center', minArea: 20000, meta: {} },
  { key: 'env_bird', src: OB + 'ENV_animaux-decoratifs_12_v2.png', out: 'worlds/w01/env_bird', cell: [128, 112], pick: [0, 1, 2, 3], anchor: 'center', minArea: 8000, meta: { fps: 9, loop: true } },
  { key: 'env_butterfly', src: OB + 'ENV_animaux-decoratifs_12_v2.png', out: 'worlds/w01/env_butterfly', cell: [96, 96], pick: [4, 5, 6, 7], anchor: 'center', minArea: 8000, meta: { fps: 9, loop: true } },
  { key: 'env_squirrel', src: OB + 'ENV_animaux-decoratifs_12_v2.png', out: 'worlds/w01/env_squirrel', cell: [128, 128], pick: [8, 9, 10, 11], anchor: 'feet', groundY: 124, minArea: 8000, meta: { fps: 5, loop: true } },

  // Effets (planches sur fond noir converties en transparence au tri) : grille gardée telle quelle.
  // Feuilles détachées de la rafale FX28 (fond noir à halo) : seule la feuille verte la plus nette est gardée
  // (les autres gardent un halo ou des trous, et l'orange est réservé à la lumière) ; elle monte en tournoyant dans les courants.
  { key: 'fx_leaf', src: OB + 'FX28_rafale-feuilles_6_v2.png', out: 'shared/fx/leaf', crop: { left: 0, top: 200, width: 1536, height: 160 }, satKey: [0.6, 0.75, 0.45, 0.6], cell: [64, 64], scale: 1, anchor: 'center', minArea: 250, alphaMin: 60, pick: [6], meta: {} },
  { key: 'fx_glide', src: OB + 'FX05-FX08_plane-glissade_8_v2_transparent.png', out: 'shared/fx/glide', crop: { left: 0, top: 130, width: 1774, height: 240 }, grid: [4, 1], anchor: 'grid', cell: [256, 139], minArea: 6, alphaMin: 12, meta: { fps: 10, loop: true } },
  { key: 'fx_slide', src: OB + 'FX05-FX08_plane-glissade_8_v2_transparent.png', out: 'shared/fx/slide', crop: { left: 0, top: 560, width: 1774, height: 200 }, grid: [4, 1], anchor: 'grid', cell: [256, 116], minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } },
  { key: 'fx_portal', src: OB + 'FX11-FX12_portail-secret_14_v2_transparent.png', out: 'shared/fx/portal', crop: { left: 0, top: 0, width: 2508, height: 310 }, grid: [8, 1], anchor: 'grid', cell: [256, 254], minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } },
  { key: 'fx_secret', src: OB + 'FX11-FX12_portail-secret_14_v2_transparent.png', out: 'shared/fx/secret', crop: { left: 0, top: 350, width: 1881, height: 215 }, grid: [6, 1], anchor: 'grid', cell: [224, 154], minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } },
  { key: 'fx_boom', src: OB + 'FX13_explosion-debris_8_v2_transparent.png', out: 'shared/fx/boom', grid: [4, 2], anchor: 'grid', cell: [256, 256], padX: 4, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } },
  { key: 'fx_calm', src: OB + 'FX14-FX15_apaisement-restauration_14_v2_transparent.png', out: 'shared/fx/calm', crop: { left: 0, top: 125, width: 1774, height: 270 }, grid: [7, 1], anchor: 'grid', cell: [192, 205], padX: 8, minArea: 6, alphaMin: 12, meta: { fps: 10, loop: false } },
  { key: 'fx_restore', src: OB + 'FX14-FX15_apaisement-restauration_14_v2_transparent.png', out: 'shared/fx/restore', crop: { left: 0, top: 470, width: 1774, height: 280 }, grid: [7, 1], anchor: 'grid', cell: [192, 212], minArea: 6, alphaMin: 12, meta: { fps: 10, loop: false } },
  { key: 'fx_confetti', src: OB + 'FX16-FX17-FX29_victoire-coffre-abri_16_v2_transparent.png', out: 'shared/fx/confetti', crop: { left: 0, top: 20, width: 1774, height: 230 }, grid: [6, 1], anchor: 'grid', cell: [96, 75], minArea: 6, alphaMin: 12, meta: {} },
  { key: 'fx_chest', src: OB + 'FX16-FX17-FX29_victoire-coffre-abri_16_v2_transparent.png', out: 'shared/fx/chest', crop: { left: 0, top: 300, width: 1774, height: 270 }, grid: [6, 1], anchor: 'grid', cell: [192, 175], minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } },
  { key: 'fx_shelter', src: OB + 'FX16-FX17-FX29_victoire-coffre-abri_16_v2_transparent.png', out: 'shared/fx/shelter', crop: { left: 0, top: 630, width: 1183, height: 205 }, grid: [4, 1], anchor: 'grid', cell: [160, 111], minArea: 6, alphaMin: 12, meta: { fps: 9, loop: false } },
);

// Sylvandre : hauteur debout ≈ 380 px dans toutes les planches (elles n'ont pas été générées à la même taille).
const sylv = (key, src, scale, extra = {}) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [640, 460], anchor: 'feet', groundY: 452,
  minArea: 20000, scale, pack: 'boss', meta: { fps: 8, loop: false }, ...extra,
});
SHEETS.push(
  sylv('sylv_walk', 'G01-C_sylvandre_marche_8_v2.png', 0.90, { cell: [400, 460], meta: { fps: 7, loop: true } }),
  sylv('sylv_warn', 'G01-D_sylvandre_avertissement_4_v2.png', 0.73, { cell: [480, 460] }),
  sylv('sylv_strike', 'G01-E_sylvandre_frappe-racine_6_v2.png', 1.08, { cell: [800, 460], alignX: 'left0', dx: -90, meta: { fps: 8, loop: false, ox: 0.3875 } }),
  sylv('sylv_sweep', 'G01-F_sylvandre_balayage_6_v2.png', 1.09, { cell: [800, 460], alignX: 'left0', dx: -90, meta: { fps: 8, loop: false, ox: 0.3875 } }),
  sylv('sylv_shake', 'G01-G_sylvandre_secoue-bois_6_v2_feuilles-integrees.png', 1.14, { cell: [600, 460] }),
  sylv('sylv_recover', 'G01-H_sylvandre_recuperation_4_v2.png', 0.6, { cell: [400, 460], meta: { fps: 5, loop: false } }),
  sylv('sylv_appease', 'G01-I_sylvandre_apaisement_6_v2.png', 0.9, { cell: [480, 460], meta: { fps: 5, loop: false } }),
);

// Prismal : hauteur debout ≈ 350 px. Les pieds restent au milieu de la case (« feet ») : la queue s'étire vers l'arrière
// sans faire glisser le corps. Voile presque invisible autour des poses : effacé sous 40 d'opacité.
const prism = (key, src, scale, extra = {}) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [640, 460], anchor: 'feet', alignX: 'feet', groundY: 452,
  minArea: 20000, alphaFloor: 40, scale, pack: 'boss2', meta: { fps: 8, loop: false }, ...extra,
});
SHEETS.push(
  prism('prism_idle', 'G02-B_prismal_attente_6_v2.png', 0.707),
  prism('prism_walk', 'G02-C_prismal_marche_8_v2.png', 1.136),
  prism('prism_warn', 'G02-D_prismal_avertissement_4_v2.png', 0.956),
  prism('prism_tail', 'G02-E_prismal_balayage-queue_6_v2.png', 1.07),
  // Image 2 écartée : le corps y pivote de trois quarts.
  prism('prism_slam', 'G02-F_prismal_frappe-sol_6_v2.png', 1.06, { pick: [0, 2, 3, 4, 5] }),
  // Seules les quatre boules ; accroupi et assis de trois quarts (images 1 et 6) écartés.
  prism('prism_roll', 'G02-G_prismal_roulade_6_v2.png', 1.06, { pick: [1, 2, 3, 4], cell: [400, 460] }),
  prism('prism_recover', 'G02-H_prismal_recuperation_4_v2.png', 0.945),
  prism('prism_appease', 'G02-I_prismal_apaisement_6_v2.png', 1.06),
);

// Brindacier : hauteur debout ≈ 340 px, comme Prismal. Échelles réglées sur la hauteur debout de chaque planche (§ 12.12).
// Vol et piqué gardent la case d'origine (« grid ») : le corps ne saute pas quand les ailes passent sous lui.
const brind = (key, src, scale, extra = {}) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [640, 460], anchor: 'feet', alignX: 'feet', groundY: 452,
  minArea: 20000, alphaFloor: 40, scale, pack: 'boss3', meta: { fps: 8, loop: false }, ...extra,
});
SHEETS.push(
  brind('brind_idle', 'G03-B_brindacier_attente_6_v2.png', 0.698),
  brind('brind_warn', 'G03-D_brindacier_avertissement_4_v2.png', 0.907),
  brind('brind_gust', 'G03-F_brindacier_rafale_6_v2.png', 1.06),
  brind('brind_throw', 'G03-G_brindacier_lancer-engrenage_6_v2.png', 1.0),
  brind('brind_recover', 'G03-H_brindacier_recuperation_4_v2.png', 0.72),
  brind('brind_appease', 'G03-I_brindacier_apaisement_6_v2.png', 0.92),
  brind('brind_fly', 'G03-C_brindacier_vol_8_v2.png', 0, { anchor: 'grid', grid: [8, 1], cell: [355, 400] }),
  // Image 1 écartée : le haut de l'aile y est coupé par le bord de l'image.
  brind('brind_dive', 'G03-E_brindacier_pique_6_v2.png', 0, { anchor: 'grid', grid: [3, 2], cell: [384, 324], pick: [1, 2, 3, 4, 5] }),
);

// Interface (React) : bandes d'icônes.
const ui = (key, src, cell, extra = {}) => ({ key, src: OB + src, out: 'shared/ui/' + key, cell, anchor: 'center', minArea: 8000, pack: 'dom', meta: {}, ...extra });
SHEETS.push(
  ui('ui_lantern', 'UI11-UI20_pouvoir-distinctions_9_v2.png', [128, 128], { pick: [0, 1, 2], minArea: 60000 }),
  ui('ui_dist', 'UI11-UI20_pouvoir-distinctions_9_v2.png', [110, 120], { crop: { left: 50, top: 556, width: 1668, height: 304 }, grid: [6, 1], anchor: 'grid', minArea: 300 }),
  ui('ui_nav', 'I01_navigation_7_v2.png', [128, 128], { minArea: 30000 }),
  // Pouvoirs (I07) : lanterne, plané, résonance, lien, aurore, lune. Le plané (image 1) compte les planés du HUD.
  ui('ui_power', 'I07_pouvoirs_6_v2.png', [128, 128], { minArea: 30000 }),
  ui('ui_pad', 'I10_controles_7_v2.png', [128, 128], { minArea: 30000, pack: undefined }),
  ui('ui_node', 'C01-C03_emblemes-pastilles_10_v2.png', [128, 132], { pick: [5, 6, 7, 8, 9], minArea: 30000 }),
  // Tri du 8 décembre (assets-v2.30) : réglages et son ; missions et carte ; rejeu, défi du jour, ami, zen, chronomètre.
  ui('ui_set', 'I08_reglages-son_2_v2.png', [128, 128], { minArea: 30000 }),
  ui('ui_prog', 'I04_progression_missions-carte_2_v2.png', [128, 128], { minArea: 30000 }),
  ui('ui_modes', 'I02_modes_5_v2.png', [128, 128], { minArea: 30000 }),
  // Carnet des rencontres (I14) : carnet ouvert à l'empreinte, carnet à la feuille, loupe sur l'empreinte.
  ui('ui_carnet', 'I14_carnet-rencontres_3_v2.png', [128, 128], { minArea: 30000 }),
);

// Objets à pouvoir cachés dans les niveaux (0.59.0, `game/powers.ts`) : en jeu et dans l'inventaire (pas de lot : chargés
// au démarrage, ils servent aussi à l'écran). Le bocal à lucioles vient de OBJ07 (image 7) ; plume, boussole,
// lanterne-lotus, lunettes ailées et foulard des nuées, de la planche d'accessoires T01 (b), dans cet ordre.
SHEETS.push(
  { key: 'power_jar', src: OB + 'OBJ07_coffre-caisse-tonneau-bocal_12_v2.png', out: 'shared/objects/power_jar', cell: [200, 160], pick: [6], anchor: 'center', minArea: 8000, meta: {} },
  { key: 'power_kit', src: '03-cosmetiques/T01_accessoires_b.png', out: 'shared/objects/power_kit', cell: [200, 160], pick: [66, 55, 51, 3, 19], anchor: 'center', minArea: 3000, meta: {} },
);

IMAGES.push(
  { key: 'vplat', src: OB + 'P01-P02_plateformes-mobiles_7_v2.png', crop: { left: 161, top: 391, width: 493, height: 399 }, height: 240, out: 'worlds/w01/vplat' },
  { key: 'water_top', src: OB + 'TL05_eau_8_v2.png', crop: { left: 39, top: 155, width: 500, height: 85 }, fadeBottom: 0.27, tileX: 0.15, height: 44, out: 'worlds/w01/water_top' },
  { key: 'water_body', src: OB + 'TL05_eau_8_v2.png', crop: { left: 70, top: 470, width: 620, height: 120 }, tileX: 0.15, tileY: 0.2, height: 96, out: 'worlds/w01/water_body' },
  { key: 'mist', src: OB + 'TL08_brume_3-calques_v2.png', crop: { left: 5, top: 247, width: 2163, height: 166 }, tileX: 0.1, height: 150, out: 'worlds/w01/mist' },
  // Fumée de cendre des forges (monde 9) : la même brume, grise, que le thème teinte de cendre chaude.
  { key: 'fo_mist', src: OB + 'TL08_brume_3-calques_v2.png', crop: { left: 5, top: 247, width: 2163, height: 166 }, gray: 1.9, tileX: 0.1, height: 150, out: 'worlds/w09/mist', pack: 'w09' },
  { key: 'bg_arena', src: OB + 'W01-15_arene-sylvandre_fond_16x9_v2.png', height: 1080, jpg: true, pack: 'boss', out: 'worlds/w01/bg_arena' },
  { key: 'map_w01', src: OB + 'C06_carte-foret_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w01' },
  { key: 'sylv_portrait', src: EN + 'G01-J_sylvandre_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/sylv_portrait' },
  { key: 'prism_portrait', src: EN + 'G02-J_prismal_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/prism_portrait' },
  { key: 'bg_arena_w02', src: OB + 'W02-15_arene-prismal_fond_16x9_v2.png', height: 1080, jpg: true, pack: 'boss2', out: 'worlds/w02/bg_arena' },
  { key: 'mg04_portrait', src: EN + 'MG04-J_crabe-geode-royal_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/mg04_portrait' },
  { key: 'brind_portrait', src: EN + 'G03-J_brindacier_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/brind_portrait' },
  { key: 'bg_arena_w03', src: OB + 'W03-15_nid-brindacier_fond_16x9_v2.png', height: 1080, jpg: true, pack: 'boss3', out: 'worlds/w03/bg_arena' },
  // Illustration A05 (le panda dans la forêt au matin) : fond de l'accueil en paysage, et du panneau « Tourne ton
  // téléphone » en portrait. Elle a d'abord servi au chargement, d'où le nom de ses clés.
  { key: 'loading_16x9', src: IL + 'A05_chargement_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/loading_16x9' },
  { key: 'loading_9x16', src: IL + 'A05_chargement_9x16_v2.png', height: 1280, jpg: true, pack: 'dom', out: 'shared/ui/loading_9x16' },
  // Habillage de l'interface : boutons UI01 (normal, sombre, désactivé), cadre parchemin UI03, bandeau vert UI04.
  // Pièces étirées par le CSS (border-image) : garder ces tailles, les découpes de src/index.css en dépendent.
  { key: 'btn_primary', src: OB + 'UI01-UI02_boutons-menu_12_v2.png', crop: { left: 14, top: 264, width: 204, height: 135 }, alphaFloor: 120, height: 135, pack: 'dom', out: 'shared/ui/btn_primary' },
  { key: 'btn_secondary', src: OB + 'UI01-UI02_boutons-menu_12_v2.png', crop: { left: 225, top: 264, width: 204, height: 135 }, alphaFloor: 120, height: 135, pack: 'dom', out: 'shared/ui/btn_secondary' },
  { key: 'btn_off', src: OB + 'UI01-UI02_boutons-menu_12_v2.png', crop: { left: 645, top: 264, width: 204, height: 135 }, alphaFloor: 120, height: 135, pack: 'dom', out: 'shared/ui/btn_off' },
  // Croix « Fermer » des fenêtres (I13, bois sombre et bois clair, comme les boutons UI01), coin haut droit des cadres.
  { key: 'btn_close', src: OB + 'I13_bouton-fermer_2_v2.png', crop: { left: 15, top: 368, width: 406, height: 406 }, alphaFloor: 120, height: 120, pack: 'dom', out: 'shared/ui/btn_close' },
  { key: 'btn_close_light', src: OB + 'I13_bouton-fermer_2_v2.png', crop: { left: 445, top: 368, width: 406, height: 406 }, alphaFloor: 120, height: 120, pack: 'dom', out: 'shared/ui/btn_close_light' },
  { key: 'panel', src: OB + 'UI03-UI04_cadres-9-slice-bandeaux_v2.png', crop: { left: 462, top: 359, width: 386, height: 166 }, height: 166, pack: 'dom', out: 'shared/ui/panel' },
  { key: 'ribbon', src: OB + 'UI03-UI04_cadres-9-slice-bandeaux_v2.png', crop: { left: 466, top: 671, width: 382, height: 102 }, height: 102, pack: 'dom', out: 'shared/ui/ribbon' },
  // Illustration A04 (le panda à la lanterne au crépuscule) : écran de chargement, en paysage et téléphone debout (0.99.3,
  // guide § 12.75 : refaite avec le panda en peluche de REF01). Les clés gardent leur nom d'origine : `home_*` est le
  // chargement, `loading_*` l'accueil. Puis l'introduction en quatre images (A19).
  { key: 'home_16x9', src: IL + 'A04_accueil_16x9_v3.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/home_16x9' },
  { key: 'home_9x16', src: IL + 'A04_accueil_9x16_v3.png', height: 1280, jpg: true, pack: 'dom', out: 'shared/ui/home_9x16' },
  { key: 'intro_1', src: IL + 'A19-1_intro_monde-illumine_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/intro_1' },
  { key: 'intro_2', src: IL + 'A19-2_intro_lanternes-s-eteignent_16x9_v3.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/intro_2' },
  { key: 'intro_3', src: IL + 'A19-3_intro_decouverte-lanterne_16x9_v3.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/intro_3' },
  { key: 'intro_4', src: IL + 'A19-4_intro_depart-sentier_16x9_v3.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/intro_4' },
  // Scène de fin (0.98.0, guide § 12.72) : la forêt des lucioles éteinte puis rallumée (même cadrage), la clairière de la
  // fête, la forêt à l'aube. Gardées à leur taille d'origine : la caméra de la scène s'en approche.
  { key: 'finale_1a', src: IL + 'FIN-01a_fin_foret-eteinte_16x9_v3.png', height: 941, jpg: true, pack: 'dom', out: 'shared/finale/foret_eteinte' },
  { key: 'finale_1b', src: IL + 'FIN-01b_fin_foret-rallumee_16x9_v3.png', height: 941, jpg: true, pack: 'dom', out: 'shared/finale/foret_rallumee' },
  { key: 'finale_2', src: IL + 'FIN-02_fin_clairiere-fete_16x9_v3.png', height: 941, jpg: true, pack: 'dom', out: 'shared/finale/clairiere' },
  { key: 'finale_3', src: IL + 'FIN-03_fin_foret-aube_16x9_v4.png', height: 941, jpg: true, pack: 'dom', out: 'shared/finale/aube' },
  // Poses du panda à côté des fenêtres (A12 + A14, refaites en peluche avec la lanterne carrée en 0.99.3).
  { key: 'panda_success', src: IL + 'A12-A14_reussite-reprise_2_v3.png', crop: { left: 55, top: 10, width: 756, height: 865 }, height: 480, pack: 'dom', out: 'shared/ui/panda_success' },
  { key: 'panda_retry', src: IL + 'A12-A14_reussite-reprise_2_v3.png', crop: { left: 868, top: 149, width: 811, height: 726 }, height: 420, pack: 'dom', out: 'shared/ui/panda_retry' },
);

// ───────────────────────── Phase 3 : grottes de cristal (W02) et village perché (W03) ─────────────────────────
// Tris du 8 décembre 2026 (guide § 12.8 et § 12.10). Mêmes tailles de sortie que la forêt : le code des niveaux
// ne change pas d'un monde à l'autre, seules les clés d'images changent (THEMES dans LevelScene.ts).
const W2T = OB + 'W02-01_terrain-grottes_6_v2.png';
const W2P = OB + 'W02-02-11_plateformes-voutes_12_v2.png';
const W2D = OB + 'W02-03-04-05_geodes-cristaux-stalactites_18_v2.png';
const W2E = OB + 'W02-08-09_eboulis-eau_16_v2.png';
const W3T = OB + 'W03-01-02_terrain-passerelles_12_v2.png';
const W3H = OB + 'W03-03-04-05_maisons-ateliers-ornements_21_v2.png';
const W3M = OB + 'W03-06-07-08-11_mecanismes_24_v2.png';
const EN05A = EN + 'EN05_eclatillon_A_face-profil-attente-abri_10_v2.png';
const EN05B = EN + 'EN05_eclatillon_B_elytres-bond_4_v2.png';
const w2 = 'worlds/w02/', w3 = 'worlds/w03/';
const EN06A = EN + 'EN06_crabe-geode_A_face-profil-attente-abri_10_v2.png', EN06B = EN + 'EN06_crabe-geode_B_marche_6_v2.png';
const EN07A = EN + 'EN07_luciole-ombre_A_face-profil-attente-abri_10_v2.png', EN07B = EN + 'EN07_luciole-ombre_B_vol_6_v2_halo-a-couper.png';
const EN08A = EN + 'EN08_toupie-quartz_A_face-profil-attente-abri_10_v2.png', EN08B = EN + 'EN08_toupie-quartz_B_rotation_8_v2.png';
const EN43A = EN + 'EN43_limace-cristal_A_face-profil-attente-abri_10_v2.png', EN43B = EN + 'EN43_limace-cristal_B_reptation_6_v2.png';
const EN44A = EN + 'EN44_taupe-geode_A_face-profil-attente-abri_10_v2.png', EN44B = EN + 'EN44_taupe-geode_B_creuse-surgit_6_v2_terre-brune-a-reteinter.png';
const MG04 = EN + 'MG04-B-D-E-I_crabe-geode-royal_attente-avertissement-frappe-apaisement_18_v2.png';
/** Mini-gardien des grottes (MG04, crabe-géode royal) : lot `mini2`, chargé à l'entrée de W02-20 seulement. */
// Le dos de la carapace ne bouge pas d'une image à l'autre : les poses sont calées sur lui (`left0`), les pinces dépassent
// vers l'avant. `dx` rattrape l'écart de largeur entre la première pose de chaque ligne.
const royal = (key, pick, scale, fps, dx = 0) => ({
  key, src: MG04, out: 'characters/guardians/' + key, pick, cell: [340, 300], anchor: 'feet', alignX: 'left0', dx, groundY: 292,
  minArea: 20000, scale, pack: 'mini2', meta: { fps, loop: false },
});
const P0910 = OB + 'P09-P10_stalactite-cristaux-mobiles_13_v2.png';
const FX0304 = OB + 'FX03-FX04_resonance-lien-sentiers_12_v2_transparent.png';
/** Ennemi à deux planches : attente et abri (planche A), déplacement (planche B), dans la même cellule. */
const enemy = (name, a, b, cell, scaleA, scaleB, fps, extra = {}, extraB = {}) => {
  const base = { cell, anchor: 'feet', groundY: cell[1] - 6, minArea: 8000, ...extra };
  const out = k => 'characters/enemies/' + name + '_' + k;
  return [
    { key: name + '_idle', src: a, out: out('idle'), pick: [2, 3, 4, 5], scale: scaleA, meta: { fps: 6, loop: true }, ...base },
    { key: name + '_shelter', src: a, out: out('shelter'), pick: [6, 7, 8, 9], scale: scaleA, meta: { fps: 8, loop: false }, ...base },
    { key: name + '_move', src: b, out: out('move'), scale: scaleB, meta: { fps, loop: true }, ...base, ...extraB },
  ];
};

IMAGES.push(
  // Grottes : bande de sol à liseré turquoise, bloc veiné, extrémités arrondies de la bande.
  { key: 'cv_ground_top', src: W2T, crop: { left: 142, top: 296, width: 440, height: 196 }, alphaFloor: 70, fadeBottom: 0.2, tileX: 0.18, height: 120, out: w2 + 'ground_top' },
  // Dessous des blocs suspendus : le bas bosselé de la bande de sol, à la même échelle qu'elle.
  { key: 'cv_ground_under', src: W2T, crop: { left: 142, top: 420, width: 440, height: 72 }, alphaFloor: 70, tileX: 0.18, height: 44, out: w2 + 'ground_under' },
  { key: 'cv_ground_fill', src: W2T, crop: { left: 733, top: 219, width: 285, height: 270 }, tileX: 0.2, tileY: 0.2, height: 192, out: w2 + 'ground_fill' },
  { key: 'cv_ground_cap_l', src: W2T, crop: { left: 30, top: 296, width: 112, height: 196 }, alphaFloor: 70, height: 120, out: w2 + 'ground_cap_l' },
  { key: 'cv_ground_cap_r', src: W2T, crop: { left: 546, top: 296, width: 114, height: 196 }, alphaFloor: 70, height: 120, out: w2 + 'ground_cap_r' },
  // Plateforme fine : la grande plateforme de roche, coupée en trois (bords à cristaux, milieu répété).
  { key: 'cv_plank_mid', src: W2P, crop: { left: 650, top: 221, width: 180, height: 117 }, alphaFloor: 70, tileX: 0.15, height: 54, out: w2 + 'plank_mid' },
  { key: 'cv_plank_l', src: W2P, crop: { left: 530, top: 221, width: 120, height: 117 }, alphaFloor: 70, height: 54, out: w2 + 'plank_l' },
  { key: 'cv_plank_r', src: W2P, crop: { left: 830, top: 221, width: 92, height: 117 }, alphaFloor: 70, height: 54, out: w2 + 'plank_r' },
  { key: 'cv_water_top', src: W2E, crop: { left: 1630, top: 556, width: 520, height: 56 }, fadeBottom: 0.27, tileX: 0.15, height: 44, out: w2 + 'water_top' },
  { key: 'cv_water_body', src: W2E, crop: { left: 1630, top: 596, width: 520, height: 52 }, tileX: 0.15, tileY: 0.2, height: 96, out: w2 + 'water_body' },
  { key: 'cv_bg_sky', src: OB + 'W02-13_couche1-sky_v2.png', tileX: 0.15, height: 1080, jpg: true, out: w2 + 'bg_sky' },
  { key: 'cv_bg_far', src: OB + 'W02-13_couche2-far_v2.png', tileX: 0.12, height: 1080, out: w2 + 'bg_far' },
  { key: 'cv_bg_midfar', src: OB + 'W02-13_couche3-mid-far_v2.png', tileX: 0.12, height: 1080, out: w2 + 'bg_midfar' },
  { key: 'cv_portal_frame', src: OB + 'W02-12_portail-cristallin_cadre_v2.png', height: 360, out: w2 + 'portal_frame' },
  // Village : plancher sur poutres, mur de pierre, planches fines sur consoles.
  { key: 'vg_ground_top', src: W3T, crop: { left: 420, top: 68, width: 320, height: 104 }, fadeBottom: 0.2, tileX: 0.08, height: 96, out: w3 + 'ground_top' },
  { key: 'vg_ground_fill', src: W3T, crop: { left: 855, top: 170, width: 160, height: 125 }, tileX: 0.2, tileY: 0.2, height: 150, out: w3 + 'ground_fill' },
  // Embouts de passerelle : bout de planche arrondi, poteau et jambe de force. Même échelle que la bande (96 / 104).
  { key: 'vg_ground_cap_l', src: W3T, crop: { left: 22, top: 58, width: 344, height: 266 }, alphaFloor: 70, height: 246, out: w3 + 'ground_cap_l' },
  { key: 'vg_ground_cap_r', src: W3T, crop: { left: 1834, top: 58, width: 312, height: 266 }, alphaFloor: 70, height: 246, out: w3 + 'ground_cap_r' },
  // Dessous de passerelle : la poutre horizontale de la pièce à arches, répétée sous la pierre.
  { key: 'vg_ground_under', src: W3T, crop: { left: 440, top: 139, width: 275, height: 28 }, tileX: 0.1, height: 32, out: w3 + 'ground_under' },
  { key: 'vg_plank_mid', src: W3T, crop: { left: 1050, top: 528, width: 314, height: 120 }, alphaFloor: 70, tileX: 0.1, height: 54, out: w3 + 'plank_mid' },
  { key: 'vg_bg_sky', src: OB + 'W03-13_couche1-sky_v2.png', tileX: 0.15, height: 1080, jpg: true, out: w3 + 'bg_sky' },
  { key: 'vg_bg_far', src: OB + 'W03-13_couche2-far_v2.png', tileX: 0.12, height: 1080, out: w3 + 'bg_far' },
  { key: 'vg_bg_midfar', src: OB + 'W03-13_couche3-mid-far_v2.png', tileX: 0.012, height: 1080, out: w3 + 'bg_midfar' },
  { key: 'vg_bg_midnear', src: OB + 'W03-13_couche4-mid-near_v2.png', tileX: 0.012, height: 1080, out: w3 + 'bg_midnear' },
  // Cartes provisoires des mondes 2 et 3 (la vraie carte C06 de ces mondes n'existe pas encore) : leurs fonds d'arène.
  // Cartes C07 (grottes) et C08 (village), triées le 8 déc. 2026. C08 ne dessine que huit emplacements : deux pastilles sont posées sur le sentier.
  { key: 'map_w02', src: OB + 'C07_carte-grottes_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w02' },
  { key: 'map_w03', src: OB + 'C08_carte-village_16x9_v3.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w03' },
  // Cartes des mondes 4 à 6 (C09 à C11), triées le 8 déc. 2026 (§ 12.13) : en place avant leurs niveaux.
  { key: 'map_w04', src: OB + 'C09_carte-iles-nuages_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w04' },
  { key: 'map_w05', src: OB + 'C10_carte-marais-lunaire_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w05' },
  { key: 'map_w06', src: OB + 'C11_carte-dunes-chantantes_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w06' },
  // Cartes des mondes 7 à 10 (C13 à C16), triées le 9 déc. 2026 : mêmes positions imposées que C09 à C11.
  { key: 'map_w07', src: OB + 'C13_carte-cimes-givre_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w07' },
  { key: 'map_w08', src: OB + 'C14_carte-lagune-coraux_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w08' },
  { key: 'map_w09', src: OB + 'C15_carte-forges-endormies_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w09' },
  { key: 'map_w10', src: OB + 'C16_carte-sanctuaire-lanternes_16x9_v2.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_w10' },
  { key: 'vg_portal_frame', src: OB + 'W03-12_portail-bois_cadre_v2.png', height: 360, out: w3 + 'portal_frame' },
);

SHEETS.push(
  // Grottes : décors, dangers (pointes framboise), éboulis, bloc fissuré, avant-plan, colonnes du fond.
  { key: 'cv_geode', src: W2D, out: w2 + 'geode', cell: [300, 208], padX: 10, pick: [0, 1, 2, 3], anchor: 'feet', groundY: 204, minArea: 8000, meta: {} },
  { key: 'cv_crystal', src: W2D, out: w2 + 'crystal', cell: [128, 112], pick: [4, 5, 6, 7, 8, 9, 10, 11], anchor: 'feet', groundY: 108, minArea: 8000, meta: {} },
  { key: 'cv_spike_down', src: W2D, out: w2 + 'spike_down', cell: [184, 184], pick: [12, 13, 14], anchor: 'top', topY: 4, minArea: 8000, meta: {} },
  { key: 'cv_spike_up', src: W2D, out: w2 + 'spike_up', cell: [176, 184], pick: [15, 16, 17], anchor: 'feet', groundY: 180, minArea: 8000, meta: {} },
  { key: 'cv_rock', src: W2E, out: w2 + 'rock', cell: [240, 144], pick: [2, 3, 4, 5, 6, 7, 8], anchor: 'feet', groundY: 140, minArea: 600, scale: 0.5, meta: {} },
  { key: 'cv_breakable', src: W2E, out: w2 + 'breakable', cell: [192, 192], pick: [1, 0], anchor: 'center', minArea: 20000, meta: {} },
  { key: 'cv_fg', src: OB + 'W02-14_avant-plan_5_v2.png', out: w2 + 'fg', cell: [380, 260], pick: [0, 1, 2, 3], anchor: 'feet', groundY: 256, minArea: 8000, meta: {} },
  // Résonance (W02-03) : prisme O10, éteint puis s'allumant en six images ; pont de cristal et dalle de quartz qu'il fait apparaître.
  { key: 'prism', src: OB + 'O10_prisme-resonant_6_v2.png', out: w2 + 'prism', cell: [160, 260], anchor: 'feet', groundY: 256, minArea: 20000, meta: {} },
  // Plateformes mobiles des grottes : petite, moyenne et grande plateformes de roche (W02-02), le dessus en haut de la cellule.
  { key: 'cv_isle', src: W2P, out: w2 + 'isle', cell: [400, 130], pick: [0, 1, 2], anchor: 'top', topY: 4, minArea: 8000, scale: 0.9, meta: {} },
  { key: 'cv_bridge', src: W2P, out: w2 + 'bridge', cell: [300, 120], padX: 4, pick: [3, 5], anchor: 'top', topY: 4, minArea: 8000, scale: 1, meta: {} },
  { key: 'cv_pillar', src: OB + 'W02-13_couche4-mid-near_piliers_3_v2.png', out: w2 + 'pillar', cell: [280, 460], padX: 16, anchor: 'feet', groundY: 456, minArea: 8000, meta: {} },
  // Éclatillon (EN05) : les deux planches n'ont pas la même taille, d'où les échelles imposées.
  { key: 'eclat_idle', src: EN05A, out: 'characters/enemies/eclat_idle', cell: [200, 176], pick: [2, 3, 4, 5], anchor: 'feet', groundY: 170, minArea: 8000, scale: 0.62, meta: { fps: 6, loop: true } },
  { key: 'eclat_shelter', src: EN05A, out: 'characters/enemies/eclat_shelter', cell: [200, 176], pick: [6, 7, 8, 9], anchor: 'feet', groundY: 170, minArea: 8000, scale: 0.62, meta: { fps: 8, loop: false } },
  { key: 'eclat_hop', src: EN05B, out: 'characters/enemies/eclat_hop', cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, scale: 0.394, meta: { fps: 10, loop: false } },
  // Ennemis des grottes, tri du 9 décembre (guide § 12.14). Planche A : 0 face, 1 profil, 2–5 attente, 6–9 abri. La planche B
  // (déplacement) est dessinée plus grande que la A : chaque échelle ramène la créature à la même taille.
  // Crabe-géode (EN06) : marche de côté, 6 images.
  ...enemy('crab', EN06A, EN06B, [240, 200], 0.6, 0.47, 8),
  // Luciole d'ombre (EN07) : vol, 6 images. Le fin halo clair de la planche B est coupé (alphaFloor) ; le bas du corps,
  // qui ne bouge pas, sert de repère pour que les ailes battent sans déplacer la créature.
  ...enemy('shade', EN07A, EN07B, [240, 210], 0.6, 0.45, 10, { alignX: 'feet' }, { alphaFloor: 200 }),
  // Toupie de quartz (EN08) : rotation, 8 images ; la pointe reste au même endroit.
  ...enemy('top', EN08A, EN08B, [200, 220], 0.6, 0.5, 14, { alignX: 'feet' }),
  // Ennemis du chapitre 2 des grottes (guide § 12.14), découpés avec W02-11 à W02-20.
  // Limace-cristal (EN43) : reptation, 6 images (le corps s'étire puis se ramasse).
  ...enemy('slug', EN43A, EN43B, [220, 180], 0.6, 0.42, 8),
  // Taupe de géode (EN44). `mole_move` : 0 elle gratte, 1 s'enfonce, 2 seuls ses cristaux dépassent, 3 la tête ressort,
  // 4 le buste, 5 debout. Le monticule de terre brune de la planche est reteinté en violet : le sol des grottes est
  // en roche violette (ni la taupe, ni son museau crème, ni ses cristaux ne sont dans cette plage de teinte).
  ...enemy('mole', EN44A, EN44B, [264, 190], 0.58, 0.52, 8, {}, { recolor: [{ hue: [0, 40], sat: [0.27, 1], val: [0, 0.66], to: 262 }] }),
  // Crabe-géode royal (MG04) : attente 4, avertissement 4, frappe 6 (dessinée plus petite, d'où son échelle), apaisement 4.
  royal('mg04_idle', [0, 1, 2, 3], 1, 5),
  royal('mg04_warn', [4, 5, 6, 7], 1, 6, -2),
  royal('mg04_strike', [8, 9, 10, 11, 12, 13], 1.152, 9, 10),
  royal('mg04_appease', [14, 15, 16, 17], 1, 4, -1),
  // Stalactite qui tombe (P09) : 0 accrochée à son morceau de plafond, 1 qui penche (tremblement), 2 la pointe seule.
  // `stal_stub` : le morceau de plafond sans sa pointe (teinte framboise effacée), qui reste quand elle est tombée.
  { key: 'stal', src: P0910, out: w2 + 'stal', crop: { left: 0, top: 40, width: 760, height: 400 }, cell: [168, 200], anchor: 'top', topY: 4, minArea: 8000, scale: 0.6, meta: {} },
  { key: 'stal_stub', src: P0910, out: w2 + 'stal_stub', crop: { left: 0, top: 40, width: 285, height: 400 }, eraseHue: [278, 350], cell: [168, 200], anchor: 'top', topY: 4, minArea: 4000, scale: 0.6, meta: {} },
  // Éclats de la stalactite au sol : 4 images.
  { key: 'stal_impact', src: P0910, out: w2 + 'stal_impact', crop: { left: 730, top: 230, width: 1024, height: 220 }, grid: [4, 1], owner: [[769, 173, 2]], cell: [168, 96], anchor: 'feet', groundY: 92, minArea: 60, scale: 0.6, meta: { fps: 12, loop: false } },
  // Cristal-pilon (P10) : le cristal élancé du milieu, 0 au repos, 1 illuminé avant de tomber. Son turquoise passe au
  // framboise : dans le jeu le turquoise est un décor, et tout ce qui blesse est rouge-violet (guide, couleurs réservées).
  { key: 'cv_crusher', src: P0910, out: w2 + 'crusher', crop: { left: 600, top: 480, width: 580, height: 407 }, recolor: [{ hue: [150, 205], to: 322 }], cell: [200, 272], anchor: 'feet', groundY: 268, minArea: 8000, scale: 1, meta: {} },
  // Résonance cristalline (FX03) et lien des sentiers (FX04) : six images chacun, grille gardée.
  { key: 'fx_reson', src: FX0304, out: 'shared/fx/reson', crop: { left: 0, top: 0, width: 2172, height: 362 }, grid: [6, 1], anchor: 'grid', cell: [256, 256], minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } },
  { key: 'fx_link', src: FX0304, out: 'shared/fx/link', crop: { left: 0, top: 440, width: 2172, height: 200 }, grid: [6, 1], anchor: 'grid', cell: [362, 200], minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } },
  // Village : maisons, objets d'atelier, ornements suspendus, passerelles de corde, avant-plan.
  { key: 'vg_house', src: W3H, out: w3 + 'house', cell: [300, 388], pick: [0, 1, 2, 3, 4], anchor: 'feet', groundY: 384, minArea: 3000, meta: {} },
  { key: 'vg_item', src: W3H, out: w3 + 'item', cell: [240, 184], pick: [5, 6, 9, 10, 11, 12, 13], anchor: 'feet', groundY: 180, minArea: 3000, meta: {} },
  { key: 'vg_ornament', src: W3H, out: w3 + 'ornament', cell: [244, 236], pick: [14, 15, 16, 17, 18, 19, 20, 21], anchor: 'top', topY: 4, minArea: 3000, meta: {} },
  { key: 'vg_bridge', src: W3T, out: w3 + 'bridge', cell: [345, 256], padX: 20, pick: [6, 7, 8, 10], anchor: 'feet', groundY: 252, minArea: 3000, meta: {} },
  { key: 'vg_fg', src: OB + 'W03-14_avant-plan_5_v2.png', out: w3 + 'fg', cell: [480, 264], anchor: 'top', topY: 4, minArea: 8000, meta: {} },
  // Mécanismes du village (W03-06 à 11) : poulies et roues dentées (4 images de rotation), pont en trois états,
  // corde (haut, milieu répétable, bout), échelle (haut, deux milieux), plateforme suspendue, contrepoids, nacelle, moufle.
  { key: 'vg_pulley', src: W3M, out: w3 + 'pulley', cell: [232, 240], pick: [0, 1, 2, 3], anchor: 'top', topY: 4, minArea: 3000, scale: 1, meta: {} },
  { key: 'vg_gear', src: W3M, out: w3 + 'gear', cell: [232, 240], pick: [4, 5, 6, 7], anchor: 'top', topY: 4, minArea: 3000, scale: 1, meta: {} },
  { key: 'vg_rbridge', src: W3M, out: w3 + 'rbridge', crop: { left: 30, top: 245, width: 1722, height: 204 }, grid: [3, 1], anchor: 'grid', cell: [574, 204], minArea: 3000, meta: {} },
  { key: 'vg_rope', src: W3M, out: w3 + 'rope', cell: [150, 212], pick: [12, 13, 14], anchor: 'top', topY: 4, minArea: 3000, scale: 1, meta: {} },
  { key: 'vg_ladder', src: W3M, out: w3 + 'ladder', cell: [212, 204], pick: [15, 16, 17], anchor: 'top', topY: 4, minArea: 3000, scale: 1, meta: {} },
  { key: 'vg_mech', src: W3M, out: w3 + 'mech', cell: [320, 232], pick: [18, 21, 22, 23], anchor: 'top', topY: 4, minArea: 3000, scale: 1, meta: {} },
);

// Objets propres aux grottes et au village, qui remplacent ceux de la forêt (0.44.0) : bloc du passage secret (W02-18,
// W03-18 : 0 normal, 1 indice, 2 ouvert), bloc cassable du village (W03-18 : 0 intact, 1 fissuré, 2 éboulé, 3–5 pierres,
// 6–8 planches ; voile blanchâtre retiré par le seuil d'opacité), plateformes lumineuses de quartz (W02-07, sur fond noir :
// ligne 1, six images d'allumage ; ligne 2, quatre d'extinction, espacées autrement et dessinées 8 % plus grandes, d'où une
// échelle imposée par ligne : la dalle fait la largeur de celle de la forêt, son dessus tombe à y = 37 de la case).
const W2Q = OB + 'W02-07_plateformes-lumineuses-quartz_10_v2_fond-noir.png';
const QUARTZ = { grid: [6, 1], cellCut: true, feather: 10, blackKey: { gain: 4, floor: 8 }, anchor: 'grid', scale: 1.05, cell: [300, 120], minArea: 6, alphaMin: 12 };
SHEETS.push(
  { key: 'cv_secret', src: OB + 'W02-18_bloc-secret-grottes_3_v2.png', out: w2 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, meta: {} },
  { key: 'vg_secret', src: OB + 'W03-18_bloc-secret-village_3_v2.png', out: w3 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, meta: {} },
  { key: 'vg_breakable', src: OB + 'W03-18_bloc-cassable-village_9_v2_voile-a-couper.png', out: w3 + 'breakable', alphaFloor: 110, cell: [192, 192], anchor: 'center', minArea: 2000, meta: {} },
  { key: 'cv_lumi_on', src: W2Q, out: w2 + 'lumi_on', crop: { left: 14, top: 225, width: 1750, height: 110 }, ...QUARTZ, blackKey: { ...QUARTZ.blackKey, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, meta: { fps: 12, loop: false } },
  { key: 'cv_lumi_off', src: W2Q, out: w2 + 'lumi_off', crop: { left: 146, top: 549, width: 1485, height: 110 }, ...QUARTZ, grid: [4, 1], scale: 0.973, blackKey: { ...QUARTZ.blackKey, glow: { ref: 2, frames: [0, 1, 2], level: 60, gain: 1.4 } }, meta: { fps: 10, loop: false } },
  // Voile du portail (FX30, sur fond noir) : 0–3 ouverture, 4–11 boucle. Dessiné blanc doré, passé en blanc à la découpe :
  // le jeu le teinte selon le monde.
  // Les images ne sont pas espacées de 362 px comme la planche le laisse croire, mais de 343 × 353 : recadrage pour que
  // chaque voile tombe au même endroit de sa case (sinon il tremble d'une image à l'autre).
  { key: 'fx_veil', src: OB + 'FX30_voile-portail_12_v2_fond-noir.png', out: 'shared/fx/veil', crop: { left: 37, top: 7, width: 1372, height: 1059 }, grid: [4, 3], cellCut: true, feather: 6, blackKey: { gain: 1.6, floor: 6 }, desaturate: 1, anchor: 'grid', cell: [256, 256], minArea: 6, alphaMin: 12, meta: { fps: 10, loop: true } },
);

// Chapitre 2 de la forêt (W01-11 à W01-20, guide § 12.17 et § 12.18). Planche A : 0 face, 1 profil, 2–5 attente, 6–9 abri.
// Hérisson-bogues (EN41) : la planche B est la mise en boule, 6 images (0 debout, 1 tête rentrée, 2 en boule, 3–4 boule
// tournée, 5 de nouveau debout) ; la roulade se fait en tournant la boule dans le jeu. Dessinée 7 % plus grande que la A.
const EN41A = EN + 'EN41_herisson-bogues_A_face-profil-attente-abri_10_v2.png', EN41B = EN + 'EN41_herisson-bogues_B_boule-roulade_6_v2.png';
// Corbeau-brindilles (EN42) : la planche B est le vol, 6 images (0–1 ailes levées, 2 à plat, 3 piqué, 4–5 remontée) ;
// chaque image est centrée sur sa boîte (le piqué est dessiné 60 px plus bas), la trajectoire vient du jeu.
const EN42A = EN + 'EN42_corbeau-brindilles_A_face-profil-attente-abri_10_v2.png', EN42B = EN + 'EN42_corbeau-brindilles_B_vol-pique_6_v2.png';
/** Roncemère (MG01) : mini-gardien de W01-20, lot `mini1`. La roulade (E) est dessinée 1,85 fois plus petite. */
const ronce = (key, file, scale, fps, loop = false) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [300, 290], anchor: 'feet', groundY: 284,
  minArea: 20000, scale, pack: 'mini1', meta: { fps, loop },
});
SHEETS.push(
  { key: 'hog_idle', src: EN41A, out: 'characters/enemies/hog_idle', pick: [2, 3, 4, 5], cell: [220, 180], anchor: 'feet', groundY: 174, minArea: 8000, scale: 0.6, meta: { fps: 6, loop: true } },
  { key: 'hog_shelter', src: EN41A, out: 'characters/enemies/hog_shelter', pick: [6, 7, 8, 9], cell: [220, 180], anchor: 'feet', groundY: 174, minArea: 8000, scale: 0.6, meta: { fps: 8, loop: false } },
  { key: 'hog_ball', src: EN41B, out: 'characters/enemies/hog_ball', cell: [220, 180], anchor: 'feet', groundY: 174, minArea: 8000, scale: 0.56, meta: { fps: 10, loop: false } },
  { key: 'crow_idle', src: EN42A, out: 'characters/enemies/crow_idle', pick: [2, 3, 4, 5], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, scale: 0.6, meta: { fps: 6, loop: true } },
  { key: 'crow_shelter', src: EN42A, out: 'characters/enemies/crow_shelter', pick: [6, 7, 8, 9], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, scale: 0.6, meta: { fps: 8, loop: false } },
  { key: 'crow_fly', src: EN42B, out: 'characters/enemies/crow_fly', cell: [230, 190], anchor: 'center', minArea: 8000, scale: 0.6, meta: { fps: 10, loop: true } },
  // L'attente est dessinée plus jaune que les trois autres planches (feuilles vers 55° au lieu de 70°, épines mauve pâle au
  // lieu de magenta) : ses teintes sont remises au vert et au magenta des autres, pour qu'elle ne change pas de couleur en
  // passant de l'attente à l'avertissement. Baies, œil et cœurs des fleurs (plus clairs) ne sont pas touchés.
  { ...ronce('mg01_idle', 'MG01-B_roncemere_attente_4_v2.png', 0.53, 5, true), recolor: [
    { hue: [38, 68], sat: [0.3, 1], val: [0, 0.85], shift: 15, satMul: 0.97 },
    { hue: [322, 10], sat: [0.2, 1], val: [0, 1], shift: -10, satMul: 1.6, valMul: 0.92 },
  ] },
  ronce('mg01_warn', 'MG01-D_roncemere_avertissement_4_v2.png', 0.5, 6),
  ronce('mg01_roll', 'MG01-E_roncemere_roulade_8_v2_plus-petite.png', 0.925, 14, true),
  ronce('mg01_appease', 'MG01-I_roncemere_apaisement_4_v2.png', 0.5, 4),
);
IMAGES.push(
  { key: 'mg01_portrait', src: EN + 'MG01-J_roncemere_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/mg01_portrait' },
);

// Chapitre 2 du village perché (W03-11 à W03-20, guide § 12.19). Planche A : 0 face, 1 profil, 2–5 attente, 6–9 abri.
// Écureuil à ressort (EN45) : la planche B est un bond, 6 images (0 ramassé, 1 détente, 2–3 en l'air, 4 retombée,
// 5 posé) ; dessinées à la hauteur de leur arc, elles sont posées sur leurs pieds : la hauteur du bond vient du jeu.
const EN45A = EN + 'EN45_ecureuil-ressort_A_face-profil-attente-abri_10_v2.png', EN45B = EN + 'EN45_ecureuil-ressort_B_bonds_6_v2.png';
// Araignée de laiton (EN46) : la planche B est la descente au bout de son fil (0 en haut, 1–3 elle descend, 4–5 elle
// remonte). Le fil peint est effacé (le jeu le dessine, de la longueur voulue) ; chaque image est calée sur le haut du
// dôme, où le fil s'attache. Dôme et yeux violets, la couleur des dangers : passés au vert d'eau.
const EN46A = EN + 'EN46_araignee-laiton_A_face-profil-attente-abri_10_v2_violet-a-reteinter.png';
const EN46B = EN + 'EN46_araignee-laiton_B_descente-remontee_6_v2_violet-a-reteinter.png';
const SPIDER_GLASS = [{ hue: [262, 342], sat: [0.15, 1], shift: -125, satMul: 0.75 }];
/** Grand Poupon-poulie (MG07) : mini-gardien de W03-20, lot `mini3`. Il pend à ses deux poulies : chaque image est calée
 *  sur elles (`alignX: 'top'`). La planche d'action (E) est dessinée 6 % plus petite que l'attente. */
const poupon = (key, file, scale, fps, loop = false, extra = {}) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [300, 372], anchor: 'top', topY: 4, alignX: 'top',
  minArea: 20000, scale, pack: 'mini3', meta: { fps, loop }, ...extra,
});
SHEETS.push(
  ...enemy('squirrel', EN45A, EN45B, [230, 190], 0.58, 0.58, 12, {}, { grid: [6, 1], meta: { fps: 12, loop: false } }),
  { key: 'spider_idle', src: EN46A, out: 'characters/enemies/spider_idle', pick: [2, 3, 4, 5], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, scale: 0.55, recolor: SPIDER_GLASS, meta: { fps: 6, loop: true } },
  { key: 'spider_shelter', src: EN46A, out: 'characters/enemies/spider_shelter', pick: [6, 7, 8, 9], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, scale: 0.55, recolor: SPIDER_GLASS, meta: { fps: 8, loop: false } },
  { key: 'spider_hang', src: EN46B, out: 'characters/enemies/spider_hang', grid: [6, 1], cell: [230, 200], anchor: 'top', topY: 4, minArea: 8000, scale: 0.66, recolor: SPIDER_GLASS,
    erase: [[51, 0, 332, 114], [412, 0, 692, 188], [773, 0, 1058, 291], [1135, 0, 1427, 412], [1487, 0, 1783, 264], [1854, 0, 2138, 122]], meta: { fps: 10, loop: false } },
  poupon('mg07_idle', 'MG07-B_grand-poupon-poulie_attente_4_v2.png', 0.5, 5, true),
  poupon('mg07_warn', 'MG07-D_grand-poupon-poulie_avertissement_4_v2.png', 0.5, 6),
  poupon('mg07_swing', 'MG07-E_grand-poupon-poulie_balance-lance-bras_6_v2.png', 0.53, 10),
  poupon('mg07_appease', 'MG07-I_grand-poupon-poulie_apaisement_4_v2.png', 0.493, 4),
);
IMAGES.push(
  { key: 'mg07_portrait', src: EN + 'MG07-J_grand-poupon-poulie_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/mg07_portrait' },
);

// Chapitre 1 du village perché (W03-01 à W03-09, guide § 12.16 et § 12.19). Planche A : 0 face, 1 profil, 2–5 attente,
// 6–9 abri. Les voiles presque transparents (opacité < 40) qui entourent les sprites sont effacés (`alphaFloor`).
const EN09A = EN + 'EN09_poupon-poulie_A_face-profil-attente-abri_10_v2.png';
const EN09B = EN + 'EN09_poupon-poulie_B_balancement_6_v2_images-5-6-a-intervertir.png';
/** Poupon-poulie (EN09) : pendu à sa poulie, chaque image calée sur elle (`alignX: 'top'`). Planche B (balancement) :
 *  dessinée 1,45 fois plus grande que la A, et ses images 5 et 6 se jouent dans l'ordre inverse. */
const pp = (key, src, pick, scale, fps, loop) => ({
  key, src, out: 'characters/enemies/' + key, pick, cell: [260, 270], anchor: 'top', topY: 4, alignX: 'top',
  minArea: 8000, alphaFloor: 40, scale, meta: { fps, loop },
});
const EN10A = EN + 'EN10_scarabee-cuivre_A_face-profil-attente-abri_10_v2_voile-a-couper.png', EN10B = EN + 'EN10_scarabee-cuivre_B_marche-rapide_6_v2.png';
const EN11A = EN + 'EN11_oiseau-papier_A_face-profil-attente-abri_10_v2_voile-a-couper.png', EN11B = EN + 'EN11_oiseau-papier_B_vol_6_v2.png';
const EN12A = EN + 'EN12_ballotin-vent_A_face-profil-attente-abri_10_v2.png', EN12B = EN + 'EN12_ballotin-vent_B_gonfle-souffle_6_v2.png';
const VEIL = { alphaFloor: 40 };
SHEETS.push(
  pp('poupon_idle', EN09A, [2, 3, 4, 5], 0.85, 5, true),
  pp('poupon_shelter', EN09A, [6, 7, 8, 9], 0.85, 7, false),
  pp('poupon_swing', EN09B, [0, 1, 2, 3, 5, 4], 0.85 / 1.45, 8, true),
  // Scarabée de cuivre (EN10) : sa marche (B) est dessinée un peu plus petite que l'attente (aire 0,82).
  ...enemy('beetle', EN10A, EN10B, [200, 150], 0.5, 0.55, 14, VEIL, VEIL),
  // Oiseau de papier (EN11) : vol (B) dessiné plus petit que la planche A (aire 0,65).
  ...enemy('paperbird', EN11A, EN11B, [200, 170], 0.46, 0.57, 12, VEIL, VEIL),
  // Ballotin de vent (EN12) : planche B, il se gonfle (0–2), souffle (3–4), revient (5).
  ...enemy('windbag', EN12A, EN12B, [200, 190], 0.54, 0.565, 8, VEIL, { ...VEIL, meta: { fps: 8, loop: false } }),
);
// Pièges du village (P11 + P12 + P13) : caisse du chariot et une roue (le jeu fait tourner la roue, ses quatre images
// sont identiques), dalle basculante (dessinée penchée de 10° ; le jeu la tourne autour de son disque de bronze, le pivot
// seul est posé dessus) et grande roue dentée. Aucun rail n'est dessiné : le jeu les trace.
const P1X = OB + 'P11-P12-P13_chariot-dalle-basculante-roue-dentee_12_v2_voile-a-couper.png';
IMAGES.push(
  { key: 'vg_cart', src: P1X, crop: { left: 463, top: 64, width: 356, height: 195 }, alphaFloor: 40, height: 98, out: w3 + 'cart' },
  { key: 'vg_cart_wheel', src: P1X, crop: { left: 845, top: 79, width: 185, height: 185 }, alphaFloor: 40, height: 46, out: w3 + 'cart_wheel' },
  { key: 'vg_tilt', src: P1X, crop: { left: 309, top: 310, width: 636, height: 246 }, alphaFloor: 40, height: 123, out: w3 + 'tilt' },
  { key: 'vg_tilt_pivot', src: P1X, crop: { left: 1072, top: 396, width: 200, height: 154 }, alphaFloor: 40, height: 77, out: w3 + 'tilt_pivot' },
  { key: 'vg_bigwheel', src: P1X, crop: { left: 140, top: 590, width: 308, height: 304 }, alphaFloor: 40, height: 152, out: w3 + 'bigwheel' },
);

// Météo des chapitres 2 (FX36 forêt, FX37 grottes, FX38 village) : 6 particules par ligne, une sorte par ligne.
// Forêt : feuilles mortes, gouttes, graines duveteuses, brindilles ; grottes : gouttes du plafond, poussière de cristal,
// éclats qui tombent (la 4e ligne, brume, n'est pas prise) ; village : pétales, feuilles, copeaux, gouttes.
const wx = (key, src, extra) => ({ key, src: OB + src, out: 'shared/fx/' + key, grid: [6, 4], cellCut: true, anchor: 'center', cell: [72, 72], minArea: 150, alphaMin: 40, meta: {}, ...extra });
SHEETS.push(
  wx('wx_forest', 'FX36_meteo-foret_24_v2_fond-noir.png', { blackKey: { gain: 4, floor: 14 } }),
  wx('wx_caves', 'FX37_meteo-grottes_24_v2_transparent.png', { crop: { left: 0, top: 0, width: 1536, height: 768 }, grid: [6, 3] }),
  wx('wx_village', 'FX38_meteo-village_24_v2_fond-noir.png', { blackKey: { gain: 4, floor: 14 } }),
);

// Mur cassable de la forêt (P14, ligne 1) : intact, fissuré, six débris. Le jeu le met là où un bloc cassable barre un
// passage ; l'ancien bloc de terre TL06 reste pour les blocs pris dans la terre.
SHEETS.push({ key: 'wall_break', src: OB + 'P14-P15_mur-cassable-trappe_9_v2_terre-sous-trappe-images-2-3.png', out: 'worlds/w01/wall_break', crop: { left: 0, top: 0, width: 1774, height: 440 }, cell: [192, 192], anchor: 'center', minArea: 3000, alphaFloor: 40, meta: {} });

// ───────────────────────── Gardiens de passage (mini-gardiens des chapitres 3 à 5 mis en réserve) ─────────────────────────
// Six mini-gardiens validés (guide § 12.14, § 12.15, § 12.18, § 12.19) repris comme gardiens de passage dans les niveaux.
// Lots : `pass1` forêt (MG02, MG03), `pass2` grottes (MG05, MG06), `pass3` village (MG08, MG09) ; portraits dans `dom`.
// Clés : `_idle` attente, `_warn` avertissement, `_act` l'attaque (piqué, charge, bond), `_appease` apaisement.
// Même ordre de grandeur que MG01 / MG04 / MG07 (240 à 280 px de haut dans la texture). Les voiles presque transparents
// (opacité < 40) sont effacés. Toutes regardent vers la droite, sauf le cerf-volant (de face).
const guard = (pack, base, cell, groundY) => (key, file, scale, fps, loop = false, extra = {}) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell, anchor: 'feet', alignX: 'feet', groundY,
  minArea: 20000, alphaFloor: 40, scale: base * scale, pack, meta: { fps, loop }, ...extra,
});
// Hulotte des averses (MG02) : posée sur ses pattes, calée sur elles. L'ébroue-envol-piqué (E) est dessiné plus petit et
// plus trapu : agrandi 1,6 fois (sa tête 1,4 fois plus petite, sa silhouette 1,85 fois), pour garder sa taille sans grosse tête.
const owl = guard('pass1', 0.42, [300, 300], 294);
// Phalène des fougères (MG03) : posée sur ses pattes. Battement-piqué (E) dessiné 1,4 fois plus petit.
const moth = guard('pass1', 0.42, [300, 280], 274);
// Chauve-souris de quartz (MG05) : une seule planche, lignes de 4, 4, 6 et 4 images, toutes à la même taille.
const MG05 = EN + 'MG05-B-D-E-I_chauve-souris-quartz_attente-avertissement-pique-apaisement_18_v2.png';
const bat = (key, pick, fps, loop = false) => ({
  key, src: MG05, out: 'characters/guardians/' + key, pick, cell: [300, 256], anchor: 'feet', alignX: 'feet', dx: 10, groundY: 250,
  minArea: 20000, alphaFloor: 40, scale: 1, pack: 'pass2', meta: { fps, loop },
});
// Grande luciole d'ombre (MG06) : le fin halo clair autour des ailes et des antennes (planches D et E) est coupé
// (opacité < 128 ; les ailes sont opaques), sur les quatre planches pour que leurs bords se ressemblent. Charge (E)
// dessinée plus petite. Calée sur le bas de sa jupe de plumes.
const lucy = guard('pass2', 0.5, [300, 270], 264);
// Cerf-volant d'orage (MG08) : vu de face, calé sur le bouton du haut, où le fil s'attache (`alignX: 'top'`). Avertissement
// et apaisement (D, I) dessinés 1,45 fois plus petits, dérive-piqué (E) 1,13 fois plus grand. Bouton du haut à
// x = 230 sur 400 (`ox` 0,575), à 4 px du haut : dans le piqué, la queue part loin vers la gauche. Son feutre violet (couleur des dangers) passe au bleu d'orage :
// teintes 305–358°, et 358–10° moins saturées et plus sombres (le rouge de la bouche, plus saturé, et les joues, plus
// claires, restent). Le revers du losange, rose pâle, n'est pas touché (il aurait pris les joues avec lui).
const KITE_BLUE = [
  { hue: [305, 358], sat: [0.15, 1], val: [0, 0.85], to: 214 },
  { hue: [358, 10], sat: [0.15, 0.62], val: [0, 0.75], to: 214 },
];
const kite = (key, file, scale, fps, loop = false) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [400, 300], anchor: 'top', topY: 4, alignX: 'top', dx: 30,
  minArea: 20000, alphaFloor: 40, scale: 0.4 * scale, recolor: KITE_BLUE, pack: 'pass3', meta: { fps, loop, ox: 0.575 },
});
// Araignée tisseuse (MG09) : posée sur ses pattes. Avertissement (D) dessiné 1,31 fois plus grand, apaisement (I) 1,34 fois
// plus petit, tisse-bondit (E) 2,15 fois plus petit ; le bond est posé sur ses pattes, sa hauteur vient du jeu. Calée sur
// le dos de son abdomen (`left0`, bord gauche à 57 px dans toutes les planches) : ses pattes avant se lèvent sans la déplacer.
const weaver0 = guard('pass3', 0.52, [300, 280], 274);
const weaver = (key, file, scale, fps, loop = false, extra = {}) => weaver0(key, file, scale, fps, loop, { alignX: 'left0', ...extra });
SHEETS.push(
  owl('mg02_idle', 'MG02-B_hulotte-averses_attente_4_v2.png', 1, 5, true),
  owl('mg02_warn', 'MG02-D_hulotte-averses_avertissement_4_v2.png', 1, 6),
  owl('mg02_act', 'MG02-E_hulotte-averses_ebroue-envol-pique_6_v2_plus-petite.png', 1.6, 10),
  owl('mg02_appease', 'MG02-I_hulotte-averses_apaisement_4_v2.png', 1, 4),
  moth('mg03_idle', 'MG03-B_phalene-fougeres_attente_4_v2.png', 1, 5, true),
  moth('mg03_warn', 'MG03-D_phalene-fougeres_avertissement_4_v2.png', 1, 6),
  moth('mg03_act', 'MG03-E_phalene-fougeres_battement-pique_6_v2_plus-petite.png', 1.4, 10),
  moth('mg03_appease', 'MG03-I_phalene-fougeres_apaisement_4_v2.png', 1, 4),
  bat('mg05_idle', [0, 1, 2, 3], 6, true),
  bat('mg05_warn', [4, 5, 6, 7], 6),
  bat('mg05_act', [8, 9, 10, 11, 12, 13], 10),
  bat('mg05_appease', [14, 15, 16, 17], 4),
  lucy('mg06_idle', 'MG06-B_grande-luciole-ombre_attente_4_v2.png', 1, 8, true, { alphaFloor: 128 }),
  lucy('mg06_warn', 'MG06-D_grande-luciole-ombre_avertissement_4_v2_halo-a-couper.png', 1, 6, false, { alphaFloor: 128 }),
  lucy('mg06_act', 'MG06-E_grande-luciole-ombre_charge_6_v2_halo-a-couper_plus-petite.png', 1.55, 10, false, { alphaFloor: 128 }),
  lucy('mg06_appease', 'MG06-I_grande-luciole-ombre_apaisement_4_v2.png', 1, 4, false, { alphaFloor: 128 }),
  kite('mg08_idle', 'MG08-B_cerf-volant-orage_attente-de-face_4_v2_violet-a-reteinter.png', 1, 5, true),
  kite('mg08_warn', 'MG08-D_cerf-volant-orage_avertissement-de-face_4_v2_plus-petite_violet-a-reteinter.png', 1.45, 6),
  kite('mg08_act', 'MG08-E_cerf-volant-orage_derive-pique-de-face_4_v2_queues-qui-se-chevauchent_violet-a-reteinter.png', 1 / 1.13, 8),
  kite('mg08_appease', 'MG08-I_cerf-volant-orage_apaisement-de-face_4_v2_plus-petite_violet-a-reteinter.png', 1.45, 4),
  weaver('mg09_idle', 'MG09-B_araignee-tisseuse_attente_6_v2.png', 1, 6, true),
  weaver('mg09_warn', 'MG09-D_araignee-tisseuse_avertissement_4_v2.png', 1 / 1.31, 6, false, { dx: 6 }),
  weaver('mg09_act', 'MG09-E_araignee-tisseuse_tisse-bondit_6_v2_plus-petite.png', 2.15, 10, false, { grid: [6, 1], dx: 3 }),
  weaver('mg09_appease', 'MG09-I_araignee-tisseuse_apaisement_4_v2.png', 1.34, 4, false, { dx: 5 }),
  // Portrait du cerf-volant : reteint comme ses planches, d'où une planche d'une seule case prise en entier (les images
  // simples ne se reteignent pas). Même fichier et même lot que les autres portraits (`shared/ui/`, `dom`).
  { key: 'mg08_portrait', src: EN + 'MG08-J_cerf-volant-orage_portrait_v2_violet-a-reteinter.png', out: 'shared/ui/mg08_portrait',
    grid: [1, 1], cellCut: true, anchor: 'grid', cell: [384, 420], recolor: KITE_BLUE, pack: 'dom', meta: {} },
);
IMAGES.push(
  { key: 'mg02_portrait', src: EN + 'MG02-J_hulotte-averses_portrait_v2.png', height: 420, pack: 'dom', out: 'shared/ui/mg02_portrait' },
  { key: 'mg03_portrait', src: EN + 'MG03-J_phalene-fougeres_portrait_v2.png', height: 420, pack: 'dom', out: 'shared/ui/mg03_portrait' },
  { key: 'mg05_portrait', src: EN + 'MG05-J_chauve-souris-quartz_portrait_v2.png', height: 420, pack: 'dom', out: 'shared/ui/mg05_portrait' },
  { key: 'mg06_portrait', src: EN + 'MG06-J_grande-luciole-ombre_portrait_v2.png', height: 420, pack: 'dom', out: 'shared/ui/mg06_portrait' },
  { key: 'mg09_portrait', src: EN + 'MG09-J_araignee-tisseuse_portrait_v2.png', height: 420, pack: 'dom', out: 'shared/ui/mg09_portrait' },
);

// ── Monde 4 : îles-nuages (W04-01 à W04-09, guide § 12.21 à § 12.23). Tout est dans le lot `w04`, chargé à l'entrée des
// niveaux du monde : le démarrage du jeu n'en paie pas le poids.
const W4T = OB + 'W04-01_terrain-iles-nuages_6_v2_voile-a-couper.png';
const W4P = OB + 'W04-02-11_plateformes-architecture_12_v2.png';
const W4M = OB + 'W04-06_mecanismes_13_v2.png';
const W4X = OB + 'P16-P17-P20_panneau-vent-nuage-solide-liane-elastique_11_v2_voile-a-couper.png';
const EN13A = EN + 'EN13_meduse-nuage_A_face-profil-attente-abri_10_v2.png', EN13B = EN + 'EN13_meduse-nuage_B_flottement_6_v2_voile-a-couper.png';
const EN14A = EN + 'EN14_plumette-orage_A_face-profil-attente-abri_10_v2_attente-de-face.png', EN14B = EN + 'EN14_plumette-orage_B_gonfle-souffle_4_v2.png';
const EN15A = EN + 'EN15_poisson-volant_A_face-profil-attente-abri_10_v2.png', EN15B = EN + 'EN15_poisson-volant_B_nage_6_v2.png';
const EN16A = EN + 'EN16_tourbillon-coton_A_face-profil-attente-abri_10_v2.png', EN16B = EN + 'EN16_tourbillon-coton_B_rotation_8_v2_halos-qui-se-touchent.png';
const CLQ = OB + 'W04-07_plateformes-lumineuses-nuages_10_v2_fond-noir.png';
const CLOUDQ = { grid: [6, 1], cellCut: true, feather: 10, blackKey: { gain: 4, floor: 8 }, anchor: 'grid', scale: 1.1, cell: [300, 144], minArea: 6, alphaMin: 12 };
const w4 = 'worlds/w04/', W4 = { pack: 'w04' };
const sky = (sheet) => ({ ...sheet, pack: 'w04' });
SHEETS.push(
  // Le panda porté par un courant éveillé (PL21) : 6 images en boucle.
  panda('panda_carried', PL + 'PL21_porte-par-le-vent_6_v3_src.png', 10, true, W4),
  // Ennemis : chacun a le comportement d'un ennemi du village, découpé dans les mêmes cases pour que le jeu les pose
  // pareil. Méduse de nuage (EN13) = araignée sans fil ; plumette d'orage (EN14) = ballotin de vent ; poisson-volant
  // (EN15) = oiseau de papier ; tourbillon de coton (EN16) = crabe qui fonce par impulsions. Planche A : 0 face,
  // 1 profil, 2–5 attente, 6–9 abri.
  ...[
    { key: 'medusa_idle', src: EN13A, out: 'characters/enemies/medusa_idle', pick: [2, 3, 4, 5], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, scale: 0.5, meta: { fps: 6, loop: true } },
    { key: 'medusa_shelter', src: EN13A, out: 'characters/enemies/medusa_shelter', pick: [6, 7, 8, 9], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, scale: 0.5, meta: { fps: 8, loop: false } },
    // Flottement (B) : six images calées sur le haut de l'ombrelle, comme l'araignée sur son fil ; voile coupé.
    { key: 'medusa_hang', src: EN13B, out: 'characters/enemies/medusa_hang', cell: [230, 200], anchor: 'top', topY: 4, minArea: 8000, alphaFloor: 40, scale: 0.37, meta: {} },
    ...enemy('plume', EN14A, EN14B, [200, 190], 0.54, 0.32, 8, VEIL, { ...VEIL, meta: { fps: 8, loop: false } }),
    ...enemy('skyfish', EN15A, EN15B, [200, 170], 0.46, 0.4, 12, VEIL, VEIL),
    ...enemy('whirl', EN16A, EN16B, [240, 200], 0.55, 0.6, 14, VEIL, {
      // Les halos des huit images se touchent : cases tracées dans les colonnes vides (opacité > 120), pose resserrée.
      alphaFloor: 60, alphaMin: 100, minArea: 6,
      cells: [[22, 0, 253, 724], [295, 0, 253, 724], [566, 0, 257, 724], [837, 0, 252, 724], [1109, 0, 241, 724], [1366, 0, 250, 724], [1634, 0, 248, 724], [1907, 0, 248, 724]],
    }),
  ].map(sky),
  // Décor : grands éléments (arbre de coton, saule, moulin, girouette, rocher fleuri, colonne), petits (deux nuages, deux
  // buissons, deux herbes, cairn, manche à air, nichoir, plume), architecture (arche, colonne torsadée, pilier de moulin,
  // pont de corde, pilier brisé, tour de guet), avant-plan (branche, voile, rocher, deux nuages).
  sky({ key: 'cl_big', src: OB + 'W04-03_grands-decors_6_v2.png', out: w4 + 'big', cell: [400, 500], anchor: 'feet', groundY: 494, minArea: 8000, alphaFloor: 40, scale: 1, meta: {} }),
  sky({ key: 'cl_item', src: OB + 'W04-04_petits-decors_10_v2_a.png', out: w4 + 'item', cell: [300, 240], anchor: 'feet', groundY: 236, minArea: 8000, alphaFloor: 40, scale: 0.66, meta: {} }),
  sky({ key: 'cl_arch', src: W4P, out: w4 + 'arch', pick: [6, 7, 8, 9, 10, 11], cell: [380, 360], anchor: 'feet', groundY: 354, minArea: 8000, scale: 0.95, meta: {} }),
  sky({ key: 'cl_isle', src: W4P, out: w4 + 'isle', pick: [0, 1, 2], cell: [350, 160], anchor: 'top', topY: 4, minArea: 8000, scale: 0.8, meta: {} }),
  sky({ key: 'cl_fg', src: OB + 'W04-14_avant-plan-silhouettes_5_v2.png', out: w4 + 'fg', cell: [480, 300], anchor: 'center', minArea: 8000, scale: 0.6, meta: {} }),
  // Mécanismes (W04-06) : mât à voile (0 repliée, 1 à demi, 2 gonflée), roue à vent (4 images de rotation).
  sky({ key: 'cl_mast', src: W4M, out: w4 + 'mast', pick: [0, 1, 2], cell: [400, 320], anchor: 'feet', alignX: 'feet', groundY: 314, minArea: 8000, scale: 1, meta: {} }),
  sky({ key: 'cl_fan', src: W4M, out: w4 + 'fan', pick: [6, 7, 8, 9], cell: [240, 260], anchor: 'feet', groundY: 254, minArea: 8000, scale: 1, meta: { fps: 8, loop: true } }),
  // Pièges : panneau de vent (P16, 4 images : il frémit puis se couche dans le vent), nuage solide (P17 : 0 dense,
  // 1 troué, 2 presque parti), liane élastique entre deux poteaux (P20 : 0 tendue, 1–2 elle se creuse, 3 elle remonte).
  sky({ key: 'cl_sign', src: W4X, out: w4 + 'sign', pick: [0, 1, 2, 3], cell: [240, 170], anchor: 'feet', alignX: 'feet', dx: -60, groundY: 164, minArea: 8000, alphaFloor: 110, scale: 0.5, meta: { fps: 10, loop: true } }),
  sky({ key: 'cl_cloud', src: W4X, out: w4 + 'cloud', cells: [[30, 415, 480, 200], [530, 415, 480, 200], [1035, 415, 480, 200]], anchor: 'grid', cell: [216, 90], alphaFloor: 40, minArea: 6, meta: {} }),
  sky({ key: 'cl_spring', src: W4X, out: w4 + 'spring', cells: [[20, 735, 370, 180], [396, 735, 370, 180], [770, 735, 370, 180], [1144, 735, 370, 180]], anchor: 'grid', cell: [370, 180], scale: 1, alphaFloor: 40, minArea: 6, meta: { fps: 14, loop: false } }),
  // Courant ascendant (O23) : quatre images sur fond noir, posées dans des cases égales centrées sur chaque colonne.
  // Blocs propres aux îles-nuages (W04-18, guide § 12.25) : passage secret (0 normal, 1 joints ambre, 2 ouvert) et bloc
  // cassable (0 intact, 1 fissuré, 2 éboulé ; 3–7 débris : trois pierres, un éclat, un nuage), voile du fond coupé.
  sky({ key: 'cl_secret', src: OB + 'W04-18_bloc-secret-nuages_3_v2.png', out: w4 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, meta: {} }),
  sky({ key: 'cl_breakable', src: OB + 'W04-18_bloc-cassable-nuages_9_v2_voile-a-couper.png', out: w4 + 'breakable', alphaFloor: 60, cell: [192, 192], anchor: 'center', minArea: 400, meta: {} }),
  // Plateformes lumineuses (W04-07, fond noir) : 6 images d'allumage (pas de 271 px), 4 d'extinction dessinées 10 % plus
  // grandes (pas de 354 px), ramenées à la taille de la première ligne ; la dalle est au milieu de chaque case.
  sky({ key: 'cl_lumi_on', src: CLQ, out: w4 + 'lumi_on', crop: { left: 25, top: 232, width: 1626, height: 130 }, ...CLOUDQ, blackKey: { ...CLOUDQ.blackKey, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, meta: { fps: 12, loop: false } }),
  sky({ key: 'cl_lumi_off', src: CLQ, out: w4 + 'lumi_off', crop: { left: 132, top: 565, width: 1416, height: 140 }, ...CLOUDQ, grid: [4, 1], scale: 1.1 * 228 / 252, blackKey: { ...CLOUDQ.blackKey, glow: { ref: 2, frames: [0, 1, 2], level: 60, gain: 1.4 } }, meta: { fps: 10, loop: false } }),
  sky({ key: 'cl_updraft', src: OB + 'O23_courant-ascendant_colonne_4_v2_fond-noir.png', out: w4 + 'updraft', cells: [[110, 0, 350, 724], [650, 0, 350, 724], [1192, 0, 350, 724], [1734, 0, 350, 724]], anchor: 'grid', cell: [175, 362], blackKey: { gain: 4, floor: 10 }, minArea: 6, alphaMin: 12, meta: { fps: 8, loop: true } }),
  // Souffle des aurores (FX22) : rubans lilas et vert pâle qui montent, s'élargissent, s'effacent.
  sky({ key: 'fx_aurora', src: OB + 'FX22_souffle-des-aurores_6_v2_fond-noir.png', out: w4 + 'aurora', grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 1.6, floor: 6 }, anchor: 'grid', cell: [181, 362], minArea: 6, alphaMin: 12, meta: { fps: 10, loop: true } }),
);
IMAGES.push(
  // Sol des îles : herbe tendre sur roche crème. Bande et bloc pris dans la bande répétable et le bloc de remplissage, à
  // l'échelle 0,6 ; les embouts sont les extrémités arrondies de la ligne 1, au bord intérieur fondu.
  { key: 'cl_ground_top', src: W4T, crop: { left: 880, top: 95, width: 150, height: 160 }, alphaFloor: 40, fadeBottom: 0.25, tileX: 0.15, height: 96, out: w4 + 'ground_top', pack: 'w04' },
  { key: 'cl_ground_fill', src: W4T, crop: { left: 110, top: 560, width: 320, height: 320 }, tileX: 0.2, tileY: 0.2, height: 192, out: w4 + 'ground_fill', pack: 'w04' },
  { key: 'cl_ground_cap_l', src: W4T, crop: { left: 40, top: 60, width: 200, height: 232 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, fadeBottom: 0.15, height: 139, out: w4 + 'ground_cap_l', pack: 'w04' },
  { key: 'cl_ground_cap_r', src: W4T, crop: { left: 1296, top: 60, width: 200, height: 232 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, fadeBottom: 0.15, height: 139, out: w4 + 'ground_cap_r', pack: 'w04' },
  { key: 'cl_ground_under', src: W4T, crop: { left: 500, top: 320, width: 520, height: 68 }, alphaFloor: 40, tileX: 0.15, height: 41, out: w4 + 'ground_under', pack: 'w04' },
  // Plateforme fine : le nuage solide de W04-02, coupé en trois (bouts arrondis, milieu répété).
  { key: 'cl_plank_mid', src: W4P, crop: { left: 1010, top: 205, width: 150, height: 145 }, alphaFloor: 40, tileX: 0.2, height: 54, out: w4 + 'plank_mid', pack: 'w04' },
  { key: 'cl_plank_l', src: W4P, crop: { left: 925, top: 205, width: 90, height: 145 }, alphaFloor: 40, height: 54, out: w4 + 'plank_l', pack: 'w04' },
  { key: 'cl_plank_r', src: W4P, crop: { left: 1155, top: 205, width: 86, height: 145 }, alphaFloor: 40, height: 54, out: w4 + 'plank_r', pack: 'w04' },
  { key: 'cl_socle', src: OB + 'O23_courant-ascendant_socle_v2.png', crop: { left: 270, top: 588, width: 711, height: 231 }, height: 66, out: w4 + 'socle', pack: 'w04' },
  { key: 'cl_portal_frame', src: OB + 'W04-12_portail-nuages_cadre_v2.png', height: 360, out: w4 + 'portal_frame', pack: 'w04' },
  { key: 'cl_bg_sky', src: OB + 'W04-13_couche1-sky_v2.png', tileX: 0.15, height: 1080, jpg: true, out: w4 + 'bg_sky', pack: 'w04' },
  { key: 'cl_bg_far', src: OB + 'W04-13_couche2-far_v2.png', tileX: 0.12, height: 1080, out: w4 + 'bg_far', pack: 'w04' },
  { key: 'cl_bg_midfar', src: OB + 'W04-13_couche3-mid-far_v2_raccord-a-lisser.png', tileX: 0.12, height: 1080, out: w4 + 'bg_midfar', pack: 'w04' },
  { key: 'cl_bg_midnear', src: OB + 'W04-13_couche4-mid-near_piliers-de-roche_v2.png', tileX: 0.02, height: 1080, out: w4 + 'bg_midnear', pack: 'w04' },
);

// Nimbélis (G04), gardienne des îles-nuages, lot `boss4`. Toujours en vol : chaque planche garde sa case d'origine
// (« grid »), pour que le corps ne saute pas d'une image à l'autre ; l'échelle ramène chaque planche à la taille de
// l'attente (B : 345 px de long, queue comprise). Vol (C) et récupération (H) ont un voile presque transparent à couper.
// Chaque dessin est pris par ses propres pixels, jamais par sa case : plusieurs dépassent de leur case (queue du piqué,
// récupération, apaisement), et une case coupée laissait un bout du dessin voisin. Chaque dessin est calé sur son centre
// de masse (le corps) : le générateur les a posés un peu partout dans leurs cases, et caler sur la case faisait sauter
// le corps de 20 à 40 px d'une image à l'autre. Case de sortie commune à toutes les planches, assez grande pour tout.
const nimb = (key, src, n, scale, extra = {}) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, grid: [n, 1], anchor: 'mass',
  cell: [560, 480], minArea: 8000, alphaFloor: 40, scale, pack: 'boss4',
  meta: { fps: 8, loop: false }, ...extra,
});
SHEETS.push(
  nimb('nimb_idle', 'G04-B_nimbelis_attente_6_v2.png', 6, 1),
  nimb('nimb_fly', 'G04-C_nimbelis_vol_8_v2_voile-a-couper.png', 8, 1.36, { alphaFloor: 110 }),
  nimb('nimb_warn', 'G04-D_nimbelis_avertissement_4_v2.png', 4, 0.7),
  nimb('nimb_dive', 'G04-E_nimbelis_attaque-phase1-pique_6_v2.png', 6, 1.08, { alphaFloor: 90 }),
  nimb('nimb_flap', 'G04-F_nimbelis_attaque-phase2-battements_6_v2.png', 6, 1),
  nimb('nimb_spin', 'G04-G_nimbelis_attaque-phase3-tonneau_6_v2.png', 6, 1.04, { alphaFloor: 70 }),
  nimb('nimb_recover', 'G04-H_nimbelis_recuperation_4_v2_images-2-3-collees.png', 4, 0.72, { alphaFloor: 90 }),
  nimb('nimb_appease', 'G04-I_nimbelis_apaisement_6_v2_images-3-4-collees.png', 6, 0.98),
  nimb('nimb_calm', 'G04-I2_nimbelis_retrouve-son-calme_6_v2_hors-fiche.png', 6, 0.98),
);
IMAGES.push(
  { key: 'nimb_portrait', src: EN + 'G04-J_nimbelis_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/nimb_portrait' },
  { key: 'bg_arena_w04', src: OB + 'W04-15_arene-nimbelis_fond_16x9_v2.png', height: 1080, jpg: true, pack: 'boss4', out: 'worlds/w04/bg_arena' },
);

// Monde 4, chapitre 2 (îles-nuages au crépuscule). Mouton-nuage (EN47) = hérisson-bogues : il broute, s'alarme, baisse
// la tête et fonce droit devant. Cerf-volant vivant (EN48) = corbeau-brindilles : il plane à hauteur de perchoir, pique
// là où il a vu le panda et remonte. Planche A : 0 face, 1 profil, 2–5 attente, 6–9 abri (apaisé). Planche B du mouton :
// 0 attente, 1 broute, 2 s'alarme, 3 tête baissée, 4–5 fonce ; du cerf-volant : 0 droit, 1 penche, 2 pique, 3 se
// redresse, 4 remonte, 5 droit. Chaque dessin est pris par ses propres pixels (lecture en ordre, pas de grille).
const EN47A = EN + 'EN47_mouton-nuage_A_face-profil-attente-abri_10_v2.png', EN47B = EN + 'EN47_mouton-nuage_B_broute-fonce_6_v2.png';
const EN48A = EN + 'EN48_cerf-volant-vivant_A_face-attente-apaisement_10_v2_voile-a-couper.png';
const EN48B = EN + 'EN48_cerf-volant-vivant_B_pique-remonte_6_v2_voile-a-couper.png';
SHEETS.push(...[
  { key: 'sheep_idle', src: EN47A, out: 'characters/enemies/sheep_idle', pick: [2, 3, 4, 5], cell: [220, 180], anchor: 'feet', groundY: 174, minArea: 8000, scale: 0.6, meta: { fps: 6, loop: true } },
  { key: 'sheep_shelter', src: EN47A, out: 'characters/enemies/sheep_shelter', pick: [6, 7, 8, 9], cell: [220, 180], anchor: 'feet', groundY: 174, minArea: 8000, scale: 0.6, meta: { fps: 8, loop: false } },
  { key: 'sheep_move', src: EN47B, out: 'characters/enemies/sheep_move', cell: [220, 180], anchor: 'feet', groundY: 174, minArea: 8000, scale: 0.6, meta: { fps: 10, loop: false } },
  // Le cerf-volant n'a pas de pattes : sa queue pend sous lui. Case plus haute que celle du corbeau pour la garder entière.
  { key: 'kite_idle', src: EN48A, out: 'characters/enemies/kite_idle', pick: [2, 3, 4, 5], cell: [220, 230], anchor: 'feet', groundY: 224, minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 6, loop: true } },
  { key: 'kite_shelter', src: EN48A, out: 'characters/enemies/kite_shelter', pick: [6, 7, 8, 9], cell: [220, 230], anchor: 'feet', groundY: 224, minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 6, loop: false } },
  // En vol, la planche B est dessinée 1,4 fois plus grande que la A : échelle réduite d'autant ; calée sur le corps.
  { key: 'kite_fly', src: EN48B, out: 'characters/enemies/kite_fly', cell: [260, 260], anchor: 'mass', minArea: 8000, alphaFloor: 40, scale: 0.42, meta: { fps: 10, loop: true } },
].map(sky));

// La grande méduse de nuage (MG10), mini-gardienne du chapitre 2 : B attente, D avertissement, E presse son chapeau (la
// pluie est ajoutée par le jeu), I apaisement ; J portrait. Calée sur son centre de masse : les dessins ne sautent pas.
// Échelles accordées sur la largeur du chapeau au repos (440 px en B, 445 en D, 343 en E, 464 en I) : même taille partout.
const mg10 = (key, file, scale, fps, loop = false, extra = {}) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [400, 400], padBottom: 30, anchor: 'mass', minArea: 20000, alphaFloor: 40,
  scale, pack: 'mini4', meta: { fps, loop }, ...extra,
});
SHEETS.push(
  mg10('mg10_idle', 'MG10_grande-meduse-nuage_B_attente_4_v2.png', 0.62, 5, true),
  mg10('mg10_warn', 'MG10_grande-meduse-nuage_D_avertissement_4_v2.png', 0.613, 6),
  mg10('mg10_rain', 'MG10_grande-meduse-nuage_E_action-pluie_6_v2.png', 0.795, 8),
  mg10('mg10_appease', 'MG10_grande-meduse-nuage_I_apaisement_4_v2_voile-a-couper.png', 0.588, 3),
);
IMAGES.push(
  { key: 'mg10_portrait', src: EN + 'MG10_grande-meduse-nuage_J_portrait_v2.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/mg10_portrait' },
);

// Cloporte-tonnelet (EN61, guide § 12.33), habitant du village : il se comporte comme l'escargot de mousse (il rampe,
// s'arrête surpris, se roule en tonneau quand on lui saute dessus, et le tonneau fait rebondir le panda). Planche A :
// 0 face, 1 profil, 2–4 attente, 5 surpris, 6–7 il se roule, 8 il regarde entre ses lattes, 9 tonneau fermé ; on garde
// 1, 5, 6, 7, 8, 9 (images 0 à 5 de `louse`). Planche B : 6 images de marche. Le tonneau fermé mesure 120 px de haut
// dans la planche, 60 px à l'écran (échelle des ennemis 0,5), la hauteur de la coquille de l'escargot.
const EN61A = EN + 'EN61_cloporte-tonnelet_A_face-profil-attente-abri_10_v2.png', EN61B = EN + 'EN61_cloporte-tonnelet_B_marche_6_v2.png';
SHEETS.push(
  { key: 'louse', src: EN61A, out: 'characters/enemies/louse', pick: [1, 5, 6, 7, 8, 9], cell: [180, 150], anchor: 'feet', groundY: 146, minArea: 8000, alphaFloor: 24, scale: 0.667, meta: { fps: 8, loop: false } },
  { key: 'louse_walk', src: EN61B, out: 'characters/enemies/louse_walk', cell: [180, 150], anchor: 'feet', groundY: 146, minArea: 8000, alphaFloor: 24, scale: 0.445, meta: { fps: 8, loop: true } },
);

// ── Monde 5 : marais lunaire (W05-01 à W05-10, guide § 12.42). Tout est dans le lot `w05`, chargé à l'entrée des niveaux
// du monde ; Sélunacre (G05) dans le lot `boss5`. Les verts vifs du générateur (mousse, feuilles, joncs) sont refroidis
// vers le vert d'eau du marais (`MOSS` : chaque teinte se rapproche de 150°, saturation réduite), le même réglage pour
// toutes les pièces, pour qu'elles s'accordent entre elles et avec le fond bleu nuit.
/** Lune du ciel du marais (W05-13, couche 1, 1672 × 941) : disque de 130 px de rayon ; effacée, halo compris, sur 210 px, en fondu jusqu'à 250. */
const MOON = { cx: 494, cy: 232, r: 210, feather: 40 };
const MOSS = [{ hue: [52, 172], sat: [0.18, 1], pull: [160, 0.6], satMul: 0.62, valMul: 0.92 }];
const W5T = OB + 'W05-01_terrain-marais-lunaire_6_v2_mousse-a-refroidir.png';
const W5P = OB + 'W05-02-11_plateformes-architecture_12_v2.png';
const W5M = OB + 'W05-06_mecanismes_12_v2_voile-a-couper.png';
const W5Q = OB + 'W05-07_plateformes-lumineuses-marais_10_v2_fond-noir.png';
const EN17A = EN + 'EN17-A_grenouille-nacre_face-profil-attente-apaisement_10_v3.png', EN17B = EN + 'EN17-B_grenouille-nacre_saut_6_v3.png';
const EN18A = EN + 'EN18-A_mite-lunaire_face-profil-attente-apaisement_10_v3_voile-a-couper.png', EN18B = EN + 'EN18-B_mite-lunaire_vol_6_v3.png';
const EN19A = EN + 'EN19-A_roseau-marcheur_face-profil-attente-apaisement_10_v3.png', EN19B = EN + 'EN19-B_roseau-marcheur_marche_6_v3_decouper-par-forme.png';
const EN20A = EN + 'EN20-A_lueur-profondeurs_face-profil-attente-apaisement_10_v3_voile-a-couper.png', EN20B = EN + 'EN20-B_lueur-profondeurs_nage_6_v3.png';
const MARSHQ = { blackKey: { gain: 4, floor: 8 }, anchor: 'grid', scale: 1.1, cell: [300, 112], minArea: 6, alphaMin: 12 };
const w5 = 'worlds/w05/', W5 = { pack: 'w05' };
const marsh = (sheet) => ({ ...sheet, pack: 'w05' });
SHEETS.push(
  // Le panda lève sa lanterne vers la lune (PL22) : joué à la place de l'onde ordinaire une fois la lumière lunaire acquise.
  panda('panda_moon', PL + 'PL22_leve-lanterne_6_v3_src.png', 14, false, W5),
  // Ennemis du marais : chacun a le comportement d'un ennemi des grottes ou du village, dans les mêmes cases que lui.
  // Grenouille de nacre (EN17) = éclatillon (elle se ramasse, puis bondit en arc vers le panda) ; mite lunaire (EN18) =
  // luciole d'ombre (elle traverse son couloir d'un trait) ; roseau marcheur (EN19) = scarabée de cuivre (il patrouille
  // sur la berge) ; lueur des profondeurs (EN20) = taupe de géode (sous la vase, seul son lumignon dépasse ; elle émerge
  // sous le panda). Planches A : 0 face, 1 profil, 2–5 attente, 6–9 apaisement (la lueur s'arrête au 9e dessin : le 10e,
  // hors fiche, n'est pas pris). Planche B du saut de la grenouille : 0 assise, 1–2 elle se ramasse, 3 en l'air, 4 elle
  // retombe, 5 assise ; `frog_hop` en garde 0, 2, 3, 4 (les images de `eclat_hop`).
  ...[
    { key: 'frog_idle', src: EN17A, out: 'characters/enemies/frog_idle', pick: [2, 3, 4, 5], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, scale: 0.5, meta: { fps: 6, loop: true } },
    { key: 'frog_shelter', src: EN17A, out: 'characters/enemies/frog_shelter', pick: [6, 7, 8, 9], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, scale: 0.5, meta: { fps: 8, loop: false } },
    { key: 'frog_hop', src: EN17B, out: 'characters/enemies/frog_hop', pick: [0, 2, 3, 4], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, scale: 0.49, meta: { fps: 10, loop: false } },
    ...enemy('moth', EN18A, EN18B, [240, 210], 0.62, 0.55, 12, { alignX: 'feet', ...VEIL }, VEIL),
    ...enemy('reed', EN19A, EN19B, [200, 210], 0.62, 0.32, 12),
    { key: 'angler_idle', src: EN20A, out: 'characters/enemies/angler_idle', pick: [2, 3, 4, 5], cell: [264, 190], anchor: 'feet', groundY: 184, minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 6, loop: true } },
    { key: 'angler_shelter', src: EN20A, out: 'characters/enemies/angler_shelter', pick: [6, 7, 8], cell: [264, 190], anchor: 'feet', groundY: 184, minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 6, loop: false } },
    { key: 'angler_move', src: EN20B, out: 'characters/enemies/angler_move', cell: [264, 190], anchor: 'feet', groundY: 184, minArea: 8000, scale: 0.6, meta: { fps: 10, loop: true } },
  ].map(marsh),
  // Décor : grands éléments (saule argenté, cyprès, roseaux, arbre mort, rocher de nacre, joncs ; l'eau peinte au pied du
  // cyprès est coupée : le jeu pose ses propres eaux), petits (nénuphars, joncs, touffe, fleur, clochette, souche,
  // champignon, pierre moussue, galet), architecture (arche, pilier de galets, passerelle, saule creux, muret, stèle),
  // pièces de la ligne 1 (motte, rondin, souche creuse), avant-plan (branche, racine, souche, joncs, feuille).
  marsh({ key: 'mr_big', src: OB + 'W05-03_grands-decors_6_v2_eau-du-cypres-a-couper.png', out: w5 + 'big', cell: [600, 520], anchor: 'feet', groundY: 514, minArea: 8000, alphaFloor: 40, scale: 1, recolor: MOSS,
    erase: [[470, 548, 830, 600]], eraseHueIn: [[470, 495, 830, 548, 150, 230]], meta: {} }),
  marsh({ key: 'mr_item', src: OB + 'W05-04_petits-decors_10_v2_voile-a-couper.png', out: w5 + 'item', cell: [320, 320], anchor: 'feet', groundY: 316, minArea: 8000, alphaFloor: 40, scale: 0.66, recolor: MOSS, meta: {} }),
  marsh({ key: 'mr_arch', src: W5P, out: w5 + 'arch', pick: [6, 7, 8, 9, 10, 11], cell: [320, 300], anchor: 'feet', groundY: 294, minArea: 8000, scale: 0.95, recolor: MOSS, meta: {} }),
  marsh({ key: 'mr_prop', src: W5P, out: w5 + 'prop', pick: [0, 1, 4], cell: [270, 190], anchor: 'feet', groundY: 186, minArea: 8000, scale: 1, recolor: MOSS, meta: {} }),
  marsh({ key: 'mr_fg', src: OB + 'W05-14_avant-plan-silhouettes_5_v3_voile-a-couper.png', out: w5 + 'fg', cell: [500, 450], anchor: 'center', minArea: 8000, alphaFloor: 40, scale: 0.6, recolor: MOSS, meta: {} }),
  // Pont de reflets (kind 0 dalle de nacre, 1 ponton) : il prend corps quand le miroir lunaire résonne.
  marsh({ key: 'mr_bridge', src: W5P, out: w5 + 'bridge', cell: [360, 120], padX: 4, pick: [3, 5], anchor: 'top', topY: 4, minArea: 8000, scale: 1, recolor: MOSS, meta: {} }),
  // Miroir lunaire (O24) : 0 terne, 1 reflet, 2 il brille ; c'est le prisme du marais (l'onde le fait résonner).
  marsh({ key: 'mr_mirror', src: OB + 'O24_miroir-lunaire_3_v3.png', out: w5 + 'mirror', cell: [260, 350], anchor: 'feet', groundY: 346, minArea: 20000, scale: 0.5, recolor: MOSS, meta: {} }),
  // Mécanismes (W05-06) : pierre-reflet (0 terne, 1 reflet, 2 brillante), relais du marais ; ponton qui s'enfonce
  // (0 droit, 1 il penche, 2 il s'enfonce), planche fragile du marais ; socle de lanterne (0 vide, 1 lanterne éteinte,
  // 2 allumée), ceux de l'arène de Sélunacre. Voile du fond coupé.
  marsh({ key: 'mr_relay', src: W5M, out: w5 + 'relay', pick: [3, 4, 5], cell: [176, 240], anchor: 'feet', groundY: 236, minArea: 20000, alphaFloor: 40, scale: 0.55, recolor: MOSS, meta: {} }),
  marsh({ key: 'mr_ponton', src: W5M, out: w5 + 'ponton', cells: [[15, 640, 410, 232], [425, 640, 410, 232], [833, 640, 410, 232]], anchor: 'grid', cell: [287, 163], scale: 0.7, alphaFloor: 40, minArea: 6, recolor: MOSS, meta: {} }),
  marsh({ key: 'mr_socle', src: W5M, out: w5 + 'socle', pick: [9, 10, 11], cell: [160, 215], anchor: 'feet', groundY: 211, minArea: 20000, alphaFloor: 40, scale: 0.6, recolor: MOSS, meta: {} }),
  // Nénuphar mobile (P18) : quatre feuilles qui tanguent ; plateformes mobiles du marais (le jeu en change l'échelle).
  marsh({ key: 'mr_lily', src: OB + 'P18_nenuphar-mobile_4_v3_voile-a-couper.png', out: w5 + 'lily', cell: [200, 90], anchor: 'feet', groundY: 86, minArea: 20000, alphaFloor: 40, scale: 0.4, recolor: MOSS, meta: { fps: 4, loop: true } }),
  // Ombre bloquante (P19) : 0 dense, 1 traversée de lumière, 2 dissipée (des volutes) ; la lumière lunaire la dissipe.
  marsh({ key: 'mr_gloom', src: OB + 'P19_ombre-bloquante_3_v3_voile-a-couper.png', out: w5 + 'gloom', cells: [[176, 0, 500, 724], [830, 0, 500, 724], [1488, 0, 500, 724]], anchor: 'grid', cell: [250, 362], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 8, loop: false } }),
  // Blocs propres au marais (W05-18) : passage secret (0 normal, 1 joints de nacre, 2 ouvert) et bloc cassable (0 intact,
  // 1 fissuré, 2 éboulé ; 3–5 débris).
  marsh({ key: 'mr_secret', src: OB + 'W05-18_bloc-passage-secret_3_v3.png', out: w5 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, scale: 0.4, recolor: MOSS, meta: {} }),
  marsh({ key: 'mr_breakable', src: OB + 'W05-18_bloc-cassable_9_v2.png', out: w5 + 'breakable', cell: [192, 192], anchor: 'center', minArea: 5000, scale: 0.46, recolor: MOSS, meta: {} }),
  // Plateformes lumineuses (W05-07, fond noir) : 6 images d'allumage (pas de 271 px), 4 d'extinction dessinées un peu plus
  // grandes (pas de 360 px), ramenées à la taille de la première ligne ; la dalle est au milieu de chaque case.
  marsh({ key: 'mr_lumi_on', src: W5Q, out: w5 + 'lumi_on', crop: { left: 18, top: 270, width: 1628, height: 100 }, grid: [6, 1], cellCut: true, feather: 8, ...MARSHQ, blackKey: { ...MARSHQ.blackKey, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, meta: { fps: 12, loop: false } }),
  marsh({ key: 'mr_lumi_off', src: W5Q, out: w5 + 'lumi_off', crop: { left: 117, top: 567, width: 1440, height: 100 }, grid: [4, 1], cellCut: true, feather: 8, ...MARSHQ, cell: [370, 112], scale: 1.1 * 236 / 255, blackKey: { ...MARSHQ.blackKey, glow: { ref: 2, frames: [0, 1, 2], level: 60, gain: 1.4 } }, meta: { fps: 10, loop: false } }),
  // Lumière lunaire (FX23, fond noir) : un anneau qui s'élargit et s'efface. Le vert du générateur est passé au bleu
  // argenté de la lune.
  marsh({ key: 'fx_moon', src: OB + 'FX23_lumiere-lunaire_6_v3_fond-noir.png', out: w5 + 'moon', crop: { left: 0, top: 140, width: 2172, height: 444 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 1.6, floor: 6 }, anchor: 'grid', cell: [181, 222], scale: 0.5, minArea: 6, alphaMin: 12,
    recolor: [{ hue: [0, 360], sat: [0.05, 1], to: 205, satMul: 0.5 }], meta: { fps: 14, loop: false } }),
);
IMAGES.push(
  // Sol du marais : mousse refroidie sur vase sombre et galets. Bande prise dans la bande répétable (sans la touffe ni les
  // perles du milieu), à l'échelle 0,6 ; les embouts sont les extrémités arrondies de la ligne 1, au bord intérieur fondu.
  { key: 'mr_ground_top', src: W5T, crop: { left: 525, top: 150, width: 175, height: 160 }, alphaFloor: 40, recolor: MOSS, fadeBottom: 0.2, tileX: 0.15, height: 96, out: w5 + 'ground_top', pack: 'w05' },
  { key: 'mr_ground_fill', src: W5T, crop: { left: 92, top: 597, width: 356, height: 324 }, recolor: MOSS, tileX: 0.2, tileY: 0.2, height: 192, out: w5 + 'ground_fill', pack: 'w05' },
  { key: 'mr_ground_cap_l', src: W5T, crop: { left: 27, top: 150, width: 190, height: 280 }, alphaFloor: 40, recolor: MOSS, fadeInner: { side: 'right', width: 0.3 }, height: 168, out: w5 + 'ground_cap_l', pack: 'w05' },
  { key: 'mr_ground_cap_r', src: W5T, crop: { left: 1318, top: 150, width: 190, height: 280 }, alphaFloor: 40, recolor: MOSS, fadeInner: { side: 'left', width: 0.3 }, height: 168, out: w5 + 'ground_cap_r', pack: 'w05' },
  // Flancs de berge (bloc carré de la planche, dessin 4) : son rebord de pierres arrondies cernées de sombre, pris de chaque
  // côté pour garder sa lumière, répété sur la hauteur de chaque paroi à l'air libre. Le remplissage, coupé au bord du
  // bloc, y finissait en pierres tranchées net. Même échelle que le remplissage (192 / 324) ; le côté intérieur s'efface.
  { key: 'mr_ground_side_l', src: W5T, crop: { left: 76, top: 600, width: 70, height: 310 }, alphaFloor: 40, recolor: MOSS, fadeInner: { side: 'right', width: 0.45 }, tileY: 0.25, height: 137, out: w5 + 'ground_side_l', pack: 'w05' },
  { key: 'mr_ground_side_r', src: W5T, crop: { left: 394, top: 600, width: 70, height: 310 }, alphaFloor: 40, recolor: MOSS, fadeInner: { side: 'left', width: 0.45 }, tileY: 0.25, height: 137, out: w5 + 'ground_side_r', pack: 'w05' },
  { key: 'mr_ground_under', src: W5T, crop: { left: 525, top: 362, width: 175, height: 70 }, alphaFloor: 40, recolor: MOSS, tileX: 0.15, height: 42, out: w5 + 'ground_under', pack: 'w05' },
  // Plateforme fine : le ponton de planches de la ligne 1, coupé à ses joints : bouts arrondis, planche du milieu répétée.
  { key: 'mr_plank_mid', src: W5P, crop: { left: 1434, top: 257, width: 101, height: 71 }, alphaFloor: 40, recolor: MOSS, height: 54, out: w5 + 'plank_mid', pack: 'w05' },
  { key: 'mr_plank_l', src: W5P, crop: { left: 1306, top: 257, width: 50, height: 71 }, alphaFloor: 40, recolor: MOSS, height: 54, out: w5 + 'plank_l', pack: 'w05' },
  { key: 'mr_plank_r', src: W5P, crop: { left: 1610, top: 257, width: 49, height: 71 }, alphaFloor: 40, recolor: MOSS, height: 54, out: w5 + 'plank_r', pack: 'w05' },
  { key: 'mr_portal_frame', src: OB + 'W05-12_portail-marais_cadre_v2.png', recolor: MOSS, height: 360, out: w5 + 'portal_frame', pack: 'w05' },
  // Ciel sans sa lune (elle se serait répétée avec le ciel : deux lunes sur un écran large), et la lune seule, posée une
  // fois par le jeu, en addition, à sa place sur l'écran (`ThemeArt.moon`).
  { key: 'mr_bg_sky', src: OB + 'W05-13_couche1-sky_v2.png', heal: MOON, tileX: 0.15, height: 1080, jpg: true, out: w5 + 'bg_sky', pack: 'w05' },
  { key: 'mr_moon', src: OB + 'W05-13_couche1-sky_v2.png', heal: MOON, healDiff: true, height: Math.round((2 * (MOON.r + MOON.feather) + 1) * 1080 / 941), jpg: true, out: w5 + 'moon_disc', pack: 'w05' },
  { key: 'mr_bg_far', src: OB + 'W05-13_couche2-far_v2.png', tileX: 0.12, height: 1080, out: w5 + 'bg_far', pack: 'w05' },
  { key: 'mr_bg_midfar', src: OB + 'W05-13_couche3-mid-far_v2_voile-a-couper.png', alphaFloor: 40, tileX: 0.12, height: 1080, out: w5 + 'bg_midfar', pack: 'w05' },
  { key: 'mr_bg_midnear', src: OB + 'W05-13_couche4-mid-near_deux-saules_v2.png', tileX: 0.12, height: 1080, out: w5 + 'bg_midnear', pack: 'w05' },
);

// Sélunacre (G05), gardienne du marais lunaire, lot `boss5`. Elle reste au sol : chaque planche est calée sur ses pieds,
// l'échelle ramène chaque planche à la longueur de l'attente (B : 350 px). Plongeon (E) découpé par forme : la grenouille
// en l'air déborde sur la case voisine. Avertissement (D) dessiné bien plus grand. Portrait (J) pour la fin et le carnet.
const selu = (key, src, scale, fps, loop = false, extra = {}) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [440, 420], anchor: 'feet', groundY: 412,
  minArea: 20000, scale, pack: 'boss5', meta: { fps, loop }, ...extra,
});
SHEETS.push(
  selu('selu_idle', 'G05-B_selunacre_attente_6_v3.png', 1, 6, true),
  selu('selu_walk', 'G05-C_selunacre_marche_8_v3.png', 350 / 260, 10, true),
  selu('selu_warn', 'G05-D_selunacre_avertissement_4_v3.png', 0.69, 6),
  selu('selu_dive', 'G05-E_selunacre_plongeon_6_v3_decouper-par-forme.png', 1, 10),
  selu('selu_creep', 'G05-F_selunacre_ombre-qui-rampe_6_v3.png', 1, 8),
  selu('selu_mist', 'G05-G_selunacre_brume_6_v3.png', 1, 7),
  selu('selu_recover', 'G05-H_selunacre_recuperation_4_v3.png', 0.7, 5),
  selu('selu_appease', 'G05-I_selunacre_apaisement_6_v3.png', 0.98, 5),
);
// ── Monde 5, chapitre 2 : le marais au crépuscule (W05-11 à W05-20, guide § 12.43), lot `w05` ; la grenouille de nacre
// géante (MG13) dans le lot `mini5`. Libellule d'argent (EN49) = cerf-volant vivant (elle plane, se recule pour
// avertir, puis file là où elle a vu le panda) : mêmes cases que lui. Planche A : 0 face, 1 profil, 2–5 vol sur place,
// 6–9 apaisement ; planche B : 0–2 battements, 3 recul d'avertissement, 4 élan à plat, 5 vol. Tortue de vase (EN50) =
// escargot (elle marche, se cache dans sa carapace quand on lui saute dessus, et la carapace fait rebondir) : planche
// A 0 face, 1 profil, 2–5 attente, 6–9 elle se cache (sa mousse vert vif refroidie comme le décor, `MOSS`) ; on garde 1, 5, 6, 7, 8, 9 comme le cloporte ; planche B : 0
// carapace, 1 elle sort, 2–4 marche, 5 cachée ; la marche en garde 2, 3, 4. Voiles des planches A coupés.
const EN49A = EN + 'EN49-A_libellule-argent_face-profil-attente-apaisement_10_v3.png', EN49B = EN + 'EN49-B_libellule-argent_vol-elan_6_v3.png';
const EN50A = EN + 'EN50-A_tortue-vase_face-profil-attente-cachette_10_v3.png', EN50B = EN + 'EN50-B_tortue-vase_sortie-marche-cachette_6_v3.png';
SHEETS.push(...[
  { key: 'dragonfly_idle', src: EN49A, out: 'characters/enemies/dragonfly_idle', pick: [2, 3, 4, 5], cell: [220, 230], anchor: 'feet', groundY: 224, minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 10, loop: true } },
  { key: 'dragonfly_shelter', src: EN49A, out: 'characters/enemies/dragonfly_shelter', pick: [6, 7, 8, 9], cell: [220, 230], anchor: 'feet', groundY: 224, minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 6, loop: false } },
  { key: 'dragonfly_fly', src: EN49B, out: 'characters/enemies/dragonfly_fly', cell: [260, 260], anchor: 'mass', minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 12, loop: true } },
  { key: 'turtle', src: EN50A, out: 'characters/enemies/turtle', pick: [1, 5, 6, 7, 8, 9], cell: [270, 216], anchor: 'feet', groundY: 212, minArea: 8000, alphaFloor: 40, scale: 0.6, recolor: MOSS, meta: { fps: 8, loop: false } },
  { key: 'turtle_walk', src: EN50B, out: 'characters/enemies/turtle_walk', pick: [2, 3, 4], cell: [270, 216], anchor: 'feet', groundY: 212, minArea: 8000, alphaFloor: 24, scale: 0.6, recolor: MOSS, meta: { fps: 6, loop: true } },
].map(marsh));
// Grenouille de nacre géante (MG13), mini-gardienne du marais : au sol, chaque planche calée sur ses pieds, à l'échelle
// de l'attente (B). Saut (E) découpé par forme : les dessins 3-4 et 4-5 se chevauchent en largeur sans se toucher.
const mg13 = (key, file, scale, fps, loop = false, extra = {}) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [560, 460], anchor: 'feet', groundY: 452,
  minArea: 20000, alphaFloor: 40, scale, pack: 'mini5', meta: { fps, loop }, ...extra,
});
SHEETS.push(
  mg13('mg13_idle', 'MG13-B_grenouille-geante_attente_4_v3.png', 0.78, 5, true),
  mg13('mg13_warn', 'MG13-D_grenouille-geante_avertissement_4_v3.png', 0.78, 7),
  mg13('mg13_jump', 'MG13-E_grenouille-geante_saut_6_v3_decouper-par-forme.png', 1.24, 10),
  mg13('mg13_appease', 'MG13-I_grenouille-geante_apaisement_4_v3.png', 0.78, 4),
);
IMAGES.push(
  { key: 'selu_portrait', src: EN + 'G05-J_selunacre_portrait_v3.png', trim: 40, height: 420, pack: 'dom', out: 'shared/ui/selu_portrait' },
  { key: 'mg13_portrait', src: EN + 'MG13-J_grenouille-geante_portrait_v3_voile-a-couper.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/mg13_portrait' },
  { key: 'bg_arena_w05', src: OB + 'W05-15_arene-selunacre_v3.png', height: 1080, jpg: true, pack: 'boss5', out: 'worlds/w05/bg_arena' },
);

// ── Monde 6 : dunes chantantes (W06-01 à W06-20, guide § 12.44). Tout est dans le lot `w06`, chargé à l'entrée des niveaux
// du monde ; Dunaroc (G06) dans le lot `boss6`, le scarabée roule-dune (MG16) dans `mini6`. Sable doré sur grès terre
// cuite, tuiles turquoise d'oasis ; le violet-pourpre ne marque que les dangers (épines, tempête, fissure du rocher).
const W6T = OB + 'W06-01_terrain-dunes-chantantes_6_v3.png';
const W6P = OB + 'W06-02_plateformes-architecture-dunes_12_v3.png';
const W6M = OB + 'W06-06_mecanismes-dunes_12_v3.png';
const W6Q = OB + 'W06-07_plateforme-lumineuse-dunes_10_v3_fond-noir.png';
const W6D = OB + 'P21-P22_tempete-sable-buissons-epines_6_v3.png';
const W6E = OB + 'FX31_echo-des-dunes_12_v3_fond-noir.png';
const EN21A = EN + 'EN21-A_scorpion-gres_concept_10_v3.png', EN21B = EN + 'EN21-B_scorpion-gres_alerte-marche_6_v3.png';
const EN22A = EN + 'EN22-A_serpent-sables_concept_10_v3.png', EN22B = EN + 'EN22-B_serpent-sables_glisse-bond_6_v3.png';
const EN23A = EN + 'EN23-A_cactus-grelot_concept_10_v3.png', EN23B = EN + 'EN23-B_cactus-grelot_roulade_8_v3.png';
const EN24A = EN + 'EN24-A_gerboise-ressort_concept_10_v3.png', EN24B = EN + 'EN24-B_gerboise-ressort_bond_6_v3.png';
const EN51A = EN + 'EN51-A_lezard-mirage_concept_10_v3.png', EN51B = EN + 'EN51-B_lezard-mirage_course-arret_6_v3.png';
const EN52A = EN + 'EN52-A_cruche-vivante_concept_10_v3.png', EN52B = EN + 'EN52-B_cruche-vivante_roulade_6_v3.png';
const w6 = 'worlds/w06/';
/** Soleil voilé du ciel des dunes (W06-13, couche 1, 1672 × 941) : disque de 76 px de rayon ; effacé, halo compris, sur
 *  125 px, en fondu jusqu'à 160. Posé une seule fois par le jeu, comme la lune du marais : le ciel répété en montrait deux. */
const SUN = { cx: 522, cy: 232, r: 125, feather: 35 };
const dunes = (sheet) => ({ ...sheet, pack: 'w06' });
/** Ennemi des dunes : les planches A (attente 2–5, apaisement 6–9) et B, dans une case 1,5 fois plus grande que celle de
 *  l'ennemi dont il prend le comportement, au même repère des pieds (même fraction de la hauteur) : de la place pour la
 *  queue levée du scorpion ou le bond de la gerboise, sans rien rogner. */
const desert = (name, a, b, cell, groundY, scaleA, scaleB, extraB = {}) => {
  const base = { cell, anchor: 'feet', groundY, minArea: 8000, alphaFloor: 40 };
  const out = k => 'characters/enemies/' + name + '_' + k;
  return [
    { key: name + '_idle', src: a, out: out('idle'), pick: [2, 3, 4, 5], scale: scaleA, meta: { fps: 6, loop: true }, ...base },
    { key: name + '_shelter', src: a, out: out('shelter'), pick: [6, 7, 8, 9], scale: scaleA, meta: { fps: 8, loop: false }, ...base },
    { key: name + '_move', src: b, out: out('move'), scale: scaleB, meta: { fps: 10, loop: true }, ...base, ...extraB },
  ].map(dunes);
};
SHEETS.push(
  // Ennemis du chapitre 1. Scorpion de grès (EN21) = hérisson / mouton (il s'alarme, queue levée, puis fonce droit devant
  // et s'arrête) : planche B 0 repos, 1 alerte, 2–5 marche. Serpent des sables (EN22) = lueur des profondeurs (sous le
  // sable, seule sa tête dépasse ; il surgit sous le panda) : B 0–1 glisse, 2–4 bond, 5 il replonge. Cactus-grelot
  // (EN23) = tourbillon de coton (il roule, tourne plus vite, puis fonce) : B, 8 quarts de tour. Gerboise-ressort (EN24) =
  // grenouille de nacre (elle se ramasse, puis bondit en arc vers le panda) : B dessinée le long d'un arc, chaque dessin
  // recalé sur ses pieds ; l'ordre de lecture la mélange (0 poussée, 1 montée, 2 en l'air, 3 réception, 4 ramassée,
  // 5 posée) : `jerboa_hop` garde 4, 0, 2, 3, comme `frog_hop`.
  ...desert('scorpion', EN21A, EN21B, [330, 270], 261, 0.55, 0.55),
  ...desert('snake', EN22A, EN22B, [396, 285], 276, 0.55, 0.55),
  ...desert('cactus', EN23A, EN23B, [360, 300], 291, 0.52, 0.4),
  ...desert('jerboa', EN24A, EN24B, [300, 264], 255, 0.55, 0.55, { key: 'jerboa_hop', out: 'characters/enemies/jerboa_hop', pick: [4, 0, 2, 3], meta: { fps: 10, loop: false } }),
  // Chapitre 2. Lézard-mirage (EN51) = scarabée de cuivre (il file sur la berge ; le jeu le rend translucide) : B 0–3
  // course, 4 arrêt, 5 à plat. Cruche vivante (EN52) = hérisson (endormie, elle se réveille, roule droit devant puis
  // s'arrête) : B, 6 temps d'un tour.
  ...desert('lizard', EN51A, EN51B, [300, 225], 216, 0.5, 0.5),
  ...desert('jar', EN52A, EN52B, [330, 270], 261, 0.52, 0.48),
  // Décor : grands éléments (palmier, cactus, acacia, champignon de grès, cruche dans le sable, dune), petits (herbes,
  // cactus fleuri, cactus double, pot, amphore, tapis roulé, panier de dattes, palme, pierres empilées), architecture
  // (arche, pilier, porte de caravansérail, muret à losanges, tente, puits de briques), pièces de la ligne 1 (banc, tapis
  // tendu, colonne brisée), avant-plan.
  dunes({ key: 'du_big', src: OB + 'W06-03_grands-elements-decor-dunes_6_v3.png', out: w6 + 'big', cell: [600, 520], anchor: 'feet', groundY: 514, minArea: 8000, alphaFloor: 40, scale: 1, meta: {} }),
  dunes({ key: 'du_item', src: OB + 'W06-04_petits-elements-decor-dunes_10_v3_voile-a-couper.png', out: w6 + 'item', cell: [320, 320], anchor: 'feet', groundY: 316, minArea: 8000, alphaFloor: 40, scale: 0.66, meta: {} }),
  dunes({ key: 'du_arch', src: W6P, out: w6 + 'arch', pick: [6, 7, 8, 9, 10, 11], cell: [360, 330], anchor: 'feet', groundY: 324, minArea: 8000, alphaFloor: 40, scale: 0.95, meta: {} }),
  dunes({ key: 'du_prop', src: W6P, out: w6 + 'prop', pick: [3, 4, 5], cell: [270, 210], anchor: 'feet', groundY: 206, minArea: 8000, alphaFloor: 40, scale: 0.9, meta: {} }),
  // Corniches qui font la navette (W06-02, ligne 1 : dalle de deux tuiles, rocher plat de trois, longue corniche), calées
  // sur leur dessus : la ligne de marche est en haut de la case.
  dunes({ key: 'du_plat', src: W6P, out: w6 + 'plat', pick: [0, 1, 2], cell: [240, 84], padX: 4, anchor: 'top', topY: 4, minArea: 8000, alphaFloor: 40, scale: 0.627, meta: {} }),
  dunes({ key: 'du_fg', src: OB + 'W06-14_avant-plan-silhouettes_5_v3.png', out: w6 + 'fg', cell: [500, 450], anchor: 'center', minArea: 8000, alphaFloor: 40, scale: 0.6, meta: {} }),
  // Mécanismes (W06-06), chaque ligne découpée par cases (le même objet au même endroit) : sable qui s'écoule (0 plein,
  // 1 à moitié vidé, 2 vide : le cadre seul), planche fragile du monde ; pierre qui chante (0 muette, 1 elle vibre,
  // 2 elle chante), relais du monde ; dune-tremplin (0 au repos, 1 écrasée, 2 étirée) ; dalle de sable chantant qui monte
  // (0 rides, 1 à moitié sortie, 2 levée), l'écho des dunes.
  dunes({ key: 'du_drain', src: W6M, out: w6 + 'drain', cells: [[30, 50, 385, 250], [437, 50, 385, 250], [846, 50, 385, 250]], anchor: 'grid', cell: [212, 138], scale: 0.55, alphaFloor: 40, minArea: 6, meta: {} }),
  dunes({ key: 'du_spring', src: W6M, out: w6 + 'spring', cells: [[30, 620, 385, 275], [437, 620, 385, 275], [846, 620, 385, 275]], anchor: 'grid', cell: [162, 116], scale: 0.42, alphaFloor: 40, minArea: 6, meta: { fps: 14, loop: false } }),
  dunes({ key: 'du_slab', src: W6M, out: w6 + 'slab', cells: [[30, 955, 385, 230], [437, 955, 385, 230], [846, 955, 385, 230]], anchor: 'grid', cell: [246, 148], scale: 0.64, alphaFloor: 40, minArea: 6, meta: { fps: 12, loop: false } }),
  // Puits de l'oasis (O27) : 0 sec, 1 l'eau monte, 2 plein, jeune palmier reverdi ; les trois puits de l'arène de Dunaroc.
  dunes({ key: 'du_well', src: OB + 'O27_puits-oasis_3_v3.png', out: w6 + 'well', cell: [380, 250], anchor: 'feet', groundY: 246, minArea: 20000, alphaFloor: 40, scale: 0.5, meta: {} }),
  // Tempête de sable (P21, ligne 1, faite de volutes séparées : découpée par cases) : 0 elle se lève, 1 au plus épaisse,
  // cœur pourpre, 2 elle retombe. Buissons d'épines (P22, ligne 2) : les pointes du monde. Rocher roulant (P23) : 8 huitièmes de tour.
  dunes({ key: 'du_storm', src: W6D, out: w6 + 'storm', cells: [[40, 15, 520, 480], [562, 15, 520, 480], [1105, 15, 520, 480]], anchor: 'grid', cell: [312, 288], scale: 0.6, minArea: 6, alphaMin: 12, meta: {} }),
  dunes({ key: 'du_thorn', src: W6D, out: w6 + 'thorn', pick: [2, 3, 4], cell: [200, 150], anchor: 'feet', groundY: 146, minArea: 30000, alphaFloor: 40, scale: 0.4, meta: {} }),
  dunes({ key: 'du_boulder', src: OB + 'P23_rocher-roulant_8_v3.png', out: w6 + 'boulder', cell: [180, 180], anchor: 'center', minArea: 20000, alphaFloor: 40, scale: 0.5, meta: { fps: 12, loop: true } }),
  // Blocs propres aux dunes (W06-18) : passage secret (0 normal, 1 fissures, 2 ouvert ; 192 px dans sa case, comme les
  // autres mondes) et bloc cassable (0 intact, 1 fissuré, 2 éboulé ; 3–7 débris).
  dunes({ key: 'du_secret', src: OB + 'W06-18-2_bloc-passage-secret-dunes_3_v3.png', out: w6 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, scale: 192 / 524, meta: {} }),
  dunes({ key: 'du_breakable', src: OB + 'W06-18-1_bloc-cassable-dunes_9_v3.png', out: w6 + 'breakable', cell: [208, 208], anchor: 'center', minArea: 5000, alphaFloor: 40, scale: 0.47, meta: {} }),
  // Plateformes lumineuses (W06-07, fond noir) : 6 images d'allumage (pas de 270 px), 4 d'extinction dessinées 29 % plus
  // grandes (pas de 370 px), ramenées à la taille de la première ligne ; la dalle à la même hauteur dans les deux cases.
  dunes({ key: 'du_lumi_on', src: W6Q, out: w6 + 'lumi_on', crop: { left: 25, top: 236, width: 1620, height: 116 }, grid: [6, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [320, 128], scale: 1.1, minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } }),
  dunes({ key: 'du_lumi_off', src: W6Q, out: w6 + 'lumi_off', crop: { left: 94, top: 574, width: 1480, height: 150 }, grid: [4, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 2, frames: [0, 1, 2], level: 70, gain: 1.4 } }, anchor: 'grid', cell: [320, 128], scale: 1.1 * 241 / 310, minArea: 6, alphaMin: 12, meta: { fps: 10, loop: false } }),
  // Écho des dunes (FX31, fond noir) : ligne 1, l'anneau turquoise qui s'élargit ; ligne 2, le sable qui monte en volute
  // jusqu'à la dalle.
  dunes({ key: 'fx_echo', src: W6E, out: w6 + 'echo', crop: { left: 20, top: 110, width: 1632, height: 290 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 1.6, floor: 6 }, anchor: 'grid', cell: [136, 145], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
  dunes({ key: 'fx_echo_sand', src: W6E, out: w6 + 'echo_sand', crop: { left: 18, top: 470, width: 1638, height: 285 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 1.6, floor: 6 }, anchor: 'grid', cell: [137, 143], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } }),
);
IMAGES.push(
  // Sol des dunes : sable damé ridé sur grès en strates. Bande prise dans le milieu de la ligne 1 (sans tuile ni galet),
  // à l'échelle 0,59 ; les embouts sont les bouts arrondis des pièces gauche et droite (coupés avant leur tuile
  // turquoise), au bord intérieur fondu ; les
  // flancs, le rebord du bloc carré (dessin 4), répété sur la hauteur de chaque paroi à l'air libre.
  { key: 'du_ground_top', src: W6T, crop: { left: 640, top: 156, width: 150, height: 162 }, alphaFloor: 40, fadeBottom: 0.2, tileX: 0.15, height: 96, out: w6 + 'ground_top', pack: 'w06' },
  { key: 'du_ground_fill', src: W6T, crop: { left: 95, top: 535, width: 340, height: 320 }, tileX: 0.2, tileY: 0.2, height: 192, out: w6 + 'ground_fill', pack: 'w06' },
  { key: 'du_ground_cap_l', src: W6T, crop: { left: 28, top: 156, width: 140, height: 200 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, height: 119, out: w6 + 'ground_cap_l', pack: 'w06' },
  { key: 'du_ground_cap_r', src: W6T, crop: { left: 1380, top: 156, width: 128, height: 200 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, height: 119, out: w6 + 'ground_cap_r', pack: 'w06' },
  // Rebords : les galets que le bord de la bande couperait sont effacés (sur une bande plus large, pour que la réparation
  // voie le grès de part et d'autre), puis seule la bande du bord est gardée.
  { key: 'du_ground_side_l', src: W6T, crop: { left: 86, top: 535, width: 110, height: 320 }, heal: [{ cx: 59, cy: 134, r: 32, feather: 6 }, { cx: 49, cy: 268, r: 15, feather: 5 }], narrow: { from: 'left', width: 70 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.45 }, tileY: 0.25, height: 144, out: w6 + 'ground_side_l', pack: 'w06' },
  { key: 'du_ground_side_r', src: W6T, crop: { left: 314, top: 535, width: 130, height: 320 }, heal: [{ cx: 50, cy: 292, r: 35, feather: 6 }, { cx: 84, cy: 170, r: 17, feather: 5 }], narrow: { from: 'right', width: 70 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.45 }, tileY: 0.25, height: 144, out: w6 + 'ground_side_r', pack: 'w06' },
  { key: 'du_ground_under', src: W6T, crop: { left: 640, top: 292, width: 150, height: 64 }, alphaFloor: 40, tileX: 0.15, height: 38, out: w6 + 'ground_under', pack: 'w06' },
  // Plateforme fine : la longue corniche de grès (W06-02, pièce 3), coupée entre ses galets : bouts arrondis, milieu répété.
  { key: 'du_plank_mid', src: W6P, crop: { left: 742, top: 190, width: 78, height: 123 }, alphaFloor: 40, height: 54, out: w6 + 'plank_mid', pack: 'w06' },
  { key: 'du_plank_l', src: W6P, crop: { left: 530, top: 190, width: 56, height: 123 }, alphaFloor: 40, height: 54, out: w6 + 'plank_l', pack: 'w06' },
  { key: 'du_plank_r', src: W6P, crop: { left: 851, top: 190, width: 54, height: 123 }, alphaFloor: 40, height: 54, out: w6 + 'plank_r', pack: 'w06' },
  // Sables mouvants, l'eau des dunes : surface prise dans la bande de rides de la dalle de sable chantant (W06-06, dessin
  // 10), corps dans le sable damé de la dalle levée (dessin 12).
  { key: 'du_quick_top', src: W6M, crop: { left: 70, top: 1090, width: 300, height: 62 }, alphaFloor: 40, fadeBottom: 0.27, tileX: 0.2, height: 44, out: w6 + 'quick_top', pack: 'w06' },
  { key: 'du_quick_body', src: W6M, crop: { left: 960, top: 1000, width: 170, height: 90 }, tileX: 0.2, tileY: 0.2, height: 128, out: w6 + 'quick_body', pack: 'w06' },
  { key: 'du_portal_frame', src: OB + 'W06-12_portail-dunes_v3.png', height: 360, out: w6 + 'portal_frame', pack: 'w06' },
  { key: 'du_bg_sky', src: OB + 'W06-13_couche1-ciel_v3.png', heal: SUN, tileX: 0.15, height: 1080, jpg: true, out: w6 + 'bg_sky', pack: 'w06' },
  { key: 'du_sun', src: OB + 'W06-13_couche1-ciel_v3.png', heal: SUN, healDiff: true, height: Math.round((2 * (SUN.r + SUN.feather) + 1) * 1080 / 941), jpg: true, out: w6 + 'sun_disc', pack: 'w06' },
  { key: 'du_bg_far', src: OB + 'W06-13_couche2-lointain_v3.png', tileX: 0.12, height: 1080, out: w6 + 'bg_far', pack: 'w06' },
  { key: 'du_bg_midfar', src: OB + 'W06-13_couche3-intermediaire_v3_voile-a-couper.png', alphaFloor: 40, tileX: 0.12, height: 1080, out: w6 + 'bg_midfar', pack: 'w06' },
  { key: 'du_bg_midnear', src: OB + 'W06-13_couche4-proche_deux-palmiers_v3.png', tileX: 0.12, height: 1080, out: w6 + 'bg_midnear', pack: 'w06' },
);

// Dunaroc (G06), gardien des dunes, lot `boss6` : au sol, chaque planche calée sur ses pieds, à l'échelle de l'attente
// (B, ≈ 355 px de long) : marche (C) dessinée plus petite, avertissement (D) et récupération (H) plus grands. Les
// poussières du coup de patte (E) sont écartées (`minArea`). Portrait (J) pour la fin et le carnet.
const duna = (key, src, scale, fps, loop = false) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [460, 420], anchor: 'feet', groundY: 412,
  minArea: 20000, alphaFloor: 40, scale, pack: 'boss6', meta: { fps, loop },
});
SHEETS.push(
  duna('duna_idle', 'G06-B_dunaroc-attente_6_v3.png', 1, 6, true),
  duna('duna_walk', 'G06-C_dunaroc-marche_8_v3.png', 355 / 253, 10, true),
  duna('duna_warn', 'G06-D_dunaroc-avertissement_4_v3.png', 0.72, 6),
  duna('duna_paw', 'G06-E_dunaroc-coup-de-patte_6_v3.png', 1, 10),
  duna('duna_shake', 'G06-F_dunaroc-carapace-secouee_6_v3.png', 1, 9),
  duna('duna_breath', 'G06-G_dunaroc-souffle_6_v3.png', 1, 8),
  duna('duna_recover', 'G06-H_dunaroc-recuperation_4_v3.png', 0.72, 5),
  duna('duna_appease', 'G06-I_dunaroc-apaisement_6_v3.png', 1, 5),
);
// Scarabée roule-dune (MG16), mini-gardien des dunes, lot `mini6` : au sol, à l'échelle de l'attente (B) ; la poussée de
// la boule (E) est dessinée plus petite.
const mg16 = (key, file, scale, fps, loop = false) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [560, 460], anchor: 'feet', groundY: 452,
  minArea: 20000, alphaFloor: 40, scale, pack: 'mini6', meta: { fps, loop },
});
SHEETS.push(
  mg16('mg16_idle', 'MG16-B_scarabee-attente_4_v3.png', 0.78, 5, true),
  mg16('mg16_warn', 'MG16-D_scarabee-avertissement_4_v3.png', 0.78, 7),
  mg16('mg16_push', 'MG16-E_scarabee-pousse-boule_6_v3.png', 0.78 * 508 / 327, 12, true),
  mg16('mg16_appease', 'MG16-I_scarabee-apaisement_4_v3.png', 0.78, 4),
);
IMAGES.push(
  { key: 'duna_portrait', src: EN + 'G06-J_dunaroc-portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/duna_portrait' },
  { key: 'mg16_portrait', src: EN + 'MG16-J_scarabee-portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/mg16_portrait' },
  { key: 'bg_arena_w06', src: OB + 'W06-15_arene-dunaroc_fond_v3.png', height: 1080, jpg: true, pack: 'boss6', out: 'worlds/w06/bg_arena' },
);

// ── Monde 7 : cimes de givre (W07-01 à W07-20, guide § 12.44). Tout est dans le lot `w07`, chargé à l'entrée des niveaux
// du monde ; Givrelune (G07) dans le lot `boss7`, le bouquetin de glace (MG19) dans `mini7`. Neige blanche sur roche
// ardoise veinée de glace, ciel bleu glacier qui passe à la pêche ; le pourpre ne marque que les dangers (glace
// glissante, pics, avalanche), l'ambre que la lumière de la lanterne.
const W7T = OB + 'W07-01_terrain-cimes-givre_6_v3.png';
const W7P = OB + 'W07-02_plateformes-architecture-cimes_12_v3.png';
const W7M = OB + 'W07-06_mecanismes-cimes_12_v3.png';
const W7Q = OB + 'W07-07_plateforme-lumineuse-cimes_10_v3_fond-noir.png';
const W7D = OB + 'P24-P26_glace-glissante-pics-glace_6_v3.png';
const W7A = OB + 'P25_avalanche_7_v3.png';
const W7H = OB + 'FX32_chaleur-lanterne_12_v3_fond-noir.png';
const EN25A = EN + 'EN25-A_pingouin-luge_concept_10_v3.png', EN25B = EN + 'EN25-B_pingouin-luge_elan-glissade_6_v3.png';
const EN26A = EN + 'EN26-A_boule-neige_concept_10_v3.png', EN26B = EN + 'EN26-B_boule-neige_roulade_8_v3.png';
const EN27A = EN + 'EN27-A_hermine-congeres_concept_10_v3.png', EN27B = EN + 'EN27-B_hermine-congeres_plongeon-bond_6_v3.png';
const EN28A = EN + 'EN28-A_glacon-aile_concept_10_v3.png', EN28B = EN + 'EN28-B_glacon-aile_alerte-pique_6_v3.png';
const EN53A = EN + 'EN53-A_phoque-givre_concept_10_v3.png', EN53B = EN + 'EN53-B_phoque-givre_reptation_6_v3.png';
const EN54A = EN + 'EN54-A_flocon-tournoyant_concept_10_v3.png', EN54B = EN + 'EN54-B_flocon-tournoyant_rotation_8_v3.png';
const w7 = 'worlds/w07/';
/** Soleil crème du ciel des cimes (W07-13, couche 1, 1672 × 941) : disque de 64 px de rayon ; effacé, halo compris, sur
 *  105 px, en fondu jusqu'à 140. Posé une seule fois par le jeu, comme celui des dunes. */
const SUN7 = { cx: 577, cy: 585, r: 105, feather: 35 };
const peaks = (sheet) => ({ ...sheet, pack: 'w07' });
/** Ennemi des cimes : planches A (attente 2–5, apaisement 6–9) et B, dans la case de l'ennemi des dunes (ou du ciel) qui
 *  a le même comportement, au même repère des pieds. */
const frost = (name, a, b, cell, groundY, scaleA, scaleB, extraB = {}) => {
  const base = { cell, anchor: 'feet', groundY, minArea: 8000, alphaFloor: 40 };
  const out = k => 'characters/enemies/' + name + '_' + k;
  return [
    { key: name + '_idle', src: a, out: out('idle'), pick: [2, 3, 4, 5], scale: scaleA, meta: { fps: 6, loop: true }, ...base },
    { key: name + '_shelter', src: a, out: out('shelter'), pick: [6, 7, 8, 9], scale: scaleA, meta: { fps: 8, loop: false }, ...base },
    { key: name + '_move', src: b, out: out('move'), scale: scaleB, meta: { fps: 10, loop: true }, ...base, ...extraB },
  ].map(peaks);
};
SHEETS.push(
  // Ennemis du chapitre 1. Pingouin-luge (EN25) = scorpion (il prend son élan et file à plat ventre droit devant) :
  // B 0 penché, 1 dandinement, 2 plongeon, 3–5 glissade. Boule de neige (EN26) = cactus-grelot (elle roule, tourne plus
  // vite, puis fonce) : B, huit huitièmes de tour, calés sur le milieu de la boule (`mass`). Hermine des congères (EN27)
  // = serpent des sables (sous la neige, seules ses oreilles dépassent ; elle surgit sous le panda) : B 0 ramassée,
  // 1 bond, 2 plongeon tête en bas, 3 sortie tête en haut, 4 au sommet, 5 posée. Glaçon ailé (EN28) = méduse de nuage
  // (il plane, tremble, pique droit vers le bas, remonte) : B calée par le haut comme l'ombrelle de la méduse.
  ...frost('penguin', EN25A, EN25B, [330, 270], 261, 0.55, 0.45),
  ...frost('snowball', EN26A, EN26B, [360, 320], 291, 0.52, 0.43, { anchor: 'mass', dy: 66 }),
  ...frost('stoat', EN27A, EN27B, [396, 285], 276, 0.55, 0.62),
  ...[
    { key: 'icicle_idle', src: EN28A, out: 'characters/enemies/icicle_idle', pick: [2, 3, 4, 5], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, alphaFloor: 40, scale: 0.5, meta: { fps: 6, loop: true } },
    { key: 'icicle_shelter', src: EN28A, out: 'characters/enemies/icicle_shelter', pick: [6, 7, 8, 9], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, alphaFloor: 40, scale: 0.5, meta: { fps: 8, loop: false } },
    { key: 'icicle_hang', src: EN28B, out: 'characters/enemies/icicle_hang', cell: [230, 200], anchor: 'top', topY: 4, minArea: 8000, alphaFloor: 40, scale: 0.41, meta: {} },
  ].map(peaks),
  // Chapitre 2. Phoque de givre (EN53) = lézard-mirage (il rampe d'un bout à l'autre) : B six temps de reptation.
  // Flocon tournoyant (EN54) = mite lunaire (il traverse son couloir d'un trait, en tournant) : B huit huitièmes de tour
  // calés sur son milieu.
  ...frost('pup', EN53A, EN53B, [300, 225], 216, 0.5, 0.5),
  ...frost('flake', EN54A, EN54B, [240, 210], 204, 0.55, 0.46, { anchor: 'mass', dy: 8 }),
  // Décor : grands éléments (épicéa, sapin élancé, bouleau givré, rocher enneigé, cascade gelée, colonne de glace),
  // petits (deux sapins, rocher, rocher long, herbes de glace, petite touffe, cairn, luge, skis, branche), architecture
  // (arche de glace, pilier de roche, chalet, tour de guet, mur de briques de glace, grotte de glace), avant-plan.
  peaks({ key: 'pk_big', src: OB + 'W07-03_grands-elements-decor-cimes_6_v3.png', out: w7 + 'big', cell: [600, 560], anchor: 'feet', groundY: 552, minArea: 8000, alphaFloor: 40, scale: 1, meta: {} }),
  peaks({ key: 'pk_item', src: OB + 'W07-04_petits-elements-decor-cimes_10_v3.png', out: w7 + 'item', cell: [320, 320], anchor: 'feet', groundY: 316, minArea: 8000, alphaFloor: 40, scale: 0.66, meta: {} }),
  peaks({ key: 'pk_arch', src: W7P, out: w7 + 'arch', pick: [6, 7, 8, 9, 10, 11], cell: [360, 330], anchor: 'feet', groundY: 324, minArea: 8000, alphaFloor: 40, scale: 0.95, meta: {} }),
  // Plateformes qui font la navette (W07-02, ligne 1 : dalle de glace, dalle de roche, longue corniche), calées sur leur
  // dessus.
  peaks({ key: 'pk_plat', src: W7P, out: w7 + 'plat', pick: [0, 1, 2], cell: [240, 84], padX: 4, anchor: 'top', topY: 4, minArea: 8000, alphaFloor: 40, scale: 0.655, meta: {} }),
  peaks({ key: 'pk_fg', src: OB + 'W07-14_avant-plan-cimes_5_v3.png', out: w7 + 'fg', cell: [500, 450], anchor: 'center', minArea: 8000, alphaFloor: 40, scale: 0.6, meta: {} }),
  // Mécanismes (W07-06), chaque ligne découpée par cases (le même objet au même endroit) : glace mince (0 intacte,
  // 1 elle fond, 2 une flaque) ; pont de neige (0 intact, 1 il se fend, 2 effondré : ses deux bouts), la planche fragile
  // du monde ; mécanisme de bronze pris dans la glace (0 gelé, 1 à demi dégelé, 2 libre) ; brasero (0 froid, 1 braises,
  // 2 flamme).
  peaks({ key: 'pk_thin', src: W7M, out: w7 + 'thin', cells: [[40, 108, 360, 160], [455, 108, 360, 160], [860, 108, 360, 160]], anchor: 'grid', cell: [180, 80], scale: 0.5, alphaFloor: 40, minArea: 6, meta: {} }),
  peaks({ key: 'pk_bridge', src: W7M, out: w7 + 'bridge', cells: [[20, 368, 400, 245], [430, 368, 400, 245], [840, 368, 400, 245]], anchor: 'grid', cell: [312, 192], scale: 0.78, alphaFloor: 40, minArea: 6, meta: {} }),
  peaks({ key: 'pk_gear', src: W7M, out: w7 + 'gear', cells: [[60, 620, 340, 300], [462, 620, 340, 300], [872, 620, 340, 300]], anchor: 'grid', cell: [204, 180], scale: 0.6, alphaFloor: 40, minArea: 6, meta: {} }),
  peaks({ key: 'pk_brazier', src: W7M, out: w7 + 'brazier', crop: { left: 0, top: 920, width: 1254, height: 310 }, cell: [248, 240], anchor: 'feet', groundY: 236, minArea: 20000, alphaFloor: 40, scale: 0.75, meta: {} }),
  // Nid gelé (O28) : 0 pris dans la glace, 1 à demi dégelé, 2 libre, ses œufs bleus ; les trois nids de l'arène de Givrelune.
  peaks({ key: 'pk_nest', src: OB + 'O28_nid-gele_3_v3.png', out: w7 + 'nest', cell: [260, 260], anchor: 'feet', groundY: 254, minArea: 20000, alphaFloor: 40, scale: 0.4, meta: {} }),
  // Pics de glace (P26, ligne 2, pièce d'une tuile : trois cônes à bout pourpre), les pointes du monde.
  peaks({ key: 'pk_spike', src: W7D, out: w7 + 'spike', pick: [3], cell: [200, 150], anchor: 'feet', groundY: 146, minArea: 20000, alphaFloor: 40, scale: 0.6, meta: {} }),
  // Blocs propres aux cimes (W07-18) : passage secret (0 normal, 1 fissures ambre, 2 ouvert) et bloc cassable (0 intact,
  // 1 fissuré, 2 éboulé ; 3–8 débris).
  peaks({ key: 'pk_secret', src: OB + 'W07-18-2_bloc-secret-cimes_3_v3.png', out: w7 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, alphaFloor: 40, scale: 192 / 524, meta: {} }),
  peaks({ key: 'pk_breakable', src: OB + 'W07-18-1_bloc-cassable-cimes_9_v3.png', out: w7 + 'breakable', cell: [208, 208], anchor: 'center', minArea: 3000, alphaFloor: 40, scale: 0.47, meta: {} }),
  // Plateformes lumineuses (W07-07, fond noir) : 6 images d'allumage (pas de 272 px), 4 d'extinction dessinées environ
  // 30 % plus grandes (pas de 400 px), ramenées à la taille de la première ligne ; la dalle au même endroit dans les deux.
  peaks({ key: 'pk_lumi_on', src: W7Q, out: w7 + 'lumi_on', crop: { left: 25, top: 250, width: 1632, height: 116 }, grid: [6, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [320, 128], scale: 1.1, minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } }),
  peaks({ key: 'pk_lumi_off', src: W7Q, out: w7 + 'lumi_off', crop: { left: 40, top: 578, width: 1600, height: 154 }, grid: [4, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 2, frames: [0, 1, 2], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [336, 128], scale: 0.83, minArea: 6, alphaMin: 12, meta: { fps: 10, loop: false } }),
  // Chaleur de lanterne (FX32, fond noir) : ligne 1, l'anneau ambré qui s'élargit ; ligne 2, le bloc de glace qui fond en
  // flaque et en vapeur (les murs de glace que la chaleur fait fondre).
  peaks({ key: 'fx_heat', src: W7H, out: w7 + 'heat', crop: { left: 0, top: 60, width: 1393, height: 390 }, grid: [5, 1], cellCut: true, feather: 6, blackKey: { gain: 1.6, floor: 6 }, anchor: 'grid', cell: [140, 196], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
  peaks({ key: 'pk_melt', src: W7H, out: w7 + 'melt', crop: { left: 0, top: 540, width: 1672, height: 240 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 3, floor: 8 }, anchor: 'grid', cell: [280, 240], scale: 1, minArea: 6, alphaMin: 12, meta: { fps: 8, loop: false } }),
);
IMAGES.push(
  // Sol des cimes : neige tassée en festons sur roche ardoise veinée de glace. Bande prise dans le milieu de la ligne 1
  // (sans galet ni veine), à l'échelle 0,6 ; embouts arrondis des pièces gauche et droite, bord intérieur fondu ;
  // remplissage dans le bloc carré (dessin 4), flancs pris sur ses bords, galets coupés effacés.
  { key: 'pk_ground_top', src: W7T, crop: { left: 680, top: 176, width: 180, height: 160 }, alphaFloor: 40, fadeBottom: 0.2, tileX: 0.15, height: 96, out: w7 + 'ground_top', pack: 'w07' },
  { key: 'pk_ground_fill', src: W7T, crop: { left: 72, top: 570, width: 340, height: 340 }, tileX: 0.2, tileY: 0.2, height: 192, out: w7 + 'ground_fill', pack: 'w07' },
  { key: 'pk_ground_cap_l', src: W7T, crop: { left: 15, top: 168, width: 150, height: 228 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, height: 137, out: w7 + 'ground_cap_l', pack: 'w07' },
  { key: 'pk_ground_cap_r', src: W7T, crop: { left: 1372, top: 168, width: 150, height: 228 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, height: 137, out: w7 + 'ground_cap_r', pack: 'w07' },
  { key: 'pk_ground_side_l', src: W7T, crop: { left: 58, top: 570, width: 110, height: 320 }, heal: [{ cx: 57, cy: 132, r: 26, feather: 6 }], narrow: { from: 'left', width: 70 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.45 }, tileY: 0.25, height: 144, out: w7 + 'ground_side_l', pack: 'w07' },
  { key: 'pk_ground_side_r', src: W7T, crop: { left: 322, top: 570, width: 112, height: 320 }, heal: [{ cx: 54, cy: 262, r: 24, feather: 6 }], narrow: { from: 'right', width: 70 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.45 }, tileY: 0.25, height: 144, out: w7 + 'ground_side_r', pack: 'w07' },
  { key: 'pk_ground_under', src: W7T, crop: { left: 190, top: 872, width: 130, height: 54 }, alphaFloor: 40, tileX: 0.15, height: 32, out: w7 + 'ground_under', pack: 'w07' },
  // Plateforme fine : la longue corniche de roche enneigée (W07-02, pièce 3), coupée entre ses galets et sa veine.
  { key: 'pk_plank_mid', src: W7P, crop: { left: 632, top: 240, width: 58, height: 110 }, alphaFloor: 40, height: 54, out: w7 + 'plank_mid', pack: 'w07' },
  { key: 'pk_plank_l', src: W7P, crop: { left: 508, top: 240, width: 62, height: 110 }, alphaFloor: 40, height: 54, out: w7 + 'plank_l', pack: 'w07' },
  { key: 'pk_plank_r', src: W7P, crop: { left: 822, top: 240, width: 48, height: 110 }, alphaFloor: 40, height: 54, out: w7 + 'plank_r', pack: 'w07' },
  // Glace glissante (P24, ligne 1) : bout gauche, milieu répété, bout droit ; posée au ras du sol, d'une tuile de haut.
  { key: 'pk_ice_l', src: W7D, crop: { left: 44, top: 208, width: 120, height: 168 }, alphaFloor: 40, height: 48, out: w7 + 'ice_l', pack: 'w07' },
  { key: 'pk_ice_mid', src: W7D, crop: { left: 640, top: 208, width: 380, height: 168 }, alphaFloor: 40, tileX: 0.12, height: 48, out: w7 + 'ice_mid', pack: 'w07' },
  { key: 'pk_ice_r', src: W7D, crop: { left: 1512, top: 208, width: 120, height: 168 }, alphaFloor: 40, height: 48, out: w7 + 'ice_r', pack: 'w07' },
  // Avalanche (P25) : le tas (0 au repos, 1 il tremble, 2 il se rompt), calé sur son bord gauche ; puis la coulée qui
  // dévale vers la droite (4 petite, 5 plus grosse, 6 au plus gros, 7 elle s'étale), calée sur son front.
  { key: 'pk_heap_0', src: W7A, crop: { left: 96, top: 178, width: 418, height: 212 }, alphaFloor: 40, height: 106, out: w7 + 'heap_0', pack: 'w07' },
  { key: 'pk_heap_1', src: W7A, crop: { left: 589, top: 178, width: 430, height: 212 }, alphaFloor: 40, height: 106, out: w7 + 'heap_1', pack: 'w07' },
  { key: 'pk_heap_2', src: W7A, crop: { left: 1085, top: 178, width: 540, height: 212 }, alphaFloor: 40, height: 106, out: w7 + 'heap_2', pack: 'w07' },
  { key: 'pk_slide_0', src: W7A, crop: { left: 15, top: 600, width: 280, height: 190 }, alphaFloor: 40, height: 158, out: w7 + 'slide_0', pack: 'w07' },
  { key: 'pk_slide_1', src: W7A, crop: { left: 312, top: 600, width: 400, height: 190 }, alphaFloor: 40, height: 158, out: w7 + 'slide_1', pack: 'w07' },
  { key: 'pk_slide_2', src: W7A, crop: { left: 714, top: 520, width: 520, height: 270 }, alphaFloor: 40, height: 224, out: w7 + 'slide_2', pack: 'w07' },
  { key: 'pk_slide_3', src: W7A, crop: { left: 1240, top: 680, width: 420, height: 110 }, alphaFloor: 40, height: 91, out: w7 + 'slide_3', pack: 'w07' },
  { key: 'pk_portal_frame', src: OB + 'W07-12_portail-cimes_1_v3.png', height: 360, out: w7 + 'portal_frame', pack: 'w07' },
  { key: 'pk_bg_sky', src: OB + 'W07-13-1_ciel-cimes_v3.png', heal: SUN7, tileX: 0.15, height: 1080, jpg: true, out: w7 + 'bg_sky', pack: 'w07' },
  { key: 'pk_sun', src: OB + 'W07-13-1_ciel-cimes_v3.png', heal: SUN7, healDiff: true, height: Math.round((2 * (SUN7.r + SUN7.feather) + 1) * 1080 / 941), jpg: true, out: w7 + 'sun_disc', pack: 'w07' },
  { key: 'pk_bg_far', src: OB + 'W07-13-2_lointain-cimes_v3.png', tileX: 0.12, height: 1080, out: w7 + 'bg_far', pack: 'w07' },
  { key: 'pk_bg_midfar', src: OB + 'W07-13-3_intermediaire-cimes_v3.png', alphaFloor: 40, tileX: 0.12, height: 1080, out: w7 + 'bg_midfar', pack: 'w07' },
  { key: 'pk_bg_midnear', src: OB + 'W07-13-4_proche-cimes_v3.png', tileX: 0.12, height: 1080, out: w7 + 'bg_midnear', pack: 'w07' },
);

// Givrelune (G07), gardienne des cimes, lot `boss7` : au sol, chaque planche calée sur ses pieds, à l'échelle de l'attente
// (B, ≈ 400 px de haut) : vol (C) dessiné à 60 %, avertissement (D) et apaisement (I) plus grands, bond (G) plus petit.
// Portrait (J) pour la fin et le carnet.
const givre = (key, src, scale, fps, loop = false) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [600, 460], anchor: 'feet', groundY: 452,
  minArea: 20000, alphaFloor: 40, scale, pack: 'boss7', meta: { fps, loop },
});
SHEETS.push(
  givre('givre_idle', 'G07-B_givrelune_attente_6_v3.png', 0.75, 6, true),
  givre('givre_fly', 'G07-C_givrelune_vol_8_v3.png', 0.75 / 0.6, 10, true),
  givre('givre_warn', 'G07-D_givrelune_avertissement_4_v3.png', 0.75 / 1.17, 6),
  givre('givre_gust', 'G07-E_givrelune_attaque1-rafale_6_v3.png', 0.75, 10),
  givre('givre_hover', 'G07-F_givrelune_attaque2-blocs_6_v3.png', 0.75, 8, true),
  givre('givre_bound', 'G07-G_givrelune_attaque3-bond_6_v3.png', 0.75 / 0.81, 9),
  givre('givre_recover', 'G07-H_givrelune_recuperation_4_v3.png', 0.75 / 1.3, 5),
  givre('givre_appease', 'G07-I_givrelune_apaisement_6_v3.png', 0.75 / 1.11, 5),
);
// Bouquetin de glace (MG19), mini-gardien des cimes, lot `mini7` : au sol, à l'échelle de l'attente (B) ; avertissement
// (D) dessiné à 90 %, charge (E) à 57 %.
const mg19 = (key, file, scale, fps, loop = false) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [600, 520], anchor: 'feet', groundY: 512,
  minArea: 20000, alphaFloor: 40, scale, pack: 'mini7', meta: { fps, loop },
});
SHEETS.push(
  mg19('mg19_idle', 'MG19-B_bouquetin-glace_attente_4_v3.png', 0.8, 5, true),
  mg19('mg19_warn', 'MG19-D_bouquetin-glace_avertissement_4_v3.png', 0.8 / 0.9, 7),
  mg19('mg19_charge', 'MG19-E_bouquetin-glace_charge_6_v3.png', 0.8 / 0.57, 12, true),
  mg19('mg19_appease', 'MG19-I_bouquetin-glace_apaisement_4_v3.png', 0.8, 4),
);
// Crabe-ermite géant (MG22), mini-gardien de la lagune, lot `mini8` : dans la case du bouquetin, à sa taille (462 px de
// haut). Attente (B) et avertissement (D) à 81 % ; frappe-marche (E), dessinée plus petite (395 px contre 570), à 117 % :
// 0 pinces levées, 1 elles s'abattent, 2 pressées sur le sable, 3–5 il marche. Apaisement (I), dessiné 5 % plus grand que
// l'attente, à 77,5 %.
const mg22 = (key, file, scale, fps, loop = false) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [600, 520], anchor: 'feet', groundY: 512,
  minArea: 20000, alphaFloor: 40, scale, pack: 'mini8', meta: { fps, loop },
});
SHEETS.push(
  mg22('mg22_idle', 'MG22-B_crabe-ermite-geant_attente_4_v3.png', 0.81, 5, true),
  mg22('mg22_warn', 'MG22-D_crabe-ermite-geant_avertissement_4_v3.png', 0.82, 7),
  mg22('mg22_act', 'MG22-E_crabe-ermite-geant_frappe-marche_6_v3.png', 1.17, 9),
  mg22('mg22_appease', 'MG22-I_crabe-ermite-geant_apaisement_4_v3.png', 0.775, 4),
);
IMAGES.push(
  { key: 'givre_portrait', src: EN + 'G07-J_givrelune_portrait_1_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/givre_portrait' },
  { key: 'mg19_portrait', src: EN + 'MG19-J_bouquetin-glace_portrait_1_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/mg19_portrait' },
  { key: 'bg_arena_w07', src: OB + 'W07-15_arene-givrelune_v3.png', height: 1080, jpg: true, pack: 'boss7', out: 'worlds/w07/bg_arena' },
);

// ── Monde 8 : lagune des coraux, chapitre 1 (W08-01 à W08-10, guide § 12.46). Tout est dans le lot `w08`, chargé à
// l'entrée des niveaux du monde ; Corallène (G08) dans le lot `boss8`. Sable crème sur roche de corail orangé, lagune
// turquoise ; le pourpre ne marque que les dangers (oursins, marée montante), l'ambre que la lumière de la lanterne.
const W8T = OB + 'W08-01_terrain-lagune-corail_6_v3.png';
const W8P = OB + 'W08-02_plateformes-architecture-lagune_12_v3.png';
const W8M = OB + 'W08-06_mecanismes-lagune_16_v3.png';
const W8Q = OB + 'W08-07_plateforme-lumineuse-lagune_10_v3_fond-noir.png';
const W8D = OB + 'P27-P29_courant-oursins-maree_11_v3.png';
const W8B = OB + 'FX33_bulle-air_12_v3_fond-noir.png';
const EN29A = EN + 'EN29-A_bernard-ermite_concept_10_v3.png', EN29B = EN + 'EN29-B_bernard-ermite_marche-cachette_6_v3.png';
const EN30A = EN + 'EN30-A_oursin-roulant_concept_10_v3.png', EN30B = EN + 'EN30-B_oursin-roulant_roulade_8_v3.png';
const EN31A = EN + 'EN31-A_poisson-globe_concept_10_v3.png', EN31B = EN + 'EN31-B_poisson-globe_gonflement_6_v3.png';
const EN32A = EN + 'EN32-A_anemone-claquante_concept_10_v3.png', EN32B = EN + 'EN32-B_anemone-claquante_alerte-claque_6_v3.png';
const EN55A = EN + 'EN55-A_mouette-corail_concept_10_v3.png', EN55B = EN + 'EN55-B_mouette-corail_plane-pique_6_v3.png';
const EN56A = EN + 'EN56-A_crevette-sauteuse_concept_10_v3.png';
const EN56B = EN + 'EN56-B_crevette-sauteuse_saut_6_v3.png';
const w8 = 'worlds/w08/';
const lagoon = (sheet) => ({ ...sheet, pack: 'w08' });
/** Ennemi de la lagune : planches A (attente 2–5, apaisement 6–9) et B, dans une case au repère des pieds de l'ennemi
 *  qui a le même comportement. */
const coral = (name, a, b, cell, groundY, scaleA, scaleB, extraB = {}) => {
  const base = { cell, anchor: 'feet', groundY, minArea: 8000, alphaFloor: 40 };
  const out = k => 'characters/enemies/' + name + '_' + k;
  return [
    { key: name + '_idle', src: a, out: out('idle'), pick: [2, 3, 4, 5], scale: scaleA, meta: { fps: 6, loop: true }, ...base },
    { key: name + '_shelter', src: a, out: out('shelter'), pick: [6, 7, 8, 9], scale: scaleA, meta: { fps: 8, loop: false }, ...base },
    { key: name + '_move', src: b, out: out('move'), scale: scaleB, meta: { fps: 10, loop: true }, ...base, ...extraB },
  ].map(lagoon);
};
SHEETS.push(
  // Ennemis. Bernard-l'ermite (EN29) = tortue de vase (il marche, rentre dans sa coquille, qui fait rebondir) : B seule,
  // 0–2 marche, 3 il s'arrête, 4 yeux seuls, 5 coquille vide ; la coquille fermée a la hauteur de celle de l'escargot.
  // Oursin roulant (EN30) = pingouin-luge (il se met en boule et roule droit devant) : B, huit huitièmes de tour calés sur
  // le milieu de la boule (`mass`). Poisson-globe (EN31) = écureuil à ressort (il flotte au ras du sable, se gonfle et
  // bondit trois fois) : B 0 normal, 1–3 il gonfle, 4 il dégonfle, 5 un peu étourdi. Anémone claqueuse (EN32) = crabe-
  // géode sans marche ni élan (elle tremble, se referme en bouton, se rouvre) : B 0 ouverte, 1–2 elle tremble, 3–4 bouton
  // fermé, 5 elle se rouvre.
  lagoon({ key: 'hermit', src: EN29B, out: 'characters/enemies/hermit', cell: [220, 160], anchor: 'feet', groundY: 154, minArea: 8000, alphaFloor: 40, scale: 0.44, meta: { fps: 8, loop: false } }),
  lagoon({ key: 'hermit_idle', src: EN29A, out: 'characters/enemies/hermit_idle', pick: [2, 3, 4, 5], cell: [220, 160], anchor: 'feet', groundY: 154, minArea: 8000, alphaFloor: 40, scale: 0.5, meta: { fps: 6, loop: true } }),
  ...coral('urchin', EN30A, EN30B, [330, 280], 271, 0.5, 0.42, { anchor: 'mass', dy: 54 }),
  ...coral('puffer', EN31A, EN31B, [380, 310], 290, 0.55, 0.5),
  ...coral('anemone', EN32A, EN32B, [300, 280], 272, 0.62, 0.45),
  // Chapitre 2. Mouette de corail (EN55) = corbeau-brindilles (posée sur son perchoir, le pilier de coquilles, elle pique
  // là où elle a vu le panda) : A dans la case du corbeau (attente 2–5, apaisement 6–9), B 0–2 plané ailes ouvertes, 3–5
  // piqué ailes repliées, calées sur le milieu du corps (`mass`).
  lagoon({ key: 'gull_idle', src: EN55A, out: 'characters/enemies/gull_idle', pick: [2, 3, 4, 5], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, alphaFloor: 40, scale: 0.64, meta: { fps: 6, loop: true } }),
  lagoon({ key: 'gull_shelter', src: EN55A, out: 'characters/enemies/gull_shelter', pick: [6, 7, 8, 9], cell: [220, 190], anchor: 'feet', groundY: 184, minArea: 8000, alphaFloor: 40, scale: 0.64, meta: { fps: 8, loop: false } }),
  lagoon({ key: 'gull_fly', src: EN55B, out: 'characters/enemies/gull_fly', cell: [230, 190], anchor: 'mass', minArea: 8000, alphaFloor: 40, scale: 0.6, meta: { fps: 10, loop: true } }),
  // Crevette sauteuse (EN56) = grenouille de nacre (elle se ramasse, puis bondit en arc vers le panda) : A dans la case de
  // la grenouille, au même repère des pieds. B : 0 ramassée en C, 1 poussée, 2 droite en l'air, 3 cambrée, 4 queue sous
  // le ventre, 5 posée ; `shrimp_hop` garde 5, 0, 2, 4 (posée, ramassée, en l'air, réception), comme `frog_hop`.
  lagoon({ key: 'shrimp_idle', src: EN56A, out: 'characters/enemies/shrimp_idle', pick: [2, 3, 4, 5], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.48, meta: { fps: 6, loop: true } }),
  lagoon({ key: 'shrimp_hop', src: EN56B, out: 'characters/enemies/shrimp_hop', pick: [5, 0, 2, 4], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.48, meta: { fps: 10, loop: false } }),
  lagoon({ key: 'shrimp_shelter', src: EN56A, out: 'characters/enemies/shrimp_shelter', pick: [6, 7, 8, 9], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.48, meta: { fps: 8, loop: false } }),
  // Décor : grands éléments (palmier, corail-éventail, corail-cerveau, barque échouée, rocher aux oursins verts, algues),
  // petits (coquillage, conque, deux algues, corail, corail turquoise, filet, ancre, seau, petit crabe), architecture
  // (arche, corail-arbre, épave, phare, pilier de coquilles, grotte), avant-plan.
  lagoon({ key: 'lg_big', src: OB + 'W08-03_grands-elements-decor-lagune_6_v3.png', out: w8 + 'big', cell: [480, 560], anchor: 'feet', groundY: 552, minArea: 8000, alphaFloor: 40, scale: 1, meta: {} }),
  lagoon({ key: 'lg_item', src: OB + 'W08-04_petits-elements-decor-lagune_10_v3.png', out: w8 + 'item', cell: [320, 320], anchor: 'feet', groundY: 316, minArea: 8000, alphaFloor: 40, scale: 0.66, meta: {} }),
  lagoon({ key: 'lg_arch', src: W8P, out: w8 + 'arch', pick: [6, 7, 8, 9, 10, 11], cell: [360, 310], anchor: 'feet', groundY: 304, minArea: 8000, alphaFloor: 40, scale: 0.95, meta: {} }),
  // Plateformes qui font la navette (W08-02, ligne 1 : roche de corail courte, dalle de sable, long récif), calées sur
  // leur dessus.
  lagoon({ key: 'lg_plat', src: W8P, out: w8 + 'plat', pick: [0, 1, 2], cell: [260, 100], padX: 4, anchor: 'top', topY: 4, minArea: 8000, alphaFloor: 40, scale: 0.655, meta: {} }),
  lagoon({ key: 'lg_fg', src: OB + 'W08-14_avant-plan-lagune_5_v3.png', out: w8 + 'fg', cell: [500, 450], anchor: 'center', minArea: 8000, alphaFloor: 40, scale: 0.6, meta: {} }),
  // Mécanismes (W08-06), chaque ligne découpée par cases (le même objet au même endroit) : bulle porteuse (0 elle naît,
  // 1 à demi, 2 pleine, 3 elle éclate en gouttes) ; coquillage-souffleur (0 fermé, 1 il s'ouvre, 2 grand ouvert, 3 grand
  // ouvert, des bulles qui montent) ; poteau de marée (0 sec, 1 à 3 l'eau monte d'un anneau à l'autre).
  lagoon({ key: 'lg_bubble', src: W8M, out: w8 + 'bubble', cells: [[0, 20, 310, 310], [310, 20, 310, 310], [620, 20, 310, 310], [930, 20, 310, 310]], anchor: 'grid', cell: [186, 186], scale: 0.6, alphaFloor: 40, minArea: 6, meta: { fps: 8, loop: false } }),
  lagoon({ key: 'lg_shell', src: W8M, out: w8 + 'shell', cells: [[40, 330, 300, 290], [350, 330, 300, 290], [640, 330, 300, 290], [945, 330, 300, 290]], anchor: 'grid', cell: [180, 174], scale: 0.6, alphaFloor: 40, minArea: 6, meta: { fps: 6, loop: false } }),
  lagoon({ key: 'lg_post', src: W8M, out: w8 + 'post', cells: [[60, 880, 250, 340], [360, 880, 250, 340], [660, 880, 250, 340], [960, 880, 250, 340]], anchor: 'grid', cell: [200, 272], scale: 0.8, alphaFloor: 40, minArea: 6, meta: {} }),
  // Corail à rallumer (O29) : 0 terne et gris, 1 il reprend ses couleurs par la base, 2 éclatant. Les relais de la lagune
  // (la lanterne le rallume) et les trois coraux de l'arène de Corallène.
  lagoon({ key: 'lg_coral', src: OB + 'O29_corail-a-rallumer_3_v3.png', out: w8 + 'coral', cells: [[20, 20, 700, 640], [740, 20, 700, 640], [1460, 20, 700, 640]], anchor: 'grid', cell: [300, 274], scale: 0.42, alphaFloor: 40, minArea: 6, meta: {} }),
  // Rochers aux oursins (P28, ligne 2) : le petit rocher à deux oursins, les pointes du monde.
  lagoon({ key: 'lg_spike', src: W8D, out: w8 + 'spike', crop: { left: 0, top: 330, width: 1672, height: 280 }, pick: [0], cell: [240, 200], anchor: 'feet', groundY: 194, minArea: 20000, alphaFloor: 40, scale: 0.55, meta: {} }),
  // Blocs propres à la lagune (W08-18) : passage secret (0 normal, 1 fissures ambre, 2 ouvert) et bloc cassable (0 intact,
  // 1 fissuré, 2 éboulé ; 3–8 débris).
  lagoon({ key: 'lg_secret', src: OB + 'W08-18_bloc-secret-lagune_3_v3.png', out: w8 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, alphaFloor: 40, scale: 192 / 506, meta: {} }),
  lagoon({ key: 'lg_breakable', src: OB + 'W08-18_bloc-cassable-lagune_9_v3.png', out: w8 + 'breakable', cell: [208, 208], anchor: 'center', minArea: 3000, alphaFloor: 40, scale: 0.472, meta: {} }),
  // Plateformes lumineuses (W08-07, fond noir) : 6 images d'allumage, 4 d'extinction dessinées environ 30 % plus grandes,
  // ramenées à la taille de la première ligne.
  lagoon({ key: 'lg_lumi_on', src: W8Q, out: w8 + 'lumi_on', crop: { left: 20, top: 215, width: 1632, height: 110 }, grid: [6, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [320, 128], scale: 1.1, minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } }),
  lagoon({ key: 'lg_lumi_off', src: W8Q, out: w8 + 'lumi_off', crop: { left: 60, top: 570, width: 1540, height: 135 }, grid: [4, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 2, frames: [0, 1, 2], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [336, 128], scale: 0.85, minArea: 6, alphaMin: 12, meta: { fps: 10, loop: false } }),
  // Bulle d'air (FX33, fond noir) : elle se forme, flotte (une boucle douce), éclate en gouttes ; le pouvoir de W08-04, le
  // panda enfermé dedans.
  lagoon({ key: 'fx_airform', src: W8B, out: w8 + 'airform', crop: { left: 0, top: 45, width: 1672, height: 260 }, grid: [4, 1], cellCut: true, feather: 6, blackKey: { gain: 2, floor: 6 }, anchor: 'grid', cell: [256, 256], scale: 0.6, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
  lagoon({ key: 'fx_airfloat', src: W8B, out: w8 + 'airfloat', crop: { left: 0, top: 320, width: 1672, height: 290 }, grid: [4, 1], cellCut: true, feather: 6, blackKey: { gain: 2, floor: 6 }, anchor: 'grid', cell: [256, 256], scale: 0.6, minArea: 6, alphaMin: 12, meta: { fps: 5, loop: true } }),
  lagoon({ key: 'fx_airpop', src: W8B, out: w8 + 'airpop', crop: { left: 0, top: 610, width: 1672, height: 300 }, grid: [4, 1], cellCut: true, feather: 6, blackKey: { gain: 2, floor: 6 }, anchor: 'grid', cell: [256, 256], scale: 0.6, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
);
IMAGES.push(
  // Sol de la lagune : sable crème festonné sur roche de corail orangé. Bande prise dans la pièce de gauche de la ligne 1
  // (entre son algue et le bout coupé, sans coquillage), fondue en bas dans la roche du remplissage ; embouts arrondis des
  // pièces gauche et droite ; remplissage dans le bloc carré (dessin 4), flancs pris sur ses bords.
  { key: 'lg_ground_top', src: W8T, crop: { left: 340, top: 196, width: 146, height: 150 }, alphaFloor: 40, fadeBottom: 0.2, tileX: 0.15, height: 96, out: w8 + 'ground_top', pack: 'w08' },
  { key: 'lg_ground_fill', src: W8T, crop: { left: 112, top: 552, width: 312, height: 312 }, tileX: 0.2, tileY: 0.2, height: 192, out: w8 + 'ground_fill', pack: 'w08' },
  { key: 'lg_ground_cap_l', src: W8T, crop: { left: 66, top: 196, width: 150, height: 206 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, height: 132, out: w8 + 'ground_cap_l', pack: 'w08' },
  { key: 'lg_ground_cap_r', src: W8T, crop: { left: 1316, top: 196, width: 150, height: 206 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, height: 132, out: w8 + 'ground_cap_r', pack: 'w08' },
  { key: 'lg_ground_side_l', src: W8T, crop: { left: 98, top: 560, width: 110, height: 300 }, narrow: { from: 'left', width: 70 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.45 }, tileY: 0.25, height: 144, out: w8 + 'ground_side_l', pack: 'w08' },
  { key: 'lg_ground_side_r', src: W8T, crop: { left: 324, top: 560, width: 112, height: 300 }, narrow: { from: 'right', width: 70 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.45 }, tileY: 0.25, height: 144, out: w8 + 'ground_side_r', pack: 'w08' },
  { key: 'lg_ground_under', src: W8T, crop: { left: 150, top: 826, width: 130, height: 48 }, alphaFloor: 40, tileX: 0.15, height: 30, out: w8 + 'ground_under', pack: 'w08' },
  // Plateforme fine : la dalle de sable (W08-02, pièce 2). Son bout droit porte un coquillage : c'est le bout gauche
  // retourné (`flop`).
  { key: 'lg_plank_mid', src: W8P, crop: { left: 336, top: 244, width: 84, height: 100 }, alphaFloor: 40, height: 50, out: w8 + 'plank_mid', pack: 'w08' },
  { key: 'lg_plank_l', src: W8P, crop: { left: 268, top: 244, width: 64, height: 100 }, alphaFloor: 40, height: 50, out: w8 + 'plank_l', pack: 'w08' },
  { key: 'lg_plank_r', src: W8P, crop: { left: 268, top: 244, width: 64, height: 100 }, flop: true, alphaFloor: 40, height: 50, out: w8 + 'plank_r', pack: 'w08' },
  // Eau de la lagune (W08-06, ligne 3, dessin 9) : la crête de la vague et le corps aux reflets, répétables.
  { key: 'lg_water_top', src: W8M, crop: { left: 44, top: 706, width: 262, height: 58 }, alphaFloor: 40, fadeBottom: 0.27, tileX: 0.12, height: 44, out: w8 + 'water_top', pack: 'w08' },
  { key: 'lg_water_body', src: W8M, crop: { left: 60, top: 768, width: 230, height: 38 }, tileX: 0.2, tileY: 0.3, height: 64, out: w8 + 'water_body', pack: 'w08' },
  // Courant marin (P27, ligne 1, dessin 1) : bande turquoise aux traînées en flèches, répétée sur la zone du courant ; le
  // jeu la fait défiler. Marée montante (P29, ligne 3, dessin 8) : crête pourpre, répétée sur la largeur de la marée.
  { key: 'lg_current', src: W8D, crop: { left: 48, top: 146, width: 352, height: 128 }, alphaFloor: 40, tileX: 0.12, height: 60, out: w8 + 'current', pack: 'w08' },
  { key: 'lg_tide_top', src: W8D, crop: { left: 48, top: 688, width: 356, height: 112 }, alphaFloor: 40, tileX: 0.12, height: 72, out: w8 + 'tide_top', pack: 'w08' },
  { key: 'lg_portal_frame', src: OB + 'W08-12_portail-lagune_v3.png', height: 360, out: w8 + 'portal_frame', pack: 'w08' },
  { key: 'lg_bg_sky', src: OB + 'W08-13_parallaxe-couche1-ciel-mer_v3.png', tileX: 0.15, height: 1080, jpg: true, out: w8 + 'bg_sky', pack: 'w08' },
  { key: 'lg_bg_far', src: OB + 'W08-13_parallaxe-couche2-lointain_v3.png', tileX: 0.12, height: 1080, out: w8 + 'bg_far', pack: 'w08' },
  { key: 'lg_bg_midfar', src: OB + 'W08-13_parallaxe-couche3-intermediaire_v3.png', alphaFloor: 40, tileX: 0.12, height: 1080, out: w8 + 'bg_midfar', pack: 'w08' },
  { key: 'lg_bg_midnear', src: OB + 'W08-13_parallaxe-couche4-proche_v3.png', tileX: 0.12, height: 1080, out: w8 + 'bg_midnear', pack: 'w08' },
);

// Corallène (G08), gardienne de la lagune, lot `boss8` : un hippocampe qui flotte debout, chaque planche calée sur le
// bout de sa queue, à l'échelle de l'attente (B, ≈ 410 px de haut) ; nage (C) dessinée 1,36 fois plus petite.
// Portrait (J) pour la fin et le carnet.
const coralene = (key, src, scale, fps, loop = false) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [440, 500], anchor: 'feet', groundY: 490,
  minArea: 20000, alphaFloor: 40, scale, pack: 'boss8', meta: { fps, loop },
});
SHEETS.push(
  coralene('coral_idle', 'G08-B_corallene_attente_6_v3.png', 0.7, 6, true),
  coralene('coral_swim', 'G08-C_corallene_nage_8_v3.png', 0.7 * 1.36, 10, true),
  coralene('coral_warn', 'G08-D_corallene_avertissement_4_v3.png', 0.7, 6),
  coralene('coral_bubbles', 'G08-E_corallene_attaque1-bulles_6_v3.png', 0.7, 9),
  coralene('coral_tide', 'G08-F_corallene_attaque2-maree_6_v3.png', 0.7, 8),
  coralene('coral_spin', 'G08-G_corallene_attaque3-courant_6_v3.png', 0.7, 9),
  coralene('coral_recover', 'G08-H_corallene_recuperation_4_v3.png', 0.7, 5),
  coralene('coral_appease', 'G08-I_corallene_apaisement_6_v3.png', 0.7, 5),
);
IMAGES.push(
  { key: 'coral_portrait', src: EN + 'G08-J_corallene_portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/coral_portrait' },
  { key: 'mg22_portrait', src: EN + 'MG22-J_crabe-ermite-geant_portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/mg22_portrait' },
  { key: 'bg_arena_w08', src: OB + 'W08-15_arene-corallene_fond_v3.png', height: 1080, jpg: true, pack: 'boss8', out: 'worlds/w08/bg_arena' },
);

// ── Monde 9 : forges endormies (W09-01 à W09-20, guide § 12.50). Tout est dans le lot `w09`, chargé à l'entrée des
// niveaux du monde ; Braséole (G09) dans le lot `boss9`, le golem de lave froide (MG25) dans `mini9`. Basalte en colonnes
// sur roche de cendre veinée de braise rouge-orangé sombre, laiton terne ; le pourpre ne marque que les dangers (coulée,
// grille de vapeur, piston), l'ambre que la lumière de la lanterne.
const W9T = OB + 'W09-01_terrain-forges_6_v3.png';
const W9P = OB + 'W09-02_plateformes-architecture-forges_12_v3.png';
const W9M = OB + 'W09-06_mecanismes-forges_16_v3.png';
const W9Q = OB + 'W09-07_plateforme-lumineuse-forges_10_v3_fond-noir.png';
const W9D = OB + 'P30-P32_coulee-grille-vapeur-piston_11_v3.png';
const W9E = OB + 'FX34_coeur-braise_12_v3_fond-noir.png';
const EN33A = EN + 'EN33-A_escargot-lave_10_v3.png', EN33B = EN + 'EN33-B_escargot-lave_reptation_6_v3.png';
const EN34A = EN + 'EN34-A_boule-suie_10_v3.png', EN34B = EN + 'EN34-B_boule-suie_vol_6_v3.png';
const EN35A = EN + 'EN35-A_marteau-pilon_10_v3.png', EN35B = EN + 'EN35-B_marteau-pilon_frappe_6_v3.png';
const EN36A = EN + 'EN36-A_fourmi-cuivre_10_v3.png', EN36B = EN + 'EN36-B_fourmi-cuivre_marche_6_v3.png';
const EN57A = EN + 'EN57-A_chaudron-sautillant_10_v3.png', EN57B = EN + 'EN57-B_chaudron-sautillant_saut_6_v3.png';
const EN58A = EN + 'EN58-A_etincelle-errante_10_v3.png', EN58B = EN + 'EN58-B_etincelle-errante_vol_6_v3.png';
const w9 = 'worlds/w09/';
const forge = (sheet) => ({ ...sheet, pack: 'w09' });
/** Ennemi des forges : planches A (attente 2–5, apaisement 6–9) et B, dans la case de l'ennemi qui a le même comportement,
 *  au même repère des pieds. */
const ember = (name, a, b, cell, groundY, scaleA, scaleB, extraB = {}) => {
  const base = { cell, anchor: 'feet', groundY, minArea: 8000, alphaFloor: 40 };
  const out = k => 'characters/enemies/' + name + '_' + k;
  return [
    { key: name + '_idle', src: a, out: out('idle'), pick: [2, 3, 4, 5], scale: scaleA, meta: { fps: 6, loop: true }, ...base },
    { key: name + '_shelter', src: a, out: out('shelter'), pick: [6, 7, 8, 9], scale: scaleA, meta: { fps: 8, loop: false }, ...base },
    { key: name + '_move', src: b, out: out('move'), scale: scaleB, meta: { fps: 10, loop: true }, ...base, ...extraB },
  ].map(forge);
};
SHEETS.push(
  // Ennemis. Escargot de lave (EN33) = escargot de mousse (il rampe ; sauté dessus, il rentre dans sa coquille, qui fait
  // rebondir) : `lavasnail` garde de A le profil (2), l'œil qui se ferme (7), le sourire (8) et la tête rentrée (9) ; B six
  // temps de reptation. Boule de suie (EN34) = luciole d'ombre (elle traverse son couloir d'un trait) : B six battements
  // d'ailes calés sur le milieu du corps (`mass`). Marteau-pilon (EN35) = anémone claqueuse (il se lève, frappe le sol sur
  // place, reste écrasé un moment puis se relève) : B 0 posé, 1–2 il se lève, 3 il frappe, 4 écrasé, 5 il se relève ; B
  // dessinée 1,25 fois plus grande que A. Fourmi de cuivre (EN36) = scarabée de cuivre (elle patrouille, vite) : B six pas.
  forge({ key: 'lavasnail', src: EN33A, out: 'characters/enemies/lavasnail', pick: [2, 7, 8, 9], cell: [220, 160], anchor: 'feet', groundY: 154, minArea: 8000, alphaFloor: 40, scale: 0.57, meta: { fps: 8, loop: false } }),
  forge({ key: 'lavasnail_move', src: EN33B, out: 'characters/enemies/lavasnail_move', cell: [220, 160], anchor: 'feet', groundY: 154, minArea: 8000, alphaFloor: 40, scale: 0.54, meta: { fps: 6, loop: true } }),
  forge({ key: 'lavasnail_idle', src: EN33A, out: 'characters/enemies/lavasnail_idle', pick: [2, 3, 4, 5], cell: [220, 160], anchor: 'feet', groundY: 154, minArea: 8000, alphaFloor: 40, scale: 0.57, meta: { fps: 6, loop: true } }),
  ...ember('soot', EN34A, EN34B, [240, 210], 204, 0.6, 0.5, { anchor: 'mass', dy: 8 }),
  ...ember('hammer', EN35A, EN35B, [300, 280], 272, 0.5, 0.4),
  ...ember('ant', EN36A, EN36B, [300, 225], 216, 0.5, 0.46),
  // Chapitre 2. Chaudron sautillant (EN57) = crevette sauteuse (il se ramasse, puis bondit en arc vers le panda) : B 0
  // ramassé, 1 poussée, 2 en l'air, 3 penché, 4 réception, 5 debout ; posé sur la ligne des pieds (les sauts, dessinés le
  // long d'un arc, reviennent sur une même ligne) ; `cauldron_hop` garde 5, 0, 2, 4 ; B dessinée 1,2 fois plus grande que
  // A. Étincelle errante (EN58) = poisson-volant (elle file d'un bout à l'autre de son vol, se repose, repart) : B six
  // temps de flottement, posés sur le bas du corps (la pointe de la flamme change de hauteur).
  forge({ key: 'cauldron_idle', src: EN57A, out: 'characters/enemies/cauldron_idle', pick: [2, 3, 4, 5], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.5, meta: { fps: 6, loop: true } }),
  forge({ key: 'cauldron_hop', src: EN57B, out: 'characters/enemies/cauldron_hop', pick: [5, 0, 2, 4], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.42, meta: { fps: 10, loop: false } }),
  forge({ key: 'cauldron_shelter', src: EN57A, out: 'characters/enemies/cauldron_shelter', pick: [6, 7, 8, 9], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.5, meta: { fps: 8, loop: false } }),
  ...ember('spark', EN58A, EN58B, [200, 170], 164, 0.46, 0.32),
  // Décor : grands éléments (forge éteinte, roue de laiton, tas de minerai, chaudron renversé, colonne brisée, arbre
  // calciné), petits (deux tas de charbon, pince, marteau, seau de cendres, chaîne, lingots, fumerolle éteinte, engrenage
  // tombé, enclume), architecture (arche de basalte, pile de colonnes, cheminée froide, soufflet, porte de mine, coude de
  // laiton), avant-plan (chaîne, tuyau, tas de minerai, colonne, engrenage).
  forge({ key: 'fo_big', src: OB + 'W09-03_grands-elements-decor-forges_6_v3.png', out: w9 + 'big', cell: [480, 560], anchor: 'feet', groundY: 552, minArea: 8000, alphaFloor: 40, scale: 1, meta: {} }),
  forge({ key: 'fo_item', src: OB + 'W09-04_petits-elements-decor-forges_10_v3.png', out: w9 + 'item', cell: [320, 320], anchor: 'feet', groundY: 316, minArea: 8000, alphaFloor: 40, scale: 0.66, meta: {} }),
  forge({ key: 'fo_arch', src: W9P, out: w9 + 'arch', pick: [6, 7, 8, 9, 10, 11], cell: [360, 310], anchor: 'feet', groundY: 304, minArea: 8000, alphaFloor: 40, scale: 0.95, meta: {} }),
  // Plateformes qui font la navette (W09-02, ligne 1 : dalle de basalte, bloc hexagonal, grande dalle de forge), calées
  // sur leur dessus.
  forge({ key: 'fo_plat', src: W9P, out: w9 + 'plat', pick: [0, 1, 2], cell: [260, 112], padX: 4, anchor: 'top', topY: 4, minArea: 8000, alphaFloor: 40, scale: 0.68, meta: {} }),
  forge({ key: 'fo_fg', src: OB + 'W09-14_avant-plan-forges_5_v3.png', out: w9 + 'fg', cell: [500, 450], anchor: 'center', minArea: 8000, alphaFloor: 40, scale: 0.6, meta: {} }),
  // Mécanismes (W09-06), chaque ligne découpée par cases (le même objet au même endroit) : geyser (0 un filet, 1 il monte,
  // 2 pleine hauteur, 3 il retombe), réveillé par le cœur de braise ; roche tiède (0 pierre grise, 1 croûte fendue,
  // 2 braises, 3 lave), la planche fragile du monde : elle s'amollit sous le poids et fond dans la lave, puis durcit de
  // nouveau ; vanne de laiton (rayon repère à midi, 3 h, 6 h, 9 h), le levier du monde.
  forge({ key: 'fo_geyser', src: W9M, out: w9 + 'geyser', cells: [[33, 20, 300, 395], [332, 20, 300, 395], [628, 20, 300, 395], [926, 20, 300, 395]], anchor: 'grid', cell: [150, 198], scale: 0.5, alphaFloor: 40, minArea: 6, meta: { fps: 8, loop: false } }),
  forge({ key: 'fo_rock', src: W9M, out: w9 + 'rock', cells: [[935, 470, 290, 160], [633, 470, 290, 160], [333, 470, 290, 160], [30, 470, 290, 160]], anchor: 'grid', cell: [209, 115], scale: 0.72, alphaFloor: 40, minArea: 6, meta: {} }),
  forge({ key: 'fo_valve', src: W9M, out: w9 + 'valve', cells: [[30, 675, 300, 275], [328, 675, 300, 275], [626, 675, 300, 275], [925, 675, 300, 275]], anchor: 'grid', cell: [180, 165], scale: 0.6, alphaFloor: 40, minArea: 6, meta: {} }),
  // Forge à rallumer (O30) : 0 éteinte et froide, 1 braises qui rougeoient, 2 feu vif. Les relais des forges (le cœur de
  // braise les rallume) et les trois forges de l'arène de Braséole.
  forge({ key: 'fo_forge', src: OB + 'O30_forge-a-rallumer_3_v3.png', out: w9 + 'forge', cells: [[90, 40, 610, 640], [768, 40, 610, 640], [1447, 40, 610, 640]], anchor: 'grid', cell: [256, 269], scale: 0.42, alphaFloor: 40, minArea: 6, meta: {} }),
  // Dangers (P30 à P32) : coulée qui sort de son bec (0 un filet, 1 elle descend, 2 large, 3 la croûte se fige) ; grille de
  // vapeur (0 froide, 1 elle siffle, 2 le jet) ; le jeu prolonge la coulée et le jet jusqu'où ils vont. Le haut du jet de
  // la grille touche la case de la dernière coulée, et la croûte de celle-ci la case du jet : chacun est effacé de l'autre.
  forge({ key: 'fo_spout', src: W9D, out: w9 + 'spout', cells: [[132, 20, 320, 300], [506, 20, 320, 300], [879, 20, 320, 300], [1253, 20, 320, 300]], erase: [[1150, 272, 1325, 330]], anchor: 'grid', cell: [141, 132], scale: 0.44, alphaFloor: 40, minArea: 6, meta: {} }),
  forge({ key: 'fo_grate', src: W9D, out: w9 + 'grate', cells: [[240, 260, 300, 320], [684, 260, 300, 320], [1124, 260, 300, 320]], erase: [[1325, 255, 1430, 292]], anchor: 'grid', cell: [141, 150], scale: 0.47, alphaFloor: 40, minArea: 6, meta: {} }),
  // Blocs propres aux forges (W09-18) : passage secret (0 normal, 1 fissures ambre, 2 ouvert) et bloc cassable (0 intact,
  // 1 fissuré, 2 éboulé ; 3–8 débris).
  forge({ key: 'fo_secret', src: OB + 'W09-18_bloc-secret-forges_3_v3.png', out: w9 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, alphaFloor: 40, scale: 192 / 516, meta: {} }),
  forge({ key: 'fo_breakable', src: OB + 'W09-18_bloc-cassable-forges_9_v3.png', out: w9 + 'breakable', cell: [224, 208], anchor: 'center', minArea: 3000, alphaFloor: 40, scale: 0.472, meta: {} }),
  // Plateformes lumineuses (W09-07, fond noir) : 6 images d'allumage, 4 d'extinction, les deux lignes à la même taille.
  forge({ key: 'fo_lumi_on', src: W9Q, out: w9 + 'lumi_on', crop: { left: 38, top: 255, width: 1596, height: 150 }, grid: [6, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [320, 160], scale: 1.18, minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } }),
  forge({ key: 'fo_lumi_off', src: W9Q, out: w9 + 'lumi_off', crop: { left: 38, top: 525, width: 1064, height: 150 }, grid: [4, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 2, frames: [0, 1, 2], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [320, 160], scale: 1.18, minArea: 6, alphaMin: 12, meta: { fps: 10, loop: false } }),
  // Cœur de braise (FX34, fond noir), le pouvoir de W09-04 : la braise s'embrase en petite flamme, puis l'onde de chaleur
  // part du panda avec quelques étincelles.
  forge({ key: 'fx_ember', src: W9E, out: w9 + 'ember', crop: { left: 38, top: 170, width: 1596, height: 180 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 2, floor: 6 }, anchor: 'grid', cell: [134, 90], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
  forge({ key: 'fx_emberwave', src: W9E, out: w9 + 'emberwave', crop: { left: 38, top: 500, width: 1596, height: 300 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 2, floor: 6 }, anchor: 'grid', cell: [134, 150], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
);
IMAGES.push(
  // Sol des forges : colonnes de basalte sur roche de cendre veinée de braise. Bande prise dans la pièce du milieu de la
  // ligne 1 (quatre colonnes), fondue en bas dans la roche du remplissage ; embouts des pièces gauche et droite ;
  // remplissage dans le bloc carré (dessin 4), flancs pris sur ses bords.
  { key: 'fo_ground_top', src: W9T, crop: { left: 592, top: 198, width: 288, height: 150 }, alphaFloor: 40, fadeBottom: 0.2, tileX: 0.15, height: 96, out: w9 + 'ground_top', pack: 'w09' },
  { key: 'fo_ground_fill', src: W9T, crop: { left: 100, top: 560, width: 330, height: 300 }, tileX: 0.2, tileY: 0.2, height: 192, out: w9 + 'ground_fill', pack: 'w09' },
  { key: 'fo_ground_cap_l', src: W9T, crop: { left: 35, top: 194, width: 150, height: 206 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, height: 132, out: w9 + 'ground_cap_l', pack: 'w09' },
  { key: 'fo_ground_cap_r', src: W9T, crop: { left: 1350, top: 194, width: 150, height: 206 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, height: 132, out: w9 + 'ground_cap_r', pack: 'w09' },
  { key: 'fo_ground_side_l', src: W9T, crop: { left: 74, top: 570, width: 110, height: 280 }, narrow: { from: 'left', width: 70 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.45 }, tileY: 0.25, height: 144, out: w9 + 'ground_side_l', pack: 'w09' },
  { key: 'fo_ground_side_r', src: W9T, crop: { left: 347, top: 570, width: 110, height: 280 }, narrow: { from: 'right', width: 70 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.45 }, tileY: 0.25, height: 144, out: w9 + 'ground_side_r', pack: 'w09' },
  { key: 'fo_ground_under', src: W9T, crop: { left: 130, top: 834, width: 130, height: 48 }, alphaFloor: 40, tileX: 0.15, height: 30, out: w9 + 'ground_under', pack: 'w09' },
  // Plateforme fine : la bande rivetée du haut du coffre de laiton (W09-02, pièce 4) ; son bout droit est le gauche retourné.
  { key: 'fo_plank_mid', src: W9P, crop: { left: 930, top: 204, width: 110, height: 48 }, alphaFloor: 40, tileX: 0.1, height: 44, out: w9 + 'plank_mid', pack: 'w09' },
  { key: 'fo_plank_l', src: W9P, crop: { left: 876, top: 204, width: 48, height: 48 }, alphaFloor: 40, height: 44, out: w9 + 'plank_l', pack: 'w09' },
  { key: 'fo_plank_r', src: W9P, crop: { left: 876, top: 204, width: 48, height: 48 }, flop: true, alphaFloor: 40, height: 44, out: w9 + 'plank_r', pack: 'w09' },
  // Lave des vides (W09-06, ligne 2, dessin 1, la roche en fusion) : sa croûte du dessus et le cœur rougeoyant, répétables.
  { key: 'fo_lava_top', src: W9M, crop: { left: 60, top: 489, width: 220, height: 40 }, alphaFloor: 40, fadeBottom: 0.27, tileX: 0.15, height: 44, out: w9 + 'lava_top', pack: 'w09' },
  { key: 'fo_lava_body', src: W9M, crop: { left: 70, top: 522, width: 200, height: 70 }, tileX: 0.2, tileY: 0.3, height: 64, out: w9 + 'lava_body', pack: 'w09' },
  // Tapis de laiton (W09-06, ligne 4) : ses deux bouts à rouleau et sa bande, qui se raccorde et que le jeu fait défiler.
  { key: 'fo_belt_l', src: W9M, crop: { left: 51, top: 1031, width: 120, height: 148 }, alphaFloor: 40, height: 60, out: w9 + 'belt_l', pack: 'w09' },
  { key: 'fo_belt_mid', src: W9M, crop: { left: 353, top: 1031, width: 255, height: 148 }, alphaFloor: 40, height: 60, out: w9 + 'belt_mid', pack: 'w09' },
  { key: 'fo_belt_r', src: W9M, crop: { left: 1078, top: 1031, width: 120, height: 148 }, alphaFloor: 40, height: 60, out: w9 + 'belt_r', pack: 'w09' },
  // Piston de forge (P32, dessin 3) : sa tête rayée de pourpre ; le jeu dessine la tige de laiton au-dessus. Coulée (P30,
  // dessin 3) : la coulée large juste sous son bec, où elle tombe encore droite (pas son bas, qui s'évase), aux bords
  // adoucis, répétée vers le bas ; les cases des becs sont centrées sur leur bouche, pour que coulée, bec et bout s'alignent.
  { key: 'fo_ram', src: W9D, crop: { left: 960, top: 792, width: 162, height: 72 }, alphaFloor: 40, height: 47, out: w9 + 'ram', pack: 'w09' },
  // Son bout arrondi (P30, dessin 3) : le bas de la coulée large, centré sur elle, dont le haut s'efface sur la coulée.
  { key: 'fo_flow_tip', src: W9D, crop: { left: 979, top: 236, width: 120, height: 80 }, alphaFloor: 40, fadeTop: 0.4, height: 35, out: w9 + 'flow_tip', pack: 'w09' },
  // La croûte figée (P30, dessin 4) : le même filet devenu roche pourpre, pris sur le bloc, et son bout arrondi, pour que
  // toute la coulée du jeu se fige avant de remonter.
  { key: 'fo_crust', src: W9D, crop: { left: 1380, top: 150, width: 70, height: 72 }, fadeInner: { side: 'both', width: 0.14 }, tileY: 0.3, height: 72, out: w9 + 'crust', pack: 'w09' },
  { key: 'fo_crust_tip', src: W9D, crop: { left: 1353, top: 236, width: 120, height: 52 }, alphaFloor: 40, fadeTop: 0.35, height: 23, out: w9 + 'crust_tip', pack: 'w09' },
  { key: 'fo_flow', src: W9D, crop: { left: 999, top: 224, width: 80, height: 28 }, fadeInner: { side: 'both', width: 0.14 }, tileY: 0.3, height: 28, out: w9 + 'flow', pack: 'w09' },
  { key: 'fo_portal_frame', src: OB + 'W09-12_portail-forges_v3.png', height: 360, out: w9 + 'portal_frame', pack: 'w09' },
  { key: 'fo_bg_sky', src: OB + 'W09-13_parallaxe-couche1-ciel-cendre_v3.png', tileX: 0.15, height: 1080, jpg: true, out: w9 + 'bg_sky', pack: 'w09' },
  { key: 'fo_bg_far', src: OB + 'W09-13_parallaxe-couche2-lointain_v3.png', tileX: 0.12, height: 1080, out: w9 + 'bg_far', pack: 'w09' },
  { key: 'fo_bg_midfar', src: OB + 'W09-13_parallaxe-couche3-intermediaire_v3.png', alphaFloor: 40, tileX: 0.12, height: 1080, out: w9 + 'bg_midfar', pack: 'w09' },
  { key: 'fo_bg_midnear', src: OB + 'W09-13_parallaxe-couche4-proche_v3.png', tileX: 0.12, height: 1080, out: w9 + 'bg_midnear', pack: 'w09' },
);

// Braséole (G09), gardienne des forges, lot `boss9` : une salamandre de basalte, chaque planche calée sur ses pattes, à
// l'échelle de l'attente (B, 335 × 205 px). Marche (C) dessinée 1,37 fois plus petite ; avertissement (D) et récupération
// (H), plus grandes, ramenées à 63 % et 66 %. Portrait (J) pour la fin et le carnet.
const braseole = (key, src, scale, fps, loop = false) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [560, 360], anchor: 'feet', groundY: 352,
  minArea: 20000, alphaFloor: 40, scale, pack: 'boss9', meta: { fps, loop },
});
SHEETS.push(
  braseole('bras_idle', 'G09-B_braseole_attente_6_v3.png', 1, 6, true),
  { ...braseole('bras_walk', 'G09-C_braseole_marche_8_v3.png', 1.37, 10, true), minArea: 12000 },
  braseole('bras_warn', 'G09-D_braseole_avertissement_4_v3.png', 0.63, 6),
  braseole('bras_tail', 'G09-E_braseole_attaque1_6_v3.png', 1, 9),
  braseole('bras_spit', 'G09-F_braseole_attaque2_6_v3.png', 1, 8),
  braseole('bras_crest', 'G09-G_braseole_attaque3_6_v3.png', 1, 9),
  braseole('bras_recover', 'G09-H_braseole_recuperation_4_v3.png', 0.66, 5),
  braseole('bras_appease', 'G09-I_braseole_apaisement_6_v3.png', 1, 5),
);
// Golem de lave froide (MG25), mini-gardien des forges, lot `mini9` : dans la case du crabe-ermite, à sa taille (462 px de
// haut). Attente (B) et avertissement (D) à 72,6 % ; frappe-marche (E), dessinée plus petite, en deux parties : frappe
// (0 bras levés, 1 il frappe, 2 poings au sol) à 90 %, marche (3–5) à 105 %. Apaisement (I), dessiné 6 % plus grand que
// l'attente, à 68,4 %.
const mg25 = (key, file, scale, fps, loop = false, extra = {}) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [600, 520], anchor: 'feet', groundY: 512,
  minArea: 20000, alphaFloor: 40, scale, pack: 'mini9', meta: { fps, loop }, ...extra,
});
SHEETS.push(
  mg25('mg25_idle', 'MG25-B_golem-lave-froide_attente_4_v3.png', 0.726, 5, true),
  mg25('mg25_warn', 'MG25-D_golem-lave-froide_avertissement_4_v3.png', 0.726, 7),
  mg25('mg25_slam', 'MG25-E_golem-lave-froide_frappe-marche_6_v3.png', 0.9, 8, false, { pick: [0, 1, 2] }),
  mg25('mg25_walk', 'MG25-E_golem-lave-froide_frappe-marche_6_v3.png', 1.05, 9, true, { pick: [3, 4, 5] }),
  mg25('mg25_appease', 'MG25-I_golem-lave-froide_apaisement_4_v3.png', 0.684, 4),
);
IMAGES.push(
  { key: 'bras_portrait', src: EN + 'G09-J_braseole_portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/bras_portrait' },
  { key: 'mg25_portrait', src: EN + 'MG25-J_golem-lave-froide_portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/mg25_portrait' },
  { key: 'bg_arena_w09', src: OB + 'W09-15_arene-braseole_v3.png', height: 1080, jpg: true, pack: 'boss9', out: 'worlds/w09/bg_arena' },
);

// ── Monde 10 : sanctuaire des lanternes perdues (W10-01 à W10-20, guide § 12.51). Tout est dans le lot `w10`, chargé à
// l'entrée des niveaux du monde ; Lumaëlle (G10) dans le lot `boss10`, l'Écho des bois (MG28) dans `mini10`. Pierre ivoire
// polie au liseré d'or pâle sur une bande de pierre bleu nuit ; le pourpre ne marque que les dangers (pics, pendule).
const W10T = OB + 'W10-01_terrain-sanctuaire_6_v3.png';
const W10P = OB + 'W10-02_plateformes-architecture-sanctuaire_12_v3.png';
const W10M = OB + 'W10-06_mecanismes-sanctuaire_16_v3.png';
const W10Q = OB + 'W10-07_plateforme-lumineuse-sanctuaire_10_v3.png';
const W10D = OB + 'P33-P35_pics-pendule-dalle_11_v3.png';
const W10E = OB + 'FX35_memoire-lanternes_v3.png';
const W10L = OB + 'O31_lueurs-lanterne-ancestrale_v3.png';
const EN37A = EN + 'EN37-A_lanterne-errante_10_v3.png', EN37B = EN + 'EN37-B_lanterne-errante_6_v3.png';
const EN38A = EN + 'EN38-A_papillon-cendre_10_v3.png', EN38B = EN + 'EN38-B_papillon-cendre_vol_6_v3.png';
const EN39A = EN + 'EN39-A_statuette-eveillee_10_v3.png', EN39B = EN + 'EN39-B_statuette-eveillee_6_v3.png';
const EN40A = EN + 'EN40-A_voile-oubli_10_v3.png', EN40B = EN + 'EN40-B_voile-oubli_6_v3.png';
const w10 = 'worlds/w10/';
const sanct = (sheet) => ({ ...sheet, pack: 'w10' });
/** Ennemi du sanctuaire : planches A (attente 2–5, apaisement 6–9) et B, dans la case de l'ennemi qui a le même
 *  comportement, au même repère des pieds. */
const memory = (name, a, b, cell, groundY, scaleA, scaleB, extraB = {}) => {
  const base = { cell, anchor: 'feet', groundY, minArea: 8000, alphaFloor: 40 };
  const out = k => 'characters/enemies/' + name + '_' + k;
  return [
    { key: name + '_idle', src: a, out: out('idle'), pick: [2, 3, 4, 5], scale: scaleA, meta: { fps: 6, loop: true }, ...base },
    { key: name + '_shelter', src: a, out: out('shelter'), pick: [6, 7, 8, 9], scale: scaleA, meta: { fps: 8, loop: false }, ...base },
    { key: name + '_move', src: b, out: out('move'), scale: scaleB, meta: { fps: 10, loop: true }, ...base, ...extraB },
  ].map(sanct);
};
SHEETS.push(
  // Ennemis. Lanterne errante (EN37) = fourmi de cuivre (elle patrouille d'un bout à l'autre de son chemin) : B six pas
  // sur ses petits pieds. Papillon de cendre (EN38) = boule de suie (il traverse son couloir à hauteur de tête) : B six
  // battements d'ailes calés sur le milieu du corps. Statuette éveillée (EN39) = chaudron sautillant (elle se ramasse puis
  // bondit en arc vers le panda) : B 0 debout, 1–2 elle se penche, 3–4 ramassée, 5 debout ; `statue_hop` garde 5, 4, 0, 3.
  // Voile d'oubli (EN40) = limace-cristal (il se ramasse en boule puis s'étire d'un coup au ras du sol) : B six temps.
  ...memory('lantern', EN37A, EN37B, [300, 225], 216, 0.42, 0.27),
  ...memory('ashmoth', EN38A, EN38B, [240, 210], 204, 0.5, 0.42, { anchor: 'mass', dy: 8 }),
  sanct({ key: 'statue_idle', src: EN39A, out: 'characters/enemies/statue_idle', pick: [2, 3, 4, 5], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.44, meta: { fps: 6, loop: true } }),
  sanct({ key: 'statue_hop', src: EN39B, out: 'characters/enemies/statue_hop', pick: [5, 4, 0, 3], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.29, meta: { fps: 10, loop: false } }),
  sanct({ key: 'statue_shelter', src: EN39A, out: 'characters/enemies/statue_shelter', pick: [6, 7, 8, 9], cell: [200, 176], anchor: 'feet', groundY: 170, minArea: 8000, alphaFloor: 40, scale: 0.44, meta: { fps: 8, loop: false } }),
  ...memory('shroud', EN40A, EN40B, [220, 180], 174, 0.5, 0.45),
  // Décor : grands éléments (arbre doré, colonne-lanterne, étagère à lanternes, cloche, rideau, vasque), petits (lanterne
  // ronde, lanterne haute, plante en pot, vasque fleurie, livres, tapis roulé, bougeoir, coussin, clochette, coupe),
  // architecture (arche, colonne, escalier, balustrade, niche, porte voûtée), avant-plan (chaîne, rideau, lanterne
  // éteinte, colonne brisée, branche).
  sanct({ key: 'sa_big', src: OB + 'W10-03_grands-elements-decor-sanctuaire_6_v3.png', out: w10 + 'big', cell: [480, 560], anchor: 'feet', groundY: 552, minArea: 8000, alphaFloor: 40, scale: 0.85, meta: {} }),
  sanct({ key: 'sa_item', src: OB + 'W10-04_petits-elements-decor-sanctuaire_10_v3.png', out: w10 + 'item', cell: [320, 320], anchor: 'feet', groundY: 316, minArea: 8000, alphaFloor: 40, scale: 0.66, meta: {} }),
  sanct({ key: 'sa_arch', src: W10P, out: w10 + 'arch', pick: [6, 7, 8, 9, 10, 11], cell: [360, 310], anchor: 'feet', groundY: 304, minArea: 8000, alphaFloor: 40, scale: 0.95, meta: {} }),
  // Plateformes qui font la navette (W10-02, ligne 1 : dalle, console, longue dalle), calées sur leur dessus.
  sanct({ key: 'sa_plat', src: W10P, out: w10 + 'plat', pick: [0, 1, 2], cell: [260, 112], padX: 4, anchor: 'top', topY: 4, minArea: 8000, alphaFloor: 40, scale: 0.68, meta: {} }),
  sanct({ key: 'sa_fg', src: OB + 'W10-14_avant-plan-sanctuaire_5_v3.png', out: w10 + 'fg', cell: [500, 450], anchor: 'center', minArea: 8000, alphaFloor: 40, scale: 0.6, meta: {} }),
  // Mécanismes (W10-06), chaque ligne découpée par cases. Lanterne-souvenir sur son socle (ligne 2 : 0 éteinte, 1 qui
  // s'éveille, 2 allumée, 3 le socle vide) : le « prisme » du sanctuaire, que la mémoire des lanternes rallume et qui tient
  // les ponts de lumière. Dalle de mémoire (ligne 3 : 0 entière, 1 qui s'effrite en poussière d'or, 2 presque partie,
  // 3 quelques paillettes) : la planche fragile du monde, qui se refait un peu plus tard. Porte ronde (ligne 4 : 0 fermée,
  // 1 son mécanisme tourne, 2 entrouverte, 3 ouverte) : la porte que le levier du monde ouvre.
  sanct({ key: 'sa_lamp', src: W10M, out: w10 + 'lamp', cells: [[340, 330, 260, 290], [638, 330, 260, 290], [940, 330, 260, 290], [50, 330, 260, 290]], anchor: 'grid', cell: [156, 174], scale: 0.6, alphaFloor: 40, minArea: 6, meta: { fps: 8, loop: false } }),
  sanct({ key: 'sa_slab', src: W10M, out: w10 + 'slab', cells: [[30, 680, 296, 160], [330, 680, 296, 160], [630, 680, 296, 160], [930, 680, 296, 160]], anchor: 'grid', cell: [192, 104], scale: 0.65, alphaFloor: 40, minArea: 6, meta: {} }),
  sanct({ key: 'sa_door', src: W10M, out: w10 + 'door', cells: [[30, 905, 298, 290], [328, 905, 298, 290], [622, 905, 302, 290], [930, 905, 298, 290]], anchor: 'grid', cell: [179, 174], scale: 0.6, alphaFloor: 40, minArea: 6, meta: {} }),
  // Dangers (P33 à P35) : pics de cristal pâle aux pointes pourpres (le rang d'une tuile), pendule de bronze (plus bas,
  // en deux morceaux), dalle qui s'effondre (0 entière, 1 fendue de pourpre, 2 qui tombe,
  // 3 quelques débris).
  sanct({ key: 'sa_spike', src: W10D, out: w10 + 'spike', crop: { left: 0, top: 40, width: 1672, height: 220 }, pick: [0], cell: [240, 200], anchor: 'feet', groundY: 194, minArea: 15000, alphaFloor: 40, scale: 0.55, meta: {} }),
  sanct({ key: 'sa_crumble', src: W10D, out: w10 + 'crumble', cells: [[45, 650, 380, 230], [444, 650, 380, 230], [840, 650, 400, 230], [1240, 650, 380, 230]], anchor: 'grid', cell: [228, 138], scale: 0.6, alphaFloor: 40, minArea: 6, meta: {} }),
  // Blocs propres au sanctuaire (W10-18) : passage secret (0 normal, 1 fissures d'or, 2 ouvert) et bloc cassable (0
  // intact, 1 fissuré, 2 éboulé ; 3–8 débris).
  sanct({ key: 'sa_secret', src: OB + 'W10-18_bloc-secret-sanctuaire_3_v3.png', out: w10 + 'secret', cell: [208, 208], anchor: 'center', minArea: 20000, alphaFloor: 40, scale: 192 / 506, meta: {} }),
  sanct({ key: 'sa_breakable', src: OB + 'W10-18_bloc-cassable-sanctuaire_9_v3.png', out: w10 + 'breakable', cell: [224, 208], anchor: 'center', minArea: 3000, alphaFloor: 40, scale: 0.57, meta: {} }),
  // Plateformes lumineuses (W10-07, fond noir) : 6 images d'allumage, 4 d'extinction, les deux lignes à la même taille.
  sanct({ key: 'sa_lumi_on', src: W10Q, out: w10 + 'lumi_on', crop: { left: 38, top: 240, width: 1596, height: 150 }, grid: [6, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 1, frames: [1, 2, 3, 4, 5], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [320, 160], scale: 1.18, minArea: 6, alphaMin: 12, meta: { fps: 12, loop: false } }),
  sanct({ key: 'sa_lumi_off', src: W10Q, out: w10 + 'lumi_off', crop: { left: 38, top: 540, width: 1064, height: 150 }, grid: [4, 1], cellCut: true, feather: 8, blackKey: { gain: 4, floor: 8, glow: { ref: 2, frames: [0, 1, 2], level: 60, gain: 1.4 } }, anchor: 'grid', cell: [320, 160], scale: 1.18, minArea: 6, alphaMin: 12, meta: { fps: 10, loop: false } }),
  // Mémoire des lanternes (FX35, fond noir), le pouvoir de W10-03 : six lueurs des contrées se rejoignent en une petite
  // flamme d'ambre (ligne 2), puis un trait de lumière se dessine (ligne 1), l'onde du pouvoir.
  sanct({ key: 'fx_memory', src: W10E, out: w10 + 'memory', crop: { left: 38, top: 520, width: 1596, height: 240 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 2, floor: 6 }, anchor: 'grid', cell: [134, 120], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
  sanct({ key: 'fx_memoryline', src: W10E, out: w10 + 'memoryline', crop: { left: 38, top: 220, width: 1596, height: 120 }, grid: [6, 1], cellCut: true, feather: 6, blackKey: { gain: 2, floor: 6 }, anchor: 'grid', cell: [134, 60], scale: 0.5, minArea: 6, alphaMin: 12, meta: { fps: 14, loop: false } }),
  // Lueurs des contrées et lanterne ancestrale (O31) : les dix lueurs (une par monde), et la grande lanterne (0 éteinte,
  // 1 à demi rallumée, 2 rallumée) : les trois lanternes de l'arène de Lumaëlle.
  sanct({ key: 'sa_glows', src: W10L, out: w10 + 'glows', crop: { left: 0, top: 100, width: 1672, height: 160 }, cell: [120, 120], anchor: 'center', minArea: 3000, alphaFloor: 20, scale: 1, meta: {} }),
  sanct({ key: 'sa_ancestral', src: W10L, out: w10 + 'ancestral', cells: [[200, 290, 330, 560], [672, 290, 330, 560], [1140, 290, 334, 560]], anchor: 'grid', cell: [200, 336], scale: 0.6, alphaFloor: 40, minArea: 6, meta: {} }),
);
IMAGES.push(
  // Sol du sanctuaire : dalles d'ivoire au liseré d'or sur la maçonnerie ivoire. Bande prise dans la pièce du milieu de
  // la ligne 1 (à gauche de sa niche), fondue en bas dans la maçonnerie du remplissage ; embouts des pièces gauche et
  // droite (arrondi et colonne) ; remplissage dans le bloc carré (dessin 4), flancs pris sur ses bords ; dessous : la
  // bande de pierre bleu nuit du bas des pièces.
  { key: 'sa_ground_top', src: W10T, crop: { left: 560, top: 188, width: 220, height: 150 }, alphaFloor: 40, fadeBottom: 0.2, tileX: 0.15, height: 96, out: w10 + 'ground_top', pack: 'w10' },
  { key: 'sa_ground_fill', src: W10T, crop: { left: 110, top: 606, width: 322, height: 228 }, tileX: 0.2, tileY: 0.2, height: 192, out: w10 + 'ground_fill', pack: 'w10' },
  { key: 'sa_ground_cap_l', src: W10T, crop: { left: 70, top: 186, width: 150, height: 206 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, height: 132, out: w10 + 'ground_cap_l', pack: 'w10' },
  { key: 'sa_ground_cap_r', src: W10T, crop: { left: 1316, top: 186, width: 150, height: 206 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, height: 132, out: w10 + 'ground_cap_r', pack: 'w10' },
  { key: 'sa_ground_side_l', src: W10T, crop: { left: 106, top: 610, width: 110, height: 220 }, narrow: { from: 'left', width: 55 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.45 }, tileY: 0.25, height: 144, out: w10 + 'ground_side_l', pack: 'w10' },
  { key: 'sa_ground_side_r', src: W10T, crop: { left: 324, top: 610, width: 110, height: 220 }, narrow: { from: 'right', width: 55 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.45 }, tileY: 0.25, height: 144, out: w10 + 'ground_side_r', pack: 'w10' },
  { key: 'sa_ground_under', src: W10T, crop: { left: 130, top: 836, width: 130, height: 48 }, alphaFloor: 40, tileX: 0.15, height: 30, out: w10 + 'ground_under', pack: 'w10' },
  // Plateforme fine : la barre d'or (W10-02, pièce 4) ; son bout droit est le gauche retourné.
  { key: 'sa_plank_mid', src: W10P, crop: { left: 990, top: 236, width: 90, height: 54 }, alphaFloor: 40, tileX: 0.1, height: 44, out: w10 + 'plank_mid', pack: 'w10' },
  { key: 'sa_plank_l', src: W10P, crop: { left: 922, top: 236, width: 50, height: 54 }, alphaFloor: 40, height: 44, out: w10 + 'plank_l', pack: 'w10' },
  { key: 'sa_plank_r', src: W10P, crop: { left: 922, top: 236, width: 50, height: 54 }, flop: true, alphaFloor: 40, height: 44, out: w10 + 'plank_r', pack: 'w10' },
  // Pont de lumière (W10-06, ligne 1) : bout gauche, milieu répétable, bout droit.
  { key: 'sa_bridge_l', src: W10M, crop: { left: 44, top: 138, width: 264, height: 100 }, alphaFloor: 20, height: 50, out: w10 + 'bridge_l', pack: 'w10' },
  { key: 'sa_bridge_mid', src: W10M, crop: { left: 380, top: 146, width: 196, height: 84 }, alphaFloor: 20, tileX: 0.1, height: 42, out: w10 + 'bridge_mid', pack: 'w10' },
  { key: 'sa_bridge_r', src: W10M, crop: { left: 646, top: 138, width: 254, height: 100 }, alphaFloor: 20, height: 50, out: w10 + 'bridge_r', pack: 'w10' },
  // Pendule (P34, le dessin du milieu) : son support et son pivot, sa boule ; le jeu dessine la tige, de la longueur voulue.
  { key: 'sa_pend_top', src: W10D, crop: { left: 595, top: 293, width: 115, height: 68 }, alphaFloor: 40, height: 45, out: w10 + 'pend_top', pack: 'w10' },
  { key: 'sa_pend_ball', src: W10D, crop: { left: 585, top: 444, width: 130, height: 156 }, alphaFloor: 40, height: 117, out: w10 + 'pend_ball', pack: 'w10' },
  { key: 'sa_portal_frame', src: OB + 'W10-12_portail-sanctuaire_v3.png', height: 360, out: w10 + 'portal_frame', pack: 'w10' },
  { key: 'sa_bg_sky', src: OB + 'W10-13_parallaxe-couche1-ciel_v3.png', tileX: 0.15, height: 1080, jpg: true, out: w10 + 'bg_sky', pack: 'w10' },
  { key: 'sa_bg_far', src: OB + 'W10-13_parallaxe-couche2-lointain_v3.png', tileX: 0.12, height: 1080, out: w10 + 'bg_far', pack: 'w10' },
  { key: 'sa_bg_midfar', src: OB + 'W10-13_parallaxe-couche3-intermediaire_v3.png', alphaFloor: 40, tileX: 0.12, height: 1080, out: w10 + 'bg_midfar', pack: 'w10' },
  { key: 'sa_bg_midnear', src: OB + 'W10-13_parallaxe-couche4-proche_v3.png', tileX: 0.12, height: 1080, out: w10 + 'bg_midnear', pack: 'w10' },
);

// Lumaëlle (G10), gardienne du sanctuaire, lot `boss10` : un esprit-lanterne qui flotte, chaque planche calée sur le bas
// de sa robe, à l'échelle de l'attente (B, 520 px de haut ;
// la tête-lanterne y fait 180 px de large). Déplacement (C) dessiné à 78 %, avertissement (D) à 125 %, ruban (E) à 90 %,
// récupération (H, à genoux) à 128 % : chacun ramené à la taille de l'attente. `grid` : un dessin par case, dans l'ordre.
const lumaelle = (key, src, scale, fps, loop = false, n = 6) => ({
  key, src: EN + src, out: 'characters/guardians/' + key, cell: [440, 500], grid: [n, 1], anchor: 'feet', groundY: 490,
  minArea: 20000, alphaFloor: 40, scale, pack: 'boss10', meta: { fps, loop },
});
SHEETS.push(
  lumaelle('luma_idle', 'G10-B_lumaelle_attente_6_v3.png', 0.6, 6, true),
  lumaelle('luma_walk', 'G10-C_lumaelle_deplacement_8_v3.png', 0.6 / 0.78, 10, true, 8),
  lumaelle('luma_warn', 'G10-D_lumaelle_avertissement_4_v3.png', 0.6 * 0.8, 6, false, 4),
  lumaelle('luma_ribbon', 'G10-E_lumaelle_attaque1_6_v3.png', 0.6 * 1.1, 9),
  lumaelle('luma_lanterns', 'G10-F_lumaelle_attaque2_6_v3.png', 0.6, 8),
  lumaelle('luma_spin', 'G10-G_lumaelle_attaque3_6_v3.png', 0.6, 9),
  lumaelle('luma_recover', 'G10-H_lumaelle_recuperation_4_v3.png', 0.6 / 1.28, 5, false, 4),
  lumaelle('luma_appease', 'G10-I_lumaelle_apaisement_6_v3.png', 0.6, 5),
);
IMAGES.push(
  { key: 'luma_portrait', src: EN + 'G10-J_lumaelle_portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/luma_portrait' },
  { key: 'bg_arena_w10', src: OB + 'W10-15_arene-lumaelle_v3.png', height: 1080, jpg: true, pack: 'boss10', out: 'worlds/w10/bg_arena' },
);

// Chapitre 2 du sanctuaire. Miroir errant (EN59) = tourbillon de coton (il dérive, tourne sur lui-même de plus en plus
// vite, fonce d'une impulsion, se repose) : B un tour complet (profil, trois quarts, face, dos, trois quarts, profil),
// dessiné 1,75 fois plus grand que A. Lueur égarée (EN60) = étincelle errante (elle tremble, file d'un bout à l'autre de
// son vol, se repose) : B six temps de fuite.
SHEETS.push(
  ...memory('glass', EN + 'EN59-A_miroir-errant_10_v3.png', EN + 'EN59-B_miroir-errant_tour_6_v3.png', [240, 200], 194, 0.6, 0.6 * 267 / 466),
  ...memory('wisp', EN + 'EN60-A_lueur-egaree_10_v3.png', EN + 'EN60-B_lueur-egaree_fuite_6_v3.png', [200, 170], 164, 0.46, 0.46 * 241 / 270),
);
// L'Écho des bois (MG28), mini-gardien du chapitre 2, lot `mini10` : cerf de feutre aux bois en volutes, dans la case du
// bouquetin de glace (il charge de même d'un mur à l'autre). Attente (B, 656 px de haut bois compris) à 70 % : environ
// 115 u, sous les corniches à 128 u. Avertissement (D) à la même échelle ; charge (E) dessinée à 62 % de l'attente ;
// apaisement (I) à l'échelle de l'attente. `grid` : un dessin par case, dans l'ordre.
const mg28 = (key, file, scale, fps, loop = false, n = 4) => ({
  key, src: EN + file, out: 'characters/guardians/' + key, cell: [600, 520], grid: [n, 1], anchor: 'feet', groundY: 512,
  minArea: 20000, alphaFloor: 40, scale, pack: 'mini10', meta: { fps, loop },
});
SHEETS.push(
  mg28('mg28_idle', 'MG28-B_echo-des-bois_attente_4_v3.png', 0.7, 5, true),
  mg28('mg28_warn', 'MG28-D_echo-des-bois_avertissement_4_v3.png', 0.7, 7),
  mg28('mg28_charge', 'MG28-E_echo-des-bois_charge_6_v3.png', 0.7 / 0.62, 12, true, 6),
  mg28('mg28_appease', 'MG28-I_echo-des-bois_apaisement_4_v3.png', 0.7, 4),
);
IMAGES.push(
  { key: 'mg28_portrait', src: EN + 'MG28-J_echo-des-bois_portrait_v3.png', trim: 40, alphaFloor: 40, height: 420, pack: 'dom', out: 'shared/ui/mg28_portrait' },
);

// ── Pièce secrète (guide § 8.5 et § 12.55) : le refuge des gardiens des lanternes, un seul décor pour tous les mondes (lot
// `room`, chargé dans les niveaux qui ont une entrée : `level/secretRoom.ts`). Objets de pouvoir des mondes 1 à 5 (ST01)
// et 6 à 10 (ST02, la bulle détachée de la conque regroupée avec elle) : dans des cases de 200 × 160 comme ceux de la
// 0.59.0, toujours chargés (l'inventaire les montre). Plaques gravées de l'entrée (ST03), une par monde. Sol (ST21 : bord
// gauche, milieu qui se répète, bord droit), plateformes de pierre (ST22, la 4e, l'étagère aux bouchons qui dépassent,
// n'est pas prise), mobilier (ST23) et fond (ST24) : à la taille du jeu (pixels du canevas, 2 par unité).
const RF = '02-objets-decors-ui/';
const room = (key, crop, height, extra = {}) => ({ key, src: RF + crop[0], crop: { left: crop[1], top: crop[2], width: crop[3], height: crop[4] }, alphaFloor: 40, height, pack: 'room', out: 'shared/room/' + key.replace(/^room_/, ''), ...extra });
SHEETS.push(
  { key: 'power_room1', src: '03-cosmetiques/ST01_objets-pouvoir-mondes-1-5_5_v3.png', out: 'shared/objects/power_room1', cells: [[27, 303, 289, 385], [352, 315, 280, 367], [644, 400, 374, 257], [1033, 308, 270, 376], [1339, 380, 310, 302]], cell: [200, 160], anchor: 'center', alphaFloor: 40, minArea: 6, meta: {} },
  { key: 'power_room2', src: '03-cosmetiques/ST02_objets-pouvoir-mondes-6-10_5_v3.png', out: 'shared/objects/power_room2', cells: [[76, 293, 230, 353], [332, 331, 338, 297], [695, 285, 252, 340], [1011, 290, 270, 355], [1320, 297, 282, 343]], cell: [200, 160], anchor: 'center', alphaFloor: 40, minArea: 6, meta: {} },
  { key: 'room_plaque', src: RF + 'ST03_plaques-entree-secrete_10_v3.png', out: 'shared/room/plaque', cells: [[25, 140, 314, 299], [360, 141, 307, 295], [688, 143, 302, 293], [1007, 140, 309, 298], [1335, 144, 311, 292], [24, 497, 314, 306], [356, 497, 311, 306], [683, 499, 308, 302], [1009, 498, 310, 304], [1337, 497, 313, 302]], cell: [128, 128], anchor: 'center', alphaFloor: 40, minArea: 6, pack: 'room', meta: {} },
);
IMAGES.push(
  room('room_floor_l', ['ST21_kit-piece-secrete_6_v3.png', 80, 153, 402, 236], 236),
  room('room_floor_mid', ['ST21_kit-piece-secrete_6_v3.png', 546, 154, 442, 234], 236),
  room('room_floor_r', ['ST21_kit-piece-secrete_6_v3.png', 1050, 154, 411, 235], 236),
  room('room_plat_s', ['ST22_plateformes-piece-secrete_4_v3.png', 70, 379, 171, 164], 98),
  room('room_plat_m', ['ST22_plateformes-piece-secrete_4_v3.png', 283, 379, 308, 161], 102),
  room('room_plat_l', ['ST22_plateformes-piece-secrete_4_v3.png', 633, 379, 607, 171], 109),
  room('room_pedestal', ['ST23_mobilier-piece-secrete_6_v3.png', 40, 593, 199, 135], 101),
  room('room_arch', ['ST23_mobilier-piece-secrete_6_v3.png', 260, 377, 327, 345], 317),
  room('room_jars', ['ST23_mobilier-piece-secrete_6_v3.png', 614, 402, 335, 320], 267),
  room('room_gems', ['ST23_mobilier-piece-secrete_6_v3.png', 970, 511, 275, 211], 158),
  room('room_garland', ['ST23_mobilier-piece-secrete_6_v3.png', 947, 272, 651, 132], 154),
  room('room_relief', ['ST23_mobilier-piece-secrete_6_v3.png', 1264, 433, 343, 289], 220),
  { key: 'room_bg', src: RF + 'ST24_fond-piece-secrete_v3.png', height: 1080, jpg: true, pack: 'room', out: 'shared/room/bg' },
);

// Carte bonus (0.91.0, prompts-bonus.md, guide § 12.64) : décors des dix thèmes dans `config-bonus.mjs`, ennemis dans
// `config-bonus-foes.mjs` (planches de references/08-bonus/, lot `bNN` de chaque niveau).
SHEETS.push(...BONUS_SHEETS, ...BONUS_FOE_SHEETS);
// Nouvelles espèces d'ennemis (0.97.0, prompts-especes.md, guide § 12.71) : `config-especes.mjs`.
SHEETS.push(...SPECIES_SHEETS);
IMAGES.push(...BONUS_IMAGES);

// Cœur caché (0.92.0, choisi par le joueur le 15 décembre 2026) : le cœur rouge cerclé d'or d'OBJ06, sans ailes (la
// version ailée garde un halo peint ; le jeu pose sa propre lueur). Un par monde, `level/heart.ts`.
IMAGES.push({ key: 'heart', src: OB + 'OBJ06_bonus-tresors_16_v2_coeurs-etoile-chrono-interdits.png', crop: { left: 1281, top: 445, width: 233, height: 202 }, height: 112, out: 'shared/objects/heart' });
