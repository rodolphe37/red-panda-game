// Carte bonus (0.91.0) : ennemis EN62 à EN79 et marchand-tortue (guide § 12.64). Importé par `config.mjs`.
// Chaque ennemi prend, dans un niveau bonus, l'allure (`look`, `level/bonus.ts`) d'un ennemi repris des mondes, dont il
// garde le comportement : marcheur = scarabée de cuivre, volant = oiseau de papier, sauteur = éclatillon. Seule la
// planche A existe (prompts-bonus.md : les planches B viendront plus tard) : 0 face, 1 profil, 2–5 attente de profil
// tournée vers la droite (marcheur : repos, un pied levé, repos, clignement ; volant : repos, ailes hautes, ailes basses,
// clignement ; sauteur : repos, ramassé, repos, clignement), 6–9 il s'apaise et s'endort. La marche et le vol se jouent
// sur les images d'attente (`scenes/anims.ts`) ; le bond (`_hop`, images 1 ramassé, 2 en l'air, 3 retombé, comme
// `eclat_hop`) reprend les images d'attente.
//
// Case : celle de l'ennemi de base, au même repère des pieds (marcheur 150 / 144, volant 170 / 164, sauteur 176 / 170),
// élargie à 260 px pour qu'aucun dessin long (chenille, saumon) ne soit rogné : la largeur ne change pas le repère.
// Échelle : une par planche (même taille d'un dessin à l'autre), réglée pour que l'attente ait l'aire de celle de
// l'ennemi de base à sa boîte de contact (marcheur 10 800 px, volant 8 800, sauteur 10 000, image de la planche à
// l'échelle du jeu), sans dépasser 168 × 128 px (marcheur), 160 × 120 (volant), 168 × 130 (sauteur) : l'image couvre la
// boîte sans la dépasser de beaucoup.
// Marionnettes d'ombre (EN78, EN79) : tenues par une tige sous le corps. La case est allongée vers le bas de la tige
// (`rod`, à l'échelle) : le bas du corps reste au repère de l'ennemi de base, la tige pend dessous (le jeu la cache sous
// le sol, `LOOK_ROD` de `LevelScene`).
const EN = '08-bonus/';
const CELL = { walk: [260, 150, 144], fly: [260, 170, 164], hop: [260, 176, 170] };
/** Lot de chaque thème : celui de son niveau bonus (`b01` bibliothèque … `b09` théâtre ; le voyage n'a pas d'ennemi). */
const foe = (look, file, pack, beh, scale, { rod = 0, hop } = {}) => {
  const [w, h, g] = CELL[beh];
  const base = { src: EN + file, cell: [w, h + rod], anchor: 'feet', groundY: g + rod, minArea: 8000, alphaFloor: 40, scale, pack };
  const out = k => 'characters/enemies/' + look + '_' + k;
  return [
    { key: look + '_idle', out: out('idle'), pick: [2, 3, 4, 5], meta: { fps: 6, loop: true }, ...base },
    { key: look + '_shelter', out: out('shelter'), pick: [6, 7, 8, 9], meta: { fps: 8, loop: false }, ...base },
    ...(hop ? [{ key: look + '_hop', out: out('hop'), pick: hop, meta: { fps: 10, loop: false }, ...base }] : []),
  ];
};
/** Bond du petit pois et de la grenouille : ramassé (3), en l'air au repos (2), retombé ramassé (3). Le saumon : queue
 *  levée (3), queue baissée qui pousse (4), au repos (2). */
const CROUCH = [2, 3, 2, 3], SALMON = [2, 3, 4, 2];
export const BONUS_FOE_SHEETS = [
  // 01 · Bibliothèque géante.
  ...foe('book', 'EN62-A_livre-battant_10_chrome-01.png', 'b01', 'fly', 0.427),
  ...foe('mouse', 'EN63-A_souris-bouquineuse_10_chrome-01.png', 'b01', 'walk', 0.441),
  // 02 · Cuisine des géants.
  ...foe('pea', 'EN64-A_petit-pois-sauteur_10_chrome-01.png', 'b02', 'hop', 0.483, { hop: CROUCH }),
  ...foe('teapot', 'EN65-A_theiere-trottinante_10_chrome-01.png', 'b02', 'walk', 0.48),
  // 03 · Chambre des jouets.
  ...foe('dustsheep', 'EN66-A_mouton-de-poussiere_10_chrome-01.png', 'b03', 'walk', 0.46),
  ...foe('spintop', 'EN67-A_toupie-a-rubans_10_chrome-01.png', 'b03', 'walk', 0.483),
  // 04 · Grand train de nuit.
  ...foe('suitcase', 'EN68-A_valise-trotteuse_10_chrome-01.png', 'b04', 'walk', 0.46),
  ...foe('owl', 'EN69-A_chouette-controleuse_10_chrome-01.png', 'b04', 'fly', 0.421),
  // 05 · Rapides en radeau.
  ...foe('salmon', 'EN70-A_saumon-sauteur_10_chrome-01.png', 'b05', 'hop', 0.479, { hop: SALMON }),
  ...foe('kingfisher', 'EN71-A_martin-pecheur_10_chrome-01.png', 'b05', 'fly', 0.469),
  // 06 · Marché flottant.
  ...foe('umbrellafrog', 'EN72-A_grenouille-a-ombrelle_10_chrome-01.png', 'b06', 'hop', 0.476, { hop: CROUCH }),
  ...foe('raccoon', 'EN73-A_raton-chapardeur_10_chrome-01.png', 'b06', 'walk', 0.456),
  // 07 · Arbre-monde.
  ...foe('caterpillar', 'EN74-A_chenille-arpenteuse_10_chrome-01.png', 'b07', 'walk', 0.494),
  ...foe('ladybug', 'EN75-A_coccinelle-volante_10_chrome-01.png', 'b07', 'fly', 0.427),
  // 08 · Observatoire des étoiles filantes.
  ...foe('meteor', 'EN76-A_meteorite-roulante_10_chrome-01.png', 'b08', 'walk', 0.449),
  ...foe('planet', 'EN77-A_planete-bulle_10_chrome-01.png', 'b08', 'fly', 0.462),
  // 09 · Théâtre d'ombres : tige de 56 px (corbeau) et 44 px (hérisson) dans la planche.
  ...foe('shadowcrow', 'EN78-A_corbeau-d-ombre_10_chrome-01.png', 'b09', 'fly', 0.508, { rod: 28 }),
  ...foe('shadowhog', 'EN79-A_herisson-d-ombre_10_chrome-01.png', 'b09', 'walk', 0.466, { rod: 20 }),
];
