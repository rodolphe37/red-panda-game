// Carte bonus (0.91.0, planches B en 0.93.0) : ennemis EN62 à EN79 et marchand-tortue (guide § 12.64, § 12.66). Importé
// par `config.mjs`.
// Chaque ennemi prend, dans un niveau bonus, l'allure (`look`, `level/bonus.ts`) d'un ennemi repris des mondes, dont il
// garde le comportement : marcheur = scarabée de cuivre, volant = oiseau de papier, sauteur = éclatillon. Planche A :
// 0 face, 1 profil, 2–5 attente de profil tournée vers la droite, 6–9 il s'apaise et s'endort (`_idle`, `_shelter`).
// Planche B (0.93.0, `prompts-bonus.md` demandes 83 à 100) : six dessins du mouvement de profil vers la droite. Marcheur et
// volant : `_move`, la marche ou le vol en boucle (`scenes/anims.ts`). Sauteur : `_hop`, rangé pour le bond de l'éclatillon
// (1 ramassé, 2 qui monte, 3 retombé) avec 4 au sommet et 5 qui redescend (`LevelScene`, cas `eclatillon`).
//
// Case : celle de l'ennemi de base, au même repère des pieds (marcheur 150 / 144, volant 170 / 164, sauteur 176 / 170),
// élargie à 260 px pour qu'aucun dessin long (chenille, saumon) ne soit rogné : la largeur ne change pas le repère.
// Échelle : une par planche (même taille d'un dessin à l'autre), réglée pour que l'attente ait l'aire de celle de
// l'ennemi de base à sa boîte de contact (marcheur 10 800 px, volant 8 800, sauteur 10 000, image de la planche à
// l'échelle du jeu), sans dépasser 168 × 128 px (marcheur), 160 × 120 (volant), 168 × 130 (sauteur) : l'image couvre la
// boîte sans la dépasser de beaucoup.
// Planche B : son échelle est celle de la planche A multipliée par le rapport des tailles des dessins (racine du rapport
// des aires, attente de A contre les six de B), pour que l'ennemi garde sa taille en jeu.
// Marionnettes d'ombre (EN78, EN79) : tenues par une tige sous le corps. La case est allongée vers le bas (`case`, à
// l'échelle, la même pour A et B : le jeu place l'ennemi par une fraction de la hauteur de case) ; chaque planche est posée
// par le bout de sa propre tige (`rod`, sa longueur à l'échelle), pour que le bas du corps reste au repère de l'ennemi de
// base, la tige pendant dessous (le jeu la cache sous le sol, `LOOK_ROD` de `LevelScene`).
const EN = '08-bonus/';
const CELL = { walk: [260, 150, 144], fly: [260, 170, 164], hop: [260, 176, 170] };
/** Lot de chaque thème : celui de son niveau bonus (`b01` bibliothèque … `b09` théâtre ; le voyage n'a pas d'ennemi). */
const foe = (look, file, pack, beh, scale, [fileB, ratio], { rod = 0, rodB = rod, box = rod } = {}) => {
  const [w, h, g] = CELL[beh];
  const sheet = (f, sc, r) => ({ src: EN + f, cell: [w, h + box], anchor: 'feet', groundY: g + r, minArea: 8000, alphaFloor: 40, scale: sc, pack });
  const a = sheet(file, scale, rod), b = sheet(fileB, Math.round(scale * ratio * 1000) / 1000, rodB);
  const out = k => 'characters/enemies/' + look + '_' + k;
  return [
    { key: look + '_idle', out: out('idle'), pick: [2, 3, 4, 5], meta: { fps: 6, loop: true }, ...a },
    { key: look + '_shelter', out: out('shelter'), pick: [6, 7, 8, 9], meta: { fps: 8, loop: false }, ...a },
    beh === 'hop' ? { key: look + '_hop', out: out('hop'), pick: HOP, meta: { fps: 10, loop: false }, ...b }
      : { key: look + '_move', out: out('move'), pick: [0, 1, 2, 3, 4, 5], meta: { fps: 10, loop: true }, ...b },
  ];
};
/** Bond d'un sauteur, tiré des six dessins de sa planche B (ramassé, qui s'élance, qui monte, au sommet, qui redescend,
 *  retombé) : 0 retombé, 1 ramassé, 2 qui monte, 3 retombé, 4 au sommet, 5 qui redescend. */
const HOP = [5, 0, 2, 5, 3, 4];
export const BONUS_FOE_SHEETS = [
  // 01 · Bibliothèque géante.
  ...foe('book', 'EN62-A_livre-battant_10_chrome-01.png', 'b01', 'fly', 0.427, ['EN62-B_livre-battant_6_chrome-02.png', 0.717]),
  ...foe('mouse', 'EN63-A_souris-bouquineuse_10_chrome-01.png', 'b01', 'walk', 0.441, ['EN63-B_souris-bouquineuse_6_chrome-01.png', 0.761]),
  // 02 · Cuisine des géants.
  ...foe('pea', 'EN64-A_petit-pois-sauteur_10_chrome-01.png', 'b02', 'hop', 0.483, ['EN64-B_petit-pois-sauteur_6_chrome-01.png', 0.704]),
  ...foe('teapot', 'EN65-A_theiere-trottinante_10_chrome-01.png', 'b02', 'walk', 0.48, ['EN65-B_theiere-trottinante_6_chrome-01.png', 0.906]),
  // 03 · Chambre des jouets.
  ...foe('dustsheep', 'EN66-A_mouton-de-poussiere_10_chrome-01.png', 'b03', 'walk', 0.46, ['EN66-B_mouton-de-poussiere_6_chrome-01.png', 0.813]),
  ...foe('spintop', 'EN67-A_toupie-a-rubans_10_chrome-01.png', 'b03', 'walk', 0.483, ['EN67-B_toupie-a-rubans_6_chrome-01.png', 0.808]),
  // 04 · Grand train de nuit.
  ...foe('suitcase', 'EN68-A_valise-trotteuse_10_chrome-01.png', 'b04', 'walk', 0.46, ['EN68-B_valise-trotteuse_6_chrome-01.png', 0.774]),
  ...foe('owl', 'EN69-A_chouette-controleuse_10_chrome-01.png', 'b04', 'fly', 0.421, ['EN69-B_chouette-controleuse_6_chrome-01.png', 0.837]),
  // 05 · Rapides en radeau.
  ...foe('salmon', 'EN70-A_saumon-sauteur_10_chrome-01.png', 'b05', 'hop', 0.479, ['EN70-B_saumon-sauteur_6_chrome-01.png', 0.955]),
  ...foe('kingfisher', 'EN71-A_martin-pecheur_10_chrome-01.png', 'b05', 'fly', 0.469, ['EN71-B_martin-pecheur_6_chrome-01.png', 0.809]),
  // 06 · Marché flottant.
  ...foe('umbrellafrog', 'EN72-A_grenouille-a-ombrelle_10_chrome-01.png', 'b06', 'hop', 0.476, ['EN72-B_grenouille-a-ombrelle_6_chrome-02.png', 0.753]),
  ...foe('raccoon', 'EN73-A_raton-chapardeur_10_chrome-01.png', 'b06', 'walk', 0.456, ['EN73-B_raton-chapardeur_6_chrome-01.png', 0.827]),
  // 07 · Arbre-monde.
  ...foe('caterpillar', 'EN74-A_chenille-arpenteuse_10_chrome-01.png', 'b07', 'walk', 0.494, ['EN74-B_chenille-arpenteuse_6_chrome-01.png', 1.07]),
  ...foe('ladybug', 'EN75-A_coccinelle-volante_10_chrome-01.png', 'b07', 'fly', 0.427, ['EN75-B_coccinelle-volante_6_chrome-01.png', 0.877]),
  // 08 · Observatoire des étoiles filantes.
  ...foe('meteor', 'EN76-A_meteorite-roulante_10_chrome-01.png', 'b08', 'walk', 0.449, ['EN76-B_meteorite-roulante_6_chrome-01.png', 0.862]),
  ...foe('planet', 'EN77-A_planete-bulle_10_chrome-01.png', 'b08', 'fly', 0.462, ['EN77-B_planete-bulle_6_chrome-01.png', 0.756]),
  // 09 · Théâtre d'ombres : tige de 54 px (corbeau A), 79 px (corbeau B) et 44 px (hérisson A et B) dans la planche.
  ...foe('shadowcrow', 'EN78-A_corbeau-d-ombre_10_chrome-01.png', 'b09', 'fly', 0.508, ['EN78-B_corbeau-d-ombre_6_chrome-02.png', 0.858], { rod: 28, rodB: 34, box: 36 }),
  ...foe('shadowhog', 'EN79-A_herisson-d-ombre_10_chrome-01.png', 'b09', 'walk', 0.466, ['EN79-B_herisson-d-ombre_6_chrome-01.png', 0.892], { rod: 20 }),
];
