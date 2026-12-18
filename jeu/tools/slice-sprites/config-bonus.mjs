// Carte bonus (0.91.0) : décors des dix thèmes (guide § 12.64). Importé par `config.mjs`.
// Carte bonus (0.91.0, prompts-bonus.md, guide § 12.64) : planches dans references/08-bonus/, une par thème, lot `bNN`
// chargé par le niveau bonus de ce thème. Panneaux des carrefours (B01-17 à B10-17) : même case et même ligne de sol
// que le panneau de la forêt (O17) ; 0 droite, 1 gauche, 2 haut, 3 bas.
import { buildTunnel } from './tunnel.mjs';

const BX = '08-bonus/';
/** Les dix thèmes : numéro, nom des fichiers des panneaux. */
const THEMES = [['01', 'bibliotheque'], ['02', 'cuisine'], ['03', 'jouets'], ['04', 'train'], ['05', 'rapides'], ['06', 'marche'],
  ['07', 'arbre'], ['08', 'observatoire'], ['09', 'theatre'], ['10', 'voyage']];

/**
 * Kit de terrain de chaque thème (Bnn-01, douze pièces dans l'ordre du prompt) : boîte de chaque pièce dans la planche
 * ([x0, y0, x1, y1], pixels), et pour chacune [décalage du dessus plat sous le haut de la boîte, largeur du dessus, son
 * bord gauche dans la boîte] (mesurés sur la planche : première ligne opaque sur 85 % du milieu de la pièce). Pièces :
 * 1 bout gauche, 2 bande répétable, 3 bout droit, 4 bloc de remplissage, 7 à 12 plateformes.
 */
export const KITS = {
  '01': { kit: 'B01-01_bibliotheque_kit-plateformes_12_chrome-01.png', box: [[61, 245, 281, 424], [326, 245, 553, 423], [596, 246, 813, 423], [856, 212, 1081, 423], [1126, 246, 1359, 400], [1401, 184, 1620, 426], [34, 611, 290, 738], [316, 576, 522, 739], [546, 625, 904, 738], [924, 617, 1213, 726], [1227, 571, 1406, 737], [1445, 586, 1631, 737]], deck: [[2, 169, 49], [2, 221, 3], [2, 168, 4], [2, 216, 6], [1, 221, 7], [100, 212, 3], [2, 217, 38], [52, 161, 37], [2, 342, 10], [11, 229, 33], [3, 128, 26], [1, 157, 15]] },
  '02': { kit: 'B02-01_cuisine_kit-plateformes_12_chrome-01.png', box: [[42, 226, 286, 437], [313, 226, 564, 437], [592, 226, 820, 437], [852, 211, 1076, 436], [1100, 272, 1368, 412], [1385, 174, 1625, 444], [18, 608, 282, 737], [300, 578, 540, 745], [555, 622, 904, 739], [922, 599, 1119, 744], [1151, 594, 1347, 745], [1369, 621, 1653, 736]], deck: [[2, 178, 66], [1, 245, 5], [2, 172, 2], [1, 217, 5], [2, 252, 11], [105, 228, 12], [2, 187, 74], [26, 141, 50], [2, 329, 10], [3, 146, 25], [3, 143, 26], [2, 239, 24]] },
  '03': { kit: 'B03-01_chambre-jouets_kit-plateformes_12_chrome-01.png', box: [[53, 239, 299, 441], [328, 239, 565, 441], [595, 238, 840, 440], [884, 242, 1071, 440], [1101, 276, 1353, 379], [1378, 175, 1614, 441], [55, 598, 190, 745], [217, 619, 442, 731], [459, 619, 875, 731], [902, 581, 1085, 755], [1118, 590, 1377, 747], [1409, 592, 1630, 747]], deck: [[1, 210, 34], [1, 229, 4], [2, 212, 3], [1, 181, 3], [1, 229, 11], [148, 224, 12], [1, 117, 16], [2, 200, 15], [1, 383, 17], [2, 132, 25], [1, 243, 8], [2, 190, 15]] },
  '04': { kit: 'B04-01_train-nuit_kit-plateformes_12_chrome-01.png', box: [[41, 221, 279, 400], [322, 221, 544, 397], [586, 221, 819, 399], [864, 209, 1065, 398], [1106, 272, 1353, 407], [1389, 158, 1624, 396], [32, 577, 283, 751], [297, 572, 551, 752], [562, 603, 931, 752], [958, 560, 1135, 752], [1162, 572, 1376, 751], [1404, 564, 1648, 749]], deck: [[1, 200, 38], [1, 219, 2], [1, 193, 2], [1, 200, 1], [2, 244, 2], [84, 231, 2], [24, 237, 10], [2, 211, 23], [37, 348, 10], [4, 175, 2], [3, 161, 29], [11, 146, 54]] },
  '05': { kit: 'B05-01_rapides_kit-plateformes_12_chrome-01.png', box: [[29, 264, 258, 423], [290, 264, 551, 421], [582, 264, 809, 422], [837, 202, 1072, 431], [1095, 244, 1381, 400], [1387, 160, 1647, 436], [20, 655, 209, 757], [225, 652, 493, 755], [502, 635, 942, 764], [959, 644, 1174, 771], [1196, 635, 1389, 766], [1414, 672, 1658, 727]], deck: [[11, 170, 58], [15, 258, 2], [11, 167, 2], [2, 234, 1], [3, 277, 6], [173, 257, 2], [3, 117, 41], [26, 245, 10], [9, 406, 23], [1, 186, 18], [3, 116, 45], [2, 211, 16]] },
  '06': { kit: 'B06-01_kit-plateformes_12_chrome-01.png', box: [[20, 230, 265, 417], [295, 230, 537, 417], [563, 230, 820, 417], [851, 222, 1066, 418], [1095, 241, 1363, 418], [1385, 127, 1652, 417], [19, 586, 225, 785], [244, 613, 427, 782], [442, 601, 916, 780], [941, 630, 1145, 781], [1164, 598, 1355, 778], [1377, 617, 1653, 778]], deck: [[2, 188, 56], [1, 241, 1], [1, 199, 2], [4, 211, 3], [5, 262, 4], [45, 182, 84], [29, 144, 34], [4, 103, 41], [28, 465, 5], [3, 147, 29], [5, 115, 48], [2, 228, 25]] },
  '07': { kit: 'B07-01_kit-plateformes_12_chrome-01.png', box: [[33, 226, 284, 407], [316, 248, 535, 389], [569, 228, 824, 396], [863, 178, 1108, 414], [1145, 249, 1372, 384], [1399, 141, 1638, 418], [20, 616, 283, 737], [306, 593, 483, 734], [504, 607, 945, 719], [965, 603, 1172, 733], [1197, 597, 1373, 744], [1389, 599, 1651, 742]], deck: [[24, 199, 51], [2, 216, 2], [22, 209, 2], [2, 242, 2], [3, 219, 5], [101, 151, 87], [5, 181, 43], [29, 160, 14], [17, 419, 3], [22, 168, 19], [6, 112, 40], [19, 247, 3]] },
  '08': { kit: 'B08-01_kit-plateformes_12_chrome-01.png', box: [[38, 254, 289, 443], [319, 256, 582, 433], [609, 257, 852, 443], [889, 258, 1067, 436], [1105, 270, 1365, 418], [1401, 118, 1630, 433], [34, 621, 310, 763], [331, 590, 556, 772], [575, 594, 995, 756], [1013, 560, 1218, 769], [1237, 633, 1426, 763], [1460, 540, 1635, 772]], deck: [[2, 196, 51], [2, 255, 5], [1, 189, 4], [1, 176, 2], [2, 230, 15], [164, 224, 3], [2, 240, 18], [3, 150, 38], [51, 402, 9], [27, 132, 37], [7, 122, 65], [33, 153, 6]] },
  '09': { kit: 'B09-01_kit-plateformes_12_chrome-01.png', box: [[34, 220, 257, 383], [293, 219, 549, 381], [591, 219, 818, 381], [862, 170, 1086, 393], [1129, 216, 1383, 364], [1426, 146, 1636, 396], [19, 586, 205, 751], [236, 596, 471, 751], [497, 619, 918, 748], [943, 591, 1169, 749], [1189, 591, 1437, 749], [1456, 649, 1654, 753]], deck: [[1, 173, 50], [1, 247, 7], [1, 181, 1], [1, 223, 1], [2, 249, 4], [119, 206, 4], [2, 167, 19], [13, 215, 15], [1, 375, 25], [2, 216, 2], [2, 245, 2], [3, 124, 42]] },
  '10': { kit: 'B10-01_kit-plateformes_12_chrome-01.png', box: [[20, 227, 278, 426], [310, 227, 578, 426], [609, 227, 867, 426], [899, 233, 1099, 424], [1131, 248, 1377, 397], [1406, 166, 1652, 429], [24, 606, 234, 725], [269, 591, 439, 745], [480, 565, 923, 734], [963, 593, 1206, 745], [1234, 595, 1428, 736], [1460, 572, 1636, 743]], deck: [[2, 187, 70], [1, 261, 4], [2, 189, 2], [2, 197, 2], [1, 222, 13], [135, 225, 20], [2, 179, 16], [2, 130, 20], [48, 440, 2], [2, 211, 17], [1, 164, 18], [4, 156, 10]] },
};

/**
 * Échelle d'un kit : le corps de la bande (du dessus plat au bas de la pièce 2) fait une tuile (96 px du canevas), comme
 * le demande le prompt (« one tile = the height of the ground strip »).
 */
/**
 * Défaut de dessin d'un embout droit, recouvert par le même détail d'une pièce jumelle (`patch` de slice.mjs). Cuisine : le
 * cadre du dernier tiroir a une encoche à son coin haut droit (planche B02-01) ; le coin droit du cadre du tiroir de la
 * pièce du milieu, au dessin identique 234 px plus à gauche (son bouton est loin du coin), la remplace (0.96.1, remarque du tour des niveaux bonus).
 */
const CAP_R_PATCH = {
  '02': [{ from: [502, 324, 36, 40], dx: 234, dy: 0, feather: [6, 2, 2, 5], tone: [364, 380] }],
};
export const kitScale = k => 96 / (k.box[1][3] - k.box[1][1] + 1 - k.deck[1][0]);
/** Haut et bas communs aux trois pièces du sol (bout gauche, bande, bout droit), pour qu'elles se raccordent. */
const band = k => [Math.min(k.box[0][1], k.box[1][1], k.box[2][1]), Math.max(k.box[0][3], k.box[1][3], k.box[2][3])];

/**
 * Éléments du décor de chaque thème : planche, poses gardées (ordre de lecture du découpeur). Seuls des objets posés au
 * sol, jamais une pièce de mécanisme (tremplin, trappe, ascenseur) ni un objet qu'on croirait utilisable (échelle,
 * levier d'aiguillage), qu'on prendrait pour une épreuve.
 */
const ITEMS = {
  '01': ['B01-06_bibliotheque_elements_12_chrome-01.png', [3, 8, 9, 10, 11]],
  '02': ['B02-06_cuisine_elements_12_chrome-01.png', [7]],
  // Le wagonnet (6) est la plateforme mobile des jouets (`MECH`), plus un objet posé.
  '03': ['B03-06_chambre-jouets_elements_12_chrome-01.png', [7, 8, 10, 11]],
  '04': ['B04-06_train-nuit_elements_12_chrome-01.png', [1, 2, 6, 7]],
  // Rapides : ceux de B05-06 sont dessinés dans l'eau (on les prendrait pour des appuis) ; ceux de la berge, au sec, sont
  // une planche à part (B05-18, 0.93.0), sans la caisse (7), qu'on croirait à pousser comme celles du village. Dessinés
  // plus grands que ceux des autres planches d'éléments : réduits (troisième valeur, facteur de l'échelle du kit).
  '05': ['B05-18_rapides-berge_8_chrome-01.png', [0, 1, 2, 3, 4, 5, 6], 0.65],
  // Marché : ni le panier ni le poteau d'amarrage, qui ont de l'eau à leur pied.
  '06': ['B06-06_elements_12_chrome-01.png', [2, 8, 9, 10, 11]],
  '07': ['B07-06_elements_12_chrome-01.png', [8, 9, 10, 11]],
  // Observatoire : la coupole est animée (elle s'ouvre, `MECH`) ; théâtre : le décor tournant aussi, et le rideau noué
  // (12) n'est pas posé : seul au sol, il pend de nulle part et passait devant le panda (0.93.2, vu par le joueur).
  '09': ['B09-06_elements_12_chrome-01.png', [9, 10, 11]],
  '10': ['B10-04_souvenirs_10_chrome-01.png', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]],
};

/**
 * Mécanismes et décors animés des thèmes (guide § 12.66), tirés des planches Bnn-06 et B06-09 : clé, planche, poses
 * (ordre de lecture) ou cases (`cells`), échelle, case de sortie. `ride` : plateformes mobiles du thème (pages volantes,
 * wagonnet, draisine, radeau, barque, marchand-tortue) ; `bounce` : tremplins (cuillère, ressort, auvent, feuille qui plie,
 * planètes) ; `trap` : trappe du théâtre (fermée, fermée qui tremble, ouverte) ;
 * `dome`, `comet`, `panel`, `door`: décors animés.
 */
const MECH = [
  ['b01_ride', 'B01-06_bibliotheque_elements_12_chrome-01.png', [4, 5, 6, 7], 0.542, [200, 84]],
  ['b02_bounce', 'B02-06_cuisine_elements_12_chrome-01.png', [0, 1, 2, 3], 0.6, [210, 150]],
  ['b03_bounce', 'B03-06_chambre-jouets_elements_12_chrome-01.png', [0, 1, 2, 3], 0.4, [110, 150]],
  ['b03_ride', 'B03-06_chambre-jouets_elements_12_chrome-01.png', [6], 0.475, [170, 100]],
  ['b04_ride', 'B04-06_train-nuit_elements_12_chrome-01.png', [8, 9, 10, 11], 0.545, [180, 168]],
  ['b05_ride', 'B05-06_rapides-elements_chrome-01.png', [0, 1, 2, 3], 0.671, [240, 110]],
  ['b06_ride', 'B06-06_elements_12_chrome-01.png', [0], 0.513, [240, 90]],
  // Marchand-tortue : on marche sur le toit de son étal. Les quatre poses de nage sont calées par ce toit (le haut du
  // dessin, centré sur lui), pas par les nageoires : calées par le bas, le toit montait et descendait de 20 px d'une image
  // à l'autre sous les pattes du panda (0.96.1). Découpé deux fois plus fin qu'avant, il est affiché à 0,75, devant
  // l'eau : la ligne d'eau passe au bas de la carapace (rangée 197), et ce qui est dessous (ventre, nageoires) se voit à
  // travers l'eau (`veil`, couleur de l'eau du marché).
  ['b06_turtle', 'B06-09_marchand-tortue_8_chrome-01.png', [0, 1, 2, 3], 0.9, [400, 310],
    { anchor: 'top', alignX: 'top', topY: 4, veil: { row: 188, span: 22, alpha: 0.5, tint: [16, 150, 162], mix: 0.5 } }],
  ['b06_bounce', 'B06-06_elements_12_chrome-01.png', [4, 5, 6, 7], 0.5, [170, 110]],
  ['b07_bounce', 'B07-06_elements_12_chrome-01.png', [4, 5, 6, 7], 0.5, [180, 140]],
  ['b08_bounce', 'B08-06_elements_12_chrome-01.png', [4, 5, 6, 7], 0.4, [140, 120]],
  ['b08_dome', 'B08-06_elements_12_chrome-01.png', [0, 1, 2, 3], 0.545, [180, 180]],
  ['b08_comet', 'B08-06_elements_12_chrome-01.png', [8, 9, 10, 11], 0.545, [270, 90]],
  ['b09_panel', 'B09-06_elements_12_chrome-01.png', [0, 1, 2, 3], 0.593, [190, 190]],
  ['b09_trap', 'B09-06_elements_12_chrome-01.png', [[36, 506, 322, 62], [36, 506, 322, 62], [390, 506, 322, 128]], 1.186, [400, 170]],
  ['b10_door', 'B10-06_portes-des-mondes_10_chrome-01.png', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 0.964, [340, 300]],
];

/**
 * Finition du sol (0.96.1). `fade` : part du bas de la bande fondue dans le remplissage quand le bloc continue dessous
 * (thèmes dont la bande et le remplissage sont de la même matière : sans cela, une ligne droite les sépare) ; `capFade` :
 * de même pour les embouts. Absent : la bande est une pièce à part (étagère, plan de travail, toit de wagon, scène), son
 * bas est dessiné, il reste entier. Un bloc d'une seule tuile d'épaisseur garde toujours la bande et les embouts entiers.
 */
export const FINISH = {
  '05': { fade: 0.3 },
  // Marché : le bas de la bande est une ligne d'eau (un ponton), retirée quand des bambous continuent dessous.
  '06': { fade: { clear: 0.2, span: 0.14 } },
  // Arbre : les coulées de sève qui pendent sous la bande sont retirées avec son bord (celles de l'écorce restent).
  '07': { fade: { clear: 0.24, span: 0.2 } },
  '10': { fade: 0.22 },
};
/** Largeur (px de la planche) du bord du bloc de remplissage repris en flanc. */
const SIDE_W = 40;
/**
 * Remplissage en grille (0.96.1) : là où le bloc de remplissage du kit est un quadrillage (carreaux de la cuisine, cubes
 * des jouets), le fondu du raccord répétable bavait d'une pièce sur l'autre et les blocs finissaient au milieu d'un
 * carreau. Le motif y est repris à sa période mesurée sur la planche et mis à une part entière de la tuile (96 px) : tout
 * bord de bloc tombe sur un joint. `fill`, `sideL`, `sideR` remplacent les réglages communs de ces trois images.
 */
const K2 = 'B02-01_cuisine_kit-plateformes_12_chrome-01.png', K3 = 'B03-01_chambre-jouets_kit-plateformes_12_chrome-01.png';
/** Remplissage en panneau : le bloc de remplissage du kit entier (ses bords dessinés compris), un par tuile, posé sur la
 *  couleur de son joint ; flancs : ses deux bords, fondus vers l'intérieur. `box` : [gauche, haut, largeur, hauteur]. */
const panel = ([left, top, width, height], under, edge = 30) => ({
  fill: { crop: { left, top, width, height }, alphaFloor: 40, under, size: [96, 96] },
  sideL: { crop: { left, top, width: edge, height }, alphaFloor: 40, under, fadeInner: { side: 'right', width: 0.6 }, size: [Math.round(edge * 96 / width), 96] },
  sideR: { crop: { left: left + width - edge, top, width: edge, height }, alphaFloor: 40, under, fadeInner: { side: 'left', width: 0.6 }, size: [Math.round(edge * 96 / width), 96] },
});
const GRID = {
  // Bibliothèque : trois livres couchés entiers par tuile (le fondu en faisait des rubans sans bout, aux couleurs mêlées
  // d'une rangée à l'autre) ; observatoire : le panneau de pierres à clou doré ; voyage : le panneau de pavés à médaillon.
  // Bande de la bibliothèque : ses quatre livres entiers (un joint tous les 32 px, donc à chaque bord de tuile), embouts
  // de deux livres coupés sur un joint.
  '01': { ...panel([856, 219, 226, 204], '#1c1008'), top: { left: 328, width: 225, under: '#1c1008', w: 128, heal: { cols: 6, rows: 0.3, blend: 14 } }, capL: { left: 59, width: 123, w: 64 }, capR: { left: 709, width: 104, w: 64 } },
  '08': panel([889, 258, 179, 179], '#7a7068'),
  '10': panel([899, 233, 201, 192], '#9a7c50'),
  // Cuisine : carreaux de 112 px (joints à x = 964, y = 321), pris de centre à centre, le joint ramené au bord ; deux
  // carreaux par tuile. Flancs : le bord arrondi du bloc, mêmes lignes.
  '02': {
    fill: { crop: { left: 908, top: 265, width: 124, height: 124 }, tileX: 12, tileY: 12, roll: [0.5, 0.5], size: [48, 48] },
    sideL: { crop: { left: 852, top: 265, width: 22, height: 124 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.5 }, tileY: 12, roll: [0, 0.5], size: [9, 48] },
    sideR: { crop: { left: 1055, top: 265, width: 22, height: 124 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.5 }, tileY: 12, roll: [0, 0.5], size: [9, 48] },
  },
  // Jouets : le bloc entier (deux cubes sur deux), trois cubes par tuile, à la taille de ceux de la bande. Flancs : la
  // colonne de cubes du bord, entière, large d'un cube moins le retrait du flanc (3 px).
  '03': {
    fill: { crop: { left: 884, top: 242, width: 187, height: 199 }, under: '#2a2418', size: [64, 64] },
    sideL: { crop: { left: 884, top: 242, width: 94, height: 199 }, under: '#2a2418', size: [29, 64] },
    sideR: { crop: { left: 977, top: 242, width: 94, height: 199 }, under: '#2a2418', size: [29, 64] },
    // Bande : la pièce entière (trois cubes), sans fondu, à la largeur de la tuile ; embouts : les deux colonnes de cubes
    // du bout, coupées sur un joint (un fondu mêlait leurs cubes à ceux de la bande, vus en double).
    top: { left: 329, width: 236, under: '#2a2418', w: 96 },
    capL: { left: 56, width: 166, w: 64 },
    capR: { left: 673, width: 165, w: 64 },
  },
};

const crop = ([x0, y0, x1, y1], pad = 0) => ({ left: x0 - pad, top: y0 - pad, width: x1 - x0 + 1 + 2 * pad, height: y1 - y0 + 1 + 2 * pad });

export const BONUS_SHEETS = [
  // Panneaux des carrefours (B01-17 à B10-17) : même case et même ligne de sol que le panneau de la forêt (O17) ; 0 droite,
  // 1 gauche, 2 haut, 3 bas.
  ...THEMES.map(([n, nom]) => ({
    key: `b${n}_sign`, src: BX + `B${n}-17_panneaux-${nom}.png`, out: `bonus/b${n}/sign`, cell: [216, 200], pick: [0, 1, 2, 3],
    anchor: 'feet', groundY: 196, minArea: 20000, pack: `b${n}`, meta: {},
  })),
  // Balise de chaque thème (0.95.0, B01-05 à B10-05, partie 5 de prompts-bonus.md) : même grille 3 × 3 de neuf images, mêmes
  // états, même hauteur et même ligne de sol que l'O05 de la forêt ; dans le lot du niveau (`checkpointKey`). Le socle est
  // posé là où est celui de l'O05 (centre à 70 px de sa case de 192 : `alignX: 'feet'`, `dx`) ; la lanterne de ces balises
  // part plus loin à droite du socle, la case est donc élargie de 20 px de chaque côté (`padX`) pour ne rien rogner, et le
  // jeu garde le même point d'ancrage (`cpOriginX`, LevelScene). Les quatre premières en 0.95.0, les six autres en 0.96.0.
  ...THEMES.map(([n, nom]) => ({
    key: 'checkpoint_b' + n, src: BX + `B${n}-05_balise-${nom}.png`, out: `bonus/b${n}/checkpoint`,
    cell: [192, 256], padX: 20, anchor: 'feet', alignX: 'feet', dx: -26, groundY: 252, pack: `b${n}`, meta: { fps: 10, loop: false },
  })),
  // Plateformes mobiles (pièces 12, 7 et 9 du kit : petite, moyenne, grande), alignées par le dessus de la case.
  ...THEMES.map(([n]) => {
    const k = KITS[n], s = kitScale(k), pieces = [11, 6, 8];
    const w = Math.max(...pieces.map(i => k.box[i][2] - k.box[i][0] + 1)), h = Math.max(...pieces.map(i => k.box[i][3] - k.box[i][1] + 1));
    return {
      key: `b${n}_plat`, src: BX + k.kit, out: `bonus/b${n}/plat`, cells: pieces.map(i => { const c = crop(k.box[i], 2); return [c.left, c.top, c.width, c.height]; }),
      cell: [Math.ceil(w * s) + 16, Math.ceil(h * s) + 12], anchor: 'top', topY: 4, alphaFloor: 40, scale: s, pack: `b${n}`, meta: {},
    };
  }),
  // Éléments du décor, posés par leurs pieds, à l'échelle du kit (le prompt des éléments joint le kit pour l'échelle).
  ...THEMES.filter(([n]) => ITEMS[n]).map(([n]) => ({
    key: `b${n}_item`, src: BX + ITEMS[n][0], out: `bonus/b${n}/item`, pick: ITEMS[n][1], cell: [400, 400], anchor: 'feet',
    groundY: 392, minArea: 4000, alphaFloor: 40, scale: Math.round(kitScale(KITS[n]) * (ITEMS[n][2] ?? 1) * 1000) / 1000, pack: `b${n}`, meta: {},
  })),
  // Mécanismes et décors animés : posés par leurs pieds (la trappe, par le dessus de ses planches).
  ...MECH.map(([key, src, pick, scale, cell, own]) => {
    const n = key.slice(1, 3), cells = Array.isArray(pick[0]);
    return {
      key, src: BX + src, out: `bonus/b${n}/${key.slice(4)}`, ...(cells ? { cells: pick, anchor: 'top', topY: 4 } : { pick, anchor: 'feet', groundY: cell[1] - 4 }),
      cell, minArea: 4000, alphaFloor: 40, scale, pack: `b${n}`, meta: {}, ...own,
    };
  }),
];

// Passages et bulles de sève (0.93.2), en cases mesurées sur les planches (`anchor: 'grid'` : la case est l'image entière,
// les morceaux se raccordent bord à bord).
// - Tunnel du train (B04-06, 5 et 6) : assemblé en une image par `tunnel.mjs` (`BONUS_IMAGES`, 0.96.1). Échelle :
//   l'intérieur (232 px) fait trois cases (288 px), la voûte (74 px) une.
// - Tuyau de la cuisine (B02-06, 9, 10 et 12) : bout gauche, droit, bout droit, 291 px chacun, coupés droit (même bord de
//   761 à 968) ; échelle : les trois bout à bout font quatorze cases, l'intérieur (802 à 926) deux.
// - Bulle de sève (B07-06, ligne 1) : petite, moyenne, pleine, éclatée en gouttes ; centrées par leur masse.
BONUS_SHEETS.push(
  { key: 'b02_pipe', src: BX + 'B02-06_cuisine_elements_12_chrome-01.png', out: 'bonus/b02/pipe', cells: [[44, 745, 291, 244], [396, 745, 291, 244], [1111, 745, 291, 244]],
    cell: [448, 376], anchor: 'grid', scale: 1.5395, alphaFloor: 40, pack: 'b02', meta: {},
    // Le meuble posé sur le tuyau (une tuile d'épaisseur, son dessous à 192 px du plancher du tuyau : rangée 87 de l'image)
    // a des bouts arrondis : le dessus riveté du tuyau, fait pour être couvert, se voyait en aplat de cuivre derrière ses
    // coins. Il est retiré au-dessus de la rangée 84 (trois rangées restent sous le meuble, son rebord), entre les deux
    // anneaux : leur contour, relevé rangée par rangée sur l'image (l'ombre de l'anneau sur le dessus), reste entier.
    cut: [
      { frame: 0, below: 84, side: 'right', soft: 2, curve: [[20, 195.5], [23, 196.5], [27, 201.5], [32, 205.5], [37, 209.5], [42, 212], [47, 215.5], [52, 219.5], [57, 221.5], [62, 223.5], [67, 226.5], [72, 228.5], [77, 231.5], [82, 233.5], [87, 235.5]] },
      { frame: 1, below: 84, side: 'all' },
      { frame: 2, below: 84, side: 'left', soft: 2, curve: [[20, 251.5], [23, 250.5], [27, 246.5], [32, 241.5], [37, 237], [42, 234.5], [47, 230.5], [52, 228.5], [57, 224.5], [62, 222.5], [67, 220.5], [72, 218.5], [77, 214.5], [82, 212.5], [87, 210.5]] },
    ] },
  { key: 'b07_sap', src: BX + 'B07-06_elements_12_chrome-01.png', out: 'bonus/b07/sap',
    cells: [[171, 215, 105, 84], [479, 140, 183, 165], [773, 84, 256, 253], [1138, 124, 196, 179]], cell: [150, 150], anchor: 'mass', scale: 0.54, alphaFloor: 40,
    pack: 'b07', meta: {} },
);

/** Images entières de la carte bonus : sol (bande, embouts, remplissage), plateforme fine, fonds, portail. */
export const BONUS_IMAGES = [
  { key: 'map_bonus', src: BX + 'C17_carte-bonus_16x9_chrome-02.png', height: 900, jpg: true, pack: 'dom', out: 'shared/ui/map_bonus' },
  // Flaque de confiture de la cuisine (B02-06, pièces 5 à 7) : deux bouts, et le milieu pris à l'intérieur de la pièce
  // du milieu, raccordé pour se répéter.
  // Confiture (0.96.1) : les trois morceaux de la planche sont dessinés pour se suivre ; mêmes lignes et même échelle pour
  // les trois (ils étaient mis à 52, 54 et 55 px de haut, chacun calé sur son propre bas : une marche à chaque raccord),
  // bords coupés nets amenés au profil commun (`joint` : le bord gauche du milieu est 8 px plus bas que les autres sur la
  // planche), le milieu rendu répétable, les bouts fondus sur lui.
  { key: 'b02_jam_l', src: BX + 'B02-06_cuisine_elements_12_chrome-01.png', crop: { left: 82, top: 506, width: 241, height: 126 }, alphaFloor: 40, joint: [{ side: 'right', span: 40, top: 8, bottom: 117 }], fadeInner: { side: 'right', width: 0.14 }, height: 55, out: 'bonus/b02/jam_l', pack: 'b02' },
  { key: 'b02_jam_mid', src: BX + 'B02-06_cuisine_elements_12_chrome-01.png', crop: { left: 407, top: 506, width: 271, height: 126 }, alphaFloor: 40, joint: [{ side: 'left', span: 60, top: 8, bottom: 117 }, { side: 'right', span: 40, top: 8, bottom: 117 }], tileX: 0.2, height: 55, out: 'bonus/b02/jam_mid', pack: 'b02' },
  { key: 'b02_jam_r', src: BX + 'B02-06_cuisine_elements_12_chrome-01.png', crop: { left: 758, top: 506, width: 240, height: 126 }, alphaFloor: 40, joint: [{ side: 'left', span: 40, top: 8, bottom: 117 }], fadeInner: { side: 'left', width: 0.14 }, height: 55, out: 'bonus/b02/jam_r', pack: 'b02' },
  // Tunnel du train (`tunnel.mjs`) : l'image entière de neuf cases, et son cadre seul, posé devant le panda.
  { key: 'b04_tunnel_back', build: load => buildTunnel(load), size: [864, 392], out: 'bonus/b04/tunnel_back', pack: 'b04' },
  { key: 'b04_tunnel_front', build: load => buildTunnel(load, { front: true }), size: [864, 392], out: 'bonus/b04/tunnel_front', pack: 'b04' },
  { key: 'bx_portal_frame', src: BX + 'B00-12_portail-bonus_chrome-02.png', alphaFloor: 40, height: 360, out: 'bonus/portal_frame', pack: 'bx' },
  ...THEMES.flatMap(([n]) => {
    const k = KITS[n], s = kitScale(k), [t, b] = band(k), H = Math.round((b - t + 1) * s), o = `bonus/b${n}/`, pack = `b${n}`;
    const [p9, , ] = [k.box[8]], d9 = k.deck[8][0], w9 = p9[2] - p9[0] + 1, end = Math.round(w9 * 0.28);
    const far = { '10': 'B10-13-1_fond_chrome-01.png' }[n] ?? null;
    // Remplissage : à l'échelle du kit, comme la bande (0.96.1 : le raccord répétable lui retire 15 % de sa hauteur, et
    // l'image était remise à sa hauteur d'avant, donc agrandie de 18 % ; ses pierres paraissaient plus grosses que celles
    // de la bande posée dessus).
    const fillSrcH = k.box[3][3] - k.box[3][1] - 7, fillH = Math.round((fillSrcH - Math.round(fillSrcH * 0.15)) * s);
    const fin = FINISH[n] ?? {}, grid = GRID[n];
    return [
      ...(grid?.top ? [
        { key: `b${n}_ground_top`, src: BX + k.kit, crop: { left: grid.top.left, top: t, width: grid.top.width, height: b - t + 1 }, alphaFloor: 40, healEdges: grid.top.heal, under: grid.top.under, underInside: true, size: [grid.top.w, H], out: o + 'ground_top', pack },
        { key: `b${n}_ground_cap_l`, src: BX + k.kit, crop: { left: grid.capL.left, top: t, width: grid.capL.width, height: b - t + 1 }, alphaFloor: 40, size: [grid.capL.w, H], out: o + 'ground_cap_l', pack },
        { key: `b${n}_ground_cap_r`, src: BX + k.kit, crop: { left: grid.capR.left, top: t, width: grid.capR.width, height: b - t + 1 }, alphaFloor: 40, size: [grid.capR.w, H], out: o + 'ground_cap_r', pack },
      ] : [
      { key: `b${n}_ground_top`, src: BX + k.kit, crop: { left: k.box[1][0] + 2, top: t, width: k.box[1][2] - k.box[1][0] - 3, height: b - t + 1 }, alphaFloor: 40, tileX: 0.15, height: H, out: o + 'ground_top', pack },
      { key: `b${n}_ground_cap_l`, src: BX + k.kit, crop: { left: k.box[0][0] - 2, top: t, width: k.box[0][2] - k.box[0][0] + 3, height: b - t + 1 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, height: H, out: o + 'ground_cap_l', pack },
      { key: `b${n}_ground_cap_r`, src: BX + k.kit, crop: { left: k.box[2][0], top: t, width: k.box[2][2] - k.box[2][0] + 3, height: b - t + 1 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, height: H, out: o + 'ground_cap_r', pack, ...(CAP_R_PATCH[n] ? { patch: CAP_R_PATCH[n] } : {}) },
      ]),
      { key: `b${n}_ground_fill`, src: BX + k.kit, ...(grid?.fill ?? { crop: crop(k.box[3], -4), tileX: 0.15, tileY: 0.15, height: fillH }), out: o + 'ground_fill', pack },
      // Flancs des blocs (0.96.1) : les deux bords dessinés du bloc de remplissage (pièce 4), répétés en hauteur comme lui
      // (mêmes lignes, même raccord, même hauteur : leurs motifs tombent en face), fondus vers l'intérieur.
      { key: `b${n}_ground_side_l`, src: BX + k.kit, ...(grid?.sideL ?? { crop: { left: k.box[3][0], top: k.box[3][1] + 4, width: SIDE_W, height: fillSrcH }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.5 }, tileY: 0.15, height: fillH }), out: o + 'ground_side_l', pack },
      { key: `b${n}_ground_side_r`, src: BX + k.kit, ...(grid?.sideR ?? { crop: { left: k.box[3][2] - SIDE_W + 1, top: k.box[3][1] + 4, width: SIDE_W, height: fillSrcH }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.5 }, tileY: 0.15, height: fillH }), out: o + 'ground_side_r', pack },
      // Bande et embouts d'un bloc qui continue dessous (`FINISH`) : leur bas fondu dans le remplissage.
      ...(fin.fade ? [
        { key: `b${n}_ground_top_deep`, src: BX + k.kit, crop: { left: k.box[1][0] + 2, top: t, width: k.box[1][2] - k.box[1][0] - 3, height: b - t + 1 }, alphaFloor: 40, fadeBottom: fin.fade, tileX: 0.15, height: H, out: o + 'ground_top_deep', pack },
        { key: `b${n}_ground_cap_l_deep`, src: BX + k.kit, crop: { left: k.box[0][0] - 2, top: t, width: k.box[0][2] - k.box[0][0] + 3, height: b - t + 1 }, alphaFloor: 40, fadeInner: { side: 'right', width: 0.3 }, fadeBottom: fin.capFade ?? fin.fade, height: H, out: o + 'ground_cap_l_deep', pack },
        { key: `b${n}_ground_cap_r_deep`, src: BX + k.kit, crop: { left: k.box[2][0], top: t, width: k.box[2][2] - k.box[2][0] + 3, height: b - t + 1 }, alphaFloor: 40, fadeInner: { side: 'left', width: 0.3 }, fadeBottom: fin.capFade ?? fin.fade, height: H, out: o + 'ground_cap_r_deep', pack },
      ] : []),
      // Plateforme fine : la grande plateforme du kit (pièce 9), ses deux bouts et son milieu répété (pris sous le dessus plat).
      { key: `b${n}_plank_l`, src: BX + k.kit, crop: { left: p9[0] - 2, top: p9[1] - 2, width: end + 2, height: p9[3] - p9[1] + 5 }, alphaFloor: 40, height: Math.round((p9[3] - p9[1] + 5) * s), out: o + 'plank_l', pack },
      { key: `b${n}_plank_r`, src: BX + k.kit, crop: { left: p9[2] - end + 1, top: p9[1] - 2, width: end + 2, height: p9[3] - p9[1] + 5 }, alphaFloor: 40, height: Math.round((p9[3] - p9[1] + 5) * s), out: o + 'plank_r', pack },
      { key: `b${n}_plank_mid`, src: BX + k.kit, crop: { left: p9[0] + Math.round(w9 * 0.36), top: p9[1] + d9, width: Math.round(w9 * 0.28), height: p9[3] - p9[1] + 3 - d9 }, alphaFloor: 40, tileX: 0.15, height: Math.round((p9[3] - p9[1] + 3 - d9) * s), out: o + 'plank_mid', pack },
      { key: `b${n}_bg_far`, src: BX + (far ?? `B${n}-13-1_` + (n === '01' ? 'bibliotheque_' : n === '02' ? 'cuisine_' : '') + 'fond-lointain_chrome-01.png'), tileX: 0.12, height: 1080, jpg: true, out: o + 'bg_far', pack },
      { key: `b${n}_bg_mid`, src: BX + `B${n}-13-3_couche-intermediaire_chrome-01.png`, tileX: 0.12, height: 1080, out: o + 'bg_mid', pack },
      { key: `b${n}_bg_deep`, src: BX + `B${n}-16_fond-etage-bas_chrome-01.png`, tileX: 0.12, height: 1080, jpg: true, out: o + 'bg_deep', pack },
    ];
  }),
];
