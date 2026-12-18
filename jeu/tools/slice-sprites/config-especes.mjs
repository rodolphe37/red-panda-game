// Nouvelles espèces d'ennemis (0.97.0, `prompts-especes.md`, guide § 12.71) : EN80 à EN104 et le papillon crépusculaire
// EN03, dessiné le 7 décembre et jamais mis en jeu. Importé par `config.mjs`.
// Chaque espèce est une allure (`look`, `level/looks.ts` pour les mondes, `level/bonus.ts` pour la carte bonus) posée sur
// un ennemi déjà en jeu, son hôte, dont elle garde exactement le comportement et la zone de contact.
//
// Planche A (10 dessins : 0 face, 1 profil, 2–5 attente de profil, 6–9 il s'apaise et s'endort) : `_idle`, `_shelter`.
// Planche B (6 dessins de profil vers la droite), selon l'hôte :
// - marcheur (scarabée de cuivre et ses espèces) : `_move`, six pas en boucle (bougie : 0 droite, 1–2 penchée en avant,
//   3 droite, 4–5 penchée en arrière) ;
// - sauteur (éclatillon) : `_hop`, rangé comme le bond de l'éclatillon (`HOP`, voir `config-bonus-foes.mjs`) ;
// - fonceur (hérisson, mouton, scorpion, pingouin) : `_move`, 0 debout, 1–2 l'avertissement, 3–4 la course, 5 l'arrêt
//   (ourson : 2 il s'élance, 3 à plat ventre, 4–5 il glisse) ;
// - rampant (limace) : `_move`, 0 allongé, 1–2 il se ramasse, 3 l'avertissement, 4 il s'étire, 5 allongé ;
// - rouleur (roncebulle) : `_move`, 0 debout, 1 il se met en boule, 2–5 la boule qui tourne d'un quart de tour ;
// - tombeur (méduse de nuage) : `_hang`, tenu par le haut, 0 il flotte, 1 l'avertissement, 2–3 il tombe, 4–5 il remonte ;
// - piqueur (corbeau, mouette) : `_fly`, tenu par son centre de masse, 0–2 il plane, 3 il bascule, 4–5 il pique.
//
// Case : celle de l'hôte agrandie de moitié, au même repère des pieds (le jeu place l'image par une fraction de la hauteur
// de case). Échelle : réglée pour que l'attente ait un côté moyen de 40 u en jeu (160 px à l'échelle 0,5 des ennemis ;
// 182 px à l'échelle 0,44 du corbeau), la taille des ennemis des mondes 1 à 5 (`scripts/check-foe-size.mjs`), sans dépasser
// 52 u de long : aucune de ces espèces n'a besoin d'être agrandie à l'affichage (`FOE_GROW`).
// Planche B : son échelle est celle de la planche A multipliée par la racine du rapport des aires (attente de A contre le
// dessin de B qui lui ressemble : les six pas d'un marcheur, le dessin debout d'un fonceur), pour que l'ennemi garde sa
// taille d'une planche à l'autre.
const W = '06-ennemis/', B = '08-bonus/';
/** [case A, repère des pieds, case B, repère (pieds, ou haut pour le tombeur), ancre de B]. */
const HOST = {
  walk: { cell: [390, 225], ground: 216 },
  hop: { cell: [300, 264], ground: 255 },
  rush: { cell: [330, 270], ground: 261 },
  crawl: { cell: [330, 270], ground: 261 },
  roll: { cell: [288, 288], ground: 282 },
  hang: { cell: [330, 285], ground: 276, cellB: [345, 300] },
  dive: { cell: [330, 285], ground: 276, cellB: [345, 285] },
};
/** Bond d'un sauteur (voir `config-bonus-foes.mjs`) : 0 retombé, 1 ramassé, 2 qui monte, 3 retombé, 4 au sommet, 5 qui redescend. */
const HOP = [5, 0, 2, 5, 3, 4];
const out = (look, k) => 'characters/enemies/' + look + '_' + k;
const species = (look, host, pack, dir, fileA, scale, fileB, ratio, { rod = 0, rodB = rod, box = 0 } = {}) => {
  const h = HOST[host], [w, ch] = h.cell;
  const base = { minArea: 8000, alphaFloor: 40, ...(pack ? { pack } : {}) };
  const a = { src: dir + fileA, cell: [w, ch + box], anchor: 'feet', groundY: h.ground + rod, scale, ...base };
  const sb = Math.round(scale * ratio * 1000) / 1000;
  const feetB = { src: dir + fileB, cell: [w, ch + box], anchor: 'feet', groundY: h.ground + rodB, scale: sb, ...base };
  const move = host === 'hop' ? { key: look + '_hop', out: out(look, 'hop'), pick: HOP, meta: { fps: 10, loop: false }, ...feetB }
    : host === 'hang' ? { key: look + '_hang', out: out(look, 'hang'), src: dir + fileB, cell: h.cellB, anchor: 'top', topY: 6, scale: sb, meta: {}, ...base }
    : host === 'dive' ? { key: look + '_fly', out: out(look, 'fly'), src: dir + fileB, cell: h.cellB, anchor: 'mass', scale: sb, meta: { fps: 10, loop: true }, ...base }
    : { key: look + '_move', out: out(look, 'move'), meta: { fps: 10, loop: true }, ...feetB };
  return [
    { key: look + '_idle', out: out(look, 'idle'), pick: [2, 3, 4, 5], meta: { fps: 6, loop: true }, ...a },
    { key: look + '_shelter', out: out(look, 'shelter'), pick: [6, 7, 8, 9], meta: { fps: 8, loop: false }, ...a },
    move,
  ];
};

// Papillon crépusculaire (forêt, hôte : corbeau-brindilles). Sa planche du 7 décembre n'a pas la disposition des autres :
// six dessins de vol (rang du haut) et quatre d'envol, dessinés petit (130 px) ; la planche B de 0.97.0 donne
// l'avertissement, le piqué, la remontée (0 à 2) et l'apaisement (3 à 5). Posé sur sa souche, il vole sur place : son
// attente est son vol, tenu par son centre de masse pour que le corps ne saute pas quand les ailes battent (`dy` : le bas
// des ailes au ras de la souche). `duskfly_fly` : le vol ; `duskfly_act` : avertissement, piqué, remontée.
const EN03A = W + 'EN03_papillon-crepusculaire_10_v2.png', EN03B = W + 'EN03-B_papillon-crepusculaire_6_chrome-01.png';
const duskA = { src: EN03A, minArea: 3000, alphaFloor: 40, scale: 1.26, pick: [0, 1, 2, 3, 4, 5] };
const duskB = { src: EN03B, minArea: 8000, alphaFloor: 40, scale: 0.52 };
const DUSKFLY = [
  { key: 'duskfly_idle', out: out('duskfly', 'idle'), cell: [330, 285], anchor: 'mass', dy: 30, meta: { fps: 10, loop: true }, ...duskA },
  { key: 'duskfly_fly', out: out('duskfly', 'fly'), cell: [345, 285], anchor: 'mass', meta: { fps: 10, loop: true }, ...duskA },
  { key: 'duskfly_act', out: out('duskfly', 'act'), cell: [345, 285], anchor: 'mass', pick: [0, 1, 2], meta: {}, ...duskB },
  { key: 'duskfly_shelter', out: out('duskfly', 'shelter'), cell: [330, 285], anchor: 'feet', groundY: 276, pick: [3, 4, 5], meta: { fps: 4, loop: false }, ...duskB },
];

export const SPECIES_SHEETS = [
  // Monde 1, forêt des lucioles (pas de lot : comme les autres ennemis des mondes 1 à 3).
  ...DUSKFLY,
  ...species('pinecone', 'roll', null, W, 'EN80-A_pomme-de-pin-roulante_10_chrome-01.png', 0.61, 'EN80-B_pomme-de-pin-roulante_6_chrome-01.png', 1.016),
  ...species('boarlet', 'rush', null, W, 'EN81-A_marcassin-de-mousse_10_chrome-01.png', 0.609, 'EN81-B_marcassin-de-mousse_6_chrome-01.png', 1.442),
  // Monde 2, grottes de cristal.
  ...species('hopper', 'hop', null, W, 'EN82-A_sauterelle-de-cristal_10_chrome-01.png', 0.604, 'EN82-B_sauterelle-de-cristal_6_chrome-01.png', 1.201),
  ...species('glowworm', 'crawl', null, W, 'EN83-A_ver-luisant-des-galeries_10_chrome-01.png', 0.655, 'EN83-B_ver-luisant-des-galeries_6_chrome-01.png', 0.906),
  // Monde 3, village perché.
  ...species('rooster', 'walk', null, W, 'EN84-A_coq-girouette-de-cuivre_10_chrome-01.png', 0.605, 'EN84-B_coq-girouette-de-cuivre_6_chrome-01.png', 0.814),
  // Monde 4, îles-nuages.
  ...species('rhino', 'rush', 'w04', W, 'EN85-A_rhino-nuage_10_chrome-01.png', 0.692, 'EN85-B_rhino-nuage_6_chrome-01.png', 0.922),
  ...species('dandelion', 'hang', 'w04', W, 'EN86-A_aigrette-de-pissenlit_10_chrome-01.png', 0.728, 'EN86-B_aigrette-de-pissenlit_6_chrome-01.png', 0.754),
  // Monde 5, marais lunaire.
  ...species('newt', 'walk', 'w05', W, 'EN87-A_salamandre-de-lune_10_chrome-01.png', 0.707, 'EN87-B_salamandre-de-lune_6_chrome-01.png', 1.252),
  // Monde 6, dunes chantantes.
  ...species('fennec', 'rush', 'w06', W, 'EN88-A_fennec-des-dunes_10_chrome-01.png', 0.618, 'EN88-B_fennec-des-dunes_6_chrome-01.png', 0.938),
  // Monde 7, cimes de givre.
  ...species('yeti', 'walk', 'w07', W, 'EN89-A_petit-yeti_10_chrome-01.png', 0.74, 'EN89-B_petit-yeti_6_chrome-01.png', 0.611),
  ...species('cub', 'rush', 'w07', W, 'EN90-A_ourson-des-glaces_10_chrome-01.png', 0.587, 'EN90-B_ourson-des-glaces_6_chrome-01.png', 1.058),
  // Monde 8, lagune de corail.
  ...species('seahorse', 'hop', 'w08', W, 'EN91-A_hippocampe-sauteur_10_chrome-01.png', 0.733, 'EN91-B_hippocampe-sauteur_6_chrome-01.png', 0.654),
  ...species('pelican', 'dive', 'w08', W, 'EN92-A_pelican-de-nacre_10_chrome-01.png', 0.701, 'EN92-B_pelican-de-nacre_6_chrome-01.png', 1.08),
  // Monde 9, forges endormies.
  ...species('bellows', 'walk', 'w09', W, 'EN93-A_soufflet-trotteur_10_chrome-01.png', 0.71, 'EN93-B_soufflet-trotteur_6_chrome-01.png', 1.09),
  // Monde 10, sanctuaire des lanternes (planches B générées par le joueur le 18 décembre, 1280 × 720).
  ...species('candle', 'walk', 'w10', W, 'EN94-A_bougie-vagabonde_10_chrome-01.png', 0.667, 'EN94-B_bougie-vagabonde_6_chrome-01.png', 1.274),
  ...species('handbell', 'hop', 'w10', W, 'EN95-A_clochette-eveillee_10_chrome-01.png', 0.695, 'EN95-B_clochette-eveillee_6_chrome-01.png', 1.211),
  // Carte bonus : lot du niveau du thème.
  ...species('inkpot', 'walk', 'b01', B, 'EN96-A_encrier-trotteur_10_chrome-01.png', 0.651, 'EN96-B_encrier-trotteur_6_chrome-01.png', 0.922),
  ...species('popcorn', 'hop', 'b02', B, 'EN97-A_pop-corn-sauteur_10_chrome-01.png', 0.737, 'EN97-B_pop-corn-sauteur_6_chrome-01.png', 0.609),
  ...species('robot', 'walk', 'b03', B, 'EN98-A_robot-a-clef_10_chrome-01.png', 0.727, 'EN98-B_robot-a-clef_6_chrome-01.png', 0.689),
  ...species('watch', 'walk', 'b04', B, 'EN99-A_montre-a-gousset-trotteuse_10_chrome-01.png', 0.765, 'EN99-B_montre-a-gousset-trotteuse_6_chrome-01.png', 0.671),
  ...species('pebble', 'hop', 'b05', B, 'EN100-A_galet-ricocheur_10_chrome-01.png', 0.645, 'EN100-B_galet-ricocheur_6_chrome-01.png', 1.38),
  ...species('basket', 'walk', 'b06', B, 'EN101-A_panier-trotteur_10_chrome-01.png', 0.708, 'EN101-B_panier-trotteur_6_chrome-01.png', 0.933),
  ...species('acorn', 'walk', 'b07', B, 'EN102-A_gland-trotteur_10_chrome-01.png', 0.707, 'EN102-B_gland-trotteur_6_chrome-01.png', 0.732),
  ...species('spyglass', 'walk', 'b08', B, 'EN103-A_longue-vue-a-trois-pattes_10_chrome-01.png', 0.68, 'EN103-B_longue-vue-a-trois-pattes_6_chrome-01.png', 1.009),
  // Théâtre d'ombres : marionnette tenue par une tige (71 px dans la planche A, 103 px dans la B), comme le hérisson
  // d'ombre ; la case est allongée vers le bas et chaque planche posée par le bout de sa tige (`LOOK_ROD` de `LevelScene`).
  ...species('shadowfox', 'walk', 'b09', B, 'EN104-A_renard-d-ombre_10_chrome-01.png', 0.723, 'EN104-B_renard-d-ombre_6_chrome-01.png', 0.802, { rod: 51, rodB: 60, box: 60 }),
];
