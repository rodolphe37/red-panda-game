import * as Phaser from 'phaser';
import { RS, VIEW_H, VIEW_W, type Manifest } from '../assets';
import { input } from '../input';
import { BONUS_WORLD, isTraining, levelInfo, nextLevel, type LevelInfo } from '../level';
import { levelMusicUrl, sfx } from '../audio';
import { BREAKABLE, DOOR, EMPTY, SECRET, SOLID, TILE, type EntityDef, type LevelData, type Platform } from '../level/types';
import { inOpenAir, openAirMap } from '../level/openAir';
import type { BonusFoe } from '../level/bonus';
import { isWorldLook, type WorldLook } from '../level/looks';
import { overlaps, World } from '../physics';
import { LOW_H, Player, type Vine, type Wind } from '../player';
import type { CaveFoe } from '../save';
import { foeTip } from '../bestiary';
import { Weather, WEATHER } from '../weather';
import { memoryKnown, markMemoryKnown, pendulumKnown, markPendulumKnown, emberKnown, markEmberKnown, beltKnown, markBeltKnown, ventKnown, markVentKnown, bubbleKnown, markBubbleKnown, tideKnown, markTideKnown, heatKnown, markHeatKnown, slipKnown, markSlipKnown, auroraKnown, gustKnown, markAuroraKnown, markGustKnown, markMoonKnown, moonKnown, echoKnown, markEchoKnown, markMirrorKnown, mirrorKnown, getSave, glideKnown, markGlideKnown, markShellKnown, markVineKnown, markPushKnown, markSpringKnown, markDropKnown, dropKnown, markPrismKnown, prismKnown, markCrusherKnown, crusherKnown, markTiltKnown, tiltKnown, foeKnown, markFoeKnown, markFoeSeen, jellyKnown, markJellyKnown, linkKnown, markLinkKnown, markTrained, markWindKnown, pushKnown, recordResult, adventureComplete, finaleSeen, shellKnown, springKnown, vineKnown, windKnown } from '../save';
import { commands, ENTRY_MIN, hud } from '../store';
import { entryTexts } from '../loadingText';
import { BELL_GAP, BELL_NEAR, CONCH_TIME, HAMMER_FALL, HOURGLASS_TIME, JAR_RADIUS, JAR_SPEED, PEARL_TIME, POWER, PRISM_REACH, STAR_LOTUS, syncPerks, VANE_PUSH } from '../powers';
import { closeRoom } from '../level/secretRoom';
import { SecretRoom, visibleBox } from './SecretRoom';
import { heartFound, lotusPerLevel, markHeartFound, markPowerFound, markPowerHintSeen, powerFound, powerHintSeen, powerOn } from '../save';
import type { PowerId } from '../save';
import { eff, tuning } from '../tuning';
import { HARD_SOOTHE, HARD_SPEED, isHard, POWER_USES } from '../difficulty';
import { acceptAssist, clearStuck, declineAssist, endTempAssist, lotusLost, shouldOfferAssist, tempAssistLevel } from '../assist';
import { readScreenProblem } from '../../ui/rotate';
import { ensureAnims } from './anims';
import { SylvandreFight } from './SylvandreFight';
import { PrismalFight } from './PrismalFight';
import { BrindacierFight } from './BrindacierFight';
import { MedusaQueenFight } from './MedusaQueenFight';
import { NimbelisFight } from './NimbelisFight';
import { SelunacreFight } from './SelunacreFight';
import { GiantFrogFight } from './GiantFrogFight';
import { DunarocFight } from './DunarocFight';
import { ScarabFight } from './ScarabFight';
import { GivreluneFight } from './GivreluneFight';
import { CoraleneFight } from './CoraleneFight';
import { IbexFight, WOOD_ECHO } from './IbexFight';
import { HermitCrabFight, GOLEM } from './HermitCrabFight';
import { BraseoleFight } from './BraseoleFight';
import { LumaelleFight } from './LumaelleFight';
import { RoncemereFight } from './RoncemereFight';
import { PouponFight } from './PouponFight';
import { Warden } from './Warden';
import { RoyalCrabFight } from './RoyalCrabFight';

const DT = 1 / 60;
/** Le niveau recommence parce que le dernier lotus est perdu : message au départ (lu une fois par `create`). */
let outOfLotus = false;
const MAX_STEPS = 5;

/** Hauteur affichée du panda debout, en unités (guide § 10.7). */
const PANDA_SCALE = (72 * RS) / 196;
const PANDA_ORIGIN_Y = 236 / 256;
/**
 * Caisse : côté (u), vitesse de poussée (u/s). La caisse passe devant le panda : sur la pose de poussée, les mains
 * (coupées net là où était la caisse peinte) entrent sous sa face. PUSH_HANDS : décalage de la pose vers la caisse (u),
 * négatif : la coupe tombe sinon au tiers de la caisse et la tête du panda passe derrière. À -9, il restait un jour
 * d'environ 4 u entre les pattes et la caisse (0.99.4) : à -5, les pattes la touchent et le museau s'arrête à sa face.
 */
const CRATE = 48, PUSH_SPEED = 95, PUSH_HANDS = -5;

/** Ordre d'affichage, du fond vers l'avant. */
/** Écran le plus allongé que la scène remplit (au-delà, des bandes noires) et rapprochement maximal de la caméra. */
const MAX_ASPECT = 2.4;
const MAX_ZOOM = 1.6;
/** Hauteur d'écran (pixels CSS) en dessous de laquelle la caméra commence à se rapprocher sur un écran tactile. */
const ZOOM_REF_HEIGHT = 660;
/** Course de la herse quand elle se lève, en unités de jeu : le passage fait deux tuiles de haut. */
const GATE_LIFT = 84;
/** Éclatillon : échelle d'affichage, durée, portée et hauteur de son bond. */
const ECLAT_SCALE = 0.5, ECLAT_HOP_TIME = 0.62, ECLAT_HOP_SPEED = 192, ECLAT_HOP_HEIGHT = 62;
/** Escargot de mousse : échelle, vitesse de reptation (u/s), durée à l'abri (s), hauteur de sa coquille fermée (u). */
const SNAIL_SCALE = 0.5, SNAIL_SPEED = 26, SNAIL_HIDE = 4.5, SNAIL_SHELL = 30;
/** Images de l'escargot de mousse ou du cloporte-tonnelet (planche `louse` : 0 profil, 1 surpris, 2–3 il se roule,
 *  4 il regarde entre ses lattes, 5 tonneau fermé). Le tonneau fermé a la hauteur de la coquille (SNAIL_SHELL). */
const SHELL_LOOK = {
  snail: { crawl: 'snail_crawl', hide: 'snail_hide', sheet: 'snail', warn: 4, closed: 6, peek: 7, ground: 180 / 184 },
  louse: { crawl: 'louse_walk', hide: 'louse_hide', sheet: 'louse', warn: 1, closed: 5, peek: 4, ground: 146 / 150 },
  // Tortue de vase (planche `turtle` : 0 profil, 1 tête levée, 2–4 elle rentre dans sa carapace, 5 cachée).
  turtle: { crawl: 'turtle_walk', hide: 'turtle_hide', sheet: 'turtle', warn: 1, closed: 5, peek: 4, ground: 212 / 216 },
  // Bernard-l'ermite de la lagune (planche `hermit` : 0–2 il marche, 3 surpris, 4 il regarde du fond de sa coquille, 5 caché).
  hermit: { crawl: 'hermit_walk', hide: 'hermit_hide', sheet: 'hermit', warn: 3, closed: 5, peek: 4, ground: 154 / 160 },
  // Escargot de lave des forges (planche `lavasnail` : 0 profil, 1 l'œil se ferme, 2 il sourit, 3 tête rentrée).
  lavasnail: { crawl: 'lavasnail_walk', hide: 'lavasnail_hide', sheet: 'lavasnail', warn: 1, closed: 3, peek: 2, ground: 154 / 160 },
} as const;
/** Escargots à coquille propre à leur espèce (cloporte, tortue, bernard-l'ermite) : leur consigne est celle du rebond. */
type ShellSpecies = 'louse' | 'turtle' | 'hermit' | 'lavasnail';
const isShellSpecies = (sp: string | undefined): sp is ShellSpecies => sp === 'louse' || sp === 'turtle' || sp === 'hermit' || sp === 'lavasnail';
const shellLook = (e: Enemy) => SHELL_LOOK[isShellSpecies(e.species) ? e.species : 'snail'];
/** Dalle lumineuse : échelle, largeur et hauteur de la ligne de marche (u), durée allumée et part d'extinction (s). */
const SLAB_SCALE = 0.6, SLAB_W = 60, SLAB_H = 35, SLAB_TIME = 6, SLAB_FADE = 1.6;
/**
 * Liane : échelle d'affichage ; hauteur (pixels de la planche) du milieu du nœud, du fondu entre deux tronçons, d'un tronçon, du bout ; hauteur de la branche (u),
 * que les mains ne dépassent pas. Dans la pose de grimpe, les mains sont à 24 u devant le centre du panda.
 */
const VINE_SCALE = 0.75, VINE_KNOT_PX = 170, VINE_FADE_PX = 110, VINE_MID_PX = 744, VINE_END_PX = 755, VINE_BRANCH = 96, CLIMB_HANDS = 24;
/** Entraînement : la touche écrite devant chaque consigne, au clavier. */
const LESSON_KEYS = { right: '→', jump: 'Espace', down: '↓', lantern: 'E', interact: 'F' } as const;

/**
 * Voile de la lanterne-lotus : rayon (u) et hauteur de son centre au-dessus des pieds. Le panda dessiné fait ~73 u de
 * haut sur ~70 u de large (oreilles et queue comprises), bien plus que son corps physique (46 u) : le voile est centré
 * sur le dessin pour l'englober entier. L'aiguille de la boussole tourne juste au-delà.
 */
const VEIL_R = 44, VEIL_LIFT = 37;
/** Bulle d'air (FX33) : 136 px de diamètre dans sa case, ramenée au cercle du voile (2 × VEIL_R u), panda entier dedans. */
const BUBBLE_SCALE = (2 * VEIL_R * RS) / 136;
const Z = { far: -20, shade: -1, water: -0.5, ground: 0, decor: 0.5, grass: 1, plank: 3, object: 5, block: 6, item: 7, enemy: 8, glow: 9, panda: 10, fx: 11, top: 12, front: 13, mist: 14, debug: 50 };

/**
 * Habillage d'un monde : seules les images changent d'un monde à l'autre, jamais les règles.
 * Les planches de chaque monde sortent de la découpe aux mêmes tailles que celles de la forêt.
 */
type ThemeArt = {
  /** Panneau des carrefours (planche de 4 : droite, gauche, haut, bas), à la place de celui de la forêt (niveaux bonus). */
  sign?: string;
  /** Plans du fond : image, vitesse de défilement, teinte. */
  layers: [string, number, number][];
  /** Niveaux bonus : fond de l'étage du bas (Bnn-16), posé devant les plans du fond ; il paraît à mesure que la caméra
   *  descend de l'étage du milieu à celui du bas (`floors` du niveau). */
  deep?: string;
  /** Astre posé une fois, fixe à l'écran, entre le ciel et la couche suivante, en addition (la lune du marais : le ciel
   *  se répète sur un écran large, elle ne doit pas). Position en pixels de l'écran, image à sa taille. */
  moon?: { key: string; x: number; y: number };
  /** Bande du dessus du sol : image, hauteur, dépassement au-dessus de la ligne de marche (u). */
  top: string; topH: number; lift: number;
  /** Carte bonus (0.96.1) : ce qui est posé au sol l'est par son pied mesuré sur l'image (`footRow`), `sink` px sous la
   *  ligne de marche (derrière le bord du dessus). Absent : les réglages à la main de chaque planche (`FOOT`). */
  sink?: number;
  fill: string;
  /** Bande et embouts d'un bloc qui continue sous sa première tuile (carte bonus, 0.96.1) : leur bas est fondu dans le
   *  remplissage, sans ligne de coupe. Un bloc d'une seule tuile d'épaisseur garde la bande et les embouts entiers, dont le
   *  bas dessiné finit le bloc. Absent : la même image partout. */
  topDeep?: string; capLDeep?: string; capRDeep?: string;
  /** La bande tient toute la hauteur de la tuile, sans trou : un bloc d'une tuile d'épaisseur est dessiné par elle et ses
   *  embouts seuls, sans remplissage ni flanc derrière (0.96.1 : la brique dépassait aux coins arrondis des embouts). */
  bandWhole?: boolean;
  /** Extrémités de la bande, avec leur décalage par rapport au bord du sol (px). */
  /** Embouts de sol : image, décalage horizontal, décalage vertical (px du canevas). */
  capL?: [string, number, number?]; capR?: [string, number, number?];
  /**
   * Ligne (pixels de l'image) où finit la terre des extrémités. Sous un bloc d'une seule tuile d'épaisseur, l'extrémité
   * est tassée en hauteur pour que sa terre finisse avec le bloc, au lieu de déborder en dessous (son décalage vertical
   * compris : un embout remonté est tassé d'autant moins).
   */
  capDirt?: number;
  /** Largeur (u) du bout de planche qui dépasse du bloc et sur lequel on peut marcher : ce qu'on voit porte. */
  capStand?: number;
  /**
   * Retrait (px du canevas) de la bande du dessus sous chaque embout : elle s'arrête sous la part opaque de l'embout, dont
   * le contour arrondi dessine seul le bout du sol (sinon l'angle carré de la bande dépasse au-dessus de l'embout).
   * Une paire : retrait à gauche, retrait à droite (les deux embouts n'ont pas la même largeur opaque).
   */
  capInset?: number | [number, number];
  /** Hauteur (px du canevas) du haut de la tuile de coin retiré avec `capInset` ; 40 par défaut. */
  capInsetH?: number;
  /** Flanc du bloc rentré (px du canevas, gauche et droite) sous le haut retiré avec `capInset` : le remplissage s'arrête
   *  au contour de l'embout au lieu de dépasser de quelques px à côté de lui (carte bonus, sans flanc de pierre). */
  bodyInset?: [number, number];
  /**
   * Tête d'un bloc d'une seule tuile de large, à l'air libre des deux côtés, à la place des deux embouts (trop larges
   * pour s'y loger sans se chevaucher) : planche, image, colonne et largeur de la part opaque dans l'image (px), ligne de
   * son haut, hauteur de ce haut au-dessus de la ligne de marche (px du canevas), et hauteur sous la ligne de marche où
   * commencent la terre et les flancs du bloc, cachés sous la tête. La tête est mise à la largeur de la tuile : ses flancs
   * droits tombent pile sur ceux du bloc.
   */
  capOne?: { sheet: string; frame: number; x: number; w: number; top: number; lift: number; cut: number };
  /** Plateforme fine : milieu répété ; bords facultatifs [image, décalage x, décalage y] (px). */
  /** Finition du dessous des blocs à l'air libre : image répétée, hauteur, part posée dans le bloc (px du canevas). */
  under?: [string, number, number];
  /**
   * Flancs des blocs à l'air libre : rebord de pierres répété sur la hauteur de la paroi (gauche, droite), posé sur le bord
   * du remplissage, qui ne finit plus en pierres tranchées. Absent : le contour sombre en dégradé (`edge`).
   */
  side?: [string, string];
  /** `h` : hauteur du milieu (px du canevas), 54 par défaut. */
  plank: { mid: string; l?: [string, number, number]; r?: [string, number, number]; h?: number };
  /** Contour sombre des parois (vide : aucun, carte bonus, dont les blocs ont leurs bords dessinés), teinte des creux,
   *  teinte des décors lointains, teinte de la brume. */
  edge: string; shade: number; farTint: number; mist: number;
  /** Bloc fissuré : planche, image, taille du bloc dans la cellule (px), images des débris. */
  breakable: { sheet: string; frame: number; size: number; debris: [string, number[]] };
  /**
   * Bloc fissuré qui barre un passage, coiffé de feuilles (P14 dans la forêt) : planche, image, échelle, bas de la
   * terre dans la cellule (px, posé sur le bas de la tuile), images des débris. Absent : le bloc ordinaire partout.
   */
  wall?: { sheet: string; frame: number; scale: number; foot: number; debris: [string, number[]] };
  /** Eau : bande de surface, corps, fond opaque ; `tint` : teinte posée sur les deux (l'eau sombre du marais). */
  water: { top: string; body: string; back: number; tint?: number };
  /**
   * Portail de fin : null = portail animé de la forêt ; sinon le cadre du monde, sa lueur, et le voile animé FX30 posé
   * dans l'arche (teinte, échelles x et y, hauteur du bas de l'ouverture au-dessus du pied du cadre, px).
   */
  portal: { frame: string; glow: number; veil: { tint: number; sx: number; sy: number; lift: number } } | null;
  /** Bloc du passage secret (trois images : normal, indice, ouvert ; le jeu montre l'indice). */
  secret: string;
  /** Bloc du passage secret posé sur un socle (sanctuaire : une rangée de pierres bleu nuit) : ligne de son image (px de
   *  la case de 208) où le socle commence ; l'entrée d'une pièce secrète le coupe (il ne se raccorde pas au sol). */
  secretBase?: number;
  /** Plateformes lumineuses : planches d'allumage et d'extinction (animations du même nom), repère vertical du dessus de
   *  la dalle dans la case, et ligne basse du contour en pointillé (px sous le dessus). */
  lumi: { on: string; off: string; oy: number; ghostH: number };
  /** Plateformes mobiles propres au monde (petite, moyenne, grande) ; sinon les îlots de terre de la forêt. */
  movers?: MoverKind[];
  /** Ce que les courants ascendants soulèvent : planche, images, échelle (sinon les feuilles vertes FX28). */
  windBits?: { sheet: string; frames: number; scale: number };
  /** Teinte des traits de vent des courants (l'effet du plané porte des feuilles vertes). */
  windTint?: number;
  /** Prisme du monde, s'il en a un autre que le prisme de quartz (le miroir lunaire du marais) : planche, animation
   *  d'éveil, repère des pieds, échelle, teinte de sa lueur et de son onde, éclat joué à son éveil. */
  prism?: { sheet: string; anim: string; oy: number; scale: number; glow: number; fx: string; fxScale: number };
  /** Pont tenu par un prisme, propre au monde : planche (image 0 la dalle, 1 le pont), largeur de chaque image (px),
   *  teinte du contour en pointillé du pont absent. */
  bridge?: { sheet: string; srcW: [number, number]; ghost: number };
  /** Pont en trois morceaux (le pont de lumière du sanctuaire, W10-06) : bout gauche, milieu répété, bout droit ; hauteur
   *  du milieu dans le pont (u). Le pont garde sa largeur : les bouts posés aux deux bords, le milieu entre eux. */
  bridgeParts?: { l: string; mid: string; r: string; ghost: number };
  /** Sanctuaire : les prismes sont des lanternes-souvenirs, que seule la mémoire des lanternes (W10-03) rallume. */
  memory?: boolean;
  /** Seconde planche fragile du monde (`fragile` de `kind` 2) : la dalle qui s'effondre du sanctuaire (P35). */
  fragile2?: { sheet: string; w: number; scale: number; ox: number; oy: number; shake: number; fade?: boolean };
  /** Relais allumés par la lanterne (O09 du monde) ; absent : pas de relais hors de l'arène. */
  relay?: string;
  /** Plateforme suspendue à des cordes (mobile de type 3) et nacelle (type 4), propres au monde. */
  hang?: MoverKind; nacelle?: MoverKind;
  /** Planche fragile propre au monde : planche, largeur (u), échelle, repère de l'image, délai avant de céder (s). */
  fragile?: { sheet: string; w: number; scale: number; ox: number; oy: number; shake: number; fade?: boolean };
  /** Îles-nuages : colonne dessinée du courant ascendant (O23, animée), posée en pile dans chaque courant. */
  updraft?: string;
  /** Fleur de `kind` 1 : la liane élastique tendue entre deux poteaux (P20), au ras du sol au-dessus d'un vide : planche,
   *  échelle, ligne de la liane dans la case, largeur où elle fait rebondir (u). */
  spring?: { sheet: string; scale: number; oy: number; w: number; hit?: number };
  /** Dunes : rideau de tempête de sable (P21 : 0 il se lève, 1 au plus épais, 2 il retombe), à la place du panneau de vent. */
  storm?: string;
  /** Pointes posées au sol propres au monde, à la place des pointes de cristal : planche, nombre de dessins, échelle,
   *  ligne du sol dans la case, boîte de contact (u). Dunes : buissons d'épines (P22) ; cimes : pics de glace (P26). */
  thorn?: { sheet: string; frames: number; scale: number; oy: number; w: number; h: number };
  /** Relais du monde dessiné autrement que l'O09 (brasero des cimes) : ligne du sol dans la case, échelle. */
  relayLook?: { oy: number; scale: number };
  /** Levier propre au monde (le mécanisme de bronze gelé des cimes, W07-06) : planche (0 gelé, 1 il dégèle, 2 libre),
   *  ligne du sol, échelle. `frozen` : pris dans la glace, il ne s'actionne pas à la patte, seule la chaleur de la lanterne
   *  le dégèle (et le lien l'actionne). */
  lever?: { sheet: string; oy: number; scale: number; frozen?: boolean };
  /** Cimes : les rafales sont des avalanches (P25) ; le tas de neige tremble en haut de la zone, la coulée la balaie. */
  avalanche?: boolean;
  /** Cimes : les cases barrées (`gloom`) sont des murs de blocs de glace (FX32) que la chaleur de la lanterne fait fondre. */
  iceWall?: boolean;
  /** Lagune : les courants ascendants sont des colonnes de bulles qu'un coquillage souffle (W08-06), qui portent le panda. */
  bubbles?: boolean;
  /** Carte bonus : tremplin du thème (cuillère, ressort, auvent, feuille, planètes) à la place de la fleur élastique :
   *  planche, animation du rebond (sinon il se tasse), repère des pieds, largeur et hauteur où il fait rebondir (u),
   *  nombre de dessins (planètes : un par tremplin). */
  bounce?: { sheet: string; anim?: string; oy: number; w: number; h: number; frames?: number };
  /** Carte bonus : flaque de confiture (cuisine des géants), planche de trois images : bout, milieu répété, bout. */
  jam?: string;
  /** Carte bonus, arbre-monde : les courants ascendants sont des bulles de sève qui montent (B07-06, ligne 1 : petite,
   *  moyenne, pleine, éclatée) ; le panda qui y plane monte dans une bulle, qui éclate quand il en sort. */
  sap?: string;
  /** Lagune : les rafales sont des courants marins (P27) ; la bande d'eau qui file sur la zone, sans panneau. */
  current?: string;
  /** Forges : les socles sont des geysers (W09-06, ligne 1 : 0 un filet de vapeur, 1 à 3 le jet), posés par leur base ;
   *  éveillés, leur jet de vapeur porte le panda. */
  geyser?: { sheet: string; scale: number; oy: number };
  /** Forges : les geysers et les forges à rallumer (relais) ne s'éveillent qu'au cœur de braise (W09-04). */
  ember?: boolean;
  /** Brume du fond des vides, si ce n'est pas celle de la forêt (forges : une fumée de cendre). */
  mistKey?: string;
  /** Forges : les vides sont de la lave ; y tomber ne fait pas d'éclaboussure mais une bouffée de fumée. */
  lava?: boolean;
  /** Forges : tapis de laiton (W09-06, ligne 4) : bout gauche, bande répétée, bout droit. */
  belt?: [string, string, string];
  /** Lianes dessinées en cordes (`kind` 0) et en échelles (`kind` 1). */
  climb?: boolean;
  /** La bande du dessus est le plancher lui-même (village) : elle reste visible sous un bloc fissuré ou secret, sinon
   *  la colonne du bloc laisse un trou aux bords coupés net. Ailleurs, l'herbe n'apparaît qu'une fois le bloc parti. */
  keepTop?: boolean;
  /**
   * Crépuscule (chapitre 2, guide § 8.4) : le décor de jour, assombri et refroidi dans le moteur. Teinte de chaque plan
   * du fond, des décors lointains, de la brume et de l'illustration d'arène ; couleurs des poussières qui flottent.
   */
  /** `glow` : lueur ajoutée (mode ADD) à l'horizon du ciel, pour les décors déjà nocturnes qu'une teinte ne peut qu'assombrir. */
  dusk?: { layers: number[]; farTint: number; mist: number; arena: number; motes: number[]; glow?: number };
};
type ThemeKey = Exclude<LevelData['theme'], 'arena'>;
/**
 * Décor d'un thème bonus (guide § 12.64), tiré de son kit (Bnn-01) et de ses fonds (Bnn-13, Bnn-16), découpés par
 * `tools/slice-sprites/config-bonus.mjs`, qui mesure chaque pièce du kit (`KITS`). La bande du sol et ses deux bouts ont la
 * hauteur commune des trois pièces ; le corps de la bande fait une tuile, son dessus plat est la ligne de marche (`lift`,
 * u). Plateforme fine : la grande plateforme du kit, ses bouts calés sur son dessus plat (`plankY`, px). Plateformes
 * mobiles : pièces 12, 7 et 9 du kit, repère du dessus plat (`oy`) et largeur du dessus (`w`, u). Les mécanismes (blocs,
 * prismes, ponts, leviers) restent ceux du sanctuaire.
 */
const BONUS_KIT: Record<string, { sink?: number; topH: number; lift: number; capR: number; inset: [number, number]; cut: number; body: [number, number]; plankH: number; plankR: number; plankY: number; movers: MoverKind[];
  shade: number; mist: number;
  /** Bande et embouts au bas fondu quand le bloc continue dessous (`FINISH` de `config-bonus.mjs`, contrôlé par `check-edges`). */
  deep?: boolean;
  /** Motif en grille (`GRID` de `config-bonus.mjs`), pas de ses joints en px : l'embout, coupé sur un joint, finit là où
   *  la bande commence (bout à bout, sans fondu ni recouvrement) ; `inset` vaut sa largeur. */
  butt?: number; whole?: boolean }> = {
  '01': { topH: 98, lift: 0.5, capR: -64, inset: [64, 64], cut: 37, body: [3, 3], plankH: 62, plankR: -56, plankY: -2, shade: 0x4a2c18, mist: 0xf0d8b0, butt: 32, whole: true,
    movers: [{ sheet: 'b01_plat', frame: 0, oy: 0.048, w: 43, scale: 1 }, { sheet: 'b01_plat', frame: 1, oy: 0.054, w: 59, scale: 1 }, { sheet: 'b01_plat', frame: 2, oy: 0.054, w: 93, scale: 1 }] },
  '02': { topH: 96, lift: 0.2, capR: -105, inset: [42, 37], cut: 35, body: [3, 3], plankH: 54, plankR: -46, plankY: -2, shade: 0x5a3c22, mist: 0xf4e6c8, whole: true,
    movers: [{ sheet: 'b02_plat', frame: 0, oy: 0.068, w: 54, scale: 1 }, { sheet: 'b02_plat', frame: 1, oy: 0.068, w: 43, scale: 1 }, { sheet: 'b02_plat', frame: 2, oy: 0.068, w: 75, scale: 1 }] },
  '03': { topH: 97, lift: 0.5, capR: -64, inset: [64, 64], cut: 25, body: [3, 3], plankH: 54, plankR: -57, plankY: -1, shade: 0x3a3a6a, mist: 0xe8ecf8, butt: 32, whole: true,
    movers: [{ sheet: 'b03_plat', frame: 0, oy: 0.057, w: 45, scale: 1 }, { sheet: 'b03_plat', frame: 1, oy: 0.051, w: 28, scale: 1 }, { sheet: 'b03_plat', frame: 2, oy: 0.051, w: 91, scale: 1 }] },
  '04': { topH: 98, lift: 0.3, capR: -128, inset: [33, 34], cut: 28, body: [1, 1], plankH: 63, plankR: -58, plankY: -21, shade: 0x1c2a26, mist: 0xb8c4d8,
    movers: [{ sheet: 'b04_plat', frame: 0, oy: 0.088, w: 40, scale: 1 }, { sheet: 'b04_plat', frame: 1, oy: 0.150, w: 65, scale: 1 }, { sheet: 'b04_plat', frame: 2, oy: 0.212, w: 95, scale: 1 }] },
  '05': { topH: 107, lift: 5, capR: -154, inset: [89, 62], cut: 43, body: [3, 2], plankH: 83, plankR: -84, plankY: -7, shade: 0x3c3428, mist: 0xe0f4f0, deep: true, sink: 4,
    movers: [{ sheet: 'b05_plat', frame: 0, oy: 0.053, w: 71, scale: 1 }, { sheet: 'b05_plat', frame: 1, oy: 0.060, w: 39, scale: 1 }, { sheet: 'b05_plat', frame: 2, oy: 0.100, w: 136, scale: 1 }] },
  '06': { topH: 97, lift: 0.3, capR: -134, inset: [42, 42], cut: 39, body: [5, 5], plankH: 79, plankR: -69, plankY: -15, shade: 0x3a2418, mist: 0xf0dcc0, deep: true,
    movers: [{ sheet: 'b06_plat', frame: 0, oy: 0.044, w: 59, scale: 1 }, { sheet: 'b06_plat', frame: 1, oy: 0.164, w: 37, scale: 1 }, { sheet: 'b06_plat', frame: 2, oy: 0.160, w: 119, scale: 1 }] },
  '07': { topH: 125, lift: 8.2, capR: -177, inset: [45, 46], cut: 51, body: [7, 11], plankH: 67, plankR: -86, plankY: -13, shade: 0x3c2414, mist: 0xe8f4d8, deep: true,
    movers: [{ sheet: 'b07_plat', frame: 0, oy: 0.153, w: 85, scale: 1 }, { sheet: 'b07_plat', frame: 1, oy: 0.067, w: 62, scale: 1 }, { sheet: 'b07_plat', frame: 2, oy: 0.141, w: 144, scale: 1 }] },
  '08': { topH: 104, lift: 1.1, capR: -135, inset: [38, 45], cut: 34, body: [5, 4], plankH: 62, plankR: -65, plankY: -29, shade: 0x343a4a, mist: 0xe0e8f4,
    movers: [{ sheet: 'b08_plat', frame: 0, oy: 0.157, w: 42, scale: 1 }, { sheet: 'b08_plat', frame: 1, oy: 0.036, w: 65, scale: 1 }, { sheet: 'b08_plat', frame: 2, oy: 0.227, w: 110, scale: 1 }] },
  '09': { topH: 98, lift: 0.3, capR: -137, inset: [54, 59], cut: 43, body: [2, 5], plankH: 78, plankR: -71, plankY: -2, shade: 0x2a1612, mist: 0xe8dcc8,
    movers: [{ sheet: 'b09_plat', frame: 0, oy: 0.052, w: 37, scale: 1 }, { sheet: 'b09_plat', frame: 1, oy: 0.047, w: 49, scale: 1 }, { sheet: 'b09_plat', frame: 2, oy: 0.041, w: 111, scale: 1 }] },
  '10': { topH: 96, lift: 0.2, capR: -125, inset: [45, 43], cut: 48, body: [3, 3], plankH: 60, plankR: -61, plankY: -24, shade: 0x5a4c34, mist: 0xfff4dc, deep: true,
    movers: [{ sheet: 'b10_plat', frame: 0, oy: 0.062, w: 38, scale: 1 }, { sheet: 'b10_plat', frame: 1, oy: 0.052, w: 43, scale: 1 }, { sheet: 'b10_plat', frame: 2, oy: 0.286, w: 106, scale: 1 }] },
};
function bonusArt(n: string): ThemeArt {
  const k = BONUS_KIT[n], b = `b${n}_`;
  return {
    ...THEMES.sanctuary,
    sign: b + 'sign',
    layers: [[b + 'bg_far', 0.06, 0xffffff], [b + 'bg_mid', 0.3, 0xffffff]],
    deep: b + 'bg_deep',
    top: b + 'ground_top', topH: k.topH, lift: k.lift, fill: b + 'ground_fill',
    sink: k.sink ?? 1,
    // Retrait des bouts de la bande et du coin du sol (`inset`, gauche et droite) : le bout de la bande tombe là où l'embout
    // la couvre entièrement (quelle que soit la place de son motif), le coin du sol sous la part arrondie. Le sol reprend
    // (`cut`, px sous le haut du bloc) là où l'embout est le plus large, son flanc rentré (`body`) au contour de l'embout
    // sous cette ligne. Mesurés sur les images, contrôlés par `scripts/check-edges.mjs` (0.93.1 : la bande et le coin du
    // sol dépassaient de l'embout arrondi).
    capL: [b + 'ground_cap_l', 0], capR: [b + 'ground_cap_r', k.capR], capDirt: k.topH - 2, capInset: k.inset, capInsetH: k.cut,
    bodyInset: k.body,
    ...(k.deep ? { topDeep: b + 'ground_top_deep', capLDeep: b + 'ground_cap_l_deep', capRDeep: b + 'ground_cap_r_deep' } : {}),
    bandWhole: k.whole,
    // Flancs (0.96.1) : les bords dessinés du bloc de remplissage du kit, répétés en hauteur (`config-bonus.mjs`).
    under: undefined, side: [b + 'ground_side_l', b + 'ground_side_r'],
    plank: { mid: b + 'plank_mid', l: [b + 'plank_l', 0, k.plankY], r: [b + 'plank_r', k.plankR, k.plankY], h: k.plankH },
    // Pas de contour sombre sur les flancs : les embouts et le remplissage des kits bonus ont leurs bords dessinés, et le
    // dégradé y faisait une ombre noire le long des blocs (remarque du joueur, 0.93.1).
    edge: '', shade: k.shade, farTint: 0xffffff, mist: k.mist,
    water: { top: 'water_top', body: 'water_body', back: 0x0e5c68 },
    portal: { frame: 'bx_portal_frame', glow: 0xffe2a0, veil: { tint: 0xfff6e0, sx: 0.9, sy: 0.95, lift: 10 } },
    movers: k.movers,
    dusk: undefined,
    ...BONUS_MECH[n],
  };
}

/** Monture d'un thème bonus (`config-bonus.mjs`, `MECH`) : planche, ligne du plancher (part de la case), largeur du plancher (u,
 *  deux px de l'image par u), animation, sens de la course, rail (u sous le plancher, à l'échelle de l'image). */
const ride = (sheet: string, oy: number, w: number, anim?: string, face?: boolean, rail?: number): MoverKind => ({ sheet, frame: 0, oy, w, scale: 1, anim, face, rail });
/** Tremplin d'un thème bonus, posé par ses pieds (case de `h` px, pieds à 4 px du bas). */
const pad = (sheet: string, cellH: number, w: number, h: number, anim = true, frames?: number) =>
  ({ sheet, anim: anim ? sheet : undefined, oy: (cellH - 4) / cellH, w, h, frames });
/**
 * Mécanismes propres aux thèmes bonus (guide § 12.66) : les plateformes mobiles deviennent pages volantes, wagonnet,
 * draisine, radeau, barques et marchands-tortues ; les tremplins (`flower`) cuillère, ressort, auvent, feuille qui plie,
 * planètes ; la planche fragile, la trappe du théâtre ; la confiture de la cuisine.
 */
const BONUS_MECH: Record<string, Partial<ThemeArt>> = {
  '01': { movers: [0, 1, 2].map(() => ride('b01_ride', 44 / 84, 60, 'b01_ride')) },
  '02': { bounce: pad('b02_bounce', 150, 80, 44), jam: 'b02_jam' },
  '03': { movers: [0, 1, 2].map(() => ({ ...ride('b03_ride', 14 / 100, 52, undefined, false, 40), wheels: { r: 19.5, at: [[54.5, 76], [112.5, 76]] as [number, number][] } })), bounce: pad('b03_bounce', 150, 40, 44) },
  '04': { movers: [0, 1, 2].map(() => ({ ...ride('b04_ride', 90 / 168, 78, 'b04_ride', false, 37), wheels: { r: 24.8, at: [[51, 138.75], [127.5, 138.75]] as [number, number][], dx: [0, -0.5, 1.25, 0.5] } })) },
  '05': { movers: [0, 1, 2].map(() => ride('b05_ride', 32 / 110, 73, 'b05_ride')) },
  '06': {
    movers: [ride('b06_ride', 29 / 90, 108), ride('b06_ride', 29 / 90, 108), { sheet: 'b06_turtle', frame: 0, oy: 21 / 310, w: 63, scale: 0.75, anim: 'b06_turtle', face: true, solo: { half: 66 } }],
    bounce: pad('b06_bounce', 110, 70, 44),
  },
  '07': { bounce: pad('b07_bounce', 140, 70, 50), sap: 'b07_sap' },
  '08': { bounce: pad('b08_bounce', 120, 56, 44, false, 4) },
  '09': { fragile: { sheet: 'b09_trap', w: 190, scale: 1, ox: 0.5, oy: 4 / 170, shake: 1.2 } },
};

const THEMES: Record<ThemeKey, ThemeArt> = {
  forest: {
    // Les plans du fond sont assombris et bleutés pour que l'action reste lisible devant (guide § 8.3).
    layers: [['bg_sky', 0.04, 0xffffff], ['bg_far', 0.15, 0xdfe8f2], ['bg_midfar', 0.35, 0xc3d2e0], ['bg_midnear', 0.65, 0xa9bccb]],
    top: 'ground_top', topH: 120, lift: 7, fill: 'ground_fill',
    capL: ['ground_cap_l', -58], capR: ['ground_cap_r', -80], capDirt: 134,
    plank: { mid: 'plank_mid', l: ['plank_l', -26, -32], r: ['plank_r', -76, -32] },
    edge: '58,26,12', shade: 0x64505c, farTint: 0xb9cbc4, mist: 0xffffff,
    breakable: { sheet: 'breakable', frame: 0, size: 150, debris: ['breakable', [6, 7, 8]] },
    wall: { sheet: 'wall_break', frame: 1, scale: 0.67, foot: 185, debris: ['wall_break', [3, 4, 5, 6, 7]] },
    water: { top: 'water_top', body: 'water_body', back: 0x0e5c68 },
    portal: null,
    secret: 'secret',
    lumi: { on: 'lumi_on', off: 'lumi_off', oy: 29 / 91, ghostH: 27 },
    // Crépuscule : un ciel encore doré au loin, des sous-bois qui passent au bleu-violet ; les poussières sont des
    // pollens dorés (ni rose ni framboise, qui restent la vigueur et le danger).
    dusk: { layers: [0xffb27e, 0x8d82bc, 0x6c68a2, 0x55578a], farTint: 0x625f8e, mist: 0x8f84c4, arena: 0xb09ccf, motes: [0xffe39a, 0xffcf7a, 0xfff3c8] },
  },
  caves: {
    layers: [['cv_bg_sky', 0.04, 0xffffff], ['cv_bg_far', 0.15, 0xc9c6e6], ['cv_bg_midfar', 0.4, 0x8f8fc0]],
    top: 'cv_ground_top', topH: 120, lift: 8, fill: 'cv_ground_fill',
    capL: ['cv_ground_cap_l', -18], capR: ['cv_ground_cap_r', -52], under: ['cv_ground_under', 44, 4],
    plank: { mid: 'cv_plank_mid', l: ['cv_plank_l', -40, 0], r: ['cv_plank_r', -14, 0] },
    edge: '24,12,48', shade: 0x4a4470, farTint: 0x7f7aa8, mist: 0x8f7ae0,
    breakable: { sheet: 'cv_breakable', frame: 0, size: 184, debris: ['cv_rock', [3, 4, 5]] },
    water: { top: 'cv_water_top', body: 'cv_water_body', back: 0x0b4a6e },
    portal: { frame: 'cv_portal_frame', glow: 0x7fe9ff, veil: { tint: 0x9ee6ff, sx: 0.84, sy: 0.92, lift: 13 } },
    secret: 'cv_secret',
    lumi: { on: 'cv_lumi_on', off: 'cv_lumi_off', oy: 41 / 120, ghostH: 35 },
    windBits: { sheet: 'cv_crystal', frames: 8, scale: 0.28 }, windTint: 0x8fe6ff, relay: 'relay_w2',
    movers: [
      { sheet: 'cv_isle', frame: 0, oy: 9 / 130, w: 62, scale: 1 },
      { sheet: 'cv_isle', frame: 1, oy: 9 / 130, w: 98, scale: 1 },
      { sheet: 'cv_isle', frame: 2, oy: 9 / 130, w: 166, scale: 1 },
    ],
    // Indigo profond, sans rose ni framboise (couleurs de la vigueur et du danger) ; poussières turquoise et lilas.
    dusk: { layers: [0x8f86cc, 0x7e7ab8, 0x55558c], farTint: 0x565284, mist: 0x5f52b4, arena: 0xa79fe0, motes: [0x8fe6ff, 0xb9a8ff, 0xd6f4ff] },
  },
  village: {
    layers: [['vg_bg_sky', 0.04, 0xffffff], ['vg_bg_far', 0.12, 0xffffff], ['vg_bg_midfar', 0.3, 0xf2e6e0], ['vg_bg_midnear', 0.6, 0xc8b8b4]],
    top: 'vg_ground_top', topH: 96, lift: 4, fill: 'vg_ground_fill',
    capL: ['vg_ground_cap_l', -111, -9], capR: ['vg_ground_cap_r', -179, -9], capStand: 20, under: ['vg_ground_under', 32, 32],
    plank: { mid: 'vg_plank_mid' },
    edge: '70,36,14', shade: 0x6a5648, farTint: 0xd9c6bc, mist: 0xffe6d2,
    breakable: { sheet: 'vg_breakable', frame: 1, size: 140, debris: ['vg_breakable', [4, 7, 5, 8]] },
    water: { top: 'water_top', body: 'water_body', back: 0x0e5c68 },
    portal: { frame: 'vg_portal_frame', glow: 0xffd27a, veil: { tint: 0xffe2a8, sx: 1.02, sy: 0.98, lift: 7 } },
    secret: 'vg_secret',
    lumi: { on: 'lumi_on', off: 'lumi_off', oy: 29 / 91, ghostH: 27 },
    relay: 'relay_w3',
    hang: { sheet: 'vg_mech', frame: 0, oy: 138 / 232, w: 104, scale: 0.8, ropeX: 94 },
    // Ligne de marche : le plancher, derrière les barreaux (150, le haut de la rambarde, jusqu'à la 0.66.4 : le panda flottait).
    nacelle: { sheet: 'vg_mech', frame: 2, oy: 177 / 232, w: 110, scale: 1.45, hook: 4 },
    fragile: { sheet: 'vg_rbridge', w: 150, scale: 0.78, ox: 262 / 574, oy: 104 / 204, shake: 0.9 },
    climb: true,
    keepTop: true,
    // Crépuscule : un couchant cuivré au loin, des passerelles qui passent au mauve ; poussières de pollen doré (ni rose
    // ni violet vif, qui restent la vigueur et le danger).
    dusk: { layers: [0xffb894, 0xb593b4, 0x93799f, 0x6f6188], farTint: 0x86729a, mist: 0xb79ac0, arena: 0xc8a8c4, motes: [0xffe39a, 0xffcf7a, 0xfff3c8] },
  },
  clouds: {
    // Îles-nuages (W04) : herbe tendre sur roche crème, ciel pastel. Blocs secret et cassable et plateformes lumineuses
    // du monde (W04-18, W04-07) : pierre crème, joints et fissures ambre, dalle nacrée entre deux nuages.
    layers: [['cl_bg_sky', 0.04, 0xffffff], ['cl_bg_far', 0.12, 0xf4f2ff], ['cl_bg_midfar', 0.3, 0xe8e6f6], ['cl_bg_midnear', 0.6, 0xd4d2e8]],
    top: 'cl_ground_top', topH: 96, lift: 11, fill: 'cl_ground_fill',
    // Embouts (0.90.2) : le bord herbu dépasse du flanc d'environ 18 px, ses nuages du dessus entiers ; la roche arrondie
    // et le nuage du dessous de la planche ne sont pas repris (on aurait dit une île posée devant une colonne).
    capL: ['cl_ground_cap_l', -23, -21], capR: ['cl_ground_cap_r', -97, -21], under: ['cl_ground_under', 41, 14],
    plank: { mid: 'cl_plank_mid', l: ['cl_plank_l', -32, 0], r: ['cl_plank_r', -1, 0] },
    edge: '70,62,110', shade: 0x7c7aa6, farTint: 0xdcdaf0, mist: 0xffffff,
    breakable: { sheet: 'cl_breakable', frame: 1, size: 178, debris: ['cl_breakable', [4, 5, 6, 9]] },
    water: { top: 'water_top', body: 'water_body', back: 0x0e5c68 },
    portal: { frame: 'cl_portal_frame', glow: 0xd8ccff, veil: { tint: 0xeae2ff, sx: 0.9, sy: 0.95, lift: 10 } },
    secret: 'cl_secret',
    lumi: { on: 'cl_lumi_on', off: 'cl_lumi_off', oy: 51 / 144, ghostH: 38 },
    windTint: 0xf2ecff, updraft: 'cl_updraft',
    movers: [
      { sheet: 'cl_isle', frame: 0, oy: 20 / 160, w: 56, scale: 1 },
      { sheet: 'cl_isle', frame: 1, oy: 26 / 160, w: 84, scale: 1 },
      { sheet: 'cl_isle', frame: 2, oy: 28 / 160, w: 160, scale: 1 },
    ],
    // Nuage solide (P17) : dense, il se troue sous le poids, s'effiloche et disparaît, puis se reforme.
    fragile: { sheet: 'cl_cloud', w: 90, scale: 1, ox: 0.5, oy: 10 / 90, shake: 0.8, fade: true },
    spring: { sheet: 'cl_spring', scale: 1, oy: 46 / 180, w: 92 },
    // Crépuscule (chapitre 2) : ciel pêche et lilas, îlots lointains mauves, poussières dorées.
    dusk: { layers: [0xffc0a4, 0xd4a6c6, 0xb092bc, 0x8c7cac], farTint: 0xa08cba, mist: 0xd8b4d8, arena: 0xd6b8dc, motes: [0xffe39a, 0xffcf7a, 0xfff3c8] },
  },
  marsh: {
    // Marais lunaire (W05) : mousse vert d'eau sur vase sombre et galets nacrés, nuit bleue et lune. Blocs secret et
    // cassable, plateformes lumineuses, ponton qui s'enfonce, nénuphars mobiles, pierres-reflets et miroirs du monde
    // (W05-18, W05-07, W05-06, P18, O24). L'eau du jeu, assombrie : un bassin du marais, pas un ruisseau de forêt.
    layers: [['mr_bg_sky', 0.04, 0xffffff], ['mr_bg_far', 0.12, 0xeef2f8], ['mr_bg_midfar', 0.3, 0xdce4ee], ['mr_bg_midnear', 0.6, 0xc4d0dc]],
    moon: { key: 'mr_moon', x: 567, y: 266 },
    top: 'mr_ground_top', topH: 96, lift: 9, fill: 'mr_ground_fill',
    capL: ['mr_ground_cap_l', -10], capR: ['mr_ground_cap_r', -97], capDirt: 160, under: ['mr_ground_under', 42, 14],
    side: ['mr_ground_side_l', 'mr_ground_side_r'], capInset: 40,
    plank: { mid: 'mr_plank_mid', l: ['mr_plank_l', -36, 0], r: ['mr_plank_r', -2, 0] },
    edge: '14,30,40', shade: 0x3a5064, farTint: 0xb4c6d6, mist: 0xd4e4ff,
    breakable: { sheet: 'mr_breakable', frame: 1, size: 150, debris: ['mr_breakable', [3, 4, 5]] },
    water: { top: 'water_top', body: 'water_body', back: 0x0a2a36, tint: 0x8fb8c8 },
    portal: { frame: 'mr_portal_frame', glow: 0xcfe6ff, veil: { tint: 0xdcecff, sx: 0.9, sy: 0.95, lift: 10 } },
    secret: 'mr_secret',
    lumi: { on: 'mr_lumi_on', off: 'mr_lumi_off', oy: 35 / 112, ghostH: 32 },
    relay: 'mr_relay',
    prism: { sheet: 'mr_mirror', anim: 'mr_mirror_wake', oy: 344 / 350, scale: 0.5, glow: 0xcfe8ff, fx: 'fx_moon', fxScale: 1.6 },
    bridge: { sheet: 'mr_bridge', srcW: [270, 352], ghost: 0xcfe8ff },
    windTint: 0xdcecff,
    // Crépuscule (chapitre 2) : la lune se lève dans un ciel encore ambré, saules gris-mauve, brume dorée, lucioles. Le
    // décor est déjà nocturne : la teinte seule l'assombrirait, une lueur orangée monte donc de l'horizon (`glow`).
    dusk: { layers: [0xffe0c8, 0xd8c0c4, 0xc0b0bc, 0xa89cb0], farTint: 0xb0a0b4, mist: 0xf0d0b0, arena: 0xe8c8b8, motes: [0xffe39a, 0xffcf7a, 0xfff3c8], glow: 0xff5a1e },
    movers: [
      { sheet: 'mr_lily', frame: 0, oy: 26 / 90, w: 58, scale: 0.62 },
      { sheet: 'mr_lily', frame: 2, oy: 26 / 90, w: 86, scale: 0.92 },
      { sheet: 'mr_lily', frame: 1, oy: 26 / 90, w: 150, scale: 1.6 },
    ],
    // Ponton qui s'enfonce (W05-06) : il penche sous le poids, puis s'enfonce et disparaît sous l'eau ; il revient.
    fragile: { sheet: 'mr_ponton', w: 96, scale: 1, ox: 0.5, oy: 39 / 163, shake: 0.8, fade: true },
  },
  dunes: {
    // Dunes chantantes (W06) : sable doré damé sur grès terre cuite en strates, tuiles turquoise d'oasis, ciel de sable
    // clair. Les vides sont des sables mouvants (l'eau du monde). Soleil voilé posé une fois, comme la lune du marais.
    layers: [['du_bg_sky', 0.04, 0xffffff], ['du_bg_far', 0.12, 0xfff4e6], ['du_bg_midfar', 0.3, 0xf4e6d4], ['du_bg_midnear', 0.6, 0xe6d4c0]],
    moon: { key: 'du_sun', x: 599, y: 266 },
    top: 'du_ground_top', topH: 96, lift: 9, fill: 'du_ground_fill',
    capL: ['du_ground_cap_l', -10], capR: ['du_ground_cap_r', -66], capDirt: 160, under: ['du_ground_under', 38, 12],
    side: ['du_ground_side_l', 'du_ground_side_r'], capInset: 40,
    plank: { mid: 'du_plank_mid', l: ['du_plank_l', -25, 0], r: ['du_plank_r', -1, 0] },
    edge: '90,40,16', shade: 0x7a4a2a, farTint: 0xf0dcc0, mist: 0xfff0d0,
    breakable: { sheet: 'du_breakable', frame: 1, size: 150, debris: ['du_breakable', [3, 4, 5, 6]] },
    water: { top: 'du_quick_top', body: 'du_quick_body', back: 0xb07830 },
    portal: { frame: 'du_portal_frame', glow: 0x8fe8d8, veil: { tint: 0xd4fff4, sx: 0.9, sy: 0.95, lift: 10 } },
    secret: 'du_secret',
    lumi: { on: 'du_lumi_on', off: 'du_lumi_off', oy: 40 / 128, ghostH: 32 },
    windTint: 0xfff0c8,
    storm: 'du_storm',
    thorn: { sheet: 'du_thorn', frames: 3, scale: 0.5, oy: 146 / 150, w: 30, h: 24 },
    // Corniches de grès qui font la navette (W06-02, pièces 1 à 3 : dalle, rocher plat, longue corniche).
    movers: [
      { sheet: 'du_plat', frame: 0, oy: 4 / 84, w: 58, scale: 1 },
      { sheet: 'du_plat', frame: 1, oy: 4 / 84, w: 78, scale: 1 },
      { sheet: 'du_plat', frame: 2, oy: 4 / 84, w: 117, scale: 1 },
    ],
    // Sable qui s'écoule (W06-06) : il se creuse sous le poids, se vide par le dessous, puis le cadre se remplit.
    fragile: { sheet: 'du_drain', w: 96, scale: 1, ox: 0.5, oy: 20 / 138, shake: 0.8, fade: true },
    // Dune-tremplin (W06-06) : posée sur le sable, elle s'écrase et renvoie très haut ; on rebondit dès qu'on y touche.
    spring: { sheet: 'du_spring', scale: 1, oy: 113 / 116, w: 66, hit: 34 },
    // Crépuscule (chapitre 2) : ciel ambré puis rose sable, dunes lointaines cuivrées, poussières dorées.
    dusk: { layers: [0xffc49a, 0xe8a888, 0xd09a84, 0xb88a7c], farTint: 0xc8988a, mist: 0xffc8a0, arena: 0xf0c0a0, motes: [0xffe39a, 0xffcf7a, 0xfff3c8] },
  },
  peaks: {
    // Cimes de givre (W07) : neige tassée en festons sur roche ardoise veinée de glace, ciel bleu glacier. Les vides sont
    // des lacs gelés à l'eau sombre (l'eau du jeu, refroidie). Soleil crème posé une fois, comme celui des dunes.
    layers: [['pk_bg_sky', 0.04, 0xffffff], ['pk_bg_far', 0.12, 0xf6f9ff], ['pk_bg_midfar', 0.3, 0xe8eef8], ['pk_bg_midnear', 0.6, 0xd6e0ee]],
    moon: { key: 'pk_sun', x: 662, y: 671 },
    top: 'pk_ground_top', topH: 96, lift: 9, fill: 'pk_ground_fill',
    capL: ['pk_ground_cap_l', -10], capR: ['pk_ground_cap_r', -72], capDirt: 160, under: ['pk_ground_under', 38, 12],
    side: ['pk_ground_side_l', 'pk_ground_side_r'], capInset: 40,
    plank: { mid: 'pk_plank_mid', l: ['pk_plank_l', -30, 0], r: ['pk_plank_r', -1, 0] },
    edge: '36,48,70', shade: 0x3c4a62, farTint: 0xdce6f2, mist: 0xf2f8ff,
    breakable: { sheet: 'pk_breakable', frame: 1, size: 162, debris: ['pk_breakable', [3, 4, 5, 6]] },
    water: { top: 'water_top', body: 'water_body', back: 0x0c3450, tint: 0x8cb4d4 },
    portal: { frame: 'pk_portal_frame', glow: 0xbfe8ff, veil: { tint: 0xe6f6ff, sx: 0.9, sy: 0.95, lift: 10 } },
    secret: 'pk_secret',
    lumi: { on: 'pk_lumi_on', off: 'pk_lumi_off', oy: 40 / 128, ghostH: 32 },
    windTint: 0xffffff,
    avalanche: true,
    iceWall: true,
    thorn: { sheet: 'pk_spike', frames: 1, scale: 0.62, oy: 145 / 150, w: 52, h: 20 },
    relay: 'pk_brazier', relayLook: { oy: 235 / 240, scale: 0.55 },
    lever: { sheet: 'pk_gear', oy: 163 / 180, scale: 0.66, frozen: true },
    // Dalles de glace et de roche qui font la navette (W07-02, pièces 1 à 3).
    movers: [
      { sheet: 'pk_plat', frame: 0, oy: 4 / 84, w: 56, scale: 1 },
      { sheet: 'pk_plat', frame: 1, oy: 4 / 84, w: 85, scale: 1 },
      { sheet: 'pk_plat', frame: 2, oy: 4 / 84, w: 117, scale: 1 },
    ],
    // Pont de neige (W07-06) : il se fend sous le poids, puis s'effondre en deux ; il se reforme.
    fragile: { sheet: 'pk_bridge', w: 144, scale: 1, ox: 152 / 312, oy: 16 / 192, shake: 0.8 },
    // Crépuscule (chapitre 2) : le ciel glacier passe à la pêche, les cimes lointaines au lilas, poussières de givre dorées.
    dusk: { layers: [0xffd0b8, 0xe0bccc, 0xc4b0cc, 0xa49cc0], farTint: 0xb0a4c8, mist: 0xf4d0c8, arena: 0xecc8cc, motes: [0xfff0d0, 0xffd8a8, 0xe8f4ff] },
  },
  lagoon: {
    // Lagune des coraux (W08) : sable rose posé sur la roche de corail orange aux trous de feutre, ciel turquoise clair.
    // Les vides sont l'eau turquoise de la lagune : y tomber, c'est revenir à la balise (sauf dans la bulle d'air).
    layers: [['lg_bg_sky', 0.04, 0xffffff], ['lg_bg_far', 0.12, 0xfcfbf6], ['lg_bg_midfar', 0.3, 0xf6f2ea], ['lg_bg_midnear', 0.6, 0xeee6da]],
    top: 'lg_ground_top', topH: 96, lift: 9, fill: 'lg_ground_fill',
    capL: ['lg_ground_cap_l', -10], capR: ['lg_ground_cap_r', -78], capDirt: 160, under: ['lg_ground_under', 38, 12],
    side: ['lg_ground_side_l', 'lg_ground_side_r'], capInset: 40,
    plank: { mid: 'lg_plank_mid', l: ['lg_plank_l', -30, 0], r: ['lg_plank_r', -2, 0] },
    edge: '120,52,34', shade: 0x7a3c2c, farTint: 0xfff2e8, mist: 0xfff6ee,
    breakable: { sheet: 'lg_breakable', frame: 1, size: 162, debris: ['lg_breakable', [3, 4, 5, 6]] },
    water: { top: 'lg_water_top', body: 'lg_water_body', back: 0x168a8e },
    portal: { frame: 'lg_portal_frame', glow: 0x9ff6e8, veil: { tint: 0xe2fff8, sx: 0.9, sy: 0.95, lift: 10 } },
    secret: 'lg_secret',
    lumi: { on: 'lg_lumi_on', off: 'lg_lumi_off', oy: 36 / 128, ghostH: 32 },
    windTint: 0xe6fffa,
    bubbles: true,
    current: 'lg_current',
    thorn: { sheet: 'lg_spike', frames: 1, scale: 0.55, oy: 194 / 200, w: 50, h: 22 },
    relay: 'lg_coral', relayLook: { oy: 246 / 274, scale: 0.42 },
    // Dalles qui font la navette : petit radeau de corail, dalle de sable, longue planche de corail (W08-02).
    movers: [
      { sheet: 'lg_plat', frame: 0, oy: 4 / 100, w: 62, scale: 1 },
      { sheet: 'lg_plat', frame: 1, oy: 4 / 100, w: 74, scale: 1 },
      { sheet: 'lg_plat', frame: 2, oy: 4 / 100, w: 112, scale: 1 },
    ],
    // Crépuscule (chapitre 2) : le soleil se couche sur la mer, ciel pêche et corail, îles au lilas, lueur orangée à
    // l'horizon ; poussières dorées et turquoise.
    dusk: { layers: [0xffa0b0, 0xf0a8c0, 0xd8a0c0, 0xbc94b8], farTint: 0xc4a2bc, mist: 0xffd2bc, arena: 0xf0c2c0, motes: [0xfff0d0, 0xffd0a0, 0xd6fff4], glow: 0xff6a30 },
  },
  forge: {
    // Forges endormies (W09) : colonnes de basalte sur roche de cendre veinée de braise, ciel de cendre au pied du volcan.
    // Les vides sont de la lave : y tomber, c'est revenir à la balise. Le pourpre ne marque que les dangers.
    layers: [['fo_bg_sky', 0.04, 0xffffff], ['fo_bg_far', 0.12, 0xf8f2ee], ['fo_bg_midfar', 0.3, 0xeee6e0], ['fo_bg_midnear', 0.6, 0xe2d8d0]],
    top: 'fo_ground_top', topH: 96, lift: 9, fill: 'fo_ground_fill',
    // Embouts arrondis rentrés dans la largeur du bloc (0.86.3) : leur pierre la plus large tombe sur le flanc, rien ne
    // pend au-dessus de la lave ; remontés pour que leur pierre du haut cache le bout carré de la bande de pavés.
    // `scripts/check-edges.mjs` le contrôle sur les images.
    capL: ['fo_ground_cap_l', 0, -4], capR: ['fo_ground_cap_r', -96, -12], capDirt: 131, under: ['fo_ground_under', 38, 12],
    side: ['fo_ground_side_l', 'fo_ground_side_r'], capInset: [63, 57], capInsetH: 82,
    // Colonne d'une tuile de large : le bloc à deux pavés de la planche W09-02 (flancs droits), en tête.
    capOne: { sheet: 'fo_plat', frame: 0, x: 79, w: 111, top: 4, lift: 16, cut: 40 },
    plank: { mid: 'fo_plank_mid', l: ['fo_plank_l', -30, 0], r: ['fo_plank_r', -14, 0] },
    edge: '48,26,22', shade: 0x3c2824, farTint: 0xf2e4dc, mist: 0xd2bcb2, mistKey: 'fo_mist',
    breakable: { sheet: 'fo_breakable', frame: 1, size: 162, debris: ['fo_breakable', [3, 4, 5, 6]] },
    water: { top: 'fo_lava_top', body: 'fo_lava_body', back: 0x6a1a0c },
    portal: { frame: 'fo_portal_frame', glow: 0xffb070, veil: { tint: 0xfff0dc, sx: 0.9, sy: 0.95, lift: 10 } },
    secret: 'fo_secret',
    lumi: { on: 'fo_lumi_on', off: 'fo_lumi_off', oy: 60 / 160, ghostH: 34 },
    windTint: 0xfff4ea,
    geyser: { sheet: 'fo_geyser', scale: 1, oy: 193 / 198 },
    ember: true,
    lava: true,
    belt: ['fo_belt_l', 'fo_belt_mid', 'fo_belt_r'],
    relay: 'fo_forge', relayLook: { oy: 261 / 269, scale: 0.5 },
    // Vanne de laiton (W09-06, ligne 3) : son rayon repère tourne d'un quart à chaque image.
    lever: { sheet: 'fo_valve', oy: 157 / 165, scale: 0.7 },
    // Dalles qui font la navette : dalle de basalte, bloc hexagonal, grande dalle de forge (W09-02).
    movers: [
      { sheet: 'fo_plat', frame: 0, oy: 4 / 112, w: 52, scale: 1 },
      { sheet: 'fo_plat', frame: 1, oy: 4 / 112, w: 64, scale: 1 },
      { sheet: 'fo_plat', frame: 2, oy: 4 / 112, w: 116, scale: 1 },
    ],
    // Roche tiède (W09-06, ligne 2) : pierre grise, puis la croûte se fend et rougeoie sous le poids, et elle fond ; elle
    // durcit de nouveau un peu plus tard.
    fragile: { sheet: 'fo_rock', w: 92, scale: 1, ox: 0.5, oy: 16 / 115, shake: 0.8, fade: true },
    // Crépuscule (chapitre 2) : le ciel de cendre passe au brun-violet, les braises du volcan s'allument à l'horizon.
    dusk: { layers: [0xffb898, 0xd8a0a0, 0xb88c98, 0x9a7a8c], farTint: 0xa88898, mist: 0xf0b8a0, arena: 0xe0a8a0, motes: [0xffc070, 0xff9a50, 0xffe0a0], glow: 0xff5020 },
  },
  sanctuary: {
    // Sanctuaire des lanternes perdues (W10) : dalles d'ivoire au liseré d'or sur la maçonnerie ivoire, bande de pierre
    // bleu nuit dessous, ciel de nuit semé de lanternes. Les vides sont l'eau sombre des bassins du sanctuaire (l'eau du
    // jeu, bleu nuit) : y tomber, c'est revenir à la balise. Le pourpre ne marque que les dangers (pics, pendule, dalle
    // qui s'effondre).
    layers: [['sa_bg_sky', 0.04, 0xffffff], ['sa_bg_far', 0.12, 0xf6f6fc], ['sa_bg_midfar', 0.3, 0xeaeaf4], ['sa_bg_midnear', 0.6, 0xdcdcec]],
    top: 'sa_ground_top', topH: 96, lift: 9, fill: 'sa_ground_fill',
    capL: ['sa_ground_cap_l', -10], capR: ['sa_ground_cap_r', -78], capDirt: 160, under: ['sa_ground_under', 38, 12],
    side: ['sa_ground_side_l', 'sa_ground_side_r'], capInset: 40,
    plank: { mid: 'sa_plank_mid', l: ['sa_plank_l', -27, 0], r: ['sa_plank_r', -14, 0] },
    edge: '40,44,78', shade: 0x2a3058, farTint: 0xe6e6f4, mist: 0xe8e8f8,
    breakable: { sheet: 'sa_breakable', frame: 1, size: 162, debris: ['sa_breakable', [3, 4, 5, 6]] },
    water: { top: 'water_top', body: 'water_body', back: 0x141c44, tint: 0x7a86c8 },
    portal: { frame: 'sa_portal_frame', glow: 0xffe2a0, veil: { tint: 0xfff6e0, sx: 0.9, sy: 0.95, lift: 10 } },
    secret: 'sa_secret', secretBase: 171,
    lumi: { on: 'sa_lumi_on', off: 'sa_lumi_off', oy: 56 / 160, ghostH: 34 },
    windTint: 0xfff8ea,
    thorn: { sheet: 'sa_spike', frames: 1, scale: 0.55, oy: 193 / 200, w: 48, h: 22 },
    // Lanterne-souvenir sur son socle (W10-06, ligne 2) : 0 éteinte, 1 qui s'éveille, 2 allumée.
    prism: { sheet: 'sa_lamp', anim: 'sa_lamp_wake', oy: 163 / 174, scale: 0.66, glow: 0xffd890, fx: 'fx_memory', fxScale: 1.2 },
    bridgeParts: { l: 'sa_bridge_l', mid: 'sa_bridge_mid', r: 'sa_bridge_r', ghost: 0xffe2a0 },
    memory: true,
    // Lanterne ancestrale (O31) : 0 éteinte, 1 à demi, 2 rallumée.
    relay: 'sa_ancestral', relayLook: { oy: 324 / 336, scale: 0.42 },
    // Porte ronde (W10-06, ligne 4) : son mécanisme tourne, elle s'entrouvre.
    lever: { sheet: 'sa_door', oy: 163 / 174, scale: 0.55 },
    // Dalles qui font la navette : dalle, console, longue dalle (W10-02, ligne 1).
    movers: [
      { sheet: 'sa_plat', frame: 0, oy: 4 / 112, w: 66, scale: 1 },
      { sheet: 'sa_plat', frame: 1, oy: 4 / 112, w: 78, scale: 1 },
      { sheet: 'sa_plat', frame: 2, oy: 4 / 112, w: 118, scale: 1 },
    ],
    // Dalle de mémoire (W10-06, ligne 3) : sous le poids, elle se défait en poussière d'or, puis se refait.
    fragile: { sheet: 'sa_slab', w: 84, scale: 1, ox: 95 / 192, oy: 24 / 104, shake: 0.8, fade: true },
    // Dalle qui s'effondre (P35) : fendue de pourpre sous le poids, elle tombe ; elle se refait plus tard.
    fragile2: { sheet: 'sa_crumble', w: 100, scale: 1, ox: 113 / 228, oy: 14 / 138, shake: 0.55 },
    // Nuit (chapitre 2) : le ciel s'approfondit en bleu d'encre, les lanternes du lointain s'allument d'ambre.
    dusk: { layers: [0xb8b4e0, 0xa8a8d8, 0x9a9ccc, 0x8c90c0], farTint: 0x9a9cc8, mist: 0xc8c4ec, arena: 0xc8c4e8, motes: [0xffe2a0, 0xffd070, 0xfff4d0], glow: 0xffb040 },
  },
  // Carte bonus : le décor de chaque thème (`bonusArt`), les mécanismes du sanctuaire.
  get library(): ThemeArt { return bonusArt('01'); },
  get kitchen(): ThemeArt { return bonusArt('02'); },
  get toys(): ThemeArt { return bonusArt('03'); },
  get train(): ThemeArt { return bonusArt('04'); },
  get rapids(): ThemeArt { return bonusArt('05'); },
  get market(): ThemeArt { return bonusArt('06'); },
  get tree(): ThemeArt { return bonusArt('07'); },
  get observatory(): ThemeArt { return bonusArt('08'); },
  get theatre(): ThemeArt { return bonusArt('09'); },
  get voyage(): ThemeArt { return bonusArt('10'); },
};

/** Planches posées au sol : position des pieds dans la cellule, et échelle d'affichage par défaut. */
const FOOT: Record<string, [number, number]> = {
  tree: [540 / 544, 1], veg: [132 / 136, 0.5], mushroom: [132 / 136, 0.5], ruin: [236 / 240, 0.6],
  sign: [196 / 200, 0.5], hint: [116 / 120, 0.5], env_squirrel: [124 / 128, 0.42],
  // Ruisseau : pierres, tronc, pont, berges (W01-09). Même échelle partout, la ligne de marche est calculée par le niveau.
  creek: [142 / 144, 1],
  // Grottes de cristal.
  cv_geode: [204 / 208, 0.56], cv_crystal: [108 / 112, 0.5], cv_rock: [140 / 144, 0.62], cv_fg: [256 / 260, 0.7],
  cv_pillar: [456 / 460, 1.05],
  // Village perché. Les ornements et l'avant-plan pendent : leur repère est en haut de la cellule.
  vg_house: [384 / 388, 0.66], vg_item: [180 / 184, 0.42], vg_bridge: [252 / 256, 0.5],
  vg_ornament: [4 / 236, 0.42], vg_fg: [4 / 264, 0.8],
  // Roues dentées et poulies du décor : accrochées par le haut, elles tournent.
  vg_gear: [4 / 240, 0.5], vg_pulley: [4 / 240, 0.5],
  // Grande roue de mécanisme (P13) : posée par son milieu, elle tourne d'un bloc.
  vg_bigwheel: [0.5, 1],
  // Îles-nuages. L'avant-plan (branche, voile, rocher, nuages) est posé par son milieu.
  cl_big: [494 / 500, 0.62], cl_item: [236 / 240, 0.42], cl_arch: [354 / 360, 0.6], cl_fg: [0.5, 1],
  cl_mast: [314 / 320, 0.5], cl_fan: [254 / 260, 0.5],
  // Marais lunaire. L'avant-plan (branche, racine, souche, joncs, feuille) est posé par son milieu.
  mr_big: [514 / 520, 0.62], mr_item: [316 / 320, 0.42], mr_arch: [294 / 300, 0.6], mr_prop: [186 / 190, 0.5], mr_fg: [0.5, 1],
  // Dunes chantantes. L'avant-plan (palme, rocher, touffe, jarre, herbes sèches) est posé par son milieu.
  du_big: [514 / 520, 0.62], du_item: [316 / 320, 0.42], du_arch: [324 / 330, 0.56], du_prop: [206 / 210, 0.5], du_fg: [0.5, 1],
  // Cimes de givre. L'avant-plan (branche de sapin, glaçons, rocher, congères) est posé par son milieu.
  pk_big: [552 / 560, 0.62], pk_item: [316 / 320, 0.42], pk_arch: [324 / 330, 0.56], pk_fg: [0.5, 1],
  // Lagune des coraux.
  lg_big: [552 / 560, 0.62], lg_item: [316 / 320, 0.42], lg_arch: [304 / 310, 0.6], lg_fg: [0.5, 1],
  // Forges endormies.
  fo_big: [552 / 560, 0.62], fo_item: [316 / 320, 0.42], fo_arch: [304 / 310, 0.6], fo_fg: [0.5, 1],
  // Sanctuaire des lanternes perdues.
  sa_big: [552 / 560, 0.62], sa_item: [316 / 320, 0.42], sa_arch: [304 / 310, 0.6], sa_fg: [0.5, 1],
  // Éléments des thèmes bonus : déjà à l'échelle de leur kit (`config-bonus.mjs`), posés par leurs pieds.
  ...Object.fromEntries(['01', '02', '03', '04', '06', '07', '09', '10'].map(n => [`b${n}_item`, [392 / 400, 1] as [number, number]])),
  // Décors animés des thèmes bonus (`config-bonus.mjs`, `MECH`), posés par leurs pieds, 4 px au-dessus du bas de la case.
  b08_dome: [176 / 180, 1], b08_comet: [86 / 90, 1], b09_panel: [186 / 190, 1], b10_door: [296 / 300, 1],
};
/** Pied d'une image (0.96.1) : sa dernière ligne où trois points au moins sont opaques (une ombre légère, un bord adouci
 *  ne comptent pas). Sert à poser sur le sol des thèmes bonus, au pixel, ce qui doit y être posé. */
const FEET = new Map<string, number>();
export function footRow(scene: Phaser.Scene, key: string, frame?: string | number): number {
  const id = `${key}#${frame ?? ''}`, known = FEET.get(id);
  if (known !== undefined) return known;
  const f = scene.textures.getFrame(key, frame), w = f.cutWidth, h = f.cutHeight;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(f.source.image as CanvasImageSource, f.cutX, f.cutY, w, h, 0, 0, w, h);
  const a = ctx.getImageData(0, 0, w, h).data;
  let row = h - 1;
  for (; row > 0; row--) {
    let n = 0;
    for (let x = 0; x < w && n < 3; x++) if (a[(row * w + x) * 4 + 3] >= 128) n++;
    if (n >= 3) break;
  }
  FEET.set(id, row);
  return row;
}
/** Pointes dangereuses : boîte de contact (u), plus petite que le dessin pour rester juste. */
const SPIKE_W = 30, SPIKE_H = 34;
/** Tunnel du train et tuyau de la cuisine (`config-bonus.mjs`) : px de l'image entre son haut et le sol du passage. */
const TUNNEL_FLOOR = 385, PIPE_FLOOR = 279;
/** Bulle de sève autour du panda : échelle de la bulle pleine (B07-06, dessin 3). */
const SAP_BUBBLE = 1.2;
/** Bulle de sève : décalage (px) sous le milieu de la case du panda, où est le milieu de son dessin en plané. */
const SAP_DY = 12;
/** Lézard-mirage : un peu transparent, il miroite (son dessin couleur de sable s'effaçait sur le sable à 0,62). */
const LIZARD_ALPHA = 0.72, LIZARD_SHIMMER = 0.92;
/** Dalle de l'écho des dunes : largeur et hauteur du dessus au-dessus du sol (u), durée levée (s). */
const ECHO_W = 72, ECHO_UP = 64, ECHO_TIME = 6;

/** Plateformes mobiles : planche, image, ligne de marche dans la cellule, largeur de collision (u), échelle. */
type MoverKind = {
  sheet: string; frame: number; oy: number; w: number; scale: number;
  /** Plateforme suspendue : écart des cordes au milieu (px de l'image). Nacelle : ligne de son crochet (px de l'image). */
  ropeX?: number; hook?: number;
  /** Monture animée d'un thème bonus (draisine, radeau, marchand-tortue…) ; `face` : tournée dans le sens de sa course. */
  anim?: string; face?: boolean;
  /** Draisine, wagonnet : ils roulent sur un rail tracé par le jeu, à tant d'u sous leur plancher (à l'échelle de l'image). */
  rail?: number;
  /**
   * Roues (0.96.1) : rayon et centres dans la première image de la planche (px), mesurés sur elle. Le jeu découpe chaque
   * roue en disque et la pose sur la sienne : elle tourne d'un angle qui suit la distance parcourue, et s'arrête avec la
   * monture. `dx` : décalage de chaque image de l'animation (px), pour que les roues dessinées restent sous les disques
   * (les poses du levier ne sont pas calées au pixel sur la planche).
   */
  wheels?: { r: number; at: [number, number][]; dx?: number[] };
  /**
   * Monture gardée à sa taille (marchand-tortue, 0.96.1). Les autres montures d'un niveau bonus sont mises à la largeur de
   * la plateforme du monde d'origine ; la tortue, dont on foule le toit de l'étal (63 u), y était étirée jusqu'à 3,5 fois :
   * corps sous l'écran, tête dans le ponton. Elle garde sa taille. Son toit reste au ras des berges, comme toute monture ;
   * l'eau de son bassin est plus basse (`TURTLE_DROP`, `bonus.ts`) : elle lui arrive au bas de la carapace, et, dessinée
   * devant l'eau, son ventre et ses nageoires, rendus translucides par le découpeur, se voient à travers elle. Son trajet
   * est recalé pour que le dessin (`half` u de chaque côté du milieu) aille d'une berge à l'autre sans y entrer, à la
   * même vitesse.
   */
  solo?: { half: number };
};
/** Chariot (P11) : largeur de marche (u), ligne des essieux et du rail sous le dessus de la caisse (u), écart des roues au milieu (u). */
const CART_W = 84, CART_AXLE = 45, CART_RAIL = 56, CART_WHEEL_X = 27;
/** Chariot du village (P11) : sa caisse ; le dessus des planches est la ligne de marche. */
const CART: MoverKind = { sheet: 'vg_cart', frame: 0, oy: 4 / 98, w: CART_W, scale: 1 };
const MOVER_KINDS: MoverKind[] = [
  { sheet: 'isle', frame: 0, oy: 26 / 136, w: 70, scale: 0.9 },
  { sheet: 'isle', frame: 1, oy: 24 / 136, w: 116, scale: 0.9 },
  { sheet: 'isle', frame: 2, oy: 20 / 136, w: 168, scale: 0.9 },
  { sheet: 'vplat', frame: 0, oy: 171 / 240, w: 104, scale: 0.8 },
];
const FRAGILE_W = 84;
/** Rafales (P16) : durées du calme, de l'avertissement et du souffle (s), poussée (u/s), hauteur de la zone (u). */
const GUST_CALM = 2.6, GUST_WARN = 0.9, GUST_BLOW = 1.5, GUST_PUSH = 170, GUST_HIGH = 160;
/** Courant marin : hauteur de sa bande d'eau (u), vitesse de défilement à l'annonce et pendant qu'il file (px/s). */
const CURRENT_H = 120, CURRENT_SLOW = 40, CURRENT_FAST = 520;
/** Marée : durées de la marée basse, de la montée, de la marée haute et de la descente (s). */
export const TIDE_LOW = 3.4, TIDE_RISE = 1.2, TIDE_HIGH = 2.2, TIDE_FALL = 1.4;
/** Part de la marée haute atteinte, `t` secondes après le début de la marée basse. */
export function tideLevel(t: number): number {
  const c = TIDE_LOW + TIDE_RISE + TIDE_HIGH + TIDE_FALL, u = ((t % c) + c) % c;
  if (u < TIDE_LOW) return 0;
  if (u < TIDE_LOW + TIDE_RISE) return 0.5 - 0.5 * Math.cos(((u - TIDE_LOW) / TIDE_RISE) * Math.PI);
  if (u < TIDE_LOW + TIDE_RISE + TIDE_HIGH) return 1;
  return 0.5 + 0.5 * Math.cos(((u - TIDE_LOW - TIDE_RISE - TIDE_HIGH) / TIDE_FALL) * Math.PI);
}
/** Bulle d'air (lagune, W08-04) : sa durée (s), la vitesse de chute qu'elle laisse (u/s), le temps sur l'eau qui la fait
 *  connaître (s). */
const BUBBLE_TIME = 4.5, BUBBLE_FALL = 150, BUBBLE_KNOWN = 0.6;
/** Souffle des aurores : durée d'un courant éveillé (s). */
const AURORA_TIME = 6;
const LUMI_W = 104;

type Collectible = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; taken: boolean; value: number; baseY: number; phase: number };
type Checkpoint = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; lit: boolean };
/** Planche de la balise d'un niveau : celle de son monde (0.87.0) ; l'O05 de la forêt pour le monde 1 et l'entraînement.
 *  Carte bonus (monde 11) : celle du thème du niveau (`checkpoint_b01` à `checkpoint_b10`, dans le lot du niveau ;
 *  `slot` est le numéro du thème ; quatre thèmes en 0.95.0, les dix en 0.96.0). */
export const checkpointKey = (world: number | undefined, slot?: number) => world === BONUS_WORLD && slot
  ? 'checkpoint_b' + String(slot).padStart(2, '0')
  : !world || world <= 1 || world > 10 ? 'checkpoint' : 'checkpoint_w' + String(world).padStart(2, '0');
/** Point d'ancrage d'une balise (part de la largeur de son image) : à 42 % d'une case de 192 px, là où est le pied de l'O05.
 *  Une case élargie des deux côtés par le découpeur (`padX` : balises bonus, dont la lanterne part plus loin à droite)
 *  garde ce point. */
export const cpOriginX = (frameW: number) => (0.42 * 192 + (frameW - 192) / 2) / frameW;
/** Fleur élastique, ou liane élastique des îles-nuages (`spring`) : largeur où elle fait rebondir (u). */
/** `hit` : hauteur (u) de la zone où l'on rebondit, au-dessus du pied : la corolle, la liane, ou toute la dune-tremplin. */
type Flower = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; cooldown: number; w: number; hit: number; spring: boolean;
  /** Tremplin d'un thème bonus : son animation de rebond, ou `null` s'il se tasse seulement (planètes). */
  bounce?: string | null };
/**
 * Rafale (P16) : calme, puis le panneau frémit (avertissement), puis le vent souffle sur sa zone et repousse le panda,
 * sauf accroupi au sol. `dir` : sens du vent.
 */
/** `slide` : avalanche des cimes, la coulée de neige qui balaie la zone pendant la rafale (le tas est `sign`). */
/** `flow` : courant marin de la lagune, les deux moitiés de sa bande d'eau (fondues vers le haut et vers le bas). */
type Gust = { def: EntityDef; sign: Phaser.GameObjects.Sprite; mode: 'calm' | 'warn' | 'blow'; timer: number; dir: number; fx: number; slide?: Phaser.GameObjects.Image; flow?: Phaser.GameObjects.TileSprite[] };
/**
 * Marée de la lagune (P29) : un bassin creusé dans le sable se remplit et se vide. `level` : hauteur de l'eau au-dessus
 * du fond (u) ; `plat` : sa surface, où la bulle d'air flotte ; `post` : le poteau gradué qui montre la marée.
 */
type Tide = { def: EntityDef; t: number; level: number; plat: Platform; top: Phaser.GameObjects.TileSprite; body: Phaser.GameObjects.TileSprite; post: Phaser.GameObjects.Sprite; passed: boolean };
/** Socle des aurores : son courant dort jusqu'à ce que l'onde de la lanterne l'éveille, puis porte le panda un moment. */
/** `art` : ce qui monte dans le courant éveillé (colonne des îles-nuages et rubans d'aurore ; vapeur des geysers des forges). */
type Socle = { def: EntityDef; wind: Wind; base: Phaser.GameObjects.Image | Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; art: (Phaser.GameObjects.Sprite | Phaser.GameObjects.Container)[]; timer: number };
/** Ombre bloquante du marais (P19) : elle barre les lignes `r0` à `r1` de sa colonne jusqu'à ce que la lumière lunaire la dissipe. */
/** `cubes` : mur de glace des cimes, les blocs du dessus (`sprite` est celui du bas, qui fond jusqu'à la flaque). */
type Gloom = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; col: number; r0: number; r1: number; gone: boolean; cubes?: Phaser.GameObjects.Sprite[] };
/** Ombre bloquante : échelle de l'image (P19, 342 px de haut dans sa case) pour couvrir ses quatre cases et un peu plus. */
const GLOOM_SCALE = 1.16;
/** Bloc de glace des murs des cimes : 111 px de côté dans la planche, ramené à une case. */
const ICE_CUBE = (TILE * RS) / 111;
/** Caisse à pousser : milieu de la base (x, y), dessus marchable (plateforme qui la suit). */
type Crate = { def: EntityDef; x: number; y: number; vy: number; sprite: Phaser.GameObjects.Image; plat: Platform; pushed: number };
/** Ennemis des îles-nuages : chacun a le comportement (`kind`) d'un ennemi du village, ses images et sa consigne à lui.
 *  Le cloporte-tonnelet du village (`louse`) a celui de l'escargot de mousse. Marais lunaire : la grenouille de nacre
 *  (`frog`) a celui de l'éclatillon, la mite lunaire (`moth`) celui de la luciole d'ombre, le roseau marcheur (`reed`)
 *  celui du scarabée de cuivre, la lueur des profondeurs (`angler`) celui de la taupe de géode ; au chapitre 2, la
 *  libellule d'argent (`dragonfly`) celui du cerf-volant vivant, la tortue de vase (`turtle`) celui de l'escargot. */
type Species = 'medusa' | 'plume' | 'skyfish' | 'whirl' | 'sheep' | 'kite' | 'louse' | 'frog' | 'moth' | 'reed' | 'angler' | 'dragonfly' | 'turtle'
  | 'scorpion' | 'snake' | 'cactus' | 'jerboa' | 'lizard' | 'jar' | 'penguin' | 'snowball' | 'stoat' | 'icicle' | 'pup' | 'flake'
  | 'hermit' | 'urchin' | 'puffer' | 'anemone' | 'gull' | 'shrimp'
  | 'lavasnail' | 'soot' | 'hammer' | 'ant' | 'cauldron' | 'spark'
  | 'lantern' | 'ashmoth' | 'statue' | 'shroud' | 'glass' | 'wisp';
type Enemy = {
  species?: Species;
  /** Agrandissement de son dessin (`FOE_GROW`), lu une fois par `growOf`. */
  grow?: number;
  /** Carte bonus : l'allure d'un ennemi du thème (EN62 à EN79, `def.look`), sur le comportement de son `kind`.
   *  Mondes (0.97.0, `level/looks.ts`) : celle d'une nouvelle espèce, sur le comportement de son hôte (`kind`, `species`). */
  look?: BonusFoe | WorldLook;
  kind: 'roncebulle' | 'branchotin' | 'eclatillon' | 'snail' | 'crab' | 'shade' | 'top' | 'slug' | 'mole' | 'hog' | 'crow' | 'squirrel' | 'spider' | 'puppet' | 'beetle' | 'paperbird' | 'windbag'; def: EntityDef; sprite: Phaser.GameObjects.Sprite;
  x: number; prevX: number; dir: number;
  /** Éclatillon : hauteur du bond au-dessus du sol (u), et la même au pas précédent. Luciole d'ombre : hauteur de vol. */
  hop: number; prevHop: number;
  mode: 'move' | 'warn' | 'dash' | 'rest' | 'shelter'; timer: number; warned: boolean; cool: number;
  /** Mode à l'image d'avant (avertissement allongé en mode Difficile, voir `stepEnemies`). */
  lastMode?: Enemy['mode'];
  /** Taupe de géode : sortie du sol (elle ne blesse que dehors) ; distance faite sous le sol depuis le dernier nuage de poussière. */
  up?: boolean; trail?: number;
  /** Corbeau-brindilles : départ et point visé de son piqué ; `calm` : apaisé en vol, il se tassera une fois sur sa souche. */
  from?: number; to?: number; calm?: boolean;
  /** Serpent des sables sorti : dressé (`out`), il avertit (`aim`), il bondit (`leap`). */
  phase?: 'out' | 'aim' | 'leap';
  /** Écureuil à ressort : bonds qui restent dans la série en cours. Araignée de laiton : son fil. */
  bounds?: number; thread?: Phaser.GameObjects.Rectangle;
  /** Lueur des profondeurs : part d'elle sortie de la vase (0,3 : seul son lumignon dépasse ; 1 : dehors). */
  emerge?: number;
};
/** Demi-largeur de la boîte de contact de chaque ennemi (u) : un carré posé sur sa ligne de sol, ou de vol. */
const FOE_HALF: Record<Enemy['kind'], number> = { roncebulle: 17, snail: 16, branchotin: 15, eclatillon: 15, crab: 17, shade: 14, top: 15, slug: 14, mole: 17, hog: 16, crow: 14, squirrel: 15, spider: 17, puppet: 16, beetle: 16, paperbird: 14, windbag: 16 };
/** Ennemis dont la consigne est écrite tant que le joueur n'en a pas passé deux (tous sauf l'escargot, qui a la sienne). */
const HINTED_FOES = ['roncebulle', 'branchotin', 'eclatillon', 'crab', 'shade', 'top', 'slug', 'mole', 'hog', 'crow', 'squirrel', 'spider', 'puppet', 'beetle', 'paperbird', 'windbag', 'medusa', 'plume', 'skyfish', 'whirl', 'sheep', 'kite', 'frog', 'moth', 'reed', 'angler', 'dragonfly', 'scorpion', 'snake', 'cactus', 'jerboa', 'lizard', 'jar', 'penguin', 'snowball', 'stoat', 'icicle', 'pup', 'flake', 'urchin', 'puffer', 'anemone', 'gull', 'shrimp', 'soot', 'hammer', 'ant', 'cauldron', 'spark', 'lantern', 'ashmoth', 'statue', 'shroud', 'glass', 'wisp',
  // Carte bonus : les ennemis des thèmes, sous leur nom (`look`).
  'book', 'mouse', 'pea', 'teapot', 'dustsheep', 'spintop', 'suitcase', 'owl', 'salmon', 'kingfisher', 'umbrellafrog', 'raccoon', 'caterpillar', 'ladybug', 'meteor', 'planet', 'shadowcrow', 'shadowhog',
  // Nouvelles espèces (0.97.0), sous leur nom (`look`).
  'duskfly', 'pinecone', 'boarlet', 'hopper', 'glowworm', 'rooster', 'rhino', 'dandelion', 'newt', 'fennec', 'yeti', 'cub', 'seahorse', 'pelican', 'bellows', 'candle', 'handbell',
  'inkpot', 'popcorn', 'robot', 'watch', 'pebble', 'basket', 'acorn', 'spyglass', 'shadowfox'] as const;
/** Planches des ennemis dont le nom de planche n'est pas celui de l'espèce. */
const FOE_SHEET: Partial<Record<Enemy['kind'], string>> = { puppet: 'poupon', eclatillon: 'eclat' };
const isHintedFoe = (k: string): k is CaveFoe => (HINTED_FOES as readonly string[]).includes(k);
/** L'espèce d'un ennemi : son nom dans le carnet, la sauvegarde et les consignes. */
const foeId = (e: Enemy) => e.look ?? e.species ?? e.kind;
/**
 * Taille des ennemis harmonisée sur celle des mondes 1 à 5 (0.96.1, demandé par le joueur : ceux du monde 10 et de la carte
 * bonus étaient « beaucoup trop petits »). Les planches des mondes 6 à 10 et de la carte bonus ont été dessinées de plus
 * en plus petit dans leur case : 44 × 38 u en moyenne pour un ennemi des mondes 1 à 3, 31 × 30 pour ceux du monde 10 et de
 * la carte bonus, parfois plus étroits que leur zone de contact (32 u). Chaque espèce trop petite est agrandie à
 * l'affichage, depuis ses pieds, pour que son dessin ait la surface médiane des mondes 1 à 5 (côté moyen de 40 u), sans
 * dépasser 1,5 ni 52 u de long ; les coquilles sur lesquelles on rebondit restent sous 34 u de haut. Les zones de contact
 * (`FOE_HALF`) ne changent pas. Mesuré sur les images (`bestiaryBoxes.ts`), contrôlé par `scripts/check-foe-size.mjs`.
 */
const FOE_GROW: Partial<Record<string, number>> = {
  // Dunes, cimes, lagune, forges.
  snake: 1.1, cactus: 1.15, lizard: 1.25, jar: 1.1,
  penguin: 1.15, icicle: 1.2, snowball: 1.15, pup: 1.2,
  hermit: 1.15, urchin: 1.25, puffer: 1.1, shrimp: 1.3,
  lavasnail: 1.15, soot: 1.2, hammer: 1.2, ant: 1.25, cauldron: 1.25, spark: 1.45,
  // Sanctuaire.
  lantern: 1.5, ashmoth: 1.25, statue: 1.5, shroud: 1.25, glass: 1.3, wisp: 1.35,
  // Carte bonus.
  book: 1.5, mouse: 1.3, pea: 1.4, teapot: 1.15, dustsheep: 1.35, spintop: 1.25, suitcase: 1.4, owl: 1.45, salmon: 1.3,
  kingfisher: 1.35, umbrellafrog: 1.25, raccoon: 1.25, caterpillar: 1.15, ladybug: 1.45, meteor: 1.35, planet: 1.45,
  shadowcrow: 1.15, shadowhog: 1.2,
};
const growOf = (e: Enemy) => (e.grow ??= FOE_GROW[foeId(e)] ?? 1);
/**
 * Carte bonus : marionnettes d'ombre tenues par une tige sous le corps (`config-bonus-foes.mjs`). `foot` : bas du corps
 * dans la case (px), à la place du bas de l'image comme repère des pieds ; la tige pend dessous. Ce qui en passerait sous
 * le sol est caché, comme la tige qui traverse la scène d'un théâtre d'ombres.
 */
const LOOK_ROD: Partial<Record<BonusFoe | WorldLook, { foot: number }>> = { shadowhog: { foot: 144 }, shadowcrow: { foot: 164 }, shadowfox: { foot: 216 } };
/** Marionnette d'ombre : coupe l'image au niveau du sol (`hop` u sous le bas de son corps). `scale` : son échelle. */
function hideRod(e: Enemy, scale: number) {
  const rod = e.look && LOOK_ROD[e.look];
  if (!rod) return;
  const f = e.sprite.frame;
  e.sprite.setCrop(0, 0, f.width, Math.min(f.height, rod.foot + 1 + (e.hop * RS) / scale));
}
/** Difficile : le plus gros ennemi de chaque monde, dont le coup retire deux pétales (bestiaire, `game/bestiary.ts`). */
const HEAVY_FOES = new Set(['hog', 'crab', 'puppet', 'kite', 'turtle', 'scorpion', 'snowball', 'puffer', 'ant', 'statue']);
/** Une nouvelle espèce d'un monde frappe comme son hôte, dont elle a pris la place : la difficulté du niveau ne change pas. */
const isHeavy = (e: Enemy) => HEAVY_FOES.has(e.look && isWorldLook(e.look) ? e.species ?? e.kind : foeId(e));
/**
 * Nouvelles espèces (0.97.0). Tombeur (hôte : méduse de nuage) : images de l'avertissement et du bas de la chute dans sa
 * planche `_hang`, et hauteur de son dessin (u) : pendu par le haut, son bas reste où l'attente le pose.
 */
const LOOK_HANG: Partial<Record<string, { warn: number; low: number; body: number }>> = { dandelion: { warn: 1, low: 3, body: 44 } };
/** Rouleur (hôte : roncebulle) : centre de sa boule dans la case (px), son rayon et ce que sa pousse dépasse (px). */
const PINE_BALL = { frame: 2, cy: 212, r: 70, sprout: 24 };
/** Papillon crépusculaire : il vole plus haut au-dessus de sa souche qu'un corbeau n'y est posé (u), ses ailes ne la touchent pas. */
const DUSK_LIFT = 8;
/** Ce que chaque nouvelle espèce annonce pendant son avertissement (la consigne du carnet est écrite le reste du temps). */
const LOOK_WARN: Partial<Record<string, string>> = {
  duskfly: 'Le papillon dresse ses ailes : il va piquer là où tu es, ne t\'arrête pas !',
  pinecone: 'La pomme de pin se dresse : saute par-dessus maintenant !',
  boarlet: 'Le marcassin baisse la tête : il va foncer droit devant, saute par-dessus !',
  hopper: 'La sauterelle se ramasse : elle va bondir vers toi, écarte-toi !',
  glowworm: 'Le ver luisant se ramasse : attends, il va se détendre d\'un coup !',
  rhino: 'Le rhino-nuage baisse la corne : il va foncer droit devant, saute par-dessus !',
  dandelion: 'L\'aigrette frémit : elle va descendre, ne reste pas dessous !',
  fennec: 'Le fennec couche les oreilles : il va foncer droit devant, saute par-dessus !',
  cub: 'L\'ourson se trémousse : il va glisser à plat ventre droit devant, saute par-dessus !',
  seahorse: 'L\'hippocampe s\'enroule : il va bondir vers toi, écarte-toi !',
  pelican: 'Le pélican bat des ailes : il va piquer là où tu es, ne t\'arrête pas !',
  popcorn: 'Le pop-corn se tasse : il va bondir vers toi, écarte-toi !',
  pebble: 'Le galet se tasse : il va ricocher vers toi, écarte-toi !',
  handbell: 'La clochette se tasse : elle va bondir vers toi, écarte-toi !',
};
/** Clé d'une planche ou d'une animation de l'ennemi : `crab_move`, ou `whirl_move` pour le tourbillon de coton. */
const fk = (e: Enemy, part: string) => (e.look ?? e.species ?? FOE_SHEET[e.kind] ?? e.kind) + '_' + part;
const STEPS = ['step1', 'step2', 'step3'] as const;
type Block = { col: number; row: number; sprite: Phaser.GameObjects.Image; debris?: [string, number[]] };
/** Objet à pouvoir posé dans le niveau (`game/powers.ts`) ; `glow` : halo qui palpite derrière lui. */
type PowerItem = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; taken: boolean; phase: number };
type Chest = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; state: 'closed' | 'opening' | 'open' | 'empty'; timer: number };
type Mover = {
  def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Image; ropes: Phaser.GameObjects.Rectangle[];
  /** Tournée dans le sens de sa course (le marchand-tortue nage tête en avant). */
  face?: boolean;
  w: number; t: number; x: number; y: number; prevX: number; prevY: number;
  /** Poulie (`def.h` : elle est `h` u au-dessus du départ) ou moufle sur son câble, et les cordes qui y montent. */
  pulley?: Phaser.GameObjects.Sprite; block?: Phaser.GameObjects.Image; lines?: Phaser.GameObjects.Graphics;
  /** Arrêtée tant que son levier ou ses relais ne l'ont pas mise en marche. */
  asleep: boolean;
  /** Chariot (P11) : ses deux roues, qui tournent quand il roule. */
  wheels?: Phaser.GameObjects.Image[];
  /** Draisine, wagonnet (`MoverKind.wheels`) : leurs roues découpées, leur place par rapport à l'image (px du canevas), leur
   *  rayon (px du canevas) et le décalage de chaque image de l'animation. */
  spin?: { img: Phaser.GameObjects.Image; ox: number; oy: number }[]; spinR?: number; frameDx?: number[];
};
/** Roues dentées et poulies du décor : elles tournent. */
type Spinner = { sprite: Phaser.GameObjects.Image; phase: number; dir: number;
  /** Grande roue de mécanisme (P13) : elle tourne d'un bloc (une seule image) ; avec `target`, seulement quand la
   *  plateforme que son levier met en marche est en marche. */
  rot?: boolean; target?: string };
type Tilt = { def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Image; pivot: Phaser.GameObjects.Image;
  state: 'idle' | 'shake' | 'tipped' | 'back'; timer: number; side: number; angle: number };
type Fragile = { def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Sprite; state: 'idle' | 'shake' | 'gone'; timer: number };
type Slab = { def: EntityDef; sprite: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; plat: Platform; lit: boolean; timer: number; done: boolean };
/** Sceau : `locked` tant que ses dalles ne sont pas toutes allumées ensemble. */
type Seal = { def: EntityDef; sprite: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; awake: boolean; locked: boolean };
/** Prisme résonant : `timer` restant (Infinity : allumé pour de bon), `wake` délai avant de s'allumer (réveil en chaîne). */
type Prism = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; on: boolean; timer: number; wake: number };
type Bridge = { def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Image | Phaser.GameObjects.Container; ghost: Phaser.GameObjects.Graphics; on: boolean };
/** Résonance : un prisme allumé réveille ceux à moins de PRISM_CHAIN u, après PRISM_DELAY s ; ses ponts clignotent les PRISM_FADE dernières s. */
const PRISM_CHAIN = 340, PRISM_DELAY = 0.35, PRISM_FADE = 1.6;
/** Cristal-pilon : pend sous le plafond, s'illumine CRUSH_WARN s, tombe, reste CRUSH_HOLD s, remonte. `drop` : descente actuelle (u). */
/** Forges (`def.kind`) : 1 piston (P32), 2 coulée de lave (P30 : `flow` la coulée, `crust` sa croûte qui descend du bec
 *  quand elle se fige, `front` le bout arrondi de cette croûte qui avance, `tip` le bout de la coulée), 3 grille de
 *  vapeur (P31 : `jet` les bouffées du jet, du sol vers le haut). */
type Crusher = {
  def: EntityDef; sprite: Phaser.GameObjects.Image | Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; rod: Phaser.GameObjects.Rectangle;
  t: number; drop: number; mode: 'up' | 'warn' | 'down' | 'hold' | 'rise';
  flow?: Phaser.GameObjects.TileSprite; crust?: Phaser.GameObjects.TileSprite; front?: Phaser.GameObjects.Sprite; tip?: Phaser.GameObjects.Sprite;
  jet?: Phaser.GameObjects.Image[];
  /** Pendule du sanctuaire (`kind` 4) : la tige et la boule, qui tournent autour du pivot. */
  swing?: Phaser.GameObjects.Container;
};
/** Piston de forge : échelle de sa tête (106 × 47 px), hauteur de la tête (u). */
const RAM_SCALE = 1, RAM_H = 47 / RS;
/** Piston de forge : longueur de tige cachée dans le plafond (u), au-dessus de sa ligne d'accroche. */
const RAM_ROD_IN = 24;
/** Bec de la coulée : largeur de son image et bas de son bloc de roche, en pixels de l'image (P30, cases de 141 × 132). */
const SPOUT_CELL_W = 141, SPOUT_BLOCK_BOTTOM = 89;
/** Coulée de lave : échelle du bec (P30), bouche du bec sous son haut (u), largeur de la coulée et de sa prise (u), hauteur
 *  de la partie pleine du bout arrondi (u : la coulée s'arrête là, sous le haut effacé du bout), vitesse à laquelle la lave
 *  descend dans la coulée (px/s). */
const SPOUT_SCALE = 1.4, SPOUT_MOUTH = 36 * 1.4 / RS, FLOW_W = 80 * 0.44 * 1.4 / RS, FLOW_HIT = 22, FLOW_TIP = 35 * 0.6 * 1.4 / RS, FLOW_RUN = 150;
/** Pixels du canevas par pixel de la planche P30 (cases à 0,44, bec agrandi) ; hauteur de la partie pleine du bout figé
 *  (u) ; durée pendant laquelle la croûte descend du bec jusqu'au bout, à la fin de la coulée (s, dans CRUSH_HOLD). */
const SPOUT_PX = 0.44 * SPOUT_SCALE, CRUST_TIP = 23 * 0.65 * SPOUT_SCALE / RS, CRUST_SPREAD = 0.3;
/** Grille de vapeur : demi-largeur du jet qui brûle (u), écart des bouffées qui prolongent le jet dessiné (u). */
const VENT_HALF = 22, VENT_STEP = 22;
/** Tapis de laiton : vitesse à laquelle il emporte le panda (u/s). */
const BELT_SPEED = 70;
/** Tapis de laiton : sa plateforme (le dessus de la bande), sa bande qui défile, son sens (1 vers la droite). */
type Belt = { def: EntityDef; plat: Platform; mid: Phaser.GameObjects.TileSprite; dir: number };
/**
 * Pendule du sanctuaire (P34, `crusher` de `kind` 4) : accroché sous un plafond (`def.y`), il oscille de ±PEND_SWING
 * radians autour de son pivot (PEND_PIVOT u sous le plafond), tige de `def.h` u jusqu'au centre de la boule (PEND_R u de
 * rayon). Il ne touche un panda debout qu'en bas de sa course (moins de PEND_LOW radians de la verticale) : aux bouts,
 * la boule passe au-dessus de sa tête. Le robot lit la même horloge (`tools/robot/robot.js`, `crusherDrop`).
 */
const PEND_SWING = 0.96, PEND_LOW = 0.29, PEND_PIVOT = 12, PEND_R = 22;
/** Boule du pendule (`sa_pend_ball`) : hauteur de son centre dans l'image, sous le collier ; du haut du collier au
 *  centre (u). */
const PEND_BALL_MID = 0.53, PEND_COLLAR = 31;
const CRUSH_WARN = 0.6, CRUSH_HOLD = 0.5, CRUSH_FALL = 1050, CRUSH_RISE = 130, CRUSH_LEN = 126, CRUSH_W = 40;
/** Relais de résonance : allumé pour de bon par la lanterne ; sa veine court jusqu'au prisme `def.target`, qui
 * s'éveille quand tous ses relais sont allumés. */
type Relay = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; vein: Phaser.GameObjects.Graphics; lit: boolean };
type Lumi = { def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Sprite; ghost: Phaser.GameObjects.Graphics; on: boolean; timer: number };
/** Dalle de sable chantant (écho des dunes, W06-06 ligne 4) : couchée en rides dans le sable ; l'écho la lève quelques
 *  secondes, son dessus porte alors le panda (plateforme qu'on traverse par en dessous, comme les autres). */
type Echo = { def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Sprite; up: boolean; timer: number };
type Lever = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; halo: Phaser.GameObjects.Image; used: boolean; timer: number };
type Door = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; open: boolean };
type Hint = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; timer: number };
type Animal = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; kind: string; phase: number };
type Spike = {
  /** Boîte de contact : `x`, `y` coin haut-gauche, `h` hauteur (SPIKE_H × échelle). */
  def: EntityDef; x: number; y: number; w: number; h: number; img: Phaser.GameObjects.Image;
  /** Stalactite qui se détache : le morceau de plafond qui reste quand la pointe est tombée. */
  stub?: Phaser.GameObjects.Image;
  /** Stalactite qui se détache : accrochée, tremble, tombe, brisée. `trickle` : prochaine pluie de gravillons. */
  drop?: { mode: 'hang' | 'shake' | 'fall' | 'gone'; t: number; vy: number; trickle: number };
};
/** Stalactite qui se détache : tremblement avant la chute (s), panda « dessous » à moins de DROP_NEAR u, chute à
 *  DROP_GRAVITY fois la gravité du panda (et autant de fois sa vitesse terminale). */
const DROP_SHAKE = 0.5, DROP_NEAR = 56, DROP_GRAVITY = 1.5;
/**
 * Dessin de la stalactite qui tombe (P09) : échelle pour une pointe d'échelle 1, part du morceau de plafond prise dans
 * la roche (px), et hauteur du morceau de plafond au-dessus de la pointe (px de la planche).
 */
const STAL_SCALE = 0.55, STAL_EMBED = 10, STAL_TIP_TOP = 39;
/** Ennemis des grottes (tri du 9 décembre) : échelle d'affichage, puis réglages de chaque espèce (u, u/s, s). */
const FOE_SCALE = 0.5;
/**
 * Allure des ennemis relevée le 12 déc. (demandé par le joueur : ils étaient faciles à passer) : environ 20 % plus vifs,
 * avertissements raccourcis sans descendre sous 0,6 s (guide § 8.3). Roncebulle (RB_) et branchotin (BR_) : marche,
 * avertissement, charge (s, u/s), repos et attente avant de revoir le panda ; éclatillon : avertissement, repos, attente ;
 * crabe : repos après son coup de pince.
 */
const RB_SPEED = 74, RB_WARN = 0.6;
const BR_SPEED = 48, BR_WARN = 0.6, BR_DASH = 0.95, BR_DASH_SPEED = 180, BR_REST = 0.7, BR_COOL = 1;
const ECLAT_WARN = 0.6, ECLAT_REST = 0.5, ECLAT_COOL = 0.8;
const CRAB_REST = 0.7;
/** Crabe-géode : il marche de côté ; en voyant le panda il se fige (avertissement), puis donne un coup de pince en se jetant de côté. */
const CRAB_SPEED = 31, CRAB_SEE = 150, CRAB_WARN = 0.6, CRAB_LUNGE = 0.36, CRAB_LUNGE_SPEED = 234;
/** Ennemis qui frappent sur place, sans marcher : l'anémone claqueuse (lagune), le marteau-pilon (forges). */
const isStill = (sp: string | undefined) => sp === 'anemone' || sp === 'hammer';
/** Anémone claqueuse (lagune), marteau-pilon (forges) : temps qu'il reste fermé ou écrasé (s), demi-largeur de sa prise quand il frappe (u). */
const ANEMONE_SHUT = 1.3, ANEMONE_REACH = 30;
/** Luciole d'ombre : elle attend à un bout de son couloir, s'assombrit (avertissement), puis le traverse d'un trait.
 *  Elle vole à SHADE_FLY u du sol : accroupi ou en roulade, le panda passe dessous. Elle réagit dès que le panda est à
 *  SHADE_SEE u de son couloir : posée au bout le plus proche, elle a fini son avertissement et s'est envolée vers
 *  l'autre bout avant qu'il n'arrive sur elle (SHADE_SEE ≥ SHADE_WARN × vitesse du panda, avec une marge). */
const SHADE_FLY = 32, SHADE_WARN = 0.65, SHADE_SPEED = 290, SHADE_SEE = 150;
/** Toupie de quartz : elle va et vient sans arrêt sur son trajet balisé, avec une pause à chaque bout. */
const TOP_SPEED = 86, TOP_PAUSE = 0.45;
/**
 * Limace-cristal (EN43, chapitre 2) : elle rampe SLUG_CRAWL s sans s'occuper du panda, se ramasse SLUG_WARN s
 * (avertissement), s'étire d'un coup droit devant elle (SLUG_LUNGE s à SLUG_LUNGE_SPEED, environ 60 u), souffle, et
 * recommence. Endormie par la lanterne SLUG_HIDE s, son dos de gelée (SLUG_TOP u de haut) fait rebondir comme la
 * coquille de l'escargot.
 */
const SLUG_SPEED = 24, SLUG_CRAWL = 1.3, SLUG_WARN = 0.6, SLUG_LUNGE = 0.27, SLUG_LUNGE_SPEED = 225, SLUG_REST = 0.45, SLUG_HIDE = 4.5, SLUG_TOP = 24;
/**
 * Taupe de géode (EN44, chapitre 2) : sous le sol, seuls ses cristaux dépassent. Face à un panda qui vient vers elle
 * (ou arrêté), elle nage plus vite que lui (SNAKE_SPEED) pour se poster SNAKE_POST u devant ; dépassée, elle ne le suit
 * plus qu'à MOLE_SPEED, moins vite que lui. Postée, elle s'arrête : le monticule tremble MOLE_WARN s (avertissement),
 * puis elle surgit et reste dressée MOLE_UP s : elle ne blesse que dehors. Elle replonge (MOLE_DIG s) et attend
 * MOLE_COOL s. La lueur des profondeurs fait de même ; le serpent des sables et l'hermine des congères bondissent en plus.
 */
const MOLE_SPEED = 140, MOLE_WARN = 0.65, MOLE_UP = 1.2, MOLE_DIG = 0.3, MOLE_COOL = 0.8;
/** Serpent des sables (et hermine des congères) : la conduite de la taupe (il se poste devant le panda sous le sable,
 *  le sable tremble, il sort et se dresse) ;
 *  sorti, il reste dressé au moins SNAKE_SHOW s, attend que le panda soit à sa portée (SNAKE_REACH u, au plus
 *  SNAKE_WAIT s, sinon il replonge), avertit
 *  (SNAKE_AIM s, ramassé, il clignote) et se jette sur lui en arc (SNAKE_LEAP s, SNAKE_ARC u de haut, jusqu'à
 *  SNAKE_LUNGE u) ; il replonge où il retombe et reste SNAKE_COOL s sous le sable, le moment de passer. Dépassé par le
 *  panda, il ne le suit plus qu'à la vitesse de la taupe. */
const SNAKE_SPEED = 300, SNAKE_POST = 290, SNAKE_REACH = 170, SNAKE_WAIT = 2, SNAKE_SHOW = 0.6, SNAKE_AIM = 0.5;
const SNAKE_LEAP = 0.55, SNAKE_ARC = 46, SNAKE_LUNGE = 150, SNAKE_COOL = 1.6;
const SNAKE_H = [74, 83, 119, 163, 138, 98];
/** Ennemis enfouis qui bondissent, et leurs images (planche B) : ramassé pour avertir, au départ du bond, en vol. */
const LEAPERS: Record<string, [number, number, number]> = { snake: [2, 3, 4], stoat: [4, 0, 3] };
/** Lueur des profondeurs : part du dessin hors de la vase sous le sol (son lumignon), pendant l'avertissement (ses yeux) ;
 *  vitesse à laquelle elle sort ou replonge (part par seconde) ; hauteur du dessin et ligne de ses pieds (px de la case). */
const ANGLER_LOW = 0.3, ANGLER_WARN = 0.55, ANGLER_RISE = 5, ANGLER_BODY = 150, ANGLER_FOOT = 184;
/**
 * Hérisson-bogues (EN41, chapitre 2 de la forêt) : assis, il regarde devant lui. Le panda à moins de HOG_SEE u devant, il
 * se met en boule (HOG_WARN s, avertissement), puis roule droit devant à HOG_SPEED jusqu'au bout de son chemin, où il se
 * relève (HOG_REST s). Il ne voit pas derrière lui : passé par-dessus, on ne l'a plus à ses trousses ; et au bout de son
 * chemin, il n'a plus la place de foncer.
 * HOG_GROUND et HOG_BALL : pieds et centre de la boule dans la case de sa planche (px), pour la faire tourner sur elle-même.
 */
const HOG_SEE = 210, HOG_WARN = 0.6, HOG_SPEED = 280, HOG_REST = 0.65, HOG_COOL = 0.85, HOG_GROUND = 174, HOG_BALL = 93;
/**
 * Corbeau-brindilles (EN42, chapitre 2 de la forêt) : perché sur sa souche (CROW_PERCH u du sol, au-dessus de la tête du
 * panda), il bat des ailes quand le panda passe sous lui (à moins de CROW_SEE u ; CROW_WARN s, avertissement), puis
 * pique là où il le voit à la fin de l'avertissement : il rase le sol à CROW_LOW u au milieu de son piqué (CROW_DIVE s),
 * remonte d'autant plus loin et revient à sa souche à CROW_BACK. Il ne blesse que pendant le piqué, et pique toujours
 * derrière un panda qui continue sa route : qui s'arrête ou revient sur ses pas est touché. (Réagir de loin ne va pas :
 * il piquait alors à la rencontre d'un panda qui court vers lui.) Dessiné plus petit que les
 * autres (CROW_SCALE) ; en vol, l'image est centrée sur le corps, CROW_BODY u au-dessus de son bas.
 */
const CROW_SEE = 36, CROW_WARN = 0.6, CROW_DIVE = 0.68, CROW_LOW = 3, CROW_BACK = 155, CROW_COOL = 1.1, CROW_SCALE = 0.44, CROW_BODY = 16;
/** Souche du corbeau (W01-02, image 4) : échelle, pied et dessus de la planche (px) ; le corbeau se pose sur le dessus. */
const STUMP_SCALE = 1, STUMP_FOOT = 126, STUMP_TOP = 20;
const CROW_PERCH = ((STUMP_FOOT - STUMP_TOP) * STUMP_SCALE) / RS;
/** Cerf-volant vivant : bas de sa queue dans la case (posé, il plane à hauteur de perchoir), hauteur de son corps en vol
 *  au-dessus de la ligne du perchoir (u), pour que la queue ne traîne pas au sol au bas du piqué, et échelle d'affichage
 *  (30 % plus grand que le corbeau, dont il garde les règles et la zone qui blesse). */
const KITE_FOOT = 224 / 230, KITE_BODY = 30, KITE_SCALE = CROW_SCALE * 1.3;
/** Le cerf-volant et la libellule ont leur case et leur échelle ; la mouette de corail a celles du corbeau. */
const isKiteLike = (sp?: string) => sp === 'kite' || sp === 'dragonfly';
/** Perchoir de la mouette de corail : le pilier de coquilles (`lg_arch`, image 4), dessus à la hauteur de la souche. */
const GULL_POST = 4, GULL_POST_SCALE = 0.42;
/**
 * Écureuil à ressort (EN45, chapitre 2 du village) : assis à son poste, il guette. Le panda à moins de SQ_SEE u sur son
 * plancher, il se ramasse sur son ressort (SQ_CROUCH s, avertissement) et bondit droit en l'air, SQ_BOUNDS fois de suite :
 * SQ_AIR s de vol jusqu'à SQ_HIGH u, SQ_LAND s posé entre deux bonds (où il se ramasse de nouveau, SQ_CROUCH2 s). Puis il
 * se rassoit SQ_PAUSE s. On passe dessous pendant qu'il est en l'air (plus de 46 u : la hauteur du panda, pendant les
 * trois quarts du vol), ou par-dessus pendant qu'il se repose.
 */
const SQ_SEE = 230, SQ_CROUCH = 0.55, SQ_CROUCH2 = 0.3, SQ_AIR = 0.8, SQ_HIGH = 140, SQ_LAND = 0.35, SQ_BOUNDS = 3, SQ_PAUSE = 1.4, SQ_FOOT = 184 / 190;
/** Poisson-globe (lagune) : repère du ventre posé sur le sable dans sa case. */
const PUFFER_FOOT = 290 / 310;
/**
 * Araignée de laiton (EN46, chapitre 2 du village) : elle pend à son fil, SP_HANG u au-dessus du plancher (le bas de son
 * corps : au-dessus de la tête du panda). Le panda sous elle (à moins de SP_SEE u), elle frémit (SP_WARN s), se laisse
 * tomber (SP_DROP u/s) jusqu'à SP_LOW u du plancher, y reste SP_HOLD s et remonte (SP_CLIMB u/s), puis attend SP_COOL s.
 * Un panda qui passe sans ralentir est loin quand elle arrive en bas ; qui s'arrête sous elle est touché.
 * SP_BODY : du haut du dôme (où le fil s'attache) au bas du corps (u).
 */
/**
 * Méduse de nuage et glaçon ailé : comme l'araignée, mais ils voient le panda de plus loin (FALL_SEE u), frémissent moins
 * longtemps (FALL_WARN s) et tombent plus vite (MEDUSA_DROP, ICICLE_DROP u/s ; la méduse reste la plus lente : « flotte
 * puis tombe »). L'araignée garde ses réglages.
 */
const MEDUSA_DROP = 340, ICICLE_DROP = 600, FALL_SEE = 64, FALL_WARN = 0.3;
const SP_HANG = 104, SP_SEE = 56, SP_WARN = 0.35, SP_DROP = 520, SP_LOW = 4, SP_HOLD = 0.6, SP_CLIMB = 115, SP_COOL = 0.9, SP_BODY = 40;
/**
 * Poupon-poulie (EN09, chapitre 1 du village) : pendu à sa poulie, il descend puis remonte en rythme, sans s'occuper du
 * panda. En haut PP_UP s, le bas de ses pieds à PP_HIGH u du plancher (au-dessus de la tête du panda) ; il frémit
 * PP_WARN s (avertissement), descend à PP_DROP u/s jusqu'à PP_LOW u, s'y balance PP_SWING s, puis remonte à PP_CLIMB
 * u/s. On passe dessous pendant qu'il est en haut, ou par-dessus quand il se balance en bas. PP_BODY : de la poulie au
 * bas de ses pieds (u).
 */
const PP_HIGH = 96, PP_LOW = 6, PP_UP = 1.35, PP_WARN = 0.5, PP_DROP = 320, PP_SWING = 1.3, PP_CLIMB = 170, PP_BODY = 65;
/** Scarabée de cuivre (EN10) : il file d'un bout à l'autre de sa patrouille à BT_SPEED, s'arrête BT_PAUSE s à chaque bout. */
const BT_SPEED = 96, BT_PAUSE = 0.75, BT_SCALE = 0.5;
/**
 * Oiseau de papier (EN11) : il fait la navette entre les deux bouts de son vol, à PB_FLY u du plancher (le bas de ses
 * pattes : accroupi, le panda passe dessous ; d'un saut, par-dessus). À chaque bout, il bat des ailes sur place PB_TURN s,
 * dont PB_WARN s d'avertissement avant de repartir. Apaisé, il se pose au sol, replié, puis remonte.
 */
const PB_FLY = 30, PB_SPEED = 150, PB_TURN = 0.85, PB_WARN = 0.5;
/**
 * Ballotin de vent (EN12) : assis à son poste, il guette. Le panda à moins de WB_SEE u sur son plancher, il se gonfle
 * (WB_INFLATE s, avertissement), souffle WB_BLOW s, puis se repose WB_REST s. Son souffle repousse le panda debout
 * (WB_PUSH u/s) jusqu'à WB_REACH u devant lui ; accroupi, on y résiste. On passe par-dessus quand il se repose.
 */
const WB_SEE = 280, WB_INFLATE = 0.7, WB_BLOW = 1.3, WB_REST = 1.1, WB_PUSH = 230, WB_REACH = 210, WB_HIGH = 80;
/**
 * Dalle basculante (P12) : une dalle de pierre sur un pivot de bronze. Le panda dessus, elle craque TILT_SHAKE s, puis
 * bascule du côté où il se tient (TILT_ANGLE degrés) et le laisse tomber ; elle se remet à plat TILT_BACK s plus tard.
 * L'image est dessinée penchée de TILT_DRAWN degrés. TILT_W : largeur de marche (u) ; TILT_PIVOT : du dessus de la
 * dalle à plat au centre du disque (u) ; TILT_FOOT : du disque au bas du pivot (u), d'où part son poteau ; TILT_SCALE :
 * échelle d'affichage.
 */
const TILT_SHAKE = 0.5, TILT_ANGLE = 32, TILT_BACK = 1.6, TILT_DRAWN = 12.2, TILT_W = 140, TILT_PIVOT = 26, TILT_SCALE = 1, TILT_FOOT = 27;
type Water = { def: EntityDef; body: Phaser.GameObjects.TileSprite; top: Phaser.GameObjects.TileSprite };
type Target = { x: number; y: number; label: string; chest?: Chest; lever?: Lever; locked?: boolean };

export class LevelScene extends Phaser.Scene {
  private levelId = 'w01-01';
  private info!: LevelInfo;
  /** Heure d'entrée depuis la carte (carte d'entrée affichée), ou null. */
  private entryAt: number | null = null;
  /** Vrai tant que la carte d'entrée est affichée : le niveau attend. */
  private holding = false;
  private entryToken: object | null = null;
  /** Part de la barre de chargement de chaque étape. */
  private entryShare = 1;
  private level!: LevelData;
  private world!: World;
  private player!: Player;
  private pandaSprite!: Phaser.GameObjects.Sprite;
  private lanternGlow!: Phaser.GameObjects.Image;
  /** Halo doré de la boule lancée assez vite pour briser la terre fissurée ; minuterie de ses étincelles. */
  private rollGlow!: Phaser.GameObjects.Image;
  private rollShine!: Phaser.GameObjects.Image;
  private rollSpark = 0;
  private glideFx!: Phaser.GameObjects.Sprite;
  private handIcon!: Phaser.GameObjects.Image;
  private debug!: Phaser.GameObjects.Graphics;
  private dust!: Phaser.GameObjects.Particles.ParticleEmitter;
  private sparks!: Phaser.GameObjects.Particles.ParticleEmitter;
  private confetti!: Phaser.GameObjects.Particles.ParticleEmitter;
  private parallax: { sprite: Phaser.GameObjects.TileSprite; factor: number }[] = [];
  /** Niveau bonus : fond de l'étage du bas (`ThemeArt.deep`) et hauteurs de la caméra où il commence et finit de paraître. */
  private deep: { sprite: Phaser.GameObjects.TileSprite; from: number; to: number } | null = null;
  private mist: Phaser.GameObjects.TileSprite | null = null;
  /** Lueur du couchant (crépuscule des dunes et de la lagune) : elle s'élargit avec l'écran, comme les plans du décor. */
  private duskGlow: Phaser.GameObjects.Image | null = null;

  private fireflies: Collectible[] = [];
  /** Lucioles attirées par le bocal : elles volent vers le panda. */
  private pulled = new Set<Collectible>();
  /** Air libre pour le bocal (`level/openAir.ts`), recalculé après chaque bloc cassé (`null` = à recalculer). */
  private openAir: Uint8Array | null = null;
  /** Explications de pouvoir en attente : chacune attend que la bande des messages soit libre (`powerHint`). */
  private hintQueue: PowerId[] = [];
  private powerItems: PowerItem[] = [];
  /** Pièce secrète du niveau (`SecretRoom.ts`), si son entrée est ouverte ; temps avant le prochain tintement du grelot. */
  private room: SecretRoom | null = null;
  private bellGap = 0;
  /** Boussole : aiguille autour du panda ; voile de la lanterne-lotus autour de lui. */
  private needle: Phaser.GameObjects.Graphics | null = null;
  private veil: Phaser.GameObjects.Graphics | null = null;
  private fragments: Collectible[] = [];
  private checkpoints: Checkpoint[] = [];
  private flowers: Flower[] = [];
  private enemies: Enemy[] = [];
  /** Mode Difficile (`difficulty.ts`), lu au départ du niveau : ennemis plus rapides, coups des gros ennemis doublés. */
  private hard = false;
  private foeSpeed = 1;
  private heavyHit = false;
  /** Difficile : utilisations restantes de chaque objet à pouvoir dans ce niveau, effets en cours, pouvoirs épuisés à dire. */
  private uses = new Map<PowerId, number>();
  private powerHeld = new Set<PowerId>();
  private usedUp: PowerId[] = [];
  private stepDist = 30;
  private stepCount = 0;
  private chain = 0;
  private chainTimer = 0;
  private blocks: Block[] = [];
  /** Herbe cachée sous les blocs fissurés et secrets, par case du bloc (rangée × colonnes + colonne). */
  private grassUnder = new Map<number, Phaser.GameObjects.TileSprite>();
  private chests: Chest[] = [];
  private movers: Mover[] = [];
  private spinners: Spinner[] = [];
  /** Leviers actionnés à distance par l'onde de la lanterne (lien des sentiers). */
  private linkUses = 0;
  private fragiles: Fragile[] = [];
  private gusts: Gust[] = [];
  private socles: Socle[] = [];
  private glooms: Gloom[] = [];
  /** Temps passé accroupi contre une rafale, porté par un courant d'aurore (pour ne plus l'expliquer). */
  private gustBraced = 0;
  /** Images passées à glisser sur la glace des cimes : au-delà d'une seconde et demie, la glace est expliquée. */
  private slipFrames = 0;
  private auroraRide = 0;
  private lumis: Lumi[] = [];
  private echoes: Echo[] = [];
  private prisms: Prism[] = [];
  private crushers: Crusher[] = [];
  private belts: Belt[] = [];
  /** Temps passé emporté par un tapis de laiton (s), pour la consigne. */
  private beltRide = 0;
  private relays: Relay[] = [];
  /** Cristaux-pilons passés sans dommage : à trois, la consigne est comprise. */
  private crushPassed = new Set<Crusher>();
  /** Ennemis déjà inscrits au carnet des rencontres (voir `markFoeSeen`). */
  private seenFoes = new Set<string>();
  /** Météo de décor du niveau (`LevelInfo.weather`). */
  private weather: Weather | null = null;
  /** Ennemis des grottes déjà passés sans dommage (voir `markFoeKnown`). */
  private foesPassed = new Set<Enemy>();
  private bridges: Bridge[] = [];
  /** Prismes réveillés : à trois, la consigne est comprise. */
  private prismWakes = 0;
  private slabs: Slab[] = [];
  private tilts: Tilt[] = [];
  /** Souffle des ballotins : délai avant le prochain trait de vent dessiné. */
  private gustFx = 0;
  private vines: Vine[] = [];
  private crates: Crate[] = [];
  private pushing = false;
  /** Stalactites tombées sans toucher le panda : à deux, la consigne est comprise. */
  private drops = 0;
  private winds: Wind[] = [];
  private seals: Seal[] = [];
  private levers: Lever[] = [];
  private doors: Door[] = [];
  private hints: Hint[] = [];
  /** Apprentissage du plané : le panda a déjà sauté dans ce niveau, et temps passé à planer. */
  private hasJumped = false;
  /** Entraînement : la main qui montre l'endroit de la consigne. */
  private tutoHand: Phaser.GameObjects.Image | null = null;
  private glideTime = 0;
  private animals: Animal[] = [];
  private waters: Water[] = [];
  private tides: Tide[] = [];
  /** Surfaces d'eau où flotte la bulle d'air (une par nappe d'eau), actives seulement pendant la bulle. */
  private floats: Platform[] = [];
  /** Bulle d'air : temps qui lui reste (s), temps passé à flotter sur l'eau, son dessin autour du panda. */
  private bubbleT = 0;
  /** Arbre-monde : la bulle de sève où monte le panda, derrière et devant lui (`stepSap`). */
  private sapBubble?: [Phaser.GameObjects.Sprite, Phaser.GameObjects.Sprite];
  private bubbleFloat = 0;
  private bubbleFx: Phaser.GameObjects.Sprite | null = null;
  private exit: { def: EntityDef; sprite: Phaser.GameObjects.Sprite; open: boolean; glow?: Phaser.GameObjects.Image; veil?: Phaser.GameObjects.Sprite } | null = null;
  private spikes: Spike[] = [];
  private art: ThemeArt = THEMES.forest;
  private fight: SylvandreFight | PrismalFight | BrindacierFight | NimbelisFight | RoyalCrabFight | RoncemereFight | PouponFight | MedusaQueenFight | SelunacreFight | GiantFrogFight | DunarocFight | ScarabFight | GivreluneFight | BraseoleFight | LumaelleFight | CoraleneFight | IbexFight | HermitCrabFight | null = null;
  /** Gardiens de passage : chacun garde une clairière fermée par un voile (`Warden`). */
  private wardens: Warden[] = [];
  /** Suites de gestes en attente, comptées par la simulation (`after`). */
  private timers: { t: number; run: () => void }[] = [];
  /** Teinte des décors lointains : celle du monde, ou celle de l'ambiance du chapitre. */
  private farTint = 0xffffff;
  private target: Target | null = null;

  private acc = 0;
  private prev = { x: 0, y: 0 };
  private camX = 0;
  private camY = 0;
  /** Rapprochement de la caméra sur les petits écrans tactiles, et partie du monde visible qui en découle (en unités). */
  private zoom = 1;
  /** Arène : rapprochement le plus fort (téléphone) et le plus faible (toute la largeur de l'illustration). */
  private arenaZoom: [number, number] = [1, 1];
  /** Largeur de l'écran de jeu, en unités : 960 en 16:9, davantage sur un téléphone allongé. */
  private screenW = VIEW_W;
  private viewObserver: ResizeObserver | null = null;
  private viewW = VIEW_W;
  private viewH = VIEW_H;
  private lookAhead = 0;
  private respawnPoint = { x: 0, y: 0 };
  private vigour = 3;
  /** Lotus restants (3 pétales chacun) ; le dernier perdu, le niveau recommence depuis le début. */
  private lotus = lotusPerLevel();
  /** Niveaux recommencés faute de lotus depuis la construction de la scène (le robot s'arrête alors). */
  lotusRestarts = 0;
  private collected = 0;
  private bonusTotal = 0;
  private hurts = 0;
  private elapsed = 0;
  private paused = false;
  private finished = false;
  private perfect = false;
  private pendingRespawn = 0;
  private offCommands: (() => void) | null = null;

  constructor() { super('level'); }

  init(data?: { id?: string; entry?: number }) {
    if (data?.id) this.levelId = data.id;
    this.info = levelInfo(this.levelId);
    // Première ouverture du niveau (depuis la carte ou « Niveau suivant ») : la carte d'entrée reste au moins ENTRY_MIN, le niveau en
    // attente derrière elle. « Recommencer » et le dernier lotus perdu relancent la scène avec les mêmes données :
    // on efface l'heure d'entrée pour qu'ils repartent tout de suite.
    this.entryAt = data?.entry ?? null;
    if (data) data.entry = undefined;
    this.holding = this.entryAt !== null;
    this.entryToken = null;
  }

  /** Images propres au niveau (gardien) : chargées à la première entrée seulement. */
  preload() {
    const manifest = this.registry.get('manifest') as Manifest;
    const base = import.meta.env.BASE_URL;
    let queued = 0;
    // Les lots du niveau, et les images isolées d'un autre lot (`extra` : le fond d'arène d'un autre gardien).
    const packs = this.info.packs ?? [], extra = this.info.extra ?? [];
    // La balise du monde (lot « cp », 0.87.0) : chargée avec n'importe quel niveau de son monde, arènes et passages compris.
    // Carte bonus : la balise du thème, dans le lot du niveau (0.95.0).
    const cp = checkpointKey(this.info.world, this.info.slot);
    const wanted = (key: string, pack?: string) => (!!pack && (packs as string[]).includes(pack)) || extra.includes(key) || key === cp;
    for (const [key, s] of Object.entries(manifest.sprites)) {
      if (!wanted(key, s.pack) || this.textures.exists(key)) continue;
      this.load.spritesheet(key, base + s.file, { frameWidth: s.frameWidth, frameHeight: s.frameHeight });
      queued++;
    }
    for (const [key, im] of Object.entries(manifest.images)) {
      if (!wanted(key, im.pack) || this.textures.exists(key)) continue;
      this.load.image(key, base + im.file);
      queued++;
    }
    // Étapes de l'écran de chargement, chacune sa part égale de la barre : images du lieu (premier passage sur cet
    // appareil), construction du niveau, puis sa musique (première ouverture du niveau seulement).
    const tx = entryTexts(this.levelId);
    const steps: string[] = [...(queued ? [tx.images] : []), tx.build, ...(this.holding ? [tx.music] : [])];
    this.entryShare = 1 / steps.length;
    if (queued || this.holding) hud.set({ packLoading: true, packProgress: 0, packFetch: queued > 0, entrySteps: steps });
    if (queued) this.load.on('progress', (v: number) => hud.set({ packProgress: v * this.entryShare }));
    // Entraînement : la main qui montre où agir (découpée de l'icône I08 « tactile »). Petite : pas d'écran d'attente.
    if (isTraining(this.levelId) && !this.textures.exists('tuto_hand')) this.load.image('tuto_hand', base + 'assets/shared/ui/tuto_hand.webp');
  }

  create() {
    ensureAnims(this);
    this.level = this.info.build();
    // Pièce secrète déjà visitée (objet pris) : l'entrée ne s'ouvre plus.
    if (this.level.room && powerFound(this.level.room.power)) this.level = closeRoom(this.level);
    this.world = new World(this.level);
    this.room = null; this.bellGap = 0;
    this.parallax = []; this.deep = null; this.duskGlow = null; this.fireflies = []; this.fragments = []; this.checkpoints = []; this.pulled.clear(); this.openAir = null; this.powerItems = []; this.hintQueue = [];
    this.hard = isHard() && !isTraining(this.levelId); this.foeSpeed = this.hard ? HARD_SPEED : 1; this.heavyHit = false;
    this.uses.clear(); this.powerHeld.clear(); this.usedUp = [];
    this.flowers = []; this.enemies = []; this.blocks = []; this.grassUnder.clear(); this.exit = null;
    this.gusts = []; this.socles = []; this.glooms = []; this.gustBraced = 0; this.slipFrames = 0; this.auroraRide = 0; this.chests = []; this.movers = []; this.spinners = []; this.linkUses = 0; this.fragiles = []; this.lumis = []; this.echoes = []; this.prisms = []; this.crushers = []; this.relays = []; this.crushPassed.clear(); this.foesPassed.clear(); this.bridges = []; this.prismWakes = 0; this.slabs = []; this.tilts = []; this.weather = null; this.seenFoes = new Set(getSave().seen); this.vines = []; this.crates = []; this.winds = []; this.sapBubble = undefined; this.seals = []; this.levers = []; this.doors = [];
    this.hasJumped = false; this.glideTime = 0;
    this.tutoHand = this.level.lessons ? this.add.image(0, 0, 'tuto_hand').setOrigin(0.17, 0.08).setScale(64 * RS / 210).setDepth(Z.top).setVisible(false) : null;
    this.belts = []; this.beltRide = 0;
    this.hints = []; this.animals = []; this.waters = []; this.tides = []; this.floats = []; this.bubbleT = 0; this.bubbleFloat = 0; this.bubbleFx = null; this.fight = null; this.wardens = []; this.target = null; this.mist = null;
    this.spikes = [];
    this.drops = 0;
    this.timers = [];
    this.art = THEMES[this.level.theme === 'arena' ? this.level.arena?.art ?? 'forest' : this.level.theme];
    this.farTint = (this.level.mood === 'dusk' ? this.art.dusk?.farTint : undefined) ?? this.art.farTint;
    this.acc = 0; this.vigour = 3; this.lotus = lotusPerLevel(this.info.world); this.collected = 0; this.bonusTotal = 0; this.hurts = 0; this.elapsed = 0;
    this.paused = false; this.finished = false; this.perfect = false; this.pendingRespawn = 0; this.lookAhead = 0;
    // La pause fige TOUTES les animations du jeu (gestionnaire commun à toutes les scènes). « Recommencer » ou « Carte »
    // depuis la pause, ou un niveau perdu pendant l'offre du mode assisté, ne passaient pas par la reprise : le niveau
    // suivant démarrait figé, le panda glissait sans faire un pas (0.56.1).
    this.anims.resumeAll();

    this.buildBackground();
    this.buildTerrain();
    this.buildEntities();
    // Plateforme reliée à un levier ou à des relais : elle attend qu'on la mette en marche.
    for (const m of this.movers) m.asleep = this.level.entities.some(e => (e.type === 'lever' || e.type === 'relay') && e.target === m.def.id);

    this.player = new Player(this.world);
    for (const w of this.wardens) w.player = this.player;
    this.player.glideCharges = this.info.glides ?? Infinity;
    this.player.vines = this.vines;
    this.player.winds = this.winds;
    this.player.pads = this.flowers.map(f => ({ x: f.def.x, y: f.def.y, w: f.w }));
    this.player.jams = this.level.entities.filter(e => e.type === 'jam').map(e => ({ x0: e.x - (e.w ?? TILE) / 2, x1: e.x + (e.w ?? TILE) / 2, y: e.y }));
    this.player.ices = this.level.entities.filter(e => e.type === 'ice').map(e => ({ x0: e.x - (e.w ?? TILE) / 2, x1: e.x + (e.w ?? TILE) / 2, y: e.y }));
    this.respawnPoint = { ...this.level.spawn };
    this.player.placeAt(this.level.spawn.x, this.level.spawn.y);
    this.prev = { x: this.player.x, y: this.player.y };
    syncPerks(this.player.perks, this.pw);
    this.player.shield = this.pw('lotus');
    if (this.level.room && !this.level.room.closed) this.room = new SecretRoom(this.roomHost(), this.level.room);

    this.lanternGlow = this.add.image(0, 0, 'glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(Z.glow).setAlpha(0);
    this.rollGlow = this.add.image(0, 0, 'glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(Z.glow).setTint(0xffc45a).setAlpha(0);
    // Par-dessus la boule : elle-même dorée.
    this.rollShine = this.add.image(0, 0, 'glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(Z.fx).setTint(0xffd27a).setAlpha(0);
    // Voile de la lanterne-lotus : une bulle rose pâle autour du panda, tant qu'il est prêt (dessinée une fois, autour
    // de son centre ; la scène la déplace).
    this.veil = this.add.graphics().setDepth(Z.fx).setAlpha(0);
    this.veil.fillStyle(0xff9fd2, 0.16).fillCircle(0, 0, VEIL_R * RS);
    this.veil.lineStyle(2.5 * RS, 0xffc6e8, 0.85).strokeCircle(0, 0, VEIL_R * RS);
    this.veil.lineStyle(1.5 * RS, 0xffffff, 0.5).beginPath().arc(0, 0, (VEIL_R - 6) * RS, -2.6, -1.7).strokePath();
    this.needle = this.add.graphics().setDepth(Z.fx).setVisible(false);
    this.glideFx = this.add.sprite(0, 0, 'fx_glide', 0).setScale(0.6).setDepth(Z.glow).setVisible(false);
    this.glideFx.play('fx_glide');
    this.pandaSprite = this.add.sprite(0, 0, 'panda_idle', 0).setOrigin(0.5, PANDA_ORIGIN_Y).setScale(PANDA_SCALE).setDepth(Z.panda);
    this.pandaSprite.play('panda_idle');
    // Main au-dessus d'un objet à portée : « interagir ».
    this.handIcon = this.add.image(0, 0, 'ui_pad', 5).setScale(0.36).setDepth(Z.top).setVisible(false);
    this.dust = this.add.particles(0, 0, 'dust', {
      lifespan: 380, speed: { min: 20, max: 90 }, angle: { min: 200, max: 340 }, gravityY: 120,
      scale: { start: 0.9, end: 0.2 }, alpha: { start: 0.7, end: 0 }, emitting: false,
    }).setDepth(Z.fx);
    this.sparks = this.add.particles(0, 0, 'glow', {
      lifespan: 520, speed: { min: 60, max: 220 }, scale: { start: 0.16, end: 0 }, alpha: { start: 1, end: 0 },
      blendMode: Phaser.BlendModes.ADD, emitting: false,
    }).setDepth(Z.top);
    // Confettis de victoire : feuilles et pétales (guide § 2 : ni étoiles ni pièces).
    this.confetti = this.add.particles(0, 0, 'fx_confetti', {
      frame: [0, 1, 2, 3, 4, 5], lifespan: 1900, speed: { min: 160, max: 520 }, angle: { min: 215, max: 325 }, gravityY: 620,
      rotate: { start: 0, end: 540 }, scale: { start: 0.75, end: 0.45 }, alpha: { start: 1, end: 0 }, emitting: false,
    }).setDepth(Z.top);
    this.debug = this.add.graphics().setDepth(Z.debug);

    if (this.level.boss) {
      const kind = this.level.boss.kind ?? 'sylvandre';
      const name = kind === 'prismal' ? 'Prismal' : kind === 'brindacier' ? 'Brindacier' : kind === 'nimbelis' ? 'Nimbélis' : kind === 'royalcrab' ? 'Crabe-géode royal' : kind === 'roncemere' ? 'Roncemère' : kind === 'poupon' ? 'Grand Poupon-poulie' : kind === 'medusaqueen' ? 'Grande méduse de nuage' : kind === 'selunacre' ? 'Sélunacre' : kind === 'giantfrog' ? 'Grenouille de nacre géante' : kind === 'dunaroc' ? 'Dunaroc' : kind === 'scarab' ? 'Scarabée roule-dune' : kind === 'givrelune' ? 'Givrelune' : kind === 'coralene' ? 'Corallène' : kind === 'ibex' ? 'Bouquetin de glace' : kind === 'hermitcrab' ? 'Crabe-ermite géant' : kind === 'braseole' ? 'Braséole' : kind === 'golem' ? 'Golem de lave froide' : kind === 'lumaelle' ? 'Lumaëlle' : kind === 'woodecho' ? 'Écho des bois' : 'Sylvandre';
      const halves = new Set<unknown>();
      const host = {
        fx: (key: string, x: number, y: number, scale?: number) => { this.fx(key, x, y, scale); },
        sparks: (x: number, y: number, n: number) => this.sparks.explode(n, x * RS, y * RS),
        puff: (x: number, y: number, n: number) => this.puff(x, y, n),
        // Difficile : deux apaisements pour chacun ; la jauge compte les demis.
        onProgress: (lit: number, total: number) => hud.set({ boss: { name, lit: this.hard ? lit * HARD_SOOTHE : lit, total: this.hard ? total * HARD_SOOTHE : total } }),
        onAppeased: () => this.win(),
        halfSoothe: (key: unknown) => { if (!this.hard || halves.has(key)) return false; halves.add(key); return true; },
      };
      this.fight = kind === 'royalcrab' ? new RoyalCrabFight(this, this.level, this.player, host)
        : kind === 'roncemere' ? new RoncemereFight(this, this.level, this.player, host)
        : kind === 'poupon' ? new PouponFight(this, this.level, this.player, host)
        : kind === 'medusaqueen' ? new MedusaQueenFight(this, this.level, this.player, host)
        : kind === 'prismal' ? new PrismalFight(this, this.level, this.player, host)
        : kind === 'brindacier' ? new BrindacierFight(this, this.level, this.player, host)
        : kind === 'nimbelis' ? new NimbelisFight(this, this.level, this.player, host)
        : kind === 'selunacre' ? new SelunacreFight(this, this.level, this.player, host)
        : kind === 'giantfrog' ? new GiantFrogFight(this, this.level, this.player, host)
        : kind === 'dunaroc' ? new DunarocFight(this, this.level, this.player, host)
        : kind === 'scarab' ? new ScarabFight(this, this.level, this.player, host)
        : kind === 'givrelune' ? new GivreluneFight(this, this.level, this.player, host)
        : kind === 'coralene' ? new CoraleneFight(this, this.level, this.player, host)
        : kind === 'ibex' ? new IbexFight(this, this.level, this.player, host)
        : kind === 'hermitcrab' ? new HermitCrabFight(this, this.level, this.player, host)
        : kind === 'golem' ? new HermitCrabFight(this, this.level, this.player, host, GOLEM)
        : kind === 'braseole' ? new BraseoleFight(this, this.level, this.player, host)
        : kind === 'lumaelle' ? new LumaelleFight(this, this.level, this.player, host)
        : kind === 'woodecho' ? new IbexFight(this, this.level, this.player, host, WOOD_ECHO)
        : new SylvandreFight(this, this.level, this.player, host);
    } else hud.set({ boss: null });

    this.applyView();
    // Après la caméra : la météo se répartit dans ce qu'elle montre.
    if (this.info.weather) this.weather = new Weather(this, WEATHER[this.info.weather], Z.decor + 0.3, Z.front + 0.5, RS);
    // La place offerte change sans que la fenêtre change (la scène s'élargit en entrant dans un niveau) : on l'observe.
    this.viewObserver?.disconnect();
    this.viewObserver = new ResizeObserver(() => this.applyView());
    if (this.scale.parent instanceof HTMLElement) this.viewObserver.observe(this.scale.parent);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.viewObserver?.disconnect(); this.viewObserver = null; });
    this.camX = this.camClamp(this.player.centerX - this.viewW / 2);
    this.camY = this.world.height - this.viewH;

    input.clearPresses();
    let notice = outOfLotus ? 'Plus de lotus : le niveau recommence depuis le début' : null;
    outOfLotus = false;
    // Coup de pouce accordé pour un autre niveau : on revient au mode normal.
    if (tempAssistLevel() !== null && tempAssistLevel() !== this.levelId && endTempAssist()) {
      notice = 'Le mode assisté est repassé en normal (Réglages → Jeu → Difficulté pour le garder)';
    }
    // L'arène du gardien reste en 16:9 sur ordinateur (son illustration floutée dans les marges) ; sur téléphone, la scène
    // prend le format de l'écran (0.99.5) et `applyView` élargit la vue tant qu'elle reste dans l'illustration. Prévu en
    // 0.80.0, cela n'avait jamais pris effet : l'interface gardait la scène en 16:9, la caméra ne voyait donc pas plus large.
    hud.set({
      screen: 'game', levelId: this.levelId, levelName: this.level.name, packLoading: this.holding, packProgress: this.holding ? 1 - this.entryShare : 1, packFetch: false, wide: this.level.theme !== 'arena' || window.matchMedia('(pointer: coarse)').matches,
      vigour: 3, ...this.lotusHud(), notice, fireflies: 0, firefliesTotal: this.fireflies.reduce((n, f) => n + f.value, 0) + this.bonusTotal,
      fragments: [false, false, false], lanternReady: 1, prompt: null, paused: false, results: null,
    });
    if (this.holding) {
      // Dernière étape : la musique du niveau arrive (gardée ensuite sur l'appareil). L'écran reste jusqu'à ce que sa
      // barre, qui ne va pas plus vite que ENTRY_MIN, ait affiché « Tout est prêt » ; puis le niveau part. Une scène
      // arrêtée ou relancée entre-temps l'ignore.
      const token = {};
      this.entryToken = token;
      const live = () => this.entryToken === token && this.sys.isActive();
      void (async () => {
        try { await (await fetch(levelMusicUrl(this.levelId))).blob(); } catch { /* hors ligne : la musique viendra plus tard */ }
        if (!live()) return;
        hud.set({ packProgress: 1 });
        await new Promise(r => window.setTimeout(r, Math.max(0, ENTRY_MIN + 600 - (performance.now() - (this.entryAt ?? 0)))));
        // En développement seulement : le contrôle des écrans (scripts/check-screens.mjs) garde la carte d'entrée affichée
        // le temps de la vérifier (`window.__holdEntry`), quelle que soit la lenteur de la machine.
        while (import.meta.env.DEV && (window as { __holdEntry?: boolean }).__holdEntry && live()) await new Promise(r => window.setTimeout(r, 50));
        if (!live()) return;
        this.holding = false;
        hud.set({ packLoading: false, entryAt: 0 });
      })();
    }

    this.offCommands?.();
    this.offCommands = commands.on(c => {
      if (c === 'restart') this.scene.restart();
      else if (c === 'pause') { if (!this.finished) this.setPaused(true); }
      else if (c === 'resume') this.setPaused(false);
      else if (c === 'respawn') this.respawn(false);
      else if (c === 'assist-yes') {
        acceptAssist(this.levelId);
        hud.set({ assistOffer: false, ...this.lotusHud(), notice: 'Mode assisté pour ce niveau : il repassera en normal une fois le niveau fini' });
        this.setPaused(false);
      } else if (c === 'assist-no') {
        declineAssist(this.levelId);
        hud.set({ assistOffer: false });
        this.setPaused(false);
      }
    });
    // Le joueur bloque sur ce niveau (lotus perdus d'une partie à l'autre) : on propose le coup de pouce dès le départ.
    if (!isTraining(this.levelId) && shouldOfferAssist(this.levelId)) this.offerAssist();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.offCommands?.(); this.offCommands = null; });
    this.game.events.on(Phaser.Core.Events.BLUR, this.onBlur, this);
    // Niveau ouvert sur un écran trop petit : il attend en pause derrière le panneau (ui/RotateHint.tsx).
    if (readScreenProblem()) this.setPaused(true);
    // Accès pour les essais en développement (téléportation, inspection).
    if (import.meta.env.DEV) (window as unknown as { __level: LevelScene }).__level = this;
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.game.events.off(Phaser.Core.Events.BLUR, this.onBlur, this));
  }

  private onBlur() { if (!this.finished) this.setPaused(true); }

  private setPaused(p: boolean) {
    this.paused = p;
    hud.set({ paused: p });
    if (p) this.anims.pauseAll();
    else {
      this.anims.resumeAll(); input.clearPresses();
      // La lanterne-étoile éteinte dans l'inventaire pendant la pause : son lotus s'en va (jamais le dernier).
      this.lotus = Math.max(1, Math.min(this.lotus, lotusPerLevel(this.info.world))); hud.set(this.lotusHud());
    }
  }

  // ───────────────────────── Construction ─────────────────────────

  private buildBackground() {
    const art = this.art;
    // Crépuscule : le décor de jour, assombri et refroidi, et des poussières de cristal qui flottent devant lui.
    const dusk = this.level.mood === 'dusk' ? art.dusk : undefined;
    if (dusk) this.addMotes(dusk.motes);
    if (this.level.theme === 'arena') {
      // Arène : une seule illustration ; le pré de Sylvandre sert de sol, les autres arènes dessinent le leur. Elle est
      // posée dans le monde (calée sur son bas), pour que la caméra rapprochée des téléphones s'y déplace.
      const bg = this.add.image(0, (this.world.height - VIEW_H) * RS, this.level.arena?.bg ?? 'bg_arena').setOrigin(0).setDisplaySize(VIEW_W * RS, VIEW_H * RS).setDepth(-100);
      if (dusk) bg.setTint(dusk.arena);
      return;
    }
    art.layers.forEach(([key, factor, tint], i) => {
      const sprite = this.add.tileSprite(0, 0, VIEW_W * RS, VIEW_H * RS, key).setOrigin(0).setScrollFactor(0).setDepth(-100 + i).setTint(dusk?.layers[i] ?? tint);
      this.parallax.push({ sprite, factor });
    });
    const floors = this.level.floors;
    if (art.deep && floors && floors.length >= 3) {
      // Fond de l'étage du bas : caché tant que la caméra suit l'étage du milieu, entier quand elle suit celui du bas
      // (le panda est aux deux tiers de l'écran, comme le veut la caméra).
      const sprite = this.add.tileSprite(0, 0, VIEW_W * RS, VIEW_H * RS, art.deep).setOrigin(0).setScrollFactor(0)
        .setDepth(-100 + art.layers.length).setAlpha(0);
      this.parallax.push({ sprite, factor: 0.3 });
      this.deep = { sprite, from: floors[1] - this.viewH * 0.68, to: floors[2] - this.viewH * 0.68 };
    }
    if (dusk?.glow !== undefined) {
      // Lueur du couchant : nulle en haut du ciel, la plus forte vers l'horizon (aux deux tiers de l'écran), derrière les
      // plans du décor (entre le ciel et le premier plan).
      if (!this.textures.exists('dusk_glow')) {
        const t = this.textures.createCanvas('dusk_glow', 4, 128)!;
        const g = t.context.createLinearGradient(0, 0, 0, 128);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.62, 'rgba(255,255,255,0.55)');
        g.addColorStop(1, 'rgba(255,255,255,0.2)');
        t.context.fillStyle = g;
        t.context.fillRect(0, 0, 4, 128);
        t.refresh();
      }
      this.duskGlow = this.add.image(0, 0, 'dusk_glow').setOrigin(0).setScrollFactor(0).setDisplaySize(this.screenW * RS, VIEW_H * RS)
        .setDepth(-99.7).setBlendMode(Phaser.BlendModes.ADD).setTint(dusk.glow);
    }
    if (art.moon) {
      this.add.image(art.moon.x, art.moon.y, art.moon.key).setScrollFactor(0).setDepth(-99.5).setBlendMode(Phaser.BlendModes.ADD);
    }
    // Brume au fond des vides : elle suit le bas du niveau, pas l'écran.
    this.mist = this.add.tileSprite(0, this.world.height * RS - 150, VIEW_W * RS, 150, art.mistKey ?? 'mist')
      .setOrigin(0).setScrollFactor(0, 1).setDepth(Z.mist).setAlpha(0.55).setTint(dusk?.mist ?? art.mist);
    // Tunnels et grottes : un fond sombre derrière le terrain.
    // Le fond d'un passage est la même terre que les murs, dans l'ombre : on lit un creux, pas un bandeau noir.
    if (!this.textures.exists('shade_top')) {
      const e = this.textures.createCanvas('shade_top', 4, 64)!;
      const g = e.context.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, 'rgba(10,6,12,0.7)');
      g.addColorStop(1, 'rgba(10,6,12,0)');
      e.context.fillStyle = g;
      e.context.fillRect(0, 0, 4, 64);
      e.refresh();
    }
    for (const s of this.level.shades) {
      const x = s.x * RS, y = s.y * RS, w = s.w * RS, h = s.h * RS;
      this.add.tileSprite(x, y, w, h, art.fill).setOrigin(0).setTilePosition(x, y).setTint(art.shade).setDepth(Z.shade);
      this.add.image(x, y, 'shade_top').setOrigin(0).setDisplaySize(w, Math.min(h, 72)).setDepth(Z.shade + 0.1);
    }
  }

  /**
   * Poussières de cristal du crépuscule : de petites lueurs qui montent lentement devant le fond, derrière le terrain.
   * Elles sont fixées à l'écran (sur toute la largeur d'un téléphone allongé) : un simple habillage, sans collision.
   */
  private addMotes(tints: number[]) {
    const w = VIEW_H * RS * MAX_ASPECT, h = VIEW_H * RS;
    for (let i = 0; i < 22; i++) {
      // Tirage fixe (nombre d'or) : les mêmes poussières à chaque partie.
      const fx = (i * 0.618034) % 1, fy = (i * 0.381966 + 0.13) % 1;
      const mote = this.add.image(fx * w, fy * h, 'glow').setScrollFactor(0).setBlendMode(Phaser.BlendModes.ADD)
        .setTint(tints[i % tints.length]).setScale(0.05 + (i % 4) * 0.018).setAlpha(0).setDepth(-90);
      const dur = 5200 + (i % 5) * 900;
      this.tweens.addCounter({
        from: 0, to: 1, duration: dur, delay: (i / 22) * dur, repeat: -1,
        onUpdate: tw => {
          const t = tw.getValue() ?? 0;
          mote.setPosition(fx * w + Math.sin(t * 6.28 + i) * 26, fy * h - t * 150);
          mote.setAlpha(0.5 * Math.min(1, t / 0.2, (1 - t) / 0.3));
        },
      });
    }
  }

  private buildTerrain() {
    const { cols, rows } = this.world;
    const art = this.art;
    const arena = this.level.theme === 'arena';
    // Pièce secrète : la cloison et la pièce, à droite du niveau, ont leur propre dessin (`SecretRoom.ts`).
    // Son passage est dessiné en terre pleine : son ombre se pose par-dessus tant qu'il est ouvert. Le sol invisible du fond,
    // sous le plancher du village, ne se dessine pas.
    const cut = this.level.room?.cut ?? cols, hole = this.level.room?.closed ? null : this.level.room ?? null;
    const earth = (c: number, r: number) => {
      if (hole && c === hole.col) {
        if (r === hole.row || r === hole.row + 1) return true;
        if (r === hole.row + 2 && hole.under[1] !== SOLID) return false;
      }
      return this.world.code(c, r) === SOLID;
    };
    const isGround = (c: number, r: number) => (!arena || !!this.level.arena?.ground) && c >= 0 && c < cut && r >= 0 && r < rows && earth(c, r);
    /** Case du passage de l'entrée (le bloc et la case dessous) : vide dans la grille, mais dessinée en terre. Ni flanc ni
     *  finition du dessous ne s'y posent (0.83.2 : deux traits sombres le long du passage fermé). */
    const passage = (c: number, r: number) => !!hole && c === hole.col && (r === hole.row || r === hole.row + 1);

    // Terre : rectangles les plus grands possibles, texture alignée sur le monde pour ne pas voir de coupure.
    const done = new Uint8Array(cols * rows);
    // Coins du dessus sous un embout (`capInset`) : le haut de la tuile est retiré sur la largeur du retrait, l'embout
    // arrondi dessine seul le coin du sol (sinon le coin carré de la terre dépasse de son contour).
    const [insetL, insetR] = typeof art.capInset === 'number' ? [art.capInset, art.capInset] : art.capInset ?? [0, 0];
    /** Retrait du flanc d'une case de terre (`bodyInset`), à gauche et à droite, là où elle touche le vide. */
    const sideInset = (c: number, r: number): [number, number] => {
      if (!art.bodyInset) return [0, 0];
      const air = (k: number) => !passage(k, r) && (this.world.code(k, r) === EMPTY || this.world.code(k, r) === DOOR);
      return [air(c - 1) ? art.bodyInset[0] : 0, air(c + 1) ? art.bodyInset[1] : 0];
    };
    // Bloc d'une tuile d'épaisseur d'un kit dont la bande tient toute la tuile (`bandWhole`) : ni remplissage ni flanc.
    const thin = (c: number, r: number) => !!art.bandWhole && isGround(c, r) && !isGround(c, r + 1) && !passage(c, r)
      && r > 0 && (this.world.code(c, r - 1) === EMPTY || this.world.code(c, r - 1) === DOOR);
    if (art.bandWhole) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (thin(c, r)) done[r * cols + c] = 1;
    if (art.capInset) {
      const cut = art.capInsetH ?? 40, T = TILE * RS;
      const open = (c: number, r: number) => r >= 0 && (this.world.code(c, r) === EMPTY || this.world.code(c, r) === DOOR);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        if (!isGround(c, r) || !open(c, r - 1) || done[r * cols + c]) continue;
        const inL = art.capL && !this.world.solid(c - 1, r) ? insetL : 0, inR = art.capR && !this.world.solid(c + 1, r) ? insetR : 0;
        if (!inL && !inR) continue;
        done[r * cols + c] = 1;
        const x = c * T, y = r * T;
        if (art.capOne && inL && inR) {
          this.add.tileSprite(x, y + art.capOne.cut, T, T - art.capOne.cut, art.fill).setOrigin(0).setTilePosition(x, y + art.capOne.cut).setDepth(0);
          continue;
        }
        if (T - inL - inR > 0) this.add.tileSprite(x + inL, y, T - inL - inR, cut, art.fill).setOrigin(0).setTilePosition(x + inL, y).setDepth(0);
        const [bl, br] = sideInset(c, r);
        this.add.tileSprite(x + bl, y + cut, T - bl - br, T - cut, art.fill).setOrigin(0).setTilePosition(x + bl, y + cut).setDepth(0);
      }
    }
    // Flancs rentrés (`bodyInset`) : chaque case du bord du bloc a sa propre tuile, plus étroite du côté ouvert.
    if (art.bodyInset) {
      const T = TILE * RS;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        if (!isGround(c, r) || done[r * cols + c]) continue;
        const [bl, br] = sideInset(c, r);
        if (!bl && !br) continue;
        done[r * cols + c] = 1;
        this.add.tileSprite(c * T + bl, r * T, T - bl - br, T, art.fill).setOrigin(0).setTilePosition(c * T + bl, r * T).setDepth(0);
      }
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (!isGround(c, r) || done[r * cols + c]) continue;
      let w = 1;
      while (isGround(c + w, r) && !done[r * cols + c + w]) w++;
      let h = 1;
      outer: while (r + h < rows) {
        for (let i = 0; i < w; i++) if (!isGround(c + i, r + h) || done[(r + h) * cols + c + i]) break outer;
        h++;
      }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) done[(r + j) * cols + c + i] = 1;
      this.add.tileSprite(c * TILE * RS, r * TILE * RS, w * TILE * RS, h * TILE * RS, art.fill)
        .setOrigin(0).setTilePosition(c * TILE * RS, r * TILE * RS).setDepth(0);
    }

    // Flancs : chaque paroi verticale à l'air libre reçoit un contour sombre et une ombre douce,
    // comme le bord du bloc de terre de la planche TL01, pour que le bloc ne finisse pas en coupe nette.
    const edgeKey = 'wall_edge_' + art.edge;
    if (art.edge && !this.textures.exists(edgeKey)) {
      const e = this.textures.createCanvas(edgeKey, 28, 4)!;
      const g = e.context.createLinearGradient(0, 0, 28, 0);
      g.addColorStop(0, `rgba(${art.edge},0.95)`);
      g.addColorStop(0.14, `rgba(${art.edge},0.85)`);
      g.addColorStop(0.2, `rgba(${art.edge},0.42)`);
      g.addColorStop(1, `rgba(${art.edge},0)`);
      e.context.fillStyle = g;
      e.context.fillRect(0, 0, 28, 4);
      e.refresh();
    }
    // Dessous : un bloc suspendu ne finit pas en coupe nette, il repose sur sa finition (poutre, roche).
    if (art.under) {
      const [key, uh, inside] = art.under;
      for (let r = 0; r < rows - 1; r++) {
        let c = 0;
        while (c < cols) {
          if (!(isGround(c, r) && this.world.code(c, r + 1) === EMPTY && !passage(c, r + 1))) { c++; continue; }
          const c0 = c;
          while (c < cols && isGround(c, r) && this.world.code(c, r + 1) === EMPTY && !passage(c, r + 1)) c++;
          const x0 = c0 * TILE * RS;
          this.add.tileSprite(x0, (r + 1) * TILE * RS - inside, c * TILE * RS - x0, uh, key).setOrigin(0).setTilePosition(x0, 0).setDepth(0.7);
        }
      }
    }
    const open = (c: number, r: number) => c >= 0 && c < cols && !passage(c, r) && (this.world.code(c, r) === EMPTY || this.world.code(c, r) === DOOR);
    for (const side of [-1, 1]) for (let c = 0; c < cols; c++) {
      let r = 0;
      while (r < rows) {
        if (!(isGround(c, r) && open(c + side, r) && !thin(c, r))) { r++; continue; }
        const r0 = r;
        while (r < rows && isGround(c, r) && open(c + side, r) && !thin(c, r)) r++;
        // Flanc rentré (`bodyInset`) : le rebord suit le bord du remplissage.
        const x = (side < 0 ? c : c + 1) * TILE * RS - side * (art.bodyInset?.[side < 0 ? 0 : 1] ?? 0);
        if (art.side) {
          // Rebord de pierres, raccordé d'un bloc à l'autre (le motif suit la hauteur dans le niveau, pas la paroi).
          // Sous un embout (`capInset`), il commence sous le coin retiré de la terre.
          const key = art.side[side < 0 ? 0 : 1], w = this.textures.get(key).getSourceImage().width;
          const one = art.capOne && !this.world.solid(c - 1, r0) && !this.world.solid(c + 1, r0);
          const top = r0 * TILE * RS + (art.capInset && open(c, r0 - 1) ? one ? art.capOne!.cut : art.capInsetH ?? 40 : 0);
          this.add.tileSprite(x, top, w, r * TILE * RS - top, key).setOrigin(side < 0 ? 0 : 1, 0)
            .setTilePosition(0, top).setDepth(0.6);
        } else if (art.edge) {
          this.add.image(x, r0 * TILE * RS, edgeKey).setOrigin(side < 0 ? 0 : 1, 0).setFlipX(side > 0)
            .setDisplaySize(28, (r - r0) * TILE * RS).setDepth(0.6);
        }
      }
    }

    // Herbe : une bande par surface continue, avec une extrémité feuillue à chaque bord libre.
    // Une porte ne compte pas comme un mur : l'herbe continue sous elle.
    // Sous un bloc fissuré ou secret, l'herbe est posée mais cachée : elle apparaît quand le bloc disparaît.
    const free = (c: number, r: number) => r >= 0 && (this.world.code(c, r) === EMPTY || this.world.code(c, r) === DOOR);
    const covered = (c: number, r: number) => r >= 0 && (this.world.code(c, r) === BREAKABLE || this.world.code(c, r) === SECRET);
    const GRASS_LIFT = art.lift; // la bande dépasse un peu au-dessus de la ligne de marche
    // L'entrée d'une pièce secrète coupe la bande : sa plaque, puis son bloc ouvert, en tiennent la place (`SecretRoom`).
    // Le fond de son passage (deux cases sous l'entrée) n'a pas d'herbe : le passage est dessiné en terre (0.83.2 : une
    // bande d'herbe y paraissait à l'envers au milieu de la terre).
    const band = (c: number, r: number) => isGround(c, r) && free(c, r - 1) && !(hole && c === hole.col && (r === hole.row || r === hole.row + 2));
    for (let r = 0; r < rows; r++) {
      let c = 0;
      while (c < cols) {
        if (!band(c, r)) { c++; continue; }
        const c0 = c;
        while (c < cols && band(c, r)) c++;
        const x0 = c0 * TILE * RS, x1 = c * TILE * RS, y = (r * TILE - GRASS_LIFT) * RS;
        const inL = art.capL && !this.world.solid(c0 - 1, r) ? insetL : 0;
        const inR = art.capR && !this.world.solid(c, r) ? insetR : 0;
        if (!art.topDeep) {
          if (x1 - x0 - inL - inR > 0) this.add.tileSprite(x0 + inL, y, x1 - x0 - inL - inR, art.topH, art.top).setOrigin(0).setTilePosition(x0 + inL, 0).setDepth(1);
        } else {
          // Bande au bas fondu là où le bloc continue dessous, entière sur un bloc d'une tuile d'épaisseur : un morceau par
          // suite de colonnes de même épaisseur, le motif aligné sur le monde d'un morceau à l'autre.
          for (let a = c0; a < c;) {
            const deep = isGround(a, r + 1);
            let b = a + 1;
            while (b < c && isGround(b, r + 1) === deep) b++;
            const xa = a * TILE * RS + (a === c0 ? inL : 0), xb = b * TILE * RS - (b === c ? inR : 0);
            if (xb - xa > 0) this.add.tileSprite(xa, y, xb - xa, art.topH, deep ? art.topDeep : art.top).setOrigin(0).setTilePosition(xa, 0).setDepth(1);
            a = b;
          }
        }
        // Bloc d'une tuile d'épaisseur sous ce bord : l'extrémité est tassée à sa hauteur.
        const squash = (col: number, dy = 0) => art.capDirt && !isGround(col, r + 1) ? ((TILE + GRASS_LIFT) * RS - 2 - dy) / art.capDirt : 1;
        if (art.capOne && inL && inR && c - c0 === 1) {
          // Bloc d'une tuile de large : sa tête, à la largeur de la tuile.
          const one = art.capOne, k = TILE * RS / one.w;
          this.add.image(x0 - one.x * k, r * TILE * RS - one.lift - one.top * k, one.sheet, one.frame).setOrigin(0).setScale(k).setDepth(2);
          continue;
        }
        if (art.capL && !this.world.solid(c0 - 1, r)) {
          this.add.image(x0 + art.capL[1], y + (art.capL[2] ?? 0), art.capLDeep && isGround(c0, r + 1) ? art.capLDeep : art.capL[0]).setOrigin(0).setScale(1, squash(c0, art.capL[2])).setDepth(2);
          if (art.capStand) this.world.platforms.push({ x: c0 * TILE - art.capStand, y: r * TILE, w: art.capStand, style: 'none' });
        }
        if (art.capR && !this.world.solid(c, r)) {
          this.add.image(x1 + art.capR[1], y + (art.capR[2] ?? 0), art.capRDeep && isGround(c - 1, r + 1) ? art.capRDeep : art.capR[0]).setOrigin(0).setScale(1, squash(c - 1, art.capR[2])).setDepth(2);
          if (art.capStand) this.world.platforms.push({ x: c * TILE, y: r * TILE, w: art.capStand, style: 'none' });
        }
      }
      for (let k = 0; k < cols; k++) {
        if (!(isGround(k, r) && covered(k, r - 1))) continue;
        const x0 = k * TILE * RS;
        const grass = this.add.tileSprite(x0, (r * TILE - GRASS_LIFT) * RS, TILE * RS, art.topH, art.top).setOrigin(0).setTilePosition(x0, 0).setDepth(1).setVisible(!!art.keepTop);
        this.grassUnder.set((r - 1) * cols + k, grass);
      }
    }

    // Plateformes fines traversables.
    for (const p of this.level.platforms) {
      if (p.style === 'none') continue;
      const x = p.x * RS, y = (p.y - 5) * RS, w = p.w * RS;
      this.add.tileSprite(x, y, w, art.plank.h ?? 54, art.plank.mid).setOrigin(0).setDepth(3);
      const { l, r: right } = art.plank;
      if (l) this.add.image(x + l[1], y + l[2], l[0]).setOrigin(0).setDepth(4);
      if (right) this.add.image(x + w + right[1], y + right[2], right[0]).setOrigin(0).setDepth(4);
    }

    // Blocs fissurés (cassables en roulade) et blocs du passage secret (lanterne).
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const code = this.world.code(c, r);
      if (code !== BREAKABLE && code !== SECRET) continue;
      // Passage secret : un bloc du monde aux veines qui luisent, que la lanterne effrite.
      if (code === SECRET) {
        const sprite = this.add.image((c + 0.5) * TILE * RS, (r + 0.5) * TILE * RS - 4, art.secret, 1).setScale((TILE * RS) / 192).setDepth(Z.block);
        // Entrée d'une pièce secrète : sa plaque en tient lieu (`SecretRoom`) ; le bloc, caché, garde ses débris.
        if (this.level.room && !this.level.room.closed && c === this.level.room.col && r === this.level.room.row) sprite.setVisible(false);
        this.blocks.push({ col: c, row: r, sprite });
        continue;
      }
      // Bloc qui barre un passage (vide à gauche ou à droite) : le mur coiffé de feuilles (sa terre remplit la tuile, les
      // feuilles dépassent au-dessus, cachées sous le bloc d'au-dessus s'il y en a un : plus haut, plus devant).
      const wall = art.wall && (!this.world.solid(c - 1, r) || !this.world.solid(c + 1, r)) ? art.wall : null;
      const sprite = wall
        ? this.add.image((c + 0.5) * TILE * RS, (r + 1) * TILE * RS, wall.sheet, wall.frame).setOrigin(0.5, wall.foot / 192).setScale(wall.scale).setDepth(Z.block - r * 0.001)
        : this.add.image((c + 0.5) * TILE * RS, (r + 0.5) * TILE * RS, art.breakable.sheet, art.breakable.frame).setScale((TILE * RS) / art.breakable.size).setDepth(Z.block);
      // Le mur pousse sur le sol : l'herbe de la tuile du dessous reste devant son pied, comme de part et d'autre.
      if (wall) this.grassUnder.get(r * cols + c)?.setVisible(true).setDepth(Z.block + 0.1);
      this.blocks.push({ col: c, row: r, sprite, debris: wall?.debris });
    }
  }

  private buildEntities() {
    for (const def of this.level.entities) {
      const x = def.x * RS, y = def.y * RS;
      switch (def.type) {
        case 'firefly':
        case 'gold': {
          const gold = def.type === 'gold';
          const sprite = this.add.sprite(x, y, 'firefly').setScale(gold ? 0.62 : 0.5).setDepth(7);
          sprite.play({ key: gold ? 'gold_fly' : 'firefly_fly', startFrame: Math.floor(Math.random() * 6) });
          this.fireflies.push({ def, sprite, taken: false, value: gold ? 5 : 1, baseY: def.y, phase: Math.random() * 6.28 });
          break;
        }
        case 'fragment': {
          const sprite = this.add.sprite(x, y, 'fragment').setScale(0.7).setDepth(5);
          sprite.play('fragment_spin');
          this.fragments.push({ def, sprite, taken: false, value: 1, baseY: def.y, phase: Math.random() * 6.28 });
          break;
        }
        case 'power': {
          // Objet déjà trouvé : rien à reprendre.
          const entry = def.power && POWER[def.power];
          if (!entry || powerFound(entry.id)) break;
          const glow = this.add.image(x, y, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffd98a).setAlpha(0.55).setScale(0.62).setDepth(Z.object);
          const sprite = this.add.sprite(x, y, entry.sheet, entry.frame).setScale(0.62).setDepth(Z.item);
          this.powerItems.push({ def, sprite, glow, taken: false, phase: Math.random() * 6.28 });
          break;
        }
        case 'heart': {
          // Cœur caché du monde (`level/heart.ts`) : déjà trouvé, il ne revient pas.
          if (heartFound(this.info.world)) break;
          const glow = this.add.image(x, y, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xff9a9a).setAlpha(0.55).setScale(0.7).setDepth(Z.object);
          const sprite = this.add.sprite(x, y, 'heart').setScale(0.52).setDepth(Z.item);
          this.powerItems.push({ def, sprite, glow, taken: false, phase: Math.random() * 6.28 });
          break;
        }
        case 'checkpoint': {
          const key = checkpointKey(this.info.world, this.info.slot);
          const sprite = this.stand(this.add.sprite(x, y, key, 0).setOrigin(cpOriginX(this.textures.getFrame(key, 0).width), 252 / 256).setScale(0.86).setDepth(5), y);
          this.checkpoints.push({ def, sprite, lit: false });
          break;
        }
        case 'flower': {
          const sp = def.kind === 1 ? this.art.spring : undefined, bo = def.kind ? undefined : this.art.bounce;
          if (bo) {
            // Carte bonus : le tremplin du thème, posé par ses pieds ; planètes : une des quatre, selon sa place.
            const frame = bo.frames ? Math.floor(def.x / TILE) % bo.frames : 0;
            const sprite = this.stand(this.add.sprite(x, y, bo.sheet, frame).setOrigin(0.5, bo.oy).setDepth(Z.object), y);
            this.flowers.push({ def, sprite, cooldown: 0, w: bo.w, hit: bo.h, spring: false, bounce: bo.anim ?? null });
            break;
          }
          if (sp) {
            // Liane élastique : tendue au ras du sol entre deux poteaux plantés au bord d'un vide ; les poteaux passent
            // derrière la terre des bords, seuls leurs hauts dépassent.
            const sprite = this.add.sprite(x, y, sp.sheet, 0).setOrigin(0.5, sp.oy).setScale(sp.scale).setDepth(Z.ground - 0.2);
            this.flowers.push({ def, sprite, cooldown: 0, w: sp.w, hit: sp.hit ?? 24, spring: true });
            break;
          }
          const sprite = this.add.sprite(x, y, 'flower', 0).setOrigin(0.5, 186 / 192).setScale(0.72).setDepth(5);
          this.flowers.push({ def, sprite, cooldown: 0, w: 40, hit: 24, spring: false });
          break;
        }
        case 'gust': {
          // Panneau de vent (P16) : dessiné pointé vers la droite ; il montre le sens du vent.
          const dir = def.flip ? 1 : -1;
          // Dunes : le rideau de la tempête de sable (P21) se lève là, invisible tant que le vent dort.
          const storm = this.art.storm;
          if (this.art.current) {
            // Lagune : le courant marin (P27). Une bande d'eau qui file sur toute la zone, à hauteur du panda ; pâle quand
            // il s'annonce, nette quand il pousse. Ses deux moitiés se fondent vers le haut et vers le bas.
            const x0 = def.minX ?? def.x - 200, x1 = def.maxX ?? def.x + 200, half = (CURRENT_H / 2) * RS;
            const mid = (def.y - CURRENT_H / 2 + 6) * RS;
            // La moitié du bas est le reflet de celle du haut : l'eau se raccorde sans couture au milieu.
            const flow = [0, 1].map(i => this.add.tileSprite(x0 * RS, mid + (i ? 0 : -half), (x1 - x0) * RS, half, this.art.current!)
              .setOrigin(0).setTileScale(1, half / 60).setFlipY(i === 1).setDepth(Z.fx - 0.5).setAlpha(0));
            const sign = this.add.sprite(x, y, this.art.current).setVisible(false);
            const phase = (def.phase ?? 0) % 1;
            this.gusts.push({ def, sign, flow, mode: 'calm', timer: GUST_CALM * (1 - phase) + 0.01, dir, fx: 0 });
            break;
          }
          if (this.art.avalanche) {
            // Cimes : l'avalanche (P25). Le tas de neige est posé au bord d'où elle part (le vent souffle vers l'autre
            // bord) ; dessinés vers la droite, tas et coulée sont retournés quand elle dévale vers la gauche.
            const x0 = def.minX ?? def.x - 200, x1 = def.maxX ?? def.x + 200, from = dir > 0 ? x0 : x1;
            const heap = this.add.sprite(from * RS, y + 6, 'pk_heap_0').setOrigin(0.5, 1).setFlipX(dir < 0).setDepth(Z.decor);
            const slide = this.add.image(from * RS, y + 8, 'pk_slide_0').setOrigin(dir > 0 ? 0.75 : 0.25, 1).setFlipX(dir < 0).setDepth(Z.object).setAlpha(0);
            const phase = (def.phase ?? 0) % 1;
            this.gusts.push({ def, sign: heap, slide, mode: 'calm', timer: GUST_CALM * (1 - phase) + 0.01, dir, fx: 0 });
            break;
          }
          const sign = storm
            ? this.add.sprite(x, y + 6, storm, 0).setOrigin(0.5, 1).setFlipX(dir < 0).setDepth(Z.decor).setAlpha(0)
            : this.add.sprite(x, y + 3, 'cl_sign', 0).setOrigin(dir > 0 ? 45 / 240 : 1 - 45 / 240, 164 / 170).setFlipX(dir < 0).setDepth(Z.decor);
          const phase = (def.phase ?? 0) % 1;
          this.gusts.push({ def, sign, mode: 'calm', timer: GUST_CALM * (1 - phase) + 0.01, dir, fx: 0 });
          break;
        }
        case 'socle': {
          // Socle des aurores : il dort (teinté, une lueur lente) ; éveillé, le courant dessiné et les rubans d'aurore montent.
          const w = def.w ?? 96, h = def.h ?? 320, top = def.y - h;
          const wind: Wind = { x0: def.x - w / 2, x1: def.x + w / 2, top, bottom: def.y, carry: true, off: true };
          this.winds.push(wind);
          if (this.art.geyser) {
            // Forges : un geyser endormi (un filet de vapeur) ; le cœur de braise le réveille, son jet de vapeur porte le panda.
            const ga = this.art.geyser;
            const glow = this.add.image(x, y - 16 * RS, 'glow').setScale(0.5, 0.3).setTint(0xff9a50)
              .setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.2).setDepth(Z.object - 0.1);
            this.tweens.add({ targets: glow, alpha: 0.4, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
            const base = this.add.sprite(x, y + 3 * RS, ga.sheet, 0).setOrigin(0.5, ga.oy).setScale(ga.scale).setDepth(Z.object);
            const steam = this.steamArt(x, top, def.y - 40, w);
            steam.setAlpha(0);
            this.socles.push({ def, wind, base, glow, art: [steam], timer: 0 });
            break;
          }
          const glow = this.add.image(x, y - 30 * RS, 'glow').setScale(0.55, 0.4).setTint(0xcbb8ff)
            .setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.25).setDepth(Z.object - 0.1);
          this.tweens.add({ targets: glow, alpha: 0.45, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          const base = this.add.image(x, y + 3 * RS, 'cl_socle').setOrigin(0.5, 60 / 66).setTint(0xb9b4d6).setDepth(Z.object);
          const art = [...this.updraftArt(x, top, def.y, w), ...this.auroraArt(x, top, def.y, w)];
          for (const a of art) a.setAlpha(0);
          this.socles.push({ def, wind, base, glow, art, timer: 0 });
          break;
        }
        case 'ice': {
          // Glace glissante (P24) : une plaque posée sur la neige, bouts arrondis, milieu répété ; sa ligne pourpre dit le
          // danger. `x` son milieu, `w` sa largeur, `y` le sol.
          const w = (def.w ?? 3 * TILE) * RS, left = x - w / 2, top = y - 6 * RS, z = Z.plank - 0.2;
          this.add.image(left, top, 'pk_ice_l').setOrigin(0, 0).setDepth(z);
          this.add.image(left + w, top, 'pk_ice_r').setOrigin(1, 0).setDepth(z);
          const lw = this.textures.getFrame('pk_ice_l').width, rw = this.textures.getFrame('pk_ice_r').width;
          this.add.tileSprite(left + lw, top, Math.max(2, w - lw - rw), this.textures.getFrame('pk_ice_mid').height, 'pk_ice_mid').setOrigin(0, 0).setDepth(z);
          break;
        }
        case 'tunnel': {
          // Tunnel du train (B04-06, assemblé par `tools/slice-sprites/tunnel.mjs`) : l'image entière derrière le panda, son
          // cadre de pierre seul devant lui et devant sa bulle, pour qu'il entre vraiment dans le noir. `x` son bord gauche,
          // `y` le sol ; neuf cases de large (la largeur de l'image).
          const left = def.x * RS, top = y - TUNNEL_FLOOR;
          this.add.image(left, top, 'b04_tunnel_back').setOrigin(0, 0).setDepth(Z.decor);
          this.add.image(left, top, 'b04_tunnel_front').setOrigin(0, 0).setDepth(Z.top);
          break;
        }
        case 'pipe': {
          // Tuyau de cuivre de la cuisine (B02-06, 9, 10 et 12) : bout, morceaux droits, bout ; ouvert sur le devant, il passe
          // derrière le panda et derrière le sol, son plancher au ras du sol ; le meuble de cuisine (terre du kit) le couvre.
          const left = def.x * RS, top = y - PIPE_FLOOR, fw = this.textures.getFrame('b02_pipe', 0).width;
          const straight = Math.max(0, Math.round(((def.w ?? 14 * TILE) * RS - 2 * fw) / fw));
          for (let i = 0; i <= straight + 1; i++) {
            this.add.image(left + i * fw, top, 'b02_pipe', i === 0 ? 0 : i > straight ? 2 : 1).setOrigin(0, 0).setDepth(Z.water + 0.2);
          }
          break;
        }
        case 'jam': {
          // Confiture (carte bonus, cuisine des géants) : une flaque posée sur le sol, bouts arrondis, milieu répété ; elle
          // colle aux pattes (`Player.jams`). `x` son milieu, `w` sa largeur, `y` le sol.
          const jam = this.art.jam ?? 'b02_jam', w = (def.w ?? 3 * TILE) * RS, left = x - w / 2, z = Z.plank - 0.2, foot = y + 4 * RS;
          const lw = this.textures.getFrame(jam + '_l').width, rw = this.textures.getFrame(jam + '_r').width;
          const mid = this.textures.getFrame(jam + '_mid');
          // Les bouts s'estompent vers l'intérieur sur 14 % de leur largeur : le milieu passe dessous sur toute cette zone,
          // et les trois morceaux ont le même profil à leur raccord (option `joint` du découpeur).
          const ov = Math.round(Math.max(lw, rw) * 0.14) + 4;
          this.add.tileSprite(left + lw - ov, foot, Math.max(2, w - lw - rw + 2 * ov), mid.height, jam + '_mid').setOrigin(0, 1).setDepth(z);
          this.add.image(left, foot, jam + '_l').setOrigin(0, 1).setDepth(z + 0.01);
          this.add.image(left + w, foot, jam + '_r').setOrigin(1, 1).setDepth(z + 0.01);
          break;
        }
        case 'gloom': {
          // Ombre bloquante (P19) : elle barre sa colonne, sur les quatre cases au-dessus du sol (cases `DOOR` posées par
          // le niveau) ; elle ondoie doucement. La lumière lunaire la dissipe (`dispelGloom`).
          const col = Math.floor(def.x / TILE), r1 = Math.round(def.y / TILE) - 1;
          if (this.art.iceWall) {
            // Cimes : un mur de quatre blocs de glace (FX32, ligne 2), un par case, que la chaleur de la lanterne fait fondre.
            const cubes = [0, 1, 2, 3].map(i => this.add.sprite(x, (r1 + 1 - i) * TILE * RS + 2, 'pk_melt', 0)
              .setOrigin(155 / 280, 192 / 240).setScale(ICE_CUBE).setDepth(Z.object + 0.3 - i * 0.001));
            this.glooms.push({ def, sprite: cubes[0], cubes: cubes.slice(1), col, r0: r1 - 3, r1, gone: false });
            break;
          }
          const sprite = this.add.sprite(x, y + 6 * RS, 'mr_gloom', 0).setOrigin(0.5, 352 / 362).setScale(GLOOM_SCALE).setDepth(Z.object + 0.3);
          this.tweens.add({ targets: sprite, scaleX: GLOOM_SCALE * 1.06, alpha: 0.9, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          this.glooms.push({ def, sprite, col, r0: r1 - 3, r1, gone: false });
          break;
        }
        case 'roncebulle': {
          // Pomme de pin roulante (`look`, 0.97.0) : même ronde ; sa boule est une seule image, tournée à l'affichage.
          const look = def.look;
          const sprite = look ? this.add.sprite(x, y, look + '_move', PINE_BALL.frame).setOrigin(0.5, 188 / 192).setScale(FOE_SCALE).setDepth(Z.enemy)
            : this.add.sprite(x, y, 'roncebulle_roll', 0).setOrigin(0.5, 188 / 192).setDepth(Z.enemy);
          if (!look) sprite.play('roncebulle_roll');
          this.enemies.push({ kind: 'roncebulle', look, def, sprite, x: def.x, prevX: def.x, dir: -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'exit': {
          // Sur l'image, la lueur s'arrête 5 u au-dessus du pied des piliers : le portail est enfoncé de 6 u et passe derrière
          // l'herbe (profondeur 1), qui recouvre ses pieds. Sinon le fond se voit dans une bande, entre la lueur et l'herbe.
          const portal = this.art.portal;
          if (portal) {
            // Grottes et village : le cadre du monde ; derrière lui, une lueur et le voile FX30 teinté, qui s'ouvre à l'approche.
            // Le voile s'ajoute à la lumière (mélange additif) : en mélange normal, il paraît terne sur le fond clair du village.
            const glow = this.add.image(x, y - 62 * RS, 'glow').setScale(0.72, 0.98).setTint(portal.glow)
              .setBlendMode(Phaser.BlendModes.ADD).setAlpha(0).setDepth(0.85);
            // Carte bonus : les piliers posés sur le sol au dessus plat (ils y étaient coupés de 8 px) ; le voile ne bouge pas.
            const sprite = this.stand(this.add.sprite(x, y + 6 * RS, portal.frame).setOrigin(0.5, 1).setScale(0.78).setDepth(0.9), y);
            const v = portal.veil;
            const veil = this.add.sprite(x, y + 6 * RS - v.lift, 'fx_veil', 0).setOrigin(0.5, 227 / 256).setScale(v.sx, v.sy)
              .setTint(v.tint).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.9).setVisible(false).setDepth(0.87);
            this.exit = { def, sprite, open: false, glow, veil };
            break;
          }
          const sprite = this.add.sprite(x, y + 6 * RS, 'portal_loop', 0).setOrigin(0.5, 314 / 320).setScale(0.86).setDepth(0.9);
          this.exit = { def, sprite, open: false };
          break;
        }
        case 'branchotin': {
          const sprite = this.add.sprite(x, y, 'branchotin', 4).setOrigin(0.5, 156 / 160).setScale(0.56).setDepth(Z.enemy);
          sprite.play('branchotin_walk');
          this.enemies.push({ kind: 'branchotin', def, sprite, x: def.x, prevX: def.x, dir: -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'frog':
        case 'jerboa':
        case 'shrimp':
        case 'cauldron':
        case 'statue':
        case 'eclatillon': {
          // Grenouille de nacre, gerboise-ressort, crevette sauteuse : le comportement de l'éclatillon (elle se ramasse,
          // puis bondit en arc vers le panda). La gerboise a une case 1,5 fois plus grande, au même repère des pieds.
          // Le chaudron sautillant des forges aussi.
          // Carte bonus : le sauteur du thème (`look`), dans la case de l'éclatillon.
          const species = def.type === 'frog' || def.type === 'jerboa' || def.type === 'shrimp' || def.type === 'cauldron' || def.type === 'statue' ? def.type : undefined, look = def.look;
          const key = (look ?? species ?? 'eclat') + '_idle';
          const sprite = this.add.sprite(x, y, key, 0).setOrigin(0.5, 170 / 176).setScale(ECLAT_SCALE).setDepth(Z.enemy);
          sprite.play({ key, startFrame: Math.floor(Math.random() * 4) });
          this.enemies.push({ kind: 'eclatillon', species, look, def, sprite, x: def.x, prevX: def.x, dir: -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'whirl':
        case 'cactus':
        case 'snowball':
        case 'anemone':
        case 'hammer':
        case 'glass':
        case 'crab': {
          // Tourbillon de coton, cactus-grelot : le comportement du crabe (il dérive, tourne plus vite, fonce d'une impulsion,
          // se repose).
          // La boule de neige aussi (cimes de givre).
          // L'anémone claqueuse de la lagune aussi, mais elle ne marche pas : elle reste ouverte sur son rocher.
          // Le marteau-pilon des forges de même : il frappe sur place. Le miroir errant du sanctuaire dérive et fonce comme le
          // tourbillon.
          const species = def.type === 'whirl' || def.type === 'cactus' || def.type === 'snowball' || def.type === 'anemone' || def.type === 'hammer' || def.type === 'glass' ? def.type : undefined;
          const still = isStill(species);
          const key = (species ?? 'crab') + (still ? '_idle' : '_move');
          const sprite = this.add.sprite(x, y, key, 0).setOrigin(0.5, 194 / 200).setScale(FOE_SCALE).setDepth(Z.enemy);
          // L'attente de l'anémone n'a que quatre images.
          sprite.play({ key, startFrame: Math.floor(Math.random() * (still || species === 'glass' ? 4 : 6)) });
          this.enemies.push({ kind: 'crab', species, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'moth':
        case 'flake':
        case 'soot':
        case 'ashmoth':
        case 'shade': {
          // Elle part du bout de couloir le plus proche de sa position de départ. La mite lunaire fait de même.
          const minX = def.minX ?? def.x - 120, maxX = def.maxX ?? def.x + 120;
          // Le flocon tournoyant des cimes aussi.
          // La boule de suie des forges aussi.
          const species = def.type === 'moth' || def.type === 'flake' || def.type === 'soot' || def.type === 'ashmoth' ? def.type : undefined, key = (species ?? 'shade') + '_idle';
          const sprite = this.add.sprite(x, y, key, 0).setOrigin(0.5, 204 / 210).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key, startFrame: Math.floor(Math.random() * 4) });
          const at = def.x - minX < maxX - def.x ? minX : maxX;
          this.enemies.push({ kind: 'shade', species, def, sprite, x: at, prevX: at, dir: at === minX ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: SHADE_FLY, prevHop: SHADE_FLY });
          break;
        }
        case 'top': {
          // Trajet balisé : une ligne de points au sol, d'un bout à l'autre de son va-et-vient.
          const minX = def.minX ?? def.x - 96, maxX = def.maxX ?? def.x + 96;
          // Des losanges framboise (la couleur du danger) qui luisent doucement ; ceux des deux bouts sont plus gros.
          const marks: Phaser.GameObjects.Rectangle[] = [];
          for (let bx = minX; bx <= maxX + 1; bx += (maxX - minX) / Math.max(1, Math.round((maxX - minX) / 24))) {
            const end = bx < minX + 1 || bx > maxX - 1, size = end ? 15 : 9;
            this.add.circle(bx * RS, def.y * RS - 9, size * 1.5, 0xff5fb0, 0.2).setBlendMode(Phaser.BlendModes.ADD).setDepth(Z.plank);
            marks.push(this.add.rectangle(bx * RS, def.y * RS - 9, size, size, 0xff8fcf).setStrokeStyle(2, 0xffe3f4, 0.9).setAngle(45).setDepth(Z.plank + 0.1));
          }
          this.tweens.add({ targets: marks, alpha: 0.55, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          const sprite = this.add.sprite(x, y, 'top_move', 0).setOrigin(0.5, 214 / 220).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key: 'top_move', startFrame: Math.floor(Math.random() * 8) });
          this.enemies.push({ kind: 'top', def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'slug': {
          // Limace-cristal : son cycle commence à un moment qui dépend de sa place, pour que deux limaces ne battent
          // pas ensemble (valeur fixe : la même à chaque partie).
          // Ver luisant des galeries (`look`, 0.97.0) : même rythme, ses propres images.
          const look = def.look, crawl = look ? look + '_crawl' : 'slug_move';
          const sprite = this.add.sprite(x, y, (look ?? 'slug') + '_move', 0).setOrigin(0.5, 174 / 180).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key: crawl, startFrame: Math.floor(def.x / 7) % (look ? 5 : 6) });
          this.enemies.push({ kind: 'slug', look, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0.5 + ((def.x * 0.37) % 1) * SLUG_CRAWL, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'angler':
        case 'snake':
        case 'stoat':
        case 'mole': {
          // Taupe de géode : elle commence sous le sol, où seuls ses cristaux dépassent (image 2 de la planche). Lueur des
          // profondeurs : elle nage dans la vase, d'où seul son lumignon dépasse (le bas du dessin est coupé, `emerge`).
          // Serpent des sables : comme la lueur, sous le sable, seule sa tête dépasse.
          // Hermine des congères : comme le serpent, sous la neige, seules ses oreilles dépassent.
          const species = def.type === 'angler' || def.type === 'snake' || def.type === 'stoat' ? def.type : undefined;
          const sprite = this.add.sprite(x, y, species ? species + '_move' : 'mole_move', species ? 0 : 2).setOrigin(0.5, 184 / 190).setScale(FOE_SCALE).setDepth(Z.enemy);
          const e: Enemy = { kind: 'mole', species, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? -1 : 1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0, up: false, trail: 0, emerge: ANGLER_LOW };
          this.enemies.push(e);
          this.moleUnder(e);
          break;
        }
        case 'sheep':
        case 'scorpion':
        case 'jar':
        case 'penguin':
        case 'urchin':
        case 'shroud':
        case 'hog': {
          // Hérisson-bogues : dessiné tourné vers la droite ; il regarde le chemin d'où vient le panda (`flip` : l'inverse).
          // Le mouton-nuage fait de même.
          // Scorpion de grès et cruche vivante aussi (cases 1,5 fois plus grandes, même repère des pieds).
          // Le pingouin-luge des cimes aussi.
          // L'oursin roulant de la lagune aussi. Le voile d'oubli du sanctuaire aussi : il se ramasse, puis glisse au ras du sol.
          const species = def.type === 'sheep' || def.type === 'scorpion' || def.type === 'jar' || def.type === 'penguin' || def.type === 'urchin' || def.type === 'shroud' ? def.type : undefined, look = def.look, key = (look ?? species ?? 'hog') + '_idle';
          const sprite = this.add.sprite(x, y, key, 0).setOrigin(0.5, HOG_GROUND / 180).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key, startFrame: Math.floor(def.x / 11) % 4 });
          this.enemies.push({ kind: 'hog', species, look, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'kite':
        case 'dragonfly':
        case 'gull':
        case 'crow': {
          // Corbeau-brindilles : sa souche est un décor (on passe devant), il se pose sur son dessus. Le cerf-volant vivant
          // plane à la même hauteur, sans souche, la queue pendante. La mouette de corail (lagune, crépuscule) se pose sur
          // un pilier de coquilles (W08-02), à la hauteur de la souche ; elle a la taille et le repère du corbeau.
          const species = def.type === 'kite' || def.type === 'dragonfly' || def.type === 'gull' ? def.type : undefined, look = def.look, key = (look ?? species ?? 'crow') + '_idle';
          const big = isKiteLike(species);
          if (!species) this.add.image(x, y, 'isle', 4).setOrigin(222 / 448, STUMP_FOOT / 136).setScale(STUMP_SCALE).setFlipX(!!def.flip).setDepth(Z.decor);
          else if (species === 'gull') this.add.image(x, y, 'lg_arch', GULL_POST).setOrigin(0.5, 304 / 310).setScale(GULL_POST_SCALE).setDepth(Z.decor);
          const sprite = this.add.sprite(x, y - CROW_PERCH * RS, key, 0).setOrigin(0.5, big ? KITE_FOOT : 184 / 190).setScale(big ? KITE_SCALE : CROW_SCALE).setDepth(Z.enemy);
          sprite.play({ key, startFrame: Math.floor(def.x / 13) % 4 });
          this.enemies.push({ kind: 'crow', species, look, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: CROW_PERCH, prevHop: CROW_PERCH });
          break;
        }
        case 'puffer':
        case 'squirrel': {
          // Écureuil à ressort : dessiné tourné vers la droite ; il regarde d'où vient le panda (`flip` : l'inverse).
          // Le poisson-globe de la lagune aussi : il se gonfle et bondit tout rond, dans une case plus grande.
          const species = def.type === 'puffer' ? 'puffer' as const : undefined, key = (species ?? 'squirrel') + '_idle';
          const sprite = this.add.sprite(x, y, key, 0).setOrigin(0.5, species ? PUFFER_FOOT : SQ_FOOT).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key, startFrame: Math.floor(def.x / 11) % 4 });
          this.enemies.push({ kind: 'squirrel', species, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0, bounds: 0 });
          break;
        }
        case 'medusa':
        case 'icicle':
        case 'spider': {
          // Araignée de laiton : son fil part du haut du niveau, ou d'une poutre `h` u au-dessus du plancher. La méduse de
          // nuage flotte au même endroit, sans fil, et descend plus lentement.
          // Le glaçon ailé des cimes aussi.
          const species = def.type === 'medusa' || def.type === 'icicle' ? def.type : undefined, look = def.look, key = (look ?? species ?? 'spider') + '_idle';
          const thread = species ? undefined : this.add.rectangle(x, 0, 3 * RS / 2, 1, 0xc8a06a).setOrigin(0.5, 0).setDepth(Z.enemy - 0.01);
          const sprite = this.add.sprite(x, y, key, 0).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key, startFrame: Math.floor(def.x / 13) % 4 });
          this.enemies.push({ kind: 'spider', species, look, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? -1 : 1, mode: 'move', timer: 0, warned: false, cool: 0, hop: SP_HANG, prevHop: SP_HANG, thread });
          break;
        }
        case 'puppet': {
          // Poupon-poulie : sa corde part du haut du niveau, ou d'une poutre `h` u au-dessus du plancher. Il commence là où
          // `phase` le met dans son cycle (valeur fixe : la même à chaque partie).
          const rope = this.add.rectangle(x, 0, 4, 1, 0xc39a5c).setOrigin(0.5, 0).setDepth(Z.enemy - 0.01);
          const sprite = this.add.sprite(x, y, 'poupon_idle', 0).setOrigin(0.5, 4 / 270).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key: 'poupon_idle', startFrame: Math.floor(def.x / 13) % 4 });
          const cycle = PP_UP + PP_WARN + (PP_HIGH - PP_LOW) / PP_DROP + PP_SWING;
          this.enemies.push({ kind: 'puppet', def, sprite, x: def.x, prevX: def.x, dir: def.flip ? -1 : 1, mode: 'move', timer: PP_UP - ((def.phase ?? 0) * cycle) % PP_UP, warned: false, cool: 0, hop: PP_HIGH, prevHop: PP_HIGH, thread: rope });
          break;
        }
        case 'reed':
        case 'lizard':
        case 'pup':
        case 'ant':
        case 'lantern':
        case 'beetle': {
          // Scarabée de cuivre : dessiné tourné vers la droite. Le roseau marcheur aussi, dans une case plus haute ; le
          // lézard-mirage, translucide, dans une case 1,5 fois plus grande au même repère des pieds.
          // Le phoque de givre des cimes aussi, dans la case du lézard.
          // La fourmi de cuivre des forges aussi, dans la case du phoque.
          // Carte bonus : le marcheur du thème (`look`), dans la case du scarabée ; sa marche se joue sur ses quatre images
          // d'attente (pas de planche de marche), et la marionnette d'ombre a son repère au bas du corps, pas de sa tige.
          const species = def.type === 'reed' || def.type === 'lizard' || def.type === 'pup' || def.type === 'ant' || def.type === 'lantern' ? def.type : undefined, look = def.look;
          const sp = look ?? species ?? 'beetle', rod = look && LOOK_ROD[look];
          const sprite = this.add.sprite(x, y, sp + '_move', 0).setScale(FOE_SCALE).setDepth(Z.enemy);
          // Une allure a la case du scarabée (repère 144/150), même sur le roseau marcheur, dont la case est plus haute.
          sprite.setOrigin(0.5, rod ? rod.foot / sprite.frame.height : species === 'reed' && !look ? 204 / 210 : 144 / 150);
          if (species === 'lizard') {
            sprite.setAlpha(LIZARD_ALPHA);
            this.tweens.add({ targets: sprite, alpha: LIZARD_SHIMMER, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut', delay: (def.x % 7) * 120 });
          }
          sprite.play({ key: sp + '_walk', startFrame: Math.floor(def.x / 7) % 6 });
          this.enemies.push({ kind: 'beetle', species, look, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'skyfish':
        case 'spark':
        case 'wisp':
        case 'paperbird': {
          // Oiseau de papier : il part d'un bout de son vol (`maxX`, ou `minX` avec `flip`), en battant des ailes sur place.
          const minX = def.minX ?? def.x - 160, maxX = def.maxX ?? def.x + 160, at = def.flip ? minX : maxX;
          // L'étincelle errante des forges aussi, et la lueur égarée du sanctuaire.
          // Carte bonus : le volant du thème (`look`), dans la case de l'oiseau ; son vol se joue sur ses images d'attente.
          const species = def.type === 'skyfish' || def.type === 'spark' || def.type === 'wisp' ? def.type : undefined, look = def.look;
          const sp = look ?? species ?? 'paperbird', rod = look && LOOK_ROD[look];
          const sprite = this.add.sprite(at * RS, (def.y - PB_FLY) * RS, sp + '_move', 0).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.setOrigin(0.5, rod ? rod.foot / sprite.frame.height : 164 / 170);
          sprite.play({ key: sp + '_fly', startFrame: Math.floor(def.x / 11) % 6 });
          this.enemies.push({ kind: 'paperbird', species, look, def, sprite, x: at, prevX: at, dir: def.flip ? 1 : -1, mode: 'rest', timer: PB_TURN, warned: false, cool: 0, hop: PB_FLY, prevHop: PB_FLY });
          break;
        }
        case 'plume':
        case 'windbag': {
          // Ballotin de vent : dessiné tourné vers la droite ; il souffle vers la gauche (vers la droite avec `flip`). La
          // plumette d'orage fait de même.
          const species = def.type === 'plume' ? 'plume' as const : undefined, key = (species ?? 'windbag') + '_idle';
          const sprite = this.add.sprite(x, y, key, 0).setOrigin(0.5, 184 / 190).setScale(FOE_SCALE).setDepth(Z.enemy);
          sprite.play({ key, startFrame: Math.floor(def.x / 11) % 4 });
          this.enemies.push({ kind: 'windbag', species, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'tilt': {
          // Dalle basculante : `y` est le dessus de la dalle à plat ; le pivot, posé sur son disque, cache celui de la dalle.
          const py = (def.y + TILT_PIVOT) * RS;
          const sprite = this.add.image(x, py, 'vg_tilt').setOrigin(158 / 318, 80 / 123).setScale(TILT_SCALE).setAngle(TILT_DRAWN).setDepth(Z.plank);
          // Le poteau de bois qui porte le pivot, jusqu'en bas du niveau (décor : il ne retient pas le panda).
          const foot = py + TILT_FOOT * RS;
          this.add.graphics().setDepth(Z.plank - 0.2).fillStyle(0x6e4a2a, 1).fillRect(x - 9, foot - 2, 18, this.world.height * RS - foot + 2)
            .fillStyle(0x8a5a30, 1).fillRect(x - 9, foot - 2, 5, this.world.height * RS - foot + 2);
          const pivot = this.add.image(x, py, 'vg_tilt_pivot').setOrigin(0.5, 22 / 77).setScale(TILT_SCALE).setDepth(Z.plank + 0.05);
          const plat: Platform = { x: def.x - TILT_W / 2, y: def.y, w: TILT_W, style: 'none' };
          this.world.platforms.push(plat);
          this.tilts.push({ def, plat, sprite, pivot, state: 'idle', timer: 0, side: 1, angle: 0 });
          break;
        }
        case 'louse':
        case 'turtle':
        case 'hermit':
        case 'lavasnail':
        case 'snail': {
          // Dessiné tourné vers la droite ; il rampe lentement entre minX et maxX. Le cloporte-tonnelet du village fait de même.
          // La tortue de vase et le bernard-l'ermite de la lagune aussi.
          const species = isShellSpecies(def.type) ? def.type : undefined, look = SHELL_LOOK[species ?? 'snail'];
          const sprite = this.add.sprite(x, y, look.sheet, 0).setOrigin(0.5, look.ground).setScale(SNAIL_SCALE).setDepth(Z.enemy);
          sprite.play({ key: look.crawl, startFrame: Math.floor(Math.random() * 4) });
          this.enemies.push({ kind: 'snail', species, def, sprite, x: def.x, prevX: def.x, dir: def.flip ? 1 : -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'spikes': {
          // Pointes framboise : au sol (pied en y) ou au plafond (`down`, haut en y). Dessin seul, la boîte est à part.
          const down = !!def.down;
          const k = def.scale ?? 1;
          const drop = down && def.fall ? { mode: 'hang' as const, t: 0, vy: 0, trickle: Math.random() * 2 } : undefined;
          let img: Phaser.GameObjects.Image, stub: Phaser.GameObjects.Image | undefined;
          if (drop) {
            // Celle qui tombe (P09) se reconnaît à son morceau de plafond aux deux cristaux turquoise ; il reste en place
            // (`stub`) quand la pointe se détache.
            const sc = STAL_SCALE * k;
            stub = this.add.image(x, y - STAL_EMBED, 'stal_stub', 0).setOrigin(0.5, 4 / 200).setScale(sc).setFlipX(!!def.flip).setDepth(Z.object - 0.05).setVisible(false);
            img = this.add.image(x, y - STAL_EMBED, 'stal', 0).setOrigin(0.5, 4 / 200).setScale(sc).setFlipX(!!def.flip).setDepth(Z.object);
          } else if (!down && this.art.thorn) {
            // Dunes : buisson d'épines (P22) ; ses perles pourpres tiennent dans la boîte, moins haute que la pointe. Cimes :
            // trois pics de glace (P26) au bout pourpre, sur leur socle de glace.
            const th = this.art.thorn;
            img = this.add.image(x, y + 2, th.sheet, (def.frame ?? 0) % th.frames).setOrigin(0.5, th.oy).setScale(th.scale * k).setFlipX(!!def.flip).setDepth(Z.object);
          } else {
            img = this.add.image(x, y + (down ? -6 : 6), down ? 'cv_spike_down' : 'cv_spike_up', def.frame ?? 0)
              .setOrigin(0.5, down ? 4 / 184 : 180 / 184).setScale(0.5 * k).setFlipX(!!def.flip).setDepth(Z.object);
          }
          const th = !down ? this.art.thorn : undefined, sh = (th ? th.h : SPIKE_H) * k, sw = th ? th.w * k : SPIKE_W;
          this.spikes.push({ def, x: def.x - sw / 2, y: down ? def.y + 14 * k : def.y - sh, w: sw, h: sh, img, stub, drop });
          break;
        }
        case 'crate': {
          const sprite = this.add.image(x, y, 'crate', 0).setOrigin(0.5, 196 / 200).setScale(CRATE * RS / 184).setDepth(Z.panda + 0.3);
          const plat: Platform = { x: def.x - CRATE / 2, y: def.y - CRATE, w: CRATE, style: 'none' };
          this.world.platforms.push(plat);
          this.crates.push({ def, x: def.x, y: def.y, vy: 0, sprite, plat, pushed: 0 });
          break;
        }
        case 'chest': {
          const sprite = this.stand(this.add.sprite(x, y + 4, 'chest', 0).setOrigin(0.5, 196 / 200).setScale(0.5).setDepth(Z.object), y, undefined, 3);
          this.chests.push({ def, sprite, state: 'closed', timer: 0 });
          if (def.reward !== 'fragment') this.bonusTotal += 10;
          break;
        }
        case 'mover': {
          const own = def.kind === 3 ? this.art.hang : def.kind === 4 ? this.art.nacelle : def.kind === 5 ? CART : undefined;
          const k = own ?? ((def.kind !== 3 && this.art.movers?.[def.kind ?? 1]) || MOVER_KINDS[Math.min(def.kind ?? 1, 3)]);
          // Niveau bonus : la largeur de la plateforme de son monde d'origine (`origin`), l'image mise à cette largeur.
          const from = own || !def.origin ? undefined : (THEMES[def.origin].movers?.[def.kind ?? 1] ?? MOVER_KINDS[Math.min(def.kind ?? 1, 3)]);
          // Monture gardée à sa taille (`solo`) : mêmes bouts de trajet pour le dessin, même vitesse.
          let mv = def;
          if (k.solo && from && def.dx && !def.dy) {
            let lo = Math.min(def.x, def.x + def.dx) - from.w / 2 + k.solo.half, hi = Math.max(def.x, def.x + def.dx) + from.w / 2 - k.solo.half;
            // Une plateforme d'origine peut mordre d'un rien sur la berge : le dessin, lui, s'arrête à son bord.
            const row = Math.floor(def.y / TILE), cl = Math.floor((lo - k.solo.half) / TILE), cr = Math.floor((hi + k.solo.half) / TILE);
            if (this.world.solid(cl, row)) lo = (cl + 1) * TILE + k.solo.half;
            if (this.world.solid(cr, row)) hi = cr * TILE - k.solo.half;
            if (hi - lo >= TILE) mv = { ...def, x: def.dx > 0 ? lo : hi, dx: Math.sign(def.dx) * (hi - lo), period: (def.period ?? 5) * (hi - lo) / Math.abs(def.dx) };
          }
          const solo = mv !== def;
          const kw = solo ? k.w : from?.w ?? k.w;
          const x = mv.x * RS, y = mv.y * RS;
          const sprite = (k.anim ? this.add.sprite(x, y, k.sheet, k.frame).play({ key: k.anim, startFrame: Math.floor(Math.random() * 4) })
            : this.add.image(x, y, k.sheet, k.frame)).setOrigin(0.5, k.oy).setScale(k.scale * kw / k.w).setDepth(Z.plank);
          const plat: Platform = { x: mv.x - kw / 2, y: mv.y, w: kw, style: 'none' };
          this.world.platforms.push(plat);
          // `phase` (0 à 1) : où en est la plateforme de son aller-retour au départ (horloges réglées en décalé).
          const t0 = (mv.phase ?? 0) * (mv.period ?? 5), k0 = 0.5 - 0.5 * Math.cos((mv.phase ?? 0) * Math.PI * 2);
          const x0 = mv.x + (mv.dx ?? 0) * k0, y0 = mv.y + (mv.dy ?? 0) * k0;
          if (y0 !== mv.y || x0 !== mv.x) { sprite.setPosition(x0 * RS, y0 * RS); plat.x = x0 - kw / 2; plat.y = y0; }
          const m: Mover = { def: mv, plat, sprite, ropes: [], w: kw, t: t0, x: x0, y: y0, prevX: x0, prevY: y0, asleep: false, face: k.face };
          const hanging = mv.kind === 3 || mv.kind === 4;
          if (k.wheels) {
            // Roues qui tournent : un disque découpé de chaque roue dessinée, posé sur elle.
            const f = this.textures.getFrame(k.sheet, 0), sc = k.scale * kw / k.w;
            m.spin = k.wheels.at.map(([cx, cy], i) => ({
              img: this.add.image(x, y, this.wheelDisc(k.sheet, i, cx, cy, k.wheels!.r)).setScale(sc).setDepth(Z.plank + 0.05),
              ox: (cx - f.width / 2) * sc, oy: (cy - k.oy * f.height) * sc,
            }));
            m.spinR = k.wheels.r * sc;
            m.frameDx = k.wheels.dx?.map(d => d * sc);
          }
          if (k.rail && !mv.dy) {
            // Draisine du train de nuit : un rail de fer sur ses traverses, d'un bout à l'autre de son trajet, et au-delà.
            const ry = (mv.y + k.rail * (k.scale * kw / k.w)) * RS, x0 = (Math.min(mv.x, mv.x + (mv.dx ?? 0)) - kw / 2 - 24) * RS;
            const x1 = (Math.max(mv.x, mv.x + (mv.dx ?? 0)) + kw / 2 + 24) * RS;
            // Wagonnet de la chambre des jouets : le même tracé en bois clair, comme un circuit de petit train.
            const toy = k.sheet === 'b03_ride', [beam, dark, tie, rail, shade] = toy ? [0xd8a25a, 0xa8743a, 0xe8b870, 0xf0cc88, 0xb88448]
              : [0x3a2a20, 0x241812, 0x5a4030, 0x8e98a4, 0x4a525c];
            const g = this.add.graphics().setDepth(Z.plank - 0.2).fillStyle(beam, 1).fillRect(x0, ry + 2, x1 - x0, 14)
              .fillStyle(dark, 1).fillRect(x0, ry + 12, x1 - x0, 4);
            for (let tx = x0 + 16; tx < x1 - 8; tx += 44) g.fillStyle(tie, 1).fillRect(tx - 6, ry - 1, 12, 18);
            g.fillStyle(rail, 1).fillRect(x0, ry - 3, x1 - x0, 5).fillStyle(shade, 1).fillRect(x0, ry + 1, x1 - x0, 2)
              .fillStyle(dark, 1).fillCircle(x0, ry + 8, 9).fillCircle(x1, ry + 8, 9);
          }
          if (mv.kind === 5) {
            // Chariot (P11) : il roule sur un rail tracé par le jeu, d'un bout à l'autre de son trajet, et un peu au-delà.
            const ry = (mv.y + CART_RAIL) * RS, x0 = (Math.min(mv.x, mv.x + (mv.dx ?? 0)) - CART_W / 2 - 20) * RS;
            const x1 = (Math.max(mv.x, mv.x + (mv.dx ?? 0)) + CART_W / 2 + 20) * RS;
            // Une poutre de bois sous un rail de laiton, et des traverses tous les 40 u.
            const g = this.add.graphics().setDepth(Z.plank - 0.2).fillStyle(0x6e4a2a, 1).fillRect(x0, ry + 2, x1 - x0, 18)
              .fillStyle(0x4f341d, 1).fillRect(x0, ry + 16, x1 - x0, 4);
            for (let tx = x0 + 20; tx < x1 - 10; tx += 80) g.fillStyle(0x8a5a30, 1).fillRect(tx - 5, ry - 2, 10, 22);
            g.fillStyle(0xd9b36a, 1).fillRect(x0, ry - 4, x1 - x0, 6).fillStyle(0x4f341d, 1).fillCircle(x0, ry + 9, 11).fillCircle(x1, ry + 9, 11);
            m.wheels = [-1, 1].map(sd => this.add.image(x0, ry, 'vg_cart_wheel').setScale(1).setDepth(Z.plank + 0.05).setData('side', sd));
          }
          if (hanging && mv.h !== undefined) {
            // Cordes tendues vers une poulie accrochée `h` u plus haut ; nacelle qui roule : moufle sur un câble.
            m.lines = this.add.graphics().setDepth(Z.plank - 0.1);
            const ay = (mv.y - mv.h) * RS;
            if (mv.kind === 4 && mv.dx) {
              const x0 = Math.min(mv.x, mv.x + mv.dx) * RS - 90, x1 = Math.max(mv.x, mv.x + mv.dx) * RS + 90;
              this.add.graphics().setDepth(Z.plank - 0.2).lineStyle(6, 0x6e4a2a, 1).lineBetween(x0, ay, x1, ay)
                .fillStyle(0x8a5a30, 1).fillCircle(x0, ay, 9).fillCircle(x1, ay, 9);
              m.block = this.add.image(x, ay, 'vg_mech', 3).setOrigin(0.5, 0.06).setScale(0.42).setDepth(Z.plank - 0.05);
            } else {
              m.pulley = this.add.sprite(x, ay, 'vg_pulley', 0).setOrigin(0.5, 135 / 240).setScale(0.5).setDepth(Z.plank - 0.05);
            }
          } else if (hanging) {
            // Sans poulie : les cordes montent jusqu'en haut du niveau.
            const rx = (k.ropeX ?? 101) * k.scale;
            m.ropes = (k.hook !== undefined ? [0] : [-1, 1]).map(s => this.add.rectangle(x + s * rx, 0, 7, 10, 0xb98a4e).setOrigin(0.5, 0).setDepth(Z.plank - 0.1));
          }
          this.movers.push(m);
          break;
        }
        case 'fragile': {
          // `kind` 1 : le pont de cordes du monde, s'il en a un ; sinon la planche fragile de la forêt.
          const fa = this.fragArt(def);
          const sprite = (fa ? this.add.sprite(x, y, fa.sheet, 0).setOrigin(fa.ox, fa.oy).setScale(fa.scale)
            : this.add.sprite(x, y, 'fragile', 0).setOrigin(0.5, 22 / 219).setScale(0.8)).setDepth(Z.plank);
          const fw = fa?.w ?? FRAGILE_W;
          const plat: Platform = { x: def.x - fw / 2, y: def.y, w: fw, style: 'none' };
          this.world.platforms.push(plat);
          this.fragiles.push({ def, plat, sprite, state: 'idle', timer: 0 });
          break;
        }
        case 'slab': {
          // Dalle de pierre à feuille : on peut monter dessus ; la lanterne l'allume quelques secondes.
          const sprite = this.add.image(x, y + 4, 'slab', 0).setOrigin(0.5, 132 / 136).setScale(SLAB_SCALE).setDepth(Z.object);
          const glow = this.add.image(x, y - 14 * RS, 'glow').setScale(0.5).setTint(0xffc45a)
            .setBlendMode(Phaser.BlendModes.ADD).setAlpha(0).setDepth(Z.object - 0.1);
          const plat: Platform = { x: def.x - SLAB_W / 2, y: def.y - SLAB_H, w: SLAB_W, style: 'none' };
          this.world.platforms.push(plat);
          this.slabs.push({ def, sprite, glow, plat, lit: false, timer: 0, done: false });
          break;
        }
        case 'vine': {
          if (this.art.climb) { this.addClimb(def); break; }
          // Liane : l'attache sur sa branche, des tronçons, puis le bout ; le dernier tronçon est rogné à la bonne longueur.
          // Elle passe derrière le décor : la branche sort d'un tronc posé au bord du sol (voir w01-05.ts), et ses feuilles
          // se glissent sous l'herbe des bords.
          const len = def.h ?? 240, z = Z.decor - 0.2, k = VINE_SCALE / RS;
          const top = def.y, end = top + len;
          const endTop = Math.max(end - VINE_END_PX * k, top + VINE_KNOT_PX * k);
          // Liane courte : le haut du bout, coupé net, ne doit pas se voir. Il remonte se cacher dans le nœud, et le bout
          // est tassé en hauteur s'il le faut.
          const tipH = Math.min(768 * k, end - (top + VINE_KNOT_PX * k));
          this.add.image(x, end * RS, 'vine', 3).setOrigin(0.5, 1).setScale(VINE_SCALE, VINE_SCALE * tipH / (768 * k)).setFlipX(!!def.flip).setDepth(z + 0.03);
          // Tronçons : chacun recouvre le bas du précédent, et son haut s'efface en dégradé (découpe) : pas de raccord net.
          // Le dernier s'arrête là où le bout, posé par-dessus, est devenu opaque.
          const fade = VINE_FADE_PX * k, stopAt = endTop + fade;
          for (let yy = top + VINE_KNOT_PX * k, n = 0; yy < stopAt; yy += (VINE_MID_PX - VINE_FADE_PX) * k) {
            const part = this.add.image(x, yy * RS, 'vine', 1 + (n++ % 2)).setOrigin(0.5, 0).setScale(VINE_SCALE).setFlipX(!!def.flip).setDepth(z + 0.02);
            const room = (stopAt - yy) / k;
            if (room < VINE_MID_PX) part.setCrop(0, 0, 448, room);
          }
          this.add.image(x, top * RS, 'vine', 0).setOrigin(0.5, 0).setScale(VINE_SCALE).setFlipX(!!def.flip).setDepth(z + 0.04);
          // Une liane tombée de la canopée commence hors de l'écran : on n'y grimpe que jusqu'en haut de la vue.
          this.vines.push({ x: def.x, top: Math.max(top + VINE_BRANCH, 30), bottom: end });
          break;
        }
        case 'wind': {
          // Courant ascendant : une colonne d'air pâle qui respire, où montent des traits de vent et des feuilles
          // (rafale FX28 et effet du plané, tournés à la verticale).
          const w = def.w ?? 96, h = def.h ?? 320, top = def.y - h;
          this.winds.push({ x0: def.x - w / 2, x1: def.x + w / 2, top, bottom: def.y, ...(this.art.bubbles || this.art.geyser ? { carry: true } : {}) });
          if (this.art.bubbles) { this.bubbleColumn(x, def.y, top, w); break; }
          if (this.art.sap) { this.sapColumn(this.art.sap, x, def.y, top, w); break; }
          if (this.art.geyser) {
            // Forges, avant le cœur de braise : un geyser toujours en éruption, dont le jet de vapeur porte le panda.
            const ga = this.art.geyser;
            this.add.sprite(x, y + 3 * RS, ga.sheet, 1).setOrigin(0.5, ga.oy).setScale(ga.scale).setDepth(Z.object).play('fo_geyser_on');
            this.steamArt(x, top, def.y - 40, w);
            break;
          }
          if (!this.textures.exists('wind_column')) {
            const t = this.textures.createCanvas('wind_column', 64, 256)!;
            const c = t.context;
            const gx = c.createLinearGradient(0, 0, 64, 0);
            gx.addColorStop(0, 'rgba(225,255,236,0)'); gx.addColorStop(0.5, 'rgba(225,255,236,1)'); gx.addColorStop(1, 'rgba(225,255,236,0)');
            c.fillStyle = gx; c.fillRect(0, 0, 64, 256);
            // Fondu en haut et en bas : la colonne n'a pas de bord net.
            c.globalCompositeOperation = 'destination-in';
            const gy = c.createLinearGradient(0, 0, 0, 256);
            gy.addColorStop(0, 'rgba(0,0,0,0)'); gy.addColorStop(0.2, 'rgba(0,0,0,1)'); gy.addColorStop(0.85, 'rgba(0,0,0,1)'); gy.addColorStop(1, 'rgba(0,0,0,0)');
            c.fillStyle = gy; c.fillRect(0, 0, 64, 256);
            t.refresh();
          }
          const column = this.add.image(x, (def.y - h / 2) * RS, 'wind_column').setDisplaySize(w * RS * 1.2, h * RS)
            .setAlpha(0.32).setDepth(Z.plank + 0.5);
          this.tweens.add({ targets: column, alpha: 0.48, duration: 1100, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          // Traits de vent (l'effet du plané, tourné vers le haut) et feuilles vertes (FX28) qui montent en
          // tournoyant : de loin, la colonne se lit comme un souffle qui emporte des feuilles.
          const rise = h / 170, count = Math.max(4, Math.round(h / 40));
          const y0 = y + 40, y1 = top * RS + 80;
          const climb = (obj: Phaser.GameObjects.Components.Alpha & Phaser.GameObjects.Components.Transform, i: number, n: number,
            dur: number, sway: number, peak: number) => {
            const dx = ((i * 37) % 100 / 100 - 0.5) * w * 0.6 * RS;
            // Une seule horloge : position et opacité (vite visible en bas, effacée sur le dernier tiers).
            this.tweens.addCounter({
              from: 0, to: 1, duration: dur, delay: (i / n) * dur, repeat: -1,
              onUpdate: tw => {
                const t = tw.getValue() ?? 0;
                obj.setPosition(x + dx - dx * 1.6 * t + Math.sin(t * 9 + i) * sway, y0 + (y1 - y0) * t);
                obj.setAlpha(peak * Math.min(1, t / 0.12, (1 - t) / 0.3));
              },
            });
          };
          for (let i = 0; i < count; i++) {
            const gust = this.add.sprite(x, y, 'fx_glide', i % 4).setAngle(-90).setScale(0.9).setFlipY(i % 2 === 1)
              .setAlpha(0).setDepth(Z.plank + 0.6);
            gust.play({ key: 'fx_glide', startFrame: i % 4 });
            if (this.art.windTint) gust.setTint(this.art.windTint).setTintMode(Phaser.TintModes.FILL);
            climb(gust, i, count, rise * 1000, 0, this.art.windTint ? 0.7 : 1);
          }
          // Îles-nuages : la colonne dessinée (O23) porte ses feuilles et ses nuages ; pas de feuilles en plus.
          if (this.art.updraft) { this.updraftArt(x, top, def.y, w); break; }
          const leaves = Math.max(3, Math.round(h / 60));
          for (let i = 0; i < leaves; i++) {
            const bits = this.art.windBits;
            const leaf = bits
              ? this.add.image(x, y, bits.sheet, i % bits.frames).setScale(bits.scale * (0.8 + (i % 3) * 0.25)).setAlpha(0).setDepth(Z.plank + 0.65)
              : this.add.image(x, y, 'fx_leaf', 0).setScale(0.9 + (i % 3) * 0.2).setAlpha(0).setDepth(Z.plank + 0.65)
                .setTint([0xffffff, 0xd8f0b0, 0xf2ffd8][i % 3]);
            climb(leaf, i + 0.5, leaves, rise * 1150, 18 * RS, 1);
            this.tweens.add({ targets: leaf, angle: { from: -40 + i * 50, to: 320 + i * 50 }, duration: 1400 + (i % 4) * 300, repeat: -1 });
            this.tweens.add({ targets: leaf, scaleX: { from: leaf.scaleX, to: -leaf.scaleX }, duration: 600 + (i % 3) * 200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          }
          break;
        }
        case 'seal': {
          const sprite = this.add.image(x, y + 4, 'seal', 0).setOrigin(0.5, 340 / 344).setScale(0.42).setDepth(Z.object);
          const glow = this.add.image(x, y - 34 * RS, 'glow').setScale(0.9).setTint(0xffc45a)
            .setBlendMode(Phaser.BlendModes.ADD).setAlpha(0).setDepth(Z.object - 0.1);
          this.seals.push({ def, sprite, glow, awake: false, locked: false });
          break;
        }
        case 'prism': {
          // Dans l'arène de Prismal, les prismes sont ceux du gardien (PrismalFight).
          if (this.level.theme === 'arena') break;
          const pa = this.art.prism;
          const glow = this.add.image(x, y - 44 * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(Z.object - 0.1).setTint(pa?.glow ?? 0x7fe9ff).setAlpha(0).setScale(1.1);
          const sprite = this.add.sprite(x, y + 2, pa?.sheet ?? 'prism', 0).setOrigin(0.5, pa?.oy ?? 256 / 260).setScale(pa?.scale ?? 0.62).setDepth(Z.object);
          this.prisms.push({ def, sprite, glow, on: false, timer: 0, wake: 0 });
          break;
        }
        case 'relay': {
          // Dans l'arène, les relais sont ceux du gardien (SylvandreFight).
          if (this.level.theme === 'arena' || !this.art.relay) break;
          const look = this.art.relayLook ?? { oy: 236 / 240, scale: 0.5 };
          const sprite = this.add.sprite(x, y + 4, this.art.relay, 0).setOrigin(0.5, look.oy).setScale(look.scale).setDepth(Z.object);
          const vein = this.add.graphics().setDepth(Z.decor + 0.2);
          this.relays.push({ def, sprite, vein, lit: false });
          break;
        }
        case 'crusher': {
          if (def.kind) { this.forgeCrusher(def, x, y); break; }
          // Le cristal mobile (P10) retourné : son socle de roche contre le plafond, la pointe en bas. Framboise : c'est un
          // danger, pas un cristal de décor. Image 0 au repos, 1 illuminé de l'intérieur avant de tomber.
          const sprite = this.add.image(x, y - 4 * RS, 'cv_crusher', 0).setOrigin(0.5, 4 / 272).setFlipY(true)
            .setScale(CRUSH_LEN * RS / 263).setDepth(Z.object + 0.2);
          const glow = this.add.image(x, (def.y + CRUSH_LEN - 30) * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
            .setTint(0xff5fae).setAlpha(0).setScale(0.8).setDepth(Z.object + 0.1);
          // Tige qui le relie au plafond : sans elle, le cristal descendu semble flotter.
          const rod = this.add.rectangle(x, y - 8 * RS, 10, 0, 0x3c2a63).setOrigin(0.5, 0).setStrokeStyle(2, 0x8b6fc4, 0.8).setDepth(Z.object + 0.15);
          const period = def.period ?? 3;
          this.crushers.push({ def, sprite, glow, rod, t: ((def.phase ?? 0) * period) % period, drop: 0, mode: 'up' });
          break;
        }
        case 'bridge': {
          // Pont de cristal : absent (contour pointillé turquoise) tant que son prisme ne résonne pas.
          const w = def.w ?? 3 * TILE, kind = def.kind ?? 1, ba = this.art.bridge, bp = this.art.bridgeParts;
          const srcW = ba ? ba.srcW[kind === 0 ? 0 : 1] : kind === 0 ? 270 : 296;
          const sprite = bp ? this.lightBridge(x, y, w, bp)
            : this.add.image(x, y - 3 * RS, ba?.sheet ?? 'cv_bridge', kind).setOrigin(0.5, 4 / 120)
              .setScale((w + 14) * RS / srcW, Math.min(1, (w + 14) * RS / srcW) * 0.8).setDepth(Z.plank).setVisible(false);
          const plat: Platform = { x: def.x - w / 2, y: def.y, w, style: 'none', off: true };
          this.world.platforms.push(plat);
          const ghost = this.add.graphics({ x, y }).setDepth(Z.plank - 0.1);
          ghost.fillStyle(bp?.ghost ?? ba?.ghost ?? 0x7fe9ff, 1);
          const hw = (w - 8) * RS / 2;
          for (let gx = -hw; gx < hw; gx += 22) { ghost.fillRect(gx, -3, 12, 5); ghost.fillRect(gx, 33, 12, 5); }
          ghost.fillRect(-hw - 10, 4, 5, 24).fillRect(hw + 2, 4, 5, 24);
          this.bridges.push({ def, plat, sprite, ghost, on: false });
          break;
        }
        case 'echo': {
          // Dalle de sable chantant : ses rides posées sur le sol, sans collision tant que l'écho ne l'a pas levée.
          const sprite = this.add.sprite(x, y + 2, 'du_slab', 0).setOrigin(0.5, 140 / 148).setDepth(Z.plank);
          const plat: Platform = { x: def.x - ECHO_W / 2, y: def.y - ECHO_UP, w: ECHO_W, style: 'none', off: true };
          this.world.platforms.push(plat);
          this.echoes.push({ def, plat, sprite, up: false, timer: 0 });
          break;
        }
        case 'lumi': {
          // Éteinte : un contour en pointillé, sans collision.
          const look = this.art.lumi;
          const sprite = this.add.sprite(x, y, look.on, 0).setOrigin(0.5, look.oy).setScale(0.8).setDepth(Z.plank);
          const plat: Platform = { x: def.x - LUMI_W / 2, y: def.y, w: LUMI_W, style: 'none', off: true };
          this.world.platforms.push(plat);
          // Le pointillé de la planche est fin : un contour ambré le double pour qu'on devine la plateforme de loin.
          const ghost = this.add.graphics({ x, y }).setDepth(Z.plank - 0.1);
          ghost.fillStyle(0xffcf70, 1);
          const hw = (LUMI_W - 8) * RS / 2;
          for (let gx = -hw; gx < hw; gx += 22) { ghost.fillRect(gx, -3, 12, 5); ghost.fillRect(gx, look.ghostH, 12, 5); }
          ghost.fillRect(-hw - 10, 4, 5, look.ghostH - 7).fillRect(hw + 2, 4, 5, look.ghostH - 7);
          this.lumis.push({ def, plat, sprite, ghost, on: false, timer: 0 });
          break;
        }
        case 'lever': {
          const la = this.art.lever;
          const sprite = (la ? this.add.sprite(x, y + 4, la.sheet, 0).setOrigin(0.5, la.oy).setScale(la.scale)
            : this.add.sprite(x, y + 4, 'lever', 0).setOrigin(0.5, 188 / 192).setScale(0.66)).setDepth(Z.object);
          // Tant qu'il n'a pas servi, une lueur ambre bat derrière lui : c'est lui qu'il faut chercher devant une porte fermée.
          const halo = this.add.image(x, y - 44, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc45a).setScale(0.5).setAlpha(0.25).setDepth(Z.object - 0.1);
          this.tweens.add({ targets: halo, alpha: 0.6, scale: 0.62, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          this.levers.push({ def, sprite, halo, used: false, timer: 0 });
          break;
        }
        case 'warden': {
          const host = {
            fx: (key: string, fx: number, fy: number, scale?: number) => { this.fx(key, fx, fy, scale); },
            sparks: (sx: number, sy: number, n: number) => this.sparks.explode(n, sx * RS, sy * RS),
            puff: (px: number, py: number, n: number) => this.puff(px, py, n),
            release: (col: number, r0: number, r1: number) => {
              this.after(0.3, () => { for (let r = r0; r <= r1; r++) if (this.world.code(col, r) === DOOR) this.world.setCode(col, r, EMPTY); });
            },
            // Difficile : deux apaisements, comme les gardiens des arènes.
            soothes: this.hard ? HARD_SOOTHE : 1,
          };
          this.wardens.push(new Warden(this, def, host, Z.enemy));
          break;
        }
        case 'door': {
          // Herse (O26) : derrière la terre du rempart, pour qu'elle disparaisse dans le plafond en montant ;
          // l'herbe (devant) cache le bas de ses pointes.
          const sprite = this.add.sprite(x, y + 6, 'gate', 0).setOrigin(0.5, 228 / 232).setScale(0.95).setDepth(Z.shade + 0.5);
          this.doors.push({ def, sprite, open: false });
          break;
        }
        case 'hint': {
          const [oy, sc] = FOOT.hint;
          const sprite = this.add.sprite(x, y + 4, 'hint', def.frame ?? 0).setOrigin(0.5, oy).setScale(sc).setDepth(Z.decor);
          this.hints.push({ def, sprite, timer: 0 });
          break;
        }
        case 'sign':
        case 'decor': {
          // Panneau : celui du thème (niveaux bonus) s'il en a un, même ancrage et même échelle que celui de la forêt.
          const sheet = def.type === 'sign' ? this.art.sign ?? 'sign' : def.sheet ?? 'veg';
          const [oy, sc] = FOOT[def.type === 'sign' ? 'sign' : sheet] ?? [1, 1];
          // Décors animés des thèmes bonus (coupole, décor de théâtre) : leur animation, chacun à son moment.
          const img = (this.anims.exists(sheet) ? this.add.sprite(x, y + 5, sheet, 0).play({ key: sheet, startFrame: Math.floor(Math.random() * 6) })
            : this.add.image(x, y + 5, sheet, def.frame ?? 0)).setOrigin(0.5, oy).setScale(sc * (def.scale ?? 1)).setFlipX(!!def.flip);
          // Carte bonus : posé par son pied (les réglages `FOOT` l'enfonçaient de 5 px derrière un sol au dessus plat, ou
          // le laissaient 3 px au-dessus, 0.96.1). Ce qui pend ou flotte (repère ailleurs qu'en bas) garde son réglage.
          if (oy >= 0.9 && sheet !== 'b08_comet') this.stand(img, y, this.anims.get(sheet)?.frames.map(f => f.frame.name));
          if (sheet === 'b08_comet') {
            // Comète de l'observatoire : elle file dans le ciel, tête en avant, puis s'efface, et repasse.
            img.setAlpha(0);
            this.tweens.add({ targets: img, x: img.x - 700 * RS, y: img.y + 160 * RS, duration: 5200, delay: 600 + (def.x % 4000),
              repeat: -1, repeatDelay: 2600 + (def.x % 3000), onRepeat: () => img.setAlpha(0) });
            this.tweens.add({ targets: img, alpha: 0.9, duration: 1300, delay: 600 + (def.x % 4000), yoyo: true, hold: 2600, repeat: -1, repeatDelay: 2600 + (def.x % 3000) });
          }
          if (def.layer === 'far') img.setDepth(Z.far).setTint(this.farTint);
          else img.setDepth(def.layer === 'front' ? Z.front : Z.decor);
          if (sheet === 'vg_gear' || sheet === 'vg_pulley') this.spinners.push({ sprite: img, phase: Math.random() * 4, dir: def.flip ? -1 : 1 });
          if (sheet === 'vg_bigwheel') this.spinners.push({ sprite: img, phase: (def.x % 90) / 90, dir: def.flip ? -1 : 1, rot: true, target: def.target });
          break;
        }
        case 'animal': {
          const kind = def.sheet ?? 'env_butterfly';
          const ground = kind === 'env_squirrel';
          const sprite = this.add.sprite(x, y + (ground ? 3 : 0), kind, 0)
            .setOrigin(0.5, ground ? FOOT.env_squirrel[0] : 0.5).setScale(ground ? FOOT.env_squirrel[1] : kind === 'env_bird' ? 0.5 : 0.42)
            .setFlipX(!!def.flip).setDepth(ground ? Z.decor : Z.item);
          sprite.play({ key: kind, startFrame: Math.floor(Math.random() * 3) });
          this.animals.push({ def, sprite, kind, phase: Math.random() * 6.28 });
          break;
        }
        case 'tide': {
          // Marée (P29) : `x` bord gauche du bassin, `w` sa largeur, `y` son fond, `h` la hauteur de la marée haute. L'eau
          // passe devant le fond du bassin ; le poteau gradué (planche `lg_post`, 0 sec à 3 sous l'eau) est planté à gauche.
          // Sa surface est celle des nappes (même bande de vagues) : la bande propre aux marées (P29) avait un liseré violet
          // et un raccord visible d'une répétition à l'autre.
          const w = def.w ?? 3 * TILE, h = def.h ?? 90;
          const plat: Platform = { x: def.x, y: def.y, w, style: 'none', off: true };
          this.world.platforms.push(plat);
          const body = this.add.tileSprite(x, y, w * RS, 10, 'lg_water_body').setOrigin(0).setDepth(Z.plank - 0.6).setAlpha(0);
          const top = this.add.tileSprite(x, y, w * RS, 44, this.art.water.top).setOrigin(0, 12 / 44).setDepth(Z.plank - 0.5).setAlpha(0);
          const post = this.add.sprite(x + 26 * RS, y + 6, 'lg_post', 0).setOrigin(0.5, 266 / 272).setScale(0.5).setDepth(Z.plank - 0.4);
          const t = ((def.phase ?? 0) % 1) * (TIDE_LOW + TIDE_RISE + TIDE_HIGH + TIDE_FALL);
          this.tides.push({ def: { ...def, h }, t, level: 0, plat, top, body, post, passed: false });
          break;
        }
        case 'belt': {
          // Tapis de laiton (W09-06, ligne 4) : posé sur un vide, un rouleau à chaque bout ; sa bande défile et emporte le
          // panda qui s'y tient (vers la gauche avec `flip`). `x` bord gauche, `y` le dessus de la bande, `w` sa largeur.
          const [lk, mk, rk] = this.art.belt ?? ['fo_belt_l', 'fo_belt_mid', 'fo_belt_r'];
          const w = (def.w ?? 3 * TILE) * RS, top = y - 2;
          const lw = this.textures.getFrame(lk).width, rw = this.textures.getFrame(rk).width;
          const mid = this.add.tileSprite(x + lw - 2, top, w - lw - rw + 4, this.textures.getFrame(mk).height, mk).setOrigin(0, 0).setDepth(Z.plank - 0.05);
          this.add.image(x, top, lk).setOrigin(0, 0).setDepth(Z.plank);
          this.add.image(x + w, top, rk).setOrigin(1, 0).setDepth(Z.plank);
          const plat: Platform = { x: def.x, y: def.y, w: def.w ?? 3 * TILE, style: 'none' };
          this.world.platforms.push(plat);
          this.belts.push({ def, plat, mid, dir: def.flip ? -1 : 1 });
          break;
        }
        case 'water': {
          // L'eau passe derrière la terre et l'herbe des berges ; un fond opaque cache le décor lointain. Contre une berge,
          // elle se prolonge d'une demi-tuile derrière elle : les creux de la mousse et les embouts arrondis laissent voir
          // de l'eau, pas le bout carré de la bande d'eau.
          const row = Math.floor(def.y / TILE), c0 = Math.floor(def.x / TILE), c1 = c0 + Math.round((def.w ?? TILE) / TILE) - 1;
          const extL = this.world.solid(c0 - 1, row) ? TILE / 2 : 0, extR = this.world.solid(c1 + 1, row) ? TILE / 2 : 0;
          const xw = x - extL * RS, w = ((def.w ?? TILE) + extL + extR) * RS, h = (def.h ?? TILE) * RS;
          const wa = this.art.water;
          this.add.rectangle(xw, y + 14, w, h - 14, wa.back).setOrigin(0).setDepth(Z.water - 0.1);
          const body = this.add.tileSprite(xw, y + 20, w, h - 20, wa.body).setOrigin(0).setDepth(Z.water).setAlpha(0.92);
          const top = this.add.tileSprite(xw, y - 12, w, 44, wa.top).setOrigin(0).setDepth(Z.water);
          if (wa.tint) { body.setTint(wa.tint); top.setTint(wa.tint); }
          this.waters.push({ def, body, top });
          // Bulle d'air (lagune) : la surface la porte tant qu'elle tient.
          if (this.info.bubble) {
            const float: Platform = { x: def.x, y: def.y - 10, w: def.w ?? TILE, style: 'none', off: true };
            this.world.platforms.push(float);
            this.floats.push(float);
          }
          break;
        }
      }
    }
    // Un sceau visé par des dalles reste pris dans les lianes tant qu'elles ne sont pas toutes allumées ensemble.
    for (const s of this.seals) {
      s.locked = this.slabs.some(sl => sl.def.target === s.def.id);
      if (s.locked) s.sprite.setFrame(2);
    }
  }

  // ───────────────────────── Boucle ─────────────────────────

  update(_time: number, smoothedMs: number) {
    // Carte d'entrée : le niveau est construit et dessiné derrière elle, mais rien ne bouge encore.
    if (this.holding) { input.clearPresses(); this.render(0, 0); return; }
    if (input.consume('pause') && !this.finished) this.setPaused(!this.paused);
    if (this.paused) { input.clearPresses(); return; }

    // Temps réellement écoulé depuis l'image précédente, pas la moyenne des dix dernières que Phaser donne par défaut :
    // un téléphone (90 ou 120 images/s) saute des images de temps en temps, et avec la moyenne le décor avançait d'autant
    // à une image en retard qu'à une image à l'heure, puis rattrapait, d'où une saccade du défilement (jusqu'à 9,6 px
    // d'écart, contre 1,4 px avec le temps réel). La moyenne ne sert que si le temps réel manque.
    const raw = this.game.loop.rawDelta;
    const deltaMs = raw > 0 ? raw : smoothedMs;
    this.acc += Math.min(deltaMs, 100) / 1000;
    let steps = 0;
    while (this.acc >= DT && steps < MAX_STEPS) {
      this.prev.x = this.player.x; this.prev.y = this.player.y;
      this.stepSim(DT);
      this.acc -= DT;
      steps++;
    }
    if (steps === MAX_STEPS) this.acc = 0;
    this.render(this.acc / DT, deltaMs / 1000);
  }

  /** Un pas de simulation à 60 Hz : seule source d'autorité pour les collisions, les états et les horloges. */
  stepSim(dt: number) {
    const p = this.player;
    if (!this.finished) this.elapsed += dt;
    for (const e of this.enemies) e.prevX = e.x;
    const wantInteract = (input.consume('interact') ? 1 : 0) + (input.consume('up') ? 1 : 0) > 0;

    if (this.pendingRespawn > 0) {
      this.pendingRespawn -= dt;
      if (this.pendingRespawn <= 0) this.respawn(true);
      return;
    }

    if (this.timers.length) {
      for (const tm of this.timers) tm.t -= dt;
      const due = this.timers.filter(tm => tm.t <= 0);
      this.timers = this.timers.filter(tm => tm.t > 0);
      for (const tm of due) tm.run();
    }
    // Transition de la pièce secrète : le niveau attend.
    if (this.room?.step(dt)) return;
    this.stepPlatforms(dt);
    // Interrupteurs de l'inventaire (réglages ouverts pendant la pause) : pris en compte au pas suivant.
    syncPerks(p.perks, this.pw);
    if (!this.pw('lotus')) p.shield = false;
    p.step(dt);
    // Difficile : une plongée en plané, une roulade, une glissade sur la glace comptent chacune pour une utilisation.
    this.hold('feather', p.gliding && p.perks.feather);
    this.hold('goggles', p.state === 'roll' && p.perks.goggles);
    this.hold('mittens', p.slipping && p.perks.mittens);
    this.stepBubble(dt);
    this.stepCrates(dt);
    this.stepDrops(dt);
    this.stepCrushers(dt);
    this.stepBelts(dt);
    this.stepBell(dt);

    for (const ev of p.events) {
      switch (ev.type) {
        case 'jump': this.puff(p.centerX, p.bottom, 5); sfx('jump'); if (p.perks.scarf) this.powerHint('scarf'); break;
        case 'airjump':
          this.spend('scarf');
          // Foulard des nuées : une bouffée de poussière sous les pieds.
          this.puff(p.centerX, p.bottom, 12);
          sfx('jump', { rate: 1.18 });
          break;
        case 'shield':
          this.spend('lotus');
          // Le voile éclate à la place d'un pétale : ce n'est pas un dégât.
          this.sparks.explode(16, p.centerX * RS, (p.bottom - VEIL_LIFT) * RS);
          if (this.veil) this.tweens.add({ targets: this.veil, scale: 1.5, alpha: 0, duration: 280, ease: 'Quad.easeOut' });
          sfx('bounce', { rate: 1.3 });
          break;
        case 'spring': this.puff(p.centerX, p.bottom, 10); break;
        case 'boost': this.spend('spring'); this.powerHint('spring'); break;
        case 'land':
          if (ev.speed > 260) { this.puff(p.centerX, p.bottom, 8); sfx('land_heavy'); }
          else if (ev.speed > 90) sfx('land');
          if (ev.speed > HAMMER_FALL && this.pw('hammer')) this.hammerLand();
          break;
        case 'roll': sfx('roll'); break;
        case 'pump': this.puff(p.centerX - Math.sign(p.vx) * 12, p.bottom, 4); sfx('roll', { rate: 1.25, vol: 0.55 }); break;
        case 'slide':
          sfx('slide');
          this.puff(p.centerX - p.facing * 10, p.bottom, 6);
          this.fx('fx_slide', p.centerX - p.facing * 26, p.bottom + 2, 0.55, { flip: p.facing < 0, originY: 1 });
          break;
        case 'pulse': this.lanternPulse(); break;
        case 'double': if (this.info.bubble && !this.fight) this.startBubble(); break;
        case 'hurt': this.onHurt(); break;
        case 'fell': this.onFell(); break;
        case 'break': this.breakBlock(ev.col, ev.row); sfx('wall'); break;
      }
    }
    p.events.length = 0;
    if (p.onGround && p.state === 'normal' && Math.abs(p.vx) > 50) {
      this.stepDist += Math.abs(p.vx) * dt;
      if (this.stepDist >= 44) { this.stepDist = 0; sfx(STEPS[this.stepCount++ % 3], { rate: 0.92 + Math.random() * 0.16 }); }
    } else this.stepDist = 30;
    this.chainTimer -= dt;
    if (this.pendingRespawn > 0 || this.finished) { this.stepEnemies(dt * this.foeSpeed); this.fight?.step(dt); for (const w of this.wardens) w.step(dt); return; }

    // Eau : y tomber renvoie à la dernière balise, comme une chute. Un bassin a un fond (`h`) : sur la carte bonus, l'étage
    // d'en dessous passe sous lui. Ailleurs, l'eau descend jusqu'en bas du niveau.
    for (const w of this.waters) {
      if (p.bottom > w.def.y + 16 && p.y < w.def.y + (w.def.h ?? Infinity) && p.x + p.w > w.def.x && p.x < w.def.x + (w.def.w ?? 0)) {
        this.puff(p.centerX, w.def.y, 10);
        // Forges : de la lave, pas de l'eau.
        this.onFell(this.art.lava ? 'fall' : 'splash');
        return;
      }
    }
    // Marée : l'eau qui monte dans le bassin emporte le panda resté au fond (la bulle d'air, elle, flotte).
    for (const td of this.tides) {
      const surface = td.def.y - td.level;
      if (td.level > 14 && p.bottom > surface + 16 && p.x + p.w > td.def.x && p.x < td.def.x + (td.def.w ?? 0)) {
        this.puff(p.centerX, surface, 10);
        this.onFell('splash');
        return;
      }
    }
    this.stepObjects(dt, wantInteract);

    // Collectes. Bocal à lucioles : celles qui sont à portée et à l'air libre volent vers le panda (jamais celles d'une
    // cache encore fermée par un bloc fissuré ou un passage secret : on l'ouvre d'abord).
    let pulling = false;
    if (this.pw('jar')) {
      const cx = p.centerX, cy = p.y + p.h / 2;
      for (const f of this.fireflies) {
        if (f.taken) continue;
        const d = Math.hypot(f.def.x - cx, f.def.y - cy);
        if (!this.pulled.has(f) && (d > JAR_RADIUS || this.insideBlock(f.def) || !this.inOpenAir(f.def))) continue;
        this.pulled.add(f);
        pulling = true;
        this.powerHint('jar');
        const step = Math.min(d, JAR_SPEED * dt);
        if (d > 0.01) { f.def.x += ((cx - f.def.x) / d) * step; f.def.y += ((cy - f.def.y) / d) * step; }
        f.baseY = f.def.y;
      }
    }
    this.hold('jar', pulling);
    for (const it of this.powerItems) {
      if (it.taken || this.insideBlock(it.def) || !overlaps(p.x, p.y, p.w, p.h, it.def.x - 20, it.def.y - 22, 40, 44)) continue;
      it.taken = true;
      if (it.def.type === 'heart') {
        // Cœur caché : un lotus de plus dans tout ce monde, compté dès maintenant.
        if (!this.finished && !isTraining(this.levelId)) markHeartFound(this.info.world);
        if (!tuning.assisted) { this.lotus = Math.min(this.lotus + 1, lotusPerLevel(this.info.world)); hud.set(this.lotusHud()); }
        sfx('fragment');
        this.sparks.explode(30, it.sprite.x, it.sprite.y);
        this.tweens.add({ targets: it.glow, alpha: 0, scale: 0.9, duration: 420, onComplete: () => it.glow.destroy() });
        this.collectFx(it.sprite, true);
        hud.set({ notice: 'Cœur caché trouvé : un lotus de plus dans ce monde' });
        continue;
      }
      const entry = POWER[it.def.power!];
      if (!this.finished && !isTraining(this.levelId)) markPowerFound(entry.id);
      if (entry.id === 'lotus') p.shield = true;
      // Lanterne-étoile : son lotus compte dès ce niveau.
      if (entry.id === 'star' && powerOn('star')) { this.lotus = Math.min(this.lotus + STAR_LOTUS, lotusPerLevel(this.info.world)); hud.set(this.lotusHud()); }
      sfx('fragment');
      this.sparks.explode(26, it.sprite.x, it.sprite.y);
      this.fx('fx_chest', it.def.x, it.def.y + 10, 0.7, { depth: Z.fx });
      this.tweens.add({ targets: it.glow, alpha: 0, scale: 0.8, duration: 420, onComplete: () => it.glow.destroy() });
      this.collectFx(it.sprite, true);
      // Message court, sur une ligne (la bande ne passe pas à la ligne) : l'effet est expliqué dans l'inventaire.
      hud.set({ notice: `Nouveau pouvoir : ${entry.the} (Réglages → Aventure)` });
    }
    for (const f of this.fireflies) {
      if (f.taken || !overlaps(p.x - 6, p.y - 6, p.w + 12, p.h + 12, f.def.x - 12, f.def.y - 12, 24, 24)) continue;
      f.taken = true;
      // Lucioles prises à la suite : le son monte d'un cran à chaque fois.
      this.chain = this.chainTimer > 0 ? Math.min(this.chain + 1, 10) : 0;
      this.chainTimer = 0.7;
      sfx('firefly', { rate: 1 + this.chain * 0.05, vol: f.value > 1 ? 1.4 : 1 });
      this.collected += f.value;
      this.collectFx(f.sprite);
    }
    for (const f of this.fragments) {
      if (f.taken || this.insideBlock(f.def) || !overlaps(p.x, p.y, p.w, p.h, f.def.x - 14, f.def.y - 16, 28, 32)) continue;
      f.taken = true;
      const frags = [...hud.get().fragments];
      frags[f.def.index ?? 0] = true;
      hud.set({ fragments: frags });
      sfx('fragment');
      this.sparks.explode(18, f.sprite.x, f.sprite.y);
      this.collectFx(f.sprite);
    }

    // Balises : allumage au passage, point de reprise.
    for (const c of this.checkpoints) {
      if (c.lit || Math.abs(p.centerX - c.def.x) > 26 || Math.abs(p.bottom - c.def.y) > 70) continue;
      c.lit = true;
      sfx('checkpoint');
      if (this.pw('lotus')) p.shield = true;
      this.respawnPoint = { x: c.def.x - 20, y: c.def.y };
      const cp = c.sprite.texture.key;
      c.sprite.play(cp + '_light').chain(cp + '_lit');
      this.sparks.explode(14, (c.def.x + 22) * RS, (c.def.y - 80) * RS);
    }

    // Fleurs élastiques : rebond quand on retombe dessus.
    for (const f of this.flowers) {
      f.cooldown = Math.max(0, f.cooldown - dt);
      if (f.cooldown > 0 || p.vy < 0) continue;
      // Les pieds touchent la corolle : en retombant dessus ou en marchant dedans.
      if (overlaps(p.x, p.bottom - 12, p.w, 12, f.def.x - f.w / 2, f.def.y - f.hit, f.w, f.hit)) {
        // Saut tenu ou appuyé en touchant la corolle : rebond appuyé, nettement plus haut.
        const high = p.springBounce();
        sfx('bounce');
        f.cooldown = 0.25;
        if (f.bounce === null) {
          // Planète : elle se tasse et reprend sa forme.
          this.tweens.killTweensOf(f.sprite);
          f.sprite.setScale(1.12, 0.8);
          this.tweens.add({ targets: f.sprite, scaleX: 1, scaleY: 1, duration: 320, ease: 'Back.easeOut' });
        } else f.sprite.play(f.bounce ?? (f.spring ? this.art.spring?.sheet ?? 'cl_spring' : 'flower_bounce'));
        this.puff(f.def.x, f.def.y - 20, high ? 12 : 6);
      }
    }

    this.stepGusts(dt);
    this.stepSocles(dt);
    this.stepEnemies(dt * this.foeSpeed);
    this.fight?.step(dt);
    for (const w of this.wardens) w.step(dt);

    // Portail final.
    if (this.exit) {
      const dx = Math.abs(p.centerX - this.exit.def.x);
      if (!this.exit.open && dx < 260) {
        this.exit.open = true;
        const glow = this.exit.glow;
        if (glow) {
          this.exit.veil?.setVisible(true).play('veil_open').chain('veil_idle');
          this.tweens.add({ targets: glow, alpha: 0.6, duration: 600 });
          this.tweens.add({ targets: glow, scaleX: 0.8, scaleY: 1.04, duration: 900, delay: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        } else this.exit.sprite.play('portal_open').chain('portal_idle');
      }
      if (dx < 16 && Math.abs(p.bottom - this.exit.def.y) < 60 && p.onGround) this.win();
    }

    // Plateforme lumineuse éteinte à portée de lanterne : on le dit, le pointillé seul ne s'explique pas.
    const lcx = p.centerX, lcy = p.y + p.h / 2;
    const lumiHint = this.lumis.some(l => !l.on && Math.hypot(l.def.x - lcx, l.def.y - lcy) <= tuning.lanternRadius + 70)
      ? 'Lanterne : fais apparaître la plateforme' : null;
    // Blocs fissurés : la lanterne effrite les passages secrets, la roulade rapide brise la terre fissurée.
    // Rien ne le disait par écrit : seule la pierre-indice le dessinait.
    // Dalles et sceaux : ce qu'il faut faire, écrit, tant que ce n'est pas fait.
    let sealHint: string | null = null;
    const close = (d: EntityDef, dx: number) => Math.abs(d.x - lcx) < dx && Math.abs(d.y - p.bottom) < 160;
    const nearSeal = this.seals.find(se => !se.awake
      && (close(se.def, 300) || this.slabs.some(sl => sl.def.target === se.def.id && close(sl.def, 220))));
    if (nearSeal) {
      const mine = this.slabs.filter(sl => sl.def.target === nearSeal.def.id);
      sealHint = !nearSeal.locked ? 'Lanterne : réveille le sceau'
        : mine.some(sl => sl.lit) ? `Allume les ${mine.length} dalles avant qu'elles s'éteignent`
        : 'Lanterne : allume les dalles à feuille pour libérer le sceau';
    }
    let crackHint: string | null = null;
    for (const b of this.blocks) {
      const code = this.world.code(b.col, b.row);
      if (code !== SECRET && code !== BREAKABLE) continue;
      // Écrit dès que le mur est en vue devant le panda (six tuiles), pas seulement à portée de lanterne : le joueur
      // doit savoir quoi faire avant d'y arriver.
      const dx = (b.col + 0.5) * TILE - lcx;
      if (dx > 6 * TILE || dx < -2 * TILE || Math.abs((b.row + 0.5) * TILE - lcy) > 3 * TILE) continue;
      // Roche fissurée sous une stalactite qui se détache : c'est elle qui la brise.
      const above = code === BREAKABLE && this.spikes.some(sp => sp.drop?.mode === 'hang' && Math.abs(sp.def.x - (b.col + 0.5) * TILE) < TILE && sp.y < b.row * TILE);
      crackHint = code === SECRET ? 'Lanterne près du mur fissuré : il s\'effrite et ouvre le passage'
        : above ? 'Arrête-toi sous la stalactite puis écarte-toi : en tombant, elle brise la roche fissurée'
        : 'Roulade : Bas en l\'air, puis tape Bas au sol pour lancer la boule ; dorée, elle brise la terre fissurée';
      break;
    }

    // Plané : expliqué par écrit après le premier saut, jusqu'à ce que le joueur ait vraiment plané une fois.
    if (!p.onGround && p.vy < -50) this.hasJumped = true;
    if (p.gliding) { this.glideTime += dt; if (this.glideTime > 0.4) markGlideKnown(); }
    const glideHint = tuning.glideUnlocked && this.hasJumped && !this.fight && !glideKnown()
      ? (this.info.glides ? 'En l\'air, rappuie sur Saut et garde appuyé : le panda plane' : 'En l\'air, garde Saut appuyé : le panda plane') : null;
    // Escargot : tant que le joueur n'a jamais rebondi sur une coquille, on explique comment faire.
    // Cloporte-tonnelet : la même chose, tant que le joueur n'a jamais rebondi sur un tonneau.
    let shellHint: string | null = null;
    const nearShell = this.enemies.find(e => e.kind === 'snail' && (isShellSpecies(e.species) ? !foeKnown(e.species) : !shellKnown())
      && Math.abs(e.x - p.centerX) < 260 && Math.abs(e.def.y - p.bottom) < 140);
    if (nearShell?.species === 'turtle') shellHint = nearShell.mode === 'shelter' ? 'Saute sur la carapace : elle te fait rebondir bien plus haut qu\'un saut'
      : 'Saute sur la tortue de vase : elle rentre dans sa carapace et te fait rebondir très haut';
    else if (nearShell?.species === 'hermit') shellHint = nearShell.mode === 'shelter' ? 'Saute sur la coquille : elle te fait rebondir bien plus haut qu\'un saut'
      : 'Saute sur le bernard-l\'ermite : il rentre dans sa coquille et te fait rebondir très haut';
    else if (nearShell?.species === 'lavasnail') shellHint = nearShell.mode === 'shelter' ? 'Saute sur la coquille : elle te fait rebondir bien plus haut qu\'un saut'
      : 'Saute sur l\'escargot de lave : il rentre dans sa coquille et te fait rebondir très haut';
    else if (nearShell?.species === 'louse') shellHint = nearShell.mode === 'shelter' ? 'Saute sur le tonneau : il te fait rebondir bien plus haut qu\'un saut'
      : 'Saute sur le cloporte : il se roule en tonneau et te fait rebondir très haut';
    else if (nearShell) shellHint = nearShell.mode === 'shelter' ? 'Saute sur la coquille : elle te fait rebondir bien plus haut qu\'un saut'
      : 'Saute sur l\'escargot : il rentre dans sa coquille et te fait rebondir très haut';
    // Liane : comment grimper et comment en partir, tant que le joueur n'en a jamais sauté.
    if (p.vineJumps > 0) markVineKnown();
    let vineHint: string | null = null;
    if (!vineKnown()) {
      if (p.state === 'climb') vineHint = 'Saut tenu : grimpe · Bas : descends · Direction + Saut : saute';
      else if (this.vines.some(v => Math.abs(v.x - p.centerX) < 200 && p.bottom > v.top && p.y < v.bottom + 60)) vineHint = 'Saute sur la liane pour t\'y accrocher';
    }
    // Debout en haut d'une échelle : comment la redescendre.
    if (!vineHint && p.onGround && this.vines.some(v => v.exit !== undefined && Math.abs(v.x - p.centerX) < 26 && Math.abs(v.exit - p.bottom) < 3)) {
      vineHint = 'Bas : descends l\'échelle';
    }
    // Courant ascendant : comment s'en servir, tant que le joueur n'y est jamais vraiment monté.
    if (p.windRide > 0.6) markWindKnown();
    let windHint: string | null = null;
    if (!windKnown() && this.winds.some(w => !w.carry && p.centerX > w.x0 - 200 && p.centerX < w.x1 + 60 && p.bottom > w.top && p.y < w.bottom)) {
      windHint = 'Saut tenu dans le courant : le panda plane et monte';
    }
    // Fleur : le rebond appuyé, tant que le joueur ne l'a jamais fait.
    if (p.springs > 0) markSpringKnown();
    let springHint: string | null = null;
    if (!springKnown() && this.flowers.some(f => Math.abs(f.def.x - p.centerX) < 220 && Math.abs(f.def.y - p.bottom) < 220)) {
      springHint = this.art.bounce ? 'Saut en touchant le tremplin : le rebond monte bien plus haut' : 'Saut en touchant la fleur : le rebond monte bien plus haut';
    }
    // Caisse : comment la pousser, tant que le joueur ne l'a jamais fait.
    const pushHint = !pushKnown() && this.crates.some(c => Math.abs(c.x - p.centerX) < 200 && Math.abs(c.y - p.bottom) < 100)
      ? 'Avance contre la caisse : le panda la pousse' : null;
    // Ce que le niveau apporte de nouveau, écrit au départ.
    // Prismes : à expliquer tant que le joueur n'en a pas réveillé trois.
    // Les miroirs lunaires du marais (O24) sont des prismes sous une autre forme : expliqués à part, avec leurs mots.
    const mirror = !!this.art.prism;
    const lamp = !!this.art.memory;
    const prismHint = !(lamp ? memoryKnown() : mirror ? mirrorKnown() : prismKnown()) && this.prisms.some(pr => !pr.on && pr.wake <= 0 && !this.prismLocked(pr) && Math.abs(pr.def.x - lcx) < 260 && Math.abs(pr.def.y - p.bottom) < 200)
      ? lamp ? 'Lanterne : la mémoire des lanternes rallume la lanterne-souvenir, son pont de lumière apparaît' : (mirror ? 'Lanterne : fais briller le miroir, son reflet tend un pont de nacre sur l\'eau' : 'Lanterne : fais résonner le prisme, il fait apparaître les ponts de cristal') : null;
    const nearRelay = this.relays.find(rl => !rl.lit && Math.abs(rl.def.x - lcx) < 220 && Math.abs(rl.def.y - p.bottom) < 160);
    const relayHint = !nearRelay ? null : this.prisms.some(pr => pr.def.id === nearRelay.def.target)
      ? (this.art.prism ? 'Lanterne : allume la pierre-reflet ; quand toutes brillent, le miroir s\'éveille' : 'Lanterne : allume le relais ; quand tous ses relais brillent, le prisme s\'éveille')
      : this.level.theme === 'lagoon' ? 'Lanterne : rallume le corail ; quand tous ses coraux brillent, la planche se met en marche'
      : this.level.theme === 'forge' ? 'Lanterne : le cœur de braise rallume la forge ; quand toutes ses forges flambent, la dalle se met en marche'
      : this.level.theme === 'sanctuary' ? 'Lanterne : rallume la lanterne ancestrale ; quand toutes brillent, la dalle se met en marche'
      : 'Lanterne : allume le relais ; quand tous ses relais brillent, le mécanisme se met en marche';
    const linkHint = this.info.link && !linkKnown() && this.levers.some(l => !l.used && Math.abs(l.def.x - lcx) < 300 && Math.abs(l.def.y - p.bottom) < 220)
      ? 'Lanterne : son onde actionne les leviers à distance' : null;
    // Plateforme encore arrêtée : dire ce qui la met en marche.
    const sleeper = this.movers.find(m => m.asleep && Math.abs(m.def.x - p.centerX) < 320 && Math.abs(m.def.y - p.bottom) < 260);
    const liftHint = !sleeper ? null : this.levers.some(l => !l.used && l.def.target === sleeper.def.id)
      ? (this.info.link ? 'Lanterne : son onde actionne le levier, la poulie met la plateforme en marche' : 'Actionne le levier : la poulie met la plateforme en marche')
      : this.relays.some(rl => !rl.lit && rl.def.target === sleeper.def.id) ? 'Lanterne : allume les relais, ils mettent la plateforme en marche' : null;
    const tiltHint = !tiltKnown() && this.tilts.some(tl => tl.def.x - p.centerX < 240 && tl.def.x - p.centerX > -TILT_W && Math.abs(tl.def.y - p.bottom) < 120)
      ? 'Dalle basculante : elle craque puis bascule sous ton poids ; traverse-la sans t\'arrêter' : null;
    const crush = this.crushers.find(c => c.def.x - p.centerX < 260 && c.def.x - p.centerX > -30
      && Math.abs((c.def.kind === 3 ? c.def.y : c.def.y + (c.def.h ?? 150) + CRUSH_LEN) - p.bottom) < 120);
    // Forges : le piston, la coulée et la grille de vapeur, expliqués tant que le joueur n'en a pas passé trois.
    const crushHint = !crush || (crush.def.kind === 4 ? pendulumKnown() : crush.def.kind ? ventKnown() : crusherKnown()) ? null
      : crush.def.kind === 4 ? 'Le pendule balaie le passage : passe quand sa boule est remontée, ou baisse-toi dessous'
      : crush.def.kind === 1 ? 'Le piston tremble puis frappe : passe dessous pendant qu\'il remonte'
      : crush.def.kind === 2 ? 'Le filet de lave s\'allonge : la coulée va descendre, passe quand elle s\'est figée et retirée'
      : crush.def.kind === 3 ? 'La grille siffle : un jet de vapeur va jaillir, passe quand il est retombé'
      : 'Le cristal s\'illumine puis tombe : passe dessous pendant qu\'il remonte';
    const belt = beltKnown() ? undefined : this.belts.find(b => b.def.x - p.centerX < 240 && b.def.x + (b.def.w ?? 0) - p.centerX > -20 && Math.abs(b.def.y - p.bottom) < 100);
    const beltHint = !belt ? null : belt.dir > 0
      ? 'Le tapis de laiton t\'emporte : laisse-toi porter jusqu\'à son bout' : 'Le tapis de laiton défile vers toi : avance sans t\'arrêter, il te ramène en arrière';
    // Stalactites qui se détachent : écrit tant que le joueur n'en a pas évité deux.
    let dropHint: string | null = null;
    if (!dropKnown()) {
      if (this.spikes.some(sp => sp.drop?.mode === 'shake' && Math.abs(sp.def.x - p.centerX) < 160)) dropHint = 'La stalactite tremble : ne reste pas dessous !';
      else if (this.spikes.some(sp => sp.drop?.mode === 'hang' && sp.def.x - p.centerX < 260 && sp.def.x - p.centerX > -40 && p.y > sp.y && p.y - sp.y < 300)) {
        dropHint = 'Des gravillons tombent : la stalactite va se détacher, passe dessous sans t\'arrêter';
      }
    }
    // Carnet des rencontres : un ennemi passé à l'écran y entre.
    const view = this.cameras.main.worldView;
    for (const e of this.enemies) {
      if (this.seenFoes.has(foeId(e)) || !view.contains(e.sprite.x, e.sprite.y)) continue;
      this.seenFoes.add(foeId(e));
      markFoeSeen(foeId(e));
    }
    for (const w of this.wardens) {
      if (this.seenFoes.has(w.species) || !view.contains(w.sprite.x, w.sprite.y)) continue;
      this.seenFoes.add(w.species);
      markFoeSeen(w.species);
    }
    // Ennemis des grottes et du crépuscule de la forêt : ce que fait chacun, écrit tant que le joueur n'en a pas passé deux.
    let foeHint: string | null = null;
    for (const e of this.enemies) {
      if (e.mode === 'shelter' || Math.abs(e.def.y - p.bottom) > 140) continue;
      const lo = e.def.minX ?? e.def.x - 96, hi = e.def.maxX ?? e.def.x + 96;
      if (p.centerX < lo - 260 || p.centerX > hi + 40) continue;
      // Forêt et entrée des grottes : les premiers ennemis du jeu, expliqués comme les autres.
      // Cloporte-tonnelet : sa consigne est celle du rebond (`shellHint`, plus haut), comme pour l'escargot.
      if (isShellSpecies(e.species)) continue;
      // Carte bonus : la consigne de l'ennemi du thème (carnet), pas celle de l'ennemi dont il a le comportement.
      if (e.look) { if (!foeKnown(e.look)) foeHint = (e.mode === 'warn' && LOOK_WARN[e.look]) || foeTip(e.look); if (foeHint) break; continue; }
      if (e.species) {
        // Îles-nuages et marais : la consigne de l'espèce, pas celle de l'ennemi dont elle a le comportement.
        if (!foeKnown(e.species)) foeHint = this.skyFoeHint(e);
      } else if (e.kind === 'roncebulle' && !foeKnown('roncebulle')) {
        foeHint = e.mode === 'warn' ? 'La Roncebulle se ramasse : saute par-dessus maintenant !'
          : 'Roncebulle : saute par-dessus, ou Lanterne pour la calmer et passer sans risque';
      } else if (e.kind === 'branchotin' && !foeKnown('branchotin')) {
        foeHint = e.mode === 'warn' ? 'Les feuilles du Branchotin frémissent : il va foncer, saute par-dessus !'
          : e.mode === 'rest' ? 'Le Branchotin reprend son souffle : passe maintenant'
          : 'Branchotin : saute par-dessus quand il fonce, ou Lanterne pour le calmer';
      } else if (e.kind === 'eclatillon' && !foeKnown('eclatillon')) {
        foeHint = e.mode === 'warn' ? 'Les élytres de l\'Éclatillon s\'allument : il va bondir vers toi, écarte-toi !'
          : 'Éclatillon : il bondit quand tu approches ; Lanterne pour le calmer, ou passe après son bond';
      } else if (e.kind === 'crab' && !foeKnown('crab')) {
        // Un prisme à portée d'onde : c'est lui qu'on montre, sa résonance calme le crabe de loin.
        const prism = this.prisms.some(q => !q.on && !this.relays.some(r => r.def.target === q.def.id) && Math.hypot(e.x - q.def.x, e.def.y - q.def.y) <= PRISM_CHAIN);
        foeHint = e.mode === 'warn' ? 'Le crabe-géode tremble : recule, il va pincer de côté !'
          : prism ? 'Crabe-géode : fais résonner le prisme avec la lanterne, l\'onde le fait rentrer sous sa carapace'
          : foeTip('crab');
      }
      else if (e.kind === 'shade' && !foeKnown('shade')) foeHint = e.mode === 'warn' ? 'La luciole d\'ombre s\'assombrit : baisse-toi, elle va traverser !' : foeTip('shade');
      else if (e.kind === 'top' && !foeKnown('top')) foeHint = foeTip('top');
      else if (e.kind === 'slug' && !foeKnown('slug')) {
        foeHint = e.mode === 'warn' ? 'La limace-cristal se ramasse : attends, elle va s\'étirer d\'un coup !'
          : foeTip('slug');
      } else if (e.kind === 'mole' && !foeKnown('mole')) {
        foeHint = e.mode === 'warn' ? 'Le monticule tremble devant toi : arrête-toi, la taupe de géode surgit là !'
          : e.mode === 'dash' ? 'La taupe de géode est sortie : saute par-dessus, ou calme-la avec la lanterne'
          : foeTip('mole');
      }
      else if (e.kind === 'hog' && !foeKnown('hog')) {
        foeHint = e.mode === 'warn' ? 'Le hérisson se met en boule : il va foncer droit devant, saute par-dessus !'
          : e.mode === 'rest' ? 'Le hérisson se relève au bout de sa course : saute par-dessus maintenant'
          : foeTip('hog');
      } else if (e.kind === 'crow' && !foeKnown('crow')) {
        foeHint = e.mode === 'warn' ? 'Le corbeau bat des ailes : il va piquer là où tu es, ne t\'arrête pas !'
          : foeTip('crow');
      } else if (e.kind === 'squirrel' && !foeKnown('squirrel')) {
        foeHint = e.mode === 'warn' ? 'L\'écureuil se ramasse sur son ressort : passe dessous quand il bondit !'
          : e.mode === 'dash' ? 'L\'écureuil est en l\'air : file dessous maintenant'
          : foeTip('squirrel');
      } else if (e.kind === 'puppet' && !foeKnown('puppet')) {
        foeHint = e.mode === 'warn' ? 'Le Poupon-poulie frémit : il va descendre, ne reste pas dessous !'
          : foeTip('puppet');
      } else if (e.kind === 'beetle' && !foeKnown('beetle')) {
        foeHint = foeTip('beetle');
      } else if (e.kind === 'paperbird' && !foeKnown('paperbird')) {
        foeHint = e.mode === 'rest' && e.timer <= PB_WARN ? 'L\'oiseau de papier bat des ailes : il repart, baisse-toi !'
          : foeTip('paperbird');
      } else if (e.kind === 'windbag' && !foeKnown('windbag')) {
        foeHint = e.mode === 'warn' ? 'Le ballotin se gonfle : accroupis-toi, son souffle va te repousser !'
          : e.mode === 'dash' ? 'Accroupi, tu résistes au souffle du ballotin'
          : foeTip('windbag');
      } else if (e.kind === 'spider' && !foeKnown('spider')) {
        foeHint = e.mode === 'warn' ? 'L\'araignée frémit : elle va descendre, ne reste pas dessous !'
          : foeTip('spider');
      }
      if (foeHint) break;
    }
    // Limace endormie : son dos de gelée fait rebondir ; écrit tant que le joueur ne l'a jamais fait.
    let jellyHint: string | null = null;
    if (!jellyKnown()) {
      const slug = this.enemies.find(e => e.kind === 'slug' && Math.abs(e.x - p.centerX) < 260 && Math.abs(e.def.y - p.bottom) < 160);
      // Ver luisant des galeries (0.97.0) : même geste, sous son nom.
      if (slug?.look) jellyHint = slug.mode === 'shelter' ? 'Saute sur le ver luisant endormi : son dos moelleux te fait rebondir' : foeKnown(slug.look) ? 'Lanterne : le ver luisant s\'endort, et son dos moelleux te fait rebondir' : null;
      else if (slug) jellyHint = slug.mode === 'shelter' ? 'Saute sur la limace endormie : son dos de gelée te fait rebondir' : foeKnown('slug') ? 'Lanterne : la limace-cristal s\'endort, et son dos de gelée te fait rebondir' : null;
    }
    const introHint = this.info.intro && p.centerX < this.level.spawn.x + 10 * TILE ? this.info.intro : null;
    // Entraînement : la consigne du tronçon où se trouve le panda passe avant les explications habituelles, et la main
    // montre l'endroit où agir en allant et venant vers lui.
    const lesson = this.level.lessons?.find(l => p.centerX >= l.x0 && p.centerX < l.x1) ?? null;
    const lessonHint = lesson?.text ?? null;
    if (this.tutoHand) {
      const at = lesson?.at;
      this.tutoHand.setVisible(!!at && !this.finished);
      if (at) {
        const bob = (Math.sin(this.time.now / 160) + 1) * 9;
        this.tutoHand.setPosition((at.x + 6 + bob) * RS, (at.y + 6 + bob) * RS);
      }
    }
    const wardenHint = this.wardens.find(w => w.active && w.inside(p.centerX))?.hint ?? null;
    // Rafales : se baisser au sol pour leur résister, tant que le joueur ne l'a jamais fait.
    if (this.gustBraced > 0.5) markGustKnown();
    const gust = gustKnown() ? undefined : this.gusts.find(g => p.centerX > (g.def.minX ?? g.def.x - 200) - 160 && p.centerX < (g.def.maxX ?? g.def.x + 200) + 20 && Math.abs(g.def.y - p.bottom) < GUST_HIGH);
    const gustHint = !gust ? null : gust.mode === 'calm' ? (this.art.current ? 'Un courant marin va passer : quand l\'eau se trouble, accroupis-toi (Bas) pour lui résister'
      : this.art.avalanche ? 'Une avalanche va dévaler : quand le tas de neige tremble, accroupis-toi (Bas) pour lui résister'
      : this.art.storm ? 'Une tempête de sable va se lever : quand le sable monte, accroupis-toi (Bas) pour lui résister'
      : 'Le panneau montre le vent : quand il frémit, accroupis-toi (Bas) pour lui résister')
      : this.art.current ? 'Bas : accroupis-toi, le courant ne te pousse plus'
      : this.art.avalanche ? 'Bas : accroupis-toi, l\'avalanche ne te pousse plus' : 'Bas : accroupis-toi, le vent ne te pousse plus';
    // Souffle des aurores : éveiller le socle, puis se laisser porter, tant que le joueur ne l'a jamais fait.
    // Forges : le geyser, que seul le cœur de braise réveille (W09-04).
    const geyser = !!this.art.geyser;
    if (this.auroraRide > 0.5) { if (geyser) markEmberKnown(); else markAuroraKnown(); }
    const sleepy = geyser ? !!this.info.ember && !emberKnown() : !!this.info.aurora && !auroraKnown();
    const socle = sleepy ? this.socles.find(sc => Math.abs(sc.def.x - p.centerX) < 260 && Math.abs(sc.def.y - p.bottom) < 220) : undefined;
    const auroraHint = !socle ? null : socle.timer > 0
      ? (geyser ? 'Saute dans le jet de vapeur : il te porte vers le haut, sans planer' : 'Saute dans le courant d\'aurore : il te porte vers le haut, sans planer')
      : (geyser ? 'Lanterne : le cœur de braise réveille le geyser, son jet de vapeur te portera' : 'Lanterne : éveille le socle, son courant d\'aurore te portera');
    if (springHint && this.flowers.some(f => f.spring)) springHint = this.art.storm ? 'Saut en touchant la dune : le rebond monte bien plus haut' : 'Saut en touchant la liane : le rebond monte bien plus haut';
    const echoHint = this.info.echo && !echoKnown() && this.echoes.some(e => Math.abs(e.def.x - lcx) < 320 && Math.abs(e.def.y - p.bottom) < 200)
      ? 'Lanterne : l\'écho des dunes fait monter le sable chantant en dalle' : null;
    if (p.slipping && p.onGround && Math.abs(p.vx) > 100 && ++this.slipFrames > 90) markSlipKnown();
    if (p.slipping && p.perks.mittens) this.powerHint('mittens');
    const slipHint = !slipKnown() && p.ices.some(i => i.x0 - lcx < 260 && i.x1 - lcx > -20 && Math.abs(i.y - p.bottom) < 100)
      ? 'Glace glissante : tu glisses longtemps avant de t\'arrêter, freine tôt et saute sans hésiter' : null;
    const heatHint = this.info.heat && !heatKnown() && this.glooms.some(g => !g.gone && Math.abs(g.def.x - lcx) < 320 && Math.abs(g.def.y - p.bottom) < 200)
      ? 'Lanterne : sa chaleur fait fondre la glace qui barre le chemin' : null;
    // Lagune : la bulle d'air devant une nappe d'eau trop large pour un saut ; la marée devant son bassin.
    const wide = this.waters.find(w => (w.def.w ?? 0) >= 4 * TILE && w.def.x - lcx < 260 && w.def.x + (w.def.w ?? 0) - lcx > -20 && Math.abs(w.def.y - p.bottom) < 120);
    const bubbleHint = !this.info.bubble || bubbleKnown() || !wide ? null : this.bubbleT > 0
      ? 'Dans la bulle, marche sur l\'eau jusqu\'à l\'autre rive avant qu\'elle n\'éclate' : 'Lanterne deux fois de suite : une bulle d\'air t\'enferme, elle flotte sur l\'eau quelques secondes';
    const tide = tideKnown() ? undefined : this.tides.find(td => td.def.x - lcx < 300 && td.def.x + (td.def.w ?? 0) - lcx > -20 && Math.abs(td.def.y - p.bottom) < 160);
    const tideHint = !tide ? null : tide.level > 4 ? 'La marée monte : attends qu\'elle redescende, le poteau montre où en est l\'eau'
      : 'Marée basse : traverse le bassin maintenant, l\'eau remonte vite le long du poteau';
    const moonHint = this.info.moon && !moonKnown() && this.glooms.some(g => !g.gone && Math.abs(g.def.x - lcx) < 320 && Math.abs(g.def.y - p.bottom) < 200)
      ? 'Lanterne : la lumière lunaire dissipe l\'ombre qui barre le chemin' : null;
    const other = lessonHint ?? this.fight?.hint ?? wardenHint ?? echoHint ?? heatHint ?? bubbleHint ?? tideHint ?? slipHint ?? moonHint ?? auroraHint ?? gustHint ?? vineHint ?? windHint ?? springHint ?? pushHint ?? dropHint ?? crushHint ?? beltHint ?? tiltHint ?? jellyHint ?? foeHint ?? linkHint ?? liftHint ?? relayHint ?? prismHint ?? lumiHint ?? crackHint ?? sealHint ?? shellHint ?? introHint;
    // Touche affichée devant la consigne (sur écran tactile, l'image du bouton) : Espace pour un saut, E pour la lanterne,
    // Bas pour la roulade, rien pour le reste (texte d'introduction du niveau).
    const otherKey = !other ? null : other === lessonHint ? (lesson?.key ? LESSON_KEYS[lesson.key] : null)
      : other === gustHint ? '↓' : other.startsWith('Saut') ? 'Espace' : /lanterne/i.test(other) ? 'E' : other.startsWith('Roulade') ? '↓' : null;

    hud.set({
      vigour: this.vigour, fireflies: this.collected,
      lanternReady: 1 - p.lanternCooldown / tuning.lanternCooldown,
      glides: this.info.glides ? Math.max(0, p.glideCharges) : 0,
      glidesMax: tuning.glideUnlocked ? this.info.glides ?? 0 : 0,
      prompt: this.target?.label ?? other ?? (this.level.lessons ? null : glideHint),
      promptKey: this.target ? (this.target.locked ? null : 'F') : other ? otherKey : glideHint && !this.level.lessons ? 'Espace' : 'E',
      tutoKey: this.finished ? null : lesson?.key ?? null,
    });
  }

  /**
   * Caisses : elles tombent quand rien ne les porte et le panda les pousse en avançant contre elles, au sol, à
   * PUSH_SPEED au plus. Une caisse s'arrête contre un mur ou une autre caisse ; le panda est alors bloqué contre elle.
   */
  private stepCrates(dt: number) {
    const p = this.player, w = this.world;
    this.pushing = false;
    const blocked = (c: Crate, x: number, y: number) => w.rectHitsSolid(x - CRATE / 2, y - CRATE + 1, CRATE, CRATE - 2)
      || this.crates.some(o => o !== c && Math.abs(o.x - x) < CRATE - 0.5 && Math.abs(o.y - y) < CRATE - 0.5);
    for (const c of this.crates) {
      // Chute : rien sous la caisse (tuile pleine ou autre caisse).
      const below = w.rectHitsSolid(c.x - CRATE / 2 + 2, c.y, CRATE - 4, 1)
        || this.crates.some(o => o !== c && Math.abs(o.x - c.x) < CRATE - 4 && Math.abs(o.y - CRATE - c.y) < 1);
      if (!below || c.vy < 0) {
        c.vy = Math.min(c.vy + tuning.gravity * dt, tuning.terminalSpeed);
        let ny = c.y + c.vy * dt;
        if (blocked(c, c.x, ny)) {
          // Posée : sur le haut de la tuile ou de la caisse rencontrée.
          ny = Math.floor(ny / TILE) * TILE;
          for (const o of this.crates) if (o !== c && Math.abs(o.x - c.x) < CRATE - 4 && ny > o.y - CRATE) ny = o.y - CRATE;
          c.vy = 0;
        }
        c.y = ny;
        if (c.y > w.height + 200) { c.y = w.height + 200; c.vy = 0; }
      }
      // Tombée dans un vide, ou plus bas que son étage pour une caisse `home` : elle revient à sa place dès que la
      // place est libre, sans attendre une réapparition du panda (0.71.1, W03-06 : poussée vers l'entrée, elle
      // tombait au plancher d'en bas et le grenier n'avait plus de caisse).
      const lost = c.y >= w.height + 200 || (c.def.home && c.vy === 0 && c.y > c.def.y + TILE / 2);
      if (lost && !blocked(c, c.def.x, c.def.y)
        && !(p.x + p.w > c.def.x - CRATE / 2 && p.x < c.def.x + CRATE / 2 && p.bottom > c.def.y - CRATE && p.y < c.def.y)) {
        c.x = c.def.x; c.y = c.def.y; c.vy = 0;
        c.sprite.setAlpha(0);
        this.tweens.add({ targets: c.sprite, alpha: 1, duration: 350 });
      }
      // Poussée : le panda, au sol, entre dans le flanc de la caisse.
      const l = c.x - CRATE / 2, r = c.x + CRATE / 2;
      if (p.bottom > c.y - CRATE + 6 && p.y < c.y && p.x + p.w > l && p.x < r) {
        const fromLeft = p.centerX < c.x;
        const want = fromLeft ? p.x + p.w - l : p.x - r;
        let moved = 0;
        if (p.onGround && c.vy === 0 && Math.sign(p.vx) === Math.sign(want)) {
          const step = Math.sign(want) * Math.min(Math.abs(want), PUSH_SPEED * dt);
          if (!blocked(c, c.x + step, c.y)) moved = step;
          c.x += moved;
          if (moved) { c.pushed += Math.abs(moved); this.pushing = true; }
          else if (Math.abs(p.vx) > 5) this.pushing = true;
        }
        // Le reste du recouvrement repousse le panda.
        if (fromLeft) p.x = Math.min(p.x, c.x - CRATE / 2 - p.w); else p.x = Math.max(p.x, c.x + CRATE / 2);
        if (Math.abs(p.vx) > PUSH_SPEED) p.vx = Math.sign(p.vx) * PUSH_SPEED;
        p.facing = fromLeft ? 1 : -1;
      }
      c.plat.x = c.x - CRATE / 2; c.plat.y = c.y - CRATE;
      c.sprite.setPosition(c.x * RS, c.y * RS);
      if (c.pushed > 60) markPushKnown();
    }
  }

  /**
   * Stalactites qui se détachent. Une pluie de gravillons les signale de loin ; quand le panda passe dessous, elles
   * tremblent DROP_SHAKE s puis tombent : qui avance passe, qui s'arrête dessous est touché. En se brisant au sol,
   * elles cassent la roche fissurée qu'elles touchent.
   */
  private stepDrops(dt: number) {
    const p = this.player, w = this.world;
    for (const sp of this.spikes) {
      const d = sp.drop;
      if (!d || d.mode === 'gone') continue;
      const cx = sp.def.x;
      if (d.mode === 'hang') {
        d.trickle -= dt;
        if (d.trickle <= 0) {
          d.trickle = 1.6 + Math.random() * 1.4;
          if (Math.abs(cx - p.centerX) < 600) this.pebbles(cx, sp.y + 30, 1);
        }
        if (Math.abs(cx - p.centerX) < DROP_NEAR && p.y > sp.y && p.state !== 'respawn') {
          d.mode = 'shake'; d.t = DROP_SHAKE;
          sfx('crack');
          this.pebbles(cx, sp.y + 30, 3);
        }
      } else if (d.mode === 'shake') {
        d.t -= dt;
        sp.img.x = cx * RS + Math.sin(d.t * 70) * 3;
        // Elle penche d'un côté puis revient : l'image 1 de la planche, en alternance avec l'image droite.
        sp.img.setFrame(Math.sin(d.t * 26) > 0 ? 1 : 0);
        if (d.t <= 0) { d.mode = 'fall'; d.vy = 0; sp.img.x = cx * RS; sp.img.setFrame(2); sp.stub?.setVisible(true); }
      } else {
        d.vy = Math.min(d.vy + tuning.gravity * DROP_GRAVITY * dt, tuning.terminalSpeed * DROP_GRAVITY);
        sp.y += d.vy * dt;
        // La pointe seule (image 2) part de l'endroit où elle pendait, sous son morceau de plafond.
        const k = sp.def.scale ?? 1;
        sp.img.y = (sp.y - 14 * k) * RS - STAL_EMBED + STAL_TIP_TOP * STAL_SCALE * k;
        // Au sol : sur une tuile pleine ou fissurée sous la pointe, ou sur une plateforme.
        const tip = sp.y + sp.h;
        const onPlat = w.platforms.some(pl => !pl.off && tip >= pl.y && tip - d.vy * dt <= pl.y && cx > pl.x && cx < pl.x + pl.w);
        if (w.rectHitsSolid(sp.x, tip - 2, SPIKE_W, 2) || onPlat || tip > w.height) {
          d.mode = 'gone';
          sp.img.setVisible(false);
          sfx('collapse');
          this.cameras.main.shake(90, 0.003);
          this.shatter(cx, tip);
          const row = Math.floor(tip / TILE);
          for (let c = Math.floor((cx - 40) / TILE); c <= Math.floor((cx + 40) / TILE); c++) {
            if (w.code(c, row) === BREAKABLE) this.breakBlock(c, row);
          }
          if (!overlaps(p.x, p.y, p.w, p.h, sp.x - 30, sp.y - 40, SPIKE_W + 60, sp.h + 80)) this.drops++;
          if (this.drops >= 2) markDropKnown();
        }
      }
    }
  }

  /** Éclats d'une stalactite brisée. */
  private shatter(x: number, y: number) {
    // Les quatre images d'éclats de la planche P09, posées sur le sol à l'endroit de l'impact.
    this.fx('stal_impact', x, y + 2, 0.95, { originY: 92 / 96, depth: Z.object + 0.3 });
    this.puff(x, y, 10);
  }

  /** Gravillons qui tombent du plafond. */
  private pebbles(x: number, y: number, n: number) {
    for (let k = 0; k < n; k++) {
      const g = this.add.image((x + (Math.random() - 0.5) * 22) * RS, y * RS, 'cv_rock', 6).setScale(0.09 + Math.random() * 0.06).setDepth(Z.object - 0.1);
      this.tweens.add({ targets: g, y: g.y + (70 + Math.random() * 40) * RS, alpha: 0, delay: k * 90, duration: 520, ease: 'Quad.easeIn', onComplete: () => g.destroy() });
    }
  }

  /** Stalactites à raccrocher à la réapparition : celles au-delà de la balise. */
  private resetDrops() {
    for (const sp of this.spikes) {
      const d = sp.drop;
      if (!d || d.mode === 'hang' || sp.def.x < this.respawnPoint.x) continue;
      d.mode = 'hang'; d.vy = 0;
      sp.y = sp.def.y + 14 * (sp.def.scale ?? 1);
      sp.img.setPosition(sp.def.x * RS, sp.def.y * RS - STAL_EMBED).setFrame(0).setVisible(true);
      sp.stub?.setVisible(false);
    }
  }

  /** Caisses à remettre en place à la réapparition : celles qui sont au-delà de la balise, et celles tombées dans un vide. */
  private resetCrates() {
    for (const c of this.crates) {
      if (c.def.x < this.respawnPoint.x && c.y < this.world.height) continue;
      c.x = c.def.x; c.y = c.def.y; c.vy = 0;
      c.plat.x = c.x - CRATE / 2; c.plat.y = c.y - CRATE;
      c.sprite.setPosition(c.x * RS, c.y * RS);
    }
  }

  /** Plateformes mobiles, fragiles et lumineuses. À faire avant le pas du panda, pour qu'il soit emporté avec elles. */
  private stepPlatforms(dt: number) {
    const p = this.player;
    this.stepTides(dt);
    for (const m of this.movers) {
      m.prevX = m.x; m.prevY = m.y;
      if (m.asleep) continue;
      m.t += dt;
      const k = 0.5 - 0.5 * Math.cos((m.t / (m.def.period ?? 5)) * Math.PI * 2);
      const nx = m.def.x + (m.def.dx ?? 0) * k, ny = m.def.y + (m.def.dy ?? 0) * k;
      if (p.platform === m.plat && p.onGround) p.carry(nx - m.x, ny - m.y);
      else if (ny < m.y && p.vy >= 0 && p.bottom <= m.y + 0.01 && p.bottom > ny && p.x + p.w > nx - m.w / 2 && p.x < nx + m.w / 2) {
        // La plateforme monte sous ses pieds entre deux pas : il se pose dessus.
        p.y = ny - p.h;
      }
      m.x = nx; m.y = ny;
      m.plat.x = nx - m.w / 2; m.plat.y = ny;
    }

    for (const f of this.fragiles) {
      if (f.state === 'idle') {
        if (p.platform === f.plat && p.onGround) {
          f.state = 'shake'; f.timer = this.fragArt(f.def)?.shake ?? 0.45; f.sprite.setFrame(1); sfx('crack');
          // Sablier chantant : le sable qui s'écoule (dunes) porte plus longtemps.
          if (this.fragArt(f.def)?.sheet === 'du_drain' && this.pw('hourglass')) { f.timer *= HOURGLASS_TIME; this.spend('hourglass'); this.powerHint('hourglass'); }
        }
      } else if (f.state === 'shake') {
        f.timer -= dt;
        // Nuage solide : troué dès qu'on s'y pose, presque parti juste avant de céder.
        const fa = this.fragArt(f.def);
        if (fa?.fade && f.timer < 0.3) f.sprite.setFrame(2);
        if (f.timer <= 0) {
          f.state = 'gone'; f.timer = 3.5; f.plat.off = true;
          sfx('collapse');
          if (fa?.fade) {
            // Nuage solide : il s'effiloche sur place.
            this.tweens.add({ targets: f.sprite, alpha: 0, scaleX: f.sprite.scaleX * 1.08, duration: 260, ease: 'Sine.easeOut' });
          } else if (fa) {
            // Pont de cordes : il se rompt en deux, les moitiés tombent.
            f.sprite.setFrame(2);
            this.tweens.add({ targets: f.sprite, y: f.sprite.y + 60, alpha: 0, delay: 200, duration: 600, ease: 'Quad.easeIn' });
          } else {
            f.sprite.play('fragile_break');
            this.tweens.add({ targets: f.sprite, alpha: 0, delay: 380, duration: 400 });
          }
          this.puff(f.def.x, f.def.y + 10, 6);
        }
      } else {
        f.timer -= dt;
        if (f.timer <= 0) this.restoreFragile(f);
      }
    }

    for (const tl of this.tilts) {
      if (tl.state === 'idle') {
        if (p.platform === tl.plat && p.onGround) { tl.state = 'shake'; tl.timer = TILT_SHAKE; sfx('creak', { rate: 1.1, vol: 0.55 }); }
      } else if (tl.state === 'shake') {
        tl.timer -= dt;
        if (p.platform === tl.plat) tl.side = p.centerX < tl.def.x ? -1 : 1;
        if (tl.timer <= 0) {
          // Elle bascule du côté du panda, et le laisse tomber.
          tl.state = 'tipped'; tl.timer = TILT_BACK; tl.plat.off = true;
          sfx('thud', { vol: 0.5, rate: 0.9 });
          this.tweens.add({ targets: tl, angle: tl.side * TILT_ANGLE, duration: 180, ease: 'Quad.easeIn' });
        }
      } else if (tl.state === 'tipped') {
        tl.timer -= dt;
        if (tl.timer <= 0) { tl.state = 'back'; this.tweens.add({ targets: tl, angle: 0, duration: 420, ease: 'Sine.easeInOut' }); tl.timer = 0.42; }
      } else {
        tl.timer -= dt;
        // De nouveau à plat : marchable, sauf si le panda est dans son épaisseur (il passerait à travers par le bas).
        if (tl.timer <= 0 && !(p.x + p.w > tl.plat.x && p.x < tl.plat.x + tl.plat.w && p.bottom > tl.def.y + 2 && p.y < tl.def.y + 30)) {
          tl.state = 'idle'; tl.plat.off = false;
        }
      }
      // Passée sans tomber : la consigne n'est plus écrite.
      if (tl.state !== 'idle' && !tiltKnown() && p.onGround && p.platform !== tl.plat && p.centerX > tl.def.x + TILT_W && Math.abs(p.bottom - tl.def.y) < 60) markTiltKnown();
    }

    for (const sl of this.slabs) {
      if (!sl.lit || sl.done) continue;
      sl.timer -= dt;
      // Fin de la lueur annoncée : la feuille pâlit et clignote avant de s'éteindre.
      if (sl.timer <= SLAB_FADE) { sl.sprite.setFrame(2); sl.glow.setAlpha(0.18 + 0.2 * Math.max(0, Math.sin(sl.timer * 14))); }
      if (sl.timer <= 0) { sl.lit = false; sl.sprite.setFrame(0); sl.glow.setAlpha(0); }
    }

    this.stepPrisms(dt);

    // Dalles de l'écho : elles clignent la dernière seconde, puis retombent en rides ; le panda posé dessus retombe au sol.
    for (const e of this.echoes) {
      if (!e.up) continue;
      e.timer -= dt;
      if (e.timer <= 0) {
        e.up = false; e.plat.off = true;
        e.sprite.setAlpha(1).play('du_slab_fall');
        this.puff(e.def.x, e.def.y - 10, 6);
      }
    }

    for (const l of this.lumis) {
      if (!l.on) continue;
      l.timer -= dt;
      if (l.timer <= 0) {
        l.on = false; l.plat.off = true;
        l.sprite.setAlpha(1).play(this.art.lumi.off);
      }
    }
  }

  /** Prismes : réveil en chaîne, durée de résonance, ponts de cristal qui apparaissent et disparaissent. */
  private stepPrisms(dt: number) {
    for (const pr of this.prisms) {
      if (pr.wake > 0) { pr.wake -= dt; if (pr.wake <= 0) this.wakePrism(pr); continue; }
      if (!pr.on || pr.timer === Infinity) continue;
      pr.timer -= dt;
      if (pr.timer <= 0) {
        pr.on = false;
        pr.sprite.playReverse(this.art.prism?.anim ?? 'prism_wake');
        this.tweens.add({ targets: pr.glow, alpha: 0, duration: 300 });
        sfx('collapse', { vol: 0.5, rate: 1.4 });
      }
    }
    for (const b of this.bridges) {
      const pr = this.prisms.find(q => q.def.id === b.def.target);
      const on = !!pr?.on;
      if (on === b.on) continue;
      b.on = on;
      if (on) {
        b.plat.off = false;
        b.sprite.setVisible(true).setAlpha(0);
        this.tweens.add({ targets: b.sprite, alpha: 1, duration: 260 });
        // Sanctuaire : le pont de lumière se dessine de gauche à droite (FX35, ligne 1).
        if (this.art.bridgeParts) this.fx('fx_memoryline', b.def.x, b.def.y + 4, ((b.def.w ?? 144) + 20) * RS / 134, { depth: Z.plank + 0.1 }).setBlendMode(Phaser.BlendModes.ADD);
        this.sparks.explode(10, b.def.x * RS, b.def.y * RS);
      } else {
        b.plat.off = true;
        this.tweens.add({ targets: b.sprite, alpha: 0, duration: 200, onComplete: () => { if (!b.on) b.sprite.setVisible(false); } });
        this.sparks.explode(6, b.def.x * RS, b.def.y * RS);
      }
    }
  }

  /**
   * Cristaux-pilons : au repos en haut, ils s'illuminent CRUSH_WARN s (et tremblent), tombent à CRUSH_FALL u/s jusqu'au
   * bout de leur course, y restent CRUSH_HOLD s, puis remontent lentement. La pointe (les CRUSH_LEN / 2 derniers u)
   * blesse, en haut comme en bas.
   */
  private stepCrushers(dt: number) {
    const p = this.player;
    for (const c of this.crushers) {
      if (c.def.kind) { this.stepForgeCrusher(c, dt); continue; }
      const period = c.def.period ?? 3, travel = c.def.h ?? 150;
      const fallT = travel / CRUSH_FALL, riseT = travel / CRUSH_RISE;
      const upT = Math.max(0.2, period - CRUSH_WARN - fallT - CRUSH_HOLD - riseT);
      c.t = (c.t + dt) % period;
      const near = Math.abs(c.def.x - p.centerX) < 520;
      let mode: Crusher['mode'];
      if (c.t < upT) { mode = 'up'; c.drop = 0; }
      else if (c.t < upT + CRUSH_WARN) mode = 'warn';
      else if (c.t < upT + CRUSH_WARN + fallT) { mode = 'down'; c.drop = travel * (c.t - upT - CRUSH_WARN) / fallT; }
      else if (c.t < upT + CRUSH_WARN + fallT + CRUSH_HOLD) { mode = 'hold'; c.drop = travel; }
      else { mode = 'rise'; c.drop = travel * (1 - (c.t - upT - CRUSH_WARN - fallT - CRUSH_HOLD) / riseT); }
      if (mode !== c.mode) {
        if (mode === 'warn' && near) sfx('crack', { vol: 0.6 });
        if (mode === 'hold') {
          if (near) { sfx('land_heavy', { vol: 0.7 }); this.cameras.main.shake(80, 0.0025); }
          this.puff(c.def.x, c.def.y + travel + CRUSH_LEN, 8);
        }
        // Passé dessous sans dommage pendant un cycle : compte pour la consigne.
        if (mode === 'up' && Math.abs(c.def.x - p.centerX) > 60 && p.centerX > c.def.x && !p.invulnerable) this.crushPassed.add(c);
        c.mode = mode;
      }
      const shake = mode === 'warn' ? Math.sin(c.t * 80) * 2.5 : 0;
      c.sprite.setFrame(mode === 'warn' || mode === 'down' || mode === 'hold' ? 1 : 0);
      c.sprite.setPosition((c.def.x + shake) * RS, (c.def.y + c.drop - 4) * RS);
      c.rod.setPosition((c.def.x + shake) * RS, (c.def.y - 8) * RS).setSize(10, Math.max(0, (c.drop + 14) * RS));
      c.glow.setPosition(c.def.x * RS, (c.def.y + c.drop + CRUSH_LEN - 30) * RS)
        .setAlpha(mode === 'warn' ? 0.35 + 0.35 * Math.sin(c.t * 30) : mode === 'down' || mode === 'hold' ? 0.5 : 0);
      if (this.finished || this.pendingRespawn > 0) continue;
      const tip = c.def.y + c.drop + CRUSH_LEN;
      if (overlaps(p.x, p.y, p.w, p.h, c.def.x - CRUSH_W / 2, tip - CRUSH_LEN / 2, CRUSH_W, CRUSH_LEN / 2)) p.hurt(c.def.x);
    }
    if (this.crushPassed.size >= 3) { if (this.art.ember) markVentKnown(); else if (this.art.memory) markPendulumKnown(); else markCrusherKnown(); }
  }

  /**
   * Dangers des forges (P30 à P32), au rythme des cristaux-pilons. Piston (1) : sa tête rayée de pourpre au bout d'une tige
   * de laiton, qui tombe comme le cristal. Coulée (2) : un bec planté sous le plafond ; au repos un filet, puis le filet
   * s'allonge (annonce), la lave descend jusqu'au sol, y reste, puis remonte en se figeant ; toute la coulée brûle. Grille
   * de vapeur (3) : posée au sol ; elle siffle (annonce), puis le jet monte jusqu'à `h`, reste, et retombe ; tout le jet
   * brûle.
   */
  private forgeCrusher(def: EntityDef, x: number, y: number) {
    const kind = def.kind ?? 1, period = def.period ?? 3, t = ((def.phase ?? 0) * period) % period;
    const glow = this.add.image(x, y, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xff6a30).setAlpha(0).setScale(0.8).setDepth(Z.object + 0.1);
    if (kind === 1) {
      // La tige sort du plafond : dessinée derrière le terrain et partie de plus haut, son bout ne se voit pas sur la roche.
      const rod = this.add.rectangle(x, (def.y - RAM_ROD_IN) * RS, 8 * RS, 0, 0x6e5224).setOrigin(0.5, 0).setStrokeStyle(2, 0xc8a050, 0.9)
        .setDepth(Z.ground - 0.2);
      const sprite = this.add.image(x, (def.y + CRUSH_LEN) * RS, 'fo_ram').setOrigin(0.5, 1).setScale(RAM_SCALE).setDepth(Z.object + 0.2);
      this.crushers.push({ def, sprite, glow, rod, t, drop: 0, mode: 'up' });
    } else if (kind === 2) {
      const rod = this.add.rectangle(x, y, 0, 0, 0).setVisible(false);
      const sprite = this.add.sprite(x, y - 4 * SPOUT_SCALE, 'fo_spout', 0).setOrigin(0.5, 0).setScale(SPOUT_SCALE).setDepth(Z.object + 0.2);
      const fw = this.textures.getFrame('fo_flow').width;
      const flow = this.add.tileSprite(x, (def.y + SPOUT_MOUTH) * RS, FLOW_W * RS, 0, 'fo_flow').setOrigin(0.5, 0)
        .setTileScale((FLOW_W * RS) / fw, SPOUT_PX).setDepth(Z.object + 0.15).setVisible(false);
      const cw = this.textures.getFrame('fo_crust').width;
      const crust = this.add.tileSprite(x, (def.y + SPOUT_MOUTH) * RS, FLOW_W * RS, 0, 'fo_crust').setOrigin(0.5, 0)
        .setTileScale((FLOW_W * RS) / cw, SPOUT_PX).setDepth(Z.object + 0.155).setVisible(false);
      // Le bout arrondi de la coulée (`fo_flow_tip`) : son haut s'efface sur la coulée, qui descend dessous jusqu'à sa partie pleine.
      const tip = this.add.sprite(x, 0, 'fo_flow_tip').setOrigin(0.5, 1).setScale(SPOUT_SCALE).setDepth(Z.object + 0.16).setVisible(false);
      // Le front de la croûte qui descend : son bout arrondi, ramené à la largeur de la coulée.
      const front = this.add.sprite(x, 0, 'fo_crust_tip').setOrigin(0.5, 1).setScale(SPOUT_SCALE * 80 / 95, SPOUT_SCALE)
        .setDepth(Z.object + 0.157).setVisible(false);
      this.crushers.push({ def, sprite, glow, rod, t, drop: 0, mode: 'up', flow, crust, front, tip });
    } else if (kind === 4) {
      // Le pivot (son support doré) sous le plafond ; la tige de bronze et la boule tournent autour de lui.
      const len = def.h ?? 196;
      const sprite = this.add.image(x, y - 4 * RS, 'sa_pend_top').setOrigin(0.5, 0).setDepth(Z.object + 0.3);
      const rod = this.add.rectangle(0, 0, 7 * RS, (len - PEND_COLLAR + 4) * RS, 0x8a5a2c).setOrigin(0.5, 0).setStrokeStyle(2, 0xd8a860, 0.9);
      const ball = this.add.image(0, len * RS, 'sa_pend_ball').setOrigin(0.5, PEND_BALL_MID);
      const swing = this.add.container(x, (def.y + PEND_PIVOT) * RS, [rod, ball]).setDepth(Z.object + 0.2);
      const hide = this.add.rectangle(x, y, 0, 0, 0).setVisible(false);
      this.crushers.push({ def, sprite, glow, rod: hide, t, drop: 0, mode: 'up', swing });
    } else {
      const rod = this.add.rectangle(x, y, 0, 0, 0).setVisible(false);
      const sprite = this.add.sprite(x, y + 4, 'fo_grate', 0).setOrigin(0.5, 145 / 150).setDepth(Z.object + 0.2);
      // Les bouffées qui prolongent le jet dessiné (image 2, ~60 u) jusqu'à sa hauteur.
      const n = Math.max(0, Math.ceil(((def.h ?? 150) - 50) / VENT_STEP));
      const jet = Array.from({ length: n }, (_, i) => this.add.image(x, (def.y - 56 - i * VENT_STEP) * RS, 'steam').setTint(0xf4e6f2)
        .setDisplaySize(VENT_HALF * 2 * RS * (1.15 + i * 0.05), 34 * RS).setAlpha(0).setDepth(Z.object + 0.25));
      this.crushers.push({ def, sprite, glow, rod, t, drop: 0, mode: 'up', jet });
    }
  }

  private stepForgeCrusher(c: Crusher, dt: number) {
    const p = this.player, kind = c.def.kind ?? 1;
    if (kind === 4) { this.stepPendulum(c, dt); return; }
    const period = c.def.period ?? 3, travel = c.def.h ?? 150;
    const fallT = travel / CRUSH_FALL, riseT = travel / CRUSH_RISE;
    const upT = Math.max(0.2, period - CRUSH_WARN - fallT - CRUSH_HOLD - riseT);
    c.t = (c.t + dt) % period;
    const near = Math.abs(c.def.x - p.centerX) < 520;
    let mode: Crusher['mode'];
    if (c.t < upT) { mode = 'up'; c.drop = 0; }
    else if (c.t < upT + CRUSH_WARN) { mode = 'warn'; c.drop = 0; }
    else if (c.t < upT + CRUSH_WARN + fallT) { mode = 'down'; c.drop = travel * (c.t - upT - CRUSH_WARN) / fallT; }
    else if (c.t < upT + CRUSH_WARN + fallT + CRUSH_HOLD) { mode = 'hold'; c.drop = travel; }
    else { mode = 'rise'; c.drop = travel * (1 - (c.t - upT - CRUSH_WARN - fallT - CRUSH_HOLD) / riseT); }
    if (mode !== c.mode) {
      if (mode === 'warn' && near) sfx(kind === 3 ? 'gust' : 'crack', kind === 3 ? { vol: 0.35, rate: 1.8 } : { vol: 0.6 });
      if (mode === 'hold') {
        if (kind === 1) { if (near) { sfx('land_heavy', { vol: 0.7 }); this.cameras.main.shake(80, 0.0025); } this.puff(c.def.x, c.def.y + travel + CRUSH_LEN, 8); }
        if (kind === 2) this.puff(c.def.x, c.def.y + travel + CRUSH_LEN, 6);
      }
      if (mode === 'down' && kind === 3 && near) sfx('gust', { vol: 0.5, rate: 1.4 });
      if (mode === 'up' && Math.abs(c.def.x - p.centerX) > 60 && p.centerX > c.def.x && !p.invulnerable) this.crushPassed.add(c);
      c.mode = mode;
    }
    const live = mode === 'down' || mode === 'hold' || mode === 'rise';
    const shake = mode === 'warn' && kind !== 3 ? Math.sin(c.t * 80) * 2.5 : 0;
    const tip = c.def.y + c.drop + CRUSH_LEN;
    if (kind === 1) {
      c.sprite.setPosition((c.def.x + shake) * RS, tip * RS);
      c.rod.setPosition((c.def.x + shake) * RS, (c.def.y - RAM_ROD_IN) * RS).setSize(8 * RS, Math.max(0, (c.drop + CRUSH_LEN - RAM_H + RAM_ROD_IN + 2) * RS));
      c.glow.setPosition(c.def.x * RS, (tip - 14) * RS).setAlpha(mode === 'warn' ? 0.3 + 0.3 * Math.sin(c.t * 30) : 0);
    } else if (kind === 2) {
      const sp = c.sprite as Phaser.GameObjects.Sprite;
      // La lave se fige à la fin de la coulée : la croûte descend du bec jusqu'au bout (CRUST_SPREAD), puis la coulée
      // remonte toute figée.
      const held = c.t - (upT + CRUSH_WARN + fallT);
      const set = mode === 'rise' ? 1 : mode === 'hold' ? Phaser.Math.Clamp((held - (CRUSH_HOLD - CRUST_SPREAD)) / CRUST_SPREAD, 0, 1) : 0;
      sp.setFrame(mode === 'up' ? 0 : mode === 'warn' ? 1 : set > 0 ? 3 : 2).setX((c.def.x + shake) * RS);
      // Coulée large et croûte (images 2 et 3) : le dessin s'arrête au bas du bloc, la coulée du jeu prend le relais
      // (sinon le bout évasé du dessin se poserait sur elle).
      if (live) sp.setCrop(0, 0, SPOUT_CELL_W, SPOUT_BLOCK_BOTTOM); else sp.setCrop();
      const top = c.def.y + SPOUT_MOUTH, len = Math.max(0, tip - FLOW_TIP - top), solid = set >= 1;
      c.flow!.setVisible(live && !solid).setSize(FLOW_W * RS, len * RS);
      c.flow!.tilePositionY -= (FLOW_RUN * dt) / c.flow!.tileScaleY;
      const crustLen = solid ? Math.max(0, tip - CRUST_TIP - top) : len * set;
      c.crust!.setVisible(live && set > 0).setSize(FLOW_W * RS, crustLen * RS);
      c.front!.setVisible(live && set > 0 && !solid).setY((top + crustLen + CRUST_TIP) * RS);
      c.tip!.setTexture(solid ? 'fo_crust_tip' : 'fo_flow_tip').setVisible(live).setY(tip * RS);
      c.glow.setPosition(c.def.x * RS, (top + 10) * RS).setAlpha(mode === 'warn' ? 0.35 + 0.3 * Math.sin(c.t * 30) : live ? 0.35 : 0);
    } else {
      const sp = c.sprite as Phaser.GameObjects.Sprite;
      sp.setFrame(live ? 2 : mode === 'warn' ? 1 : 0);
      c.jet!.forEach((j, i) => {
        const yy = 56 + i * VENT_STEP;
        j.setAlpha(live && yy < c.drop ? 0.85 * Math.min(1, (c.drop - yy) / VENT_STEP) : 0)
          .setX((c.def.x + Math.sin(c.t * 9 + i * 1.7) * 3) * RS);
      });
      c.glow.setPosition(c.def.x * RS, (c.def.y - 10) * RS).setAlpha(mode === 'warn' ? 0.25 + 0.2 * Math.sin(c.t * 30) : 0);
    }
    if (this.finished || this.pendingRespawn > 0) return;
    const hit = kind === 1 ? overlaps(p.x, p.y, p.w, p.h, c.def.x - CRUSH_W / 2, tip - CRUSH_LEN / 2, CRUSH_W, CRUSH_LEN / 2)
      : kind === 2 ? live && overlaps(p.x, p.y, p.w, p.h, c.def.x - FLOW_HIT / 2, c.def.y + SPOUT_MOUTH, FLOW_HIT, tip - c.def.y - SPOUT_MOUTH)
      : live && c.drop > 0 && overlaps(p.x, p.y, p.w, p.h, c.def.x - VENT_HALF, c.def.y - c.drop, VENT_HALF * 2, c.drop);
    if (hit) p.hurt(c.def.x);
  }

  /** Pendule du sanctuaire : il oscille sans fin ; il ne blesse que par sa boule. */
  private stepPendulum(c: Crusher, dt: number) {
    const p = this.player, period = c.def.period ?? 3, len = c.def.h ?? 196;
    c.t = (c.t + dt) % period;
    const a = PEND_SWING * Math.sin((c.t / period) * Math.PI * 2);
    c.swing!.setRotation(-a);
    const low = Math.abs(a) < PEND_LOW, mode: Crusher['mode'] = low ? 'down' : 'up';
    c.drop = low ? 1 : 0;
    if (mode !== c.mode) {
      if (low && Math.abs(c.def.x - p.centerX) < 420) sfx('swipe', { vol: 0.35, rate: 0.7 });
      if (!low && Math.abs(c.def.x - p.centerX) > 110 && p.centerX > c.def.x && !p.invulnerable) this.crushPassed.add(c);
      c.mode = mode;
    }
    if (this.finished || this.pendingRespawn > 0) return;
    const bx = c.def.x + len * Math.sin(a), by = c.def.y + PEND_PIVOT + len * Math.cos(a), r = PEND_R * 0.85;
    if (overlaps(p.x, p.y, p.w, p.h, bx - r, by - r, r * 2, r * 2)) p.hurt(bx);
  }

  /** Tapis de laiton : la bande défile ; le panda qui se tient dessus est emporté. */
  private stepBelts(dt: number) {
    const p = this.player;
    for (const b of this.belts) {
      b.mid.tilePositionX -= (b.dir * BELT_SPEED * RS * dt) / b.mid.tileScaleX;
      if (p.platform === b.plat && p.onGround) { p.carry(b.dir * BELT_SPEED * dt, 0); this.beltRide += dt; }
    }
    if (this.beltRide > 1.2) markBeltKnown();
  }

  /** Vapeur d'un geyser éveillé : des bouffées qui montent en se balançant jusqu'en haut du jet, et s'y dissipent. */
  private steamArt(x: number, top: number, bottom: number, w: number): Phaser.GameObjects.Container {
    const box = this.add.container(0, 0).setDepth(Z.plank + 0.55);
    const n = Math.max(6, Math.round((bottom - top) / 28)), dur = ((bottom - top) / 170) * 1000;
    for (let i = 0; i < n; i++) {
      const size = (w * RS * (0.42 + ((i * 7) % 5) * 0.05)) / 128, dx = (((i * 37) % 100) / 100 - 0.5) * w * 0.4 * RS;
      const puff = this.add.image(x, bottom * RS, 'steam').setAlpha(0.55).setScale(size);
      box.add(puff);
      this.tweens.addCounter({
        from: 0, to: 1, duration: dur, delay: (i / n) * dur, repeat: -1,
        onUpdate: tw => {
          const k = tw.getValue() ?? 0;
          puff.setPosition(x + dx + Math.sin(k * 9 + i) * 8 * RS, (bottom - (bottom - top) * k) * RS);
          puff.setScale(size * (0.7 + 0.8 * k) * Math.min(1, (1 - k) / 0.15));
        },
      });
    }
    return box;
  }

  /**
   * Un relais s'allume : sa veine se dessine jusqu'au prisme (pâle tant que d'autres relais du même prisme sont
   * éteints), et quand tous sont allumés, le prisme s'éveille pour de bon et les veines brillent.
   */
  private lightRelay(rl: Relay) {
    rl.lit = true;
    rl.sprite.setFrame(1);
    this.time.delayedCall(180, () => rl.sprite.setFrame(2));
    sfx('lumi');
    this.sparks.explode(8, rl.def.x * RS, (rl.def.y - 40) * RS);
    const group = this.relays.filter(o => o.def.target === rl.def.target);
    const done = group.every(o => o.lit);
    const pr = this.prisms.find(q => q.def.id === rl.def.target);
    // Au village, un relais met en marche une plateforme ou lève une herse.
    const mv = this.movers.find(m => m.def.id === rl.def.target);
    const door = this.doors.find(d => d.def.id === rl.def.target);
    const to = pr?.def ?? mv?.def ?? door?.def;
    for (const o of group) if (o.lit) this.drawVein(o, to, done);
    if (!done) return;
    if (pr) {
      pr.def.period = undefined;
      this.after(0.5, () => this.wakePrism(pr));
    }
    if (mv) this.after(0.5, () => this.wakeMover(mv));
    if (door) this.after(0.5, () => this.openDoor(door));
  }

  /**
   * Suite d'un geste, `seconds` plus tard, à l'horloge de la simulation et non à celle de l'écran : un prisme s'éveille
   * ou une herse se lève au même pas que la partie soit affichée ou jouée pas à pas par le robot de contrôle.
   */
  private after(seconds: number, run: () => void) { this.timers.push({ t: seconds, run }); }

  /** Plateforme mise en marche par son levier ou ses relais. */
  private wakeMover(m: Mover) {
    if (!m.asleep) return;
    m.asleep = false;
    sfx('lever');
    this.puff(m.def.x, m.def.y + 4, 5);
  }

  /** Prisme relié à des relais : seuls ses relais, tous allumés, l'éveillent (ni la lanterne, ni un autre prisme). */
  private prismLocked(pr: Prism) {
    // Sanctuaire : la lanterne-souvenir ne se rallume qu'avec la mémoire des lanternes (W10-03).
    if (this.art.memory && !this.info.memory) return true;
    const mine = this.relays.filter(rl => rl.def.target === pr.def.id);
    return mine.length > 0 && mine.some(rl => !rl.lit);
  }

  /** Veine de lumière : le long du sol depuis le relais, puis droit vers le pied du prisme. */
  private drawVein(rl: Relay, to: EntityDef | undefined, bright: boolean) {
    if (!to) return;
    const g = rl.vein, tint = this.level.theme === 'village' ? 0xffd27a : this.art.memory ? 0xffe2a0 : 0x7fe9ff;
    const x0 = rl.def.x * RS, y0 = (rl.def.y - 4) * RS, x1 = to.x * RS, y1 = (to.y - 4) * RS;
    this.tweens.addCounter({
      from: 0, to: 1, duration: bright ? 450 : 700,
      onUpdate: tw => {
        const t = tw.getValue() ?? 0;
        g.clear();
        g.lineStyle(bright ? 7 : 5, tint, bright ? 0.85 : 0.4);
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t); g.strokePath();
      },
    });
  }

  /**
   * Pont de lumière du sanctuaire, en trois morceaux : ses deux bouts aux bords, le milieu répété entre eux, le dessus
   * posé sur la ligne de marche `y` (le dessus du dessin à 6 px du haut de chaque morceau).
   */
  private lightBridge(x: number, y: number, w: number, bp: NonNullable<ThemeArt['bridgeParts']>) {
    const hw = (w + 10) * RS / 2;
    const l = this.add.image(-hw, -6, bp.l).setOrigin(0, 0);
    const r = this.add.image(hw, -6, bp.r).setOrigin(1, 0);
    const midW = Math.max(0, 2 * hw - l.width - r.width + 8);
    const mid = this.add.tileSprite(-hw + l.width - 4, -4, midW, this.textures.getFrame(bp.mid).height, bp.mid).setOrigin(0, 0);
    return this.add.container(x, y, [mid, l, r]).setDepth(Z.plank).setVisible(false);
  }

  /** Un prisme s'allume : ses ponts apparaissent, et il réveille les prismes éteints à portée. */
  private wakePrism(pr: Prism) {
    pr.wake = 0;
    const period = pr.def.period;
    pr.timer = period ? (tuning.assisted ? period * 1.5 : period) : Infinity;
    if (pr.on) return;
    pr.on = true;
    pr.sprite.play(this.art.prism?.anim ?? 'prism_wake');
    this.tweens.add({ targets: pr.glow, alpha: 0.55, duration: 400 });
    sfx('lumi', { rate: 0.8 + 0.1 * (this.prismWakes % 4) });
    if (this.art.memory) { if (++this.prismWakes >= 2) markMemoryKnown(); } else if (this.art.prism) { if (++this.prismWakes >= 2) markMirrorKnown(); } else if (++this.prismWakes >= 3) markPrismKnown();
    // L'onde de résonance, visible : un anneau turquoise jusqu'à la portée de la chaîne.
    const tint = this.art.prism?.glow ?? 0x7fe9ff;
    const ring = this.add.circle(pr.def.x * RS, (pr.def.y - 40) * RS, PRISM_CHAIN * RS, tint, 0).setStrokeStyle(5, tint, 0.8).setDepth(Z.fx).setScale(0.1);
    this.tweens.add({ targets: ring, scale: 1, alpha: 0, duration: 520, ease: 'Cubic.easeOut', onComplete: () => ring.destroy() });
    // Résonance cristalline (FX03) : l'éclat du prisme, avec ses éclats de cristal. Miroir lunaire : la lumière lunaire.
    this.fx(this.art.prism?.fx ?? 'fx_reson', pr.def.x, pr.def.y - 56, this.art.prism?.fxScale ?? 1.5).setBlendMode(Phaser.BlendModes.ADD);
    // Les crabes-géodes sont sensibles à la résonance : ceux que l'onde atteint rentrent sous leur carapace.
    for (const e of this.enemies) {
      if (e.kind === 'crab' && Math.hypot(e.x - pr.def.x, e.def.y - pr.def.y) <= PRISM_CHAIN) this.shelter(e);
    }
    for (const q of this.prisms) {
      if (q === pr || q.on || q.wake > 0 || this.prismLocked(q)) continue;
      if (Math.hypot(q.def.x - pr.def.x, q.def.y - pr.def.y) <= PRISM_CHAIN) q.wake = PRISM_DELAY;
    }
  }

  /**
   * Corde (`kind` 0) ou échelle (`kind` 1) du village : `y` est le haut, `h` la longueur. La corde pend sous sa barre ;
   * l'échelle part du dessus d'un plancher : arrivé en haut, le panda y pose les pieds (petite planche invisible au
   * sommet), et Bas, debout là-haut, le fait redescendre.
   */
  private addClimb(def: EntityDef) {
    const x = def.x * RS, len = def.h ?? 240, top = def.y, end = top + len, z = Z.decor - 0.2;
    if (def.kind === 1) {
      const s = 0.5, step = 180 * s / RS;
      for (let yy = top + (170 * s - 16) / RS; yy < end - 2; yy += step) {
        const part = this.add.image(x, yy * RS, 'vg_ladder', 1).setOrigin(0.5, 10 / 204).setScale(s).setDepth(z);
        const room = (end - yy) * RS / s + 10;
        if (room < 204) part.setCrop(0, 0, 212, room);
      }
      this.add.image(x, top * RS - 16, 'vg_ladder', 0).setOrigin(0.5, 0).setScale(s).setDepth(z + 0.01);
      this.world.platforms.push({ x: def.x - 26, y: top, w: 52, style: 'none' });
      this.vines.push({ x: def.x, top: top - 40, bottom: end, exit: top });
      return;
    }
    const s = 0.6;
    const endTop = end - 196 * s / RS;
    for (let yy = top + 190 * s / RS; yy < endTop + 20; yy += 188 * s / RS) {
      const part = this.add.image(x, yy * RS, 'vg_rope', 1).setOrigin(0.5, 8 / 212).setScale(s).setDepth(z);
      const room = (endTop + 20 - yy) * RS / s + 8;
      if (room < 212) part.setCrop(0, 0, 150, room);
    }
    this.add.image(x, end * RS, 'vg_rope', 2).setOrigin(0.5, 204 / 212).setScale(s).setDepth(z + 0.01);
    this.add.image(x, top * RS, 'vg_rope', 0).setOrigin(0.5, 6 / 212).setScale(s).setDepth(z + 0.02);
    this.vines.push({ x: def.x, top: Math.max(top + 30, 30), bottom: end });
  }

  /** Dessin d'une planche fragile : `kind` 1 la planche fragile du monde, 2 sa seconde ; sinon celle de la forêt. */
  private fragArt(def: EntityDef) {
    return def.kind === 1 ? this.art.fragile : def.kind === 2 ? this.art.fragile2 : undefined;
  }

  private restoreFragile(f: Fragile) {
    f.state = 'idle'; f.timer = 0; f.plat.off = false;
    this.tweens.killTweensOf(f.sprite);
    f.sprite.anims.stop();
    f.sprite.setFrame(0).setAlpha(0).setY(f.def.y * RS);
    this.tweens.add({ targets: f.sprite, alpha: 1, duration: 300 });
  }

  /** Coffres, leviers, portes, pierres-indices : tout ce qui s'actionne ou réagit. */
  private stepObjects(dt: number, wantInteract: boolean) {
    const p = this.player;

    // Objet à portée de patte.
    this.target = null;
    if (p.onGround && (p.state === 'normal' || p.state === 'crouch')) {
      const near = (def: EntityDef) => Math.abs(p.centerX - def.x) < 38 && Math.abs(p.bottom - def.y) < 26;
      const chest = this.chests.find(c => c.state === 'closed' && near(c.def));
      const lever = chest ? undefined : this.levers.find(l => !l.used && near(l.def));
      if (chest) this.target = { x: chest.def.x, y: chest.def.y - 62, label: 'Ouvrir', chest };
      // Mécanisme gelé des cimes : la patte n'y peut rien, seule la chaleur de la lanterne le dégèle.
      else if (lever && this.art.lever?.frozen) this.target = { x: lever.def.x, y: lever.def.y - 70, label: 'Gelé : réchauffe-le avec la lanterne', locked: true };
      else if (lever) this.target = { x: lever.def.x, y: lever.def.y - 60, label: 'Actionner', lever };
      else {
        // Devant une porte fermée : dire quoi chercher, sans touche à presser.
        const shut = this.doors.find(d => !d.open && Math.abs(p.centerX - d.def.x) < 52 && Math.abs(p.bottom - d.def.y) < 26);
        if (shut) this.target = { x: shut.def.x, y: shut.def.y - 104, label: 'Herse baissée : cherche le levier', locked: true };
      }
    }
    if (wantInteract && this.target) {
      const { chest, lever } = this.target;
      if (chest && p.act('chest', 1.3, chest.def.x)) {
        chest.state = 'opening'; chest.timer = 0;
        sfx('chest');
        chest.sprite.play('chest_open');
      } else if (lever && p.act('interact', 0.5, lever.def.x)) {
        lever.used = true; lever.timer = 0;
        this.tweens.killTweensOf(lever.halo);
        this.tweens.add({ targets: lever.halo, alpha: 0, duration: 300 });
        sfx('lever');
      }
      this.target = null;
    }

    for (const c of this.chests) {
      if (c.state === 'closed' || c.state === 'empty') continue;
      c.timer += dt;
      if (c.state === 'opening' && c.timer >= 0.75) {
        c.state = 'open';
        this.fx('fx_chest', c.def.x, c.def.y - 44, 0.9);
        this.sparks.explode(16, c.def.x * RS, (c.def.y - 34) * RS);
        this.giveReward(c);
      } else if (c.state === 'open' && c.timer >= 2.4) {
        c.state = 'empty';
        c.sprite.anims.stop();
        c.sprite.setFrame(8);
      }
    }

    for (const l of this.levers) {
      if (!l.used || l.timer < 0) continue;
      l.timer += dt;
      l.sprite.setFrame(l.timer < 0.18 ? 0 : l.timer < 0.34 ? 1 : 2);
      if (l.timer >= 0.4) {
        l.timer = -1;
        const door = this.doors.find(d => d.def.id === l.def.target);
        if (door) this.openDoor(door);
        const mv = this.movers.find(m => m.def.id === l.def.target);
        if (mv) this.wakeMover(mv);
      }
    }

    for (const h of this.hints) {
      if (h.timer <= 0) continue;
      h.timer -= dt;
      if (h.timer <= 0) h.sprite.setFrame(h.def.frame ?? 0);
    }
  }

  private giveReward(c: Chest) {
    const x = c.def.x * RS, y = (c.def.y - 40) * RS;
    if (c.def.reward === 'fragment') {
      const frags = [...hud.get().fragments];
      frags[c.def.index ?? 2] = true;
      hud.set({ fragments: frags });
      const s = this.add.sprite(x, y, 'fragment', 0).setScale(0.7).setDepth(Z.top);
      s.play('fragment_spin');
      this.tweens.add({ targets: s, y: y - 150, duration: 700, ease: 'Cubic.easeOut', hold: 500, onComplete: () => this.collectFx(s, true) });
      return;
    }
    this.collected += 10;
    for (let i = 0; i < 6; i++) {
      const s = this.add.sprite(x, y, 'firefly', 6).setScale(0.42).setDepth(Z.top);
      s.play('gold_fly');
      this.tweens.add({
        targets: s, x: x + (i - 2.5) * 46, y: y - 120 - (i % 2) * 44, alpha: 0, duration: 900, delay: i * 60, ease: 'Cubic.easeOut',
        onComplete: () => s.destroy(),
      });
    }
  }

  /** Toutes les dalles d'un sceau allumées en même temps : les lianes tombent et le sceau s'éveille. */
  private checkSeals() {
    for (const se of this.seals) {
      if (!se.locked) continue;
      const mine = this.slabs.filter(sl => sl.def.target === se.def.id);
      if (!mine.every(sl => sl.lit)) continue;
      se.locked = false;
      for (const sl of mine) { sl.done = true; sl.sprite.setFrame(1); sl.glow.setAlpha(0.55); }
      this.fx('fx_calm', se.def.x, se.def.y - 70, 0.8);
      this.wakeSeal(se);
    }
  }

  private wakeSeal(se: Seal) {
    se.awake = true;
    se.sprite.setFrame(1);
    sfx('appease');
    this.tweens.add({ targets: se.glow, alpha: 0.7, duration: 400 });
    this.sparks.explode(14, se.def.x * RS, (se.def.y - 60) * RS);
    const door = this.doors.find(d => d.def.id === se.def.target);
    if (door) this.after(0.45, () => this.openDoor(door));
  }

  private openDoor(d: Door) {
    if (d.open) return;
    d.open = true;
    sfx('door');
    // Le médaillon s'allume, puis la herse monte dans le plafond : seules ses pointes dépassent encore.
    d.sprite.setFrame(1);
    this.sparks.explode(12, d.def.x * RS, (d.def.y - 56) * RS);
    this.tweens.add({ targets: d.sprite, y: d.sprite.y - GATE_LIFT * RS, delay: 260, duration: 700, ease: 'Cubic.easeInOut' });
    const col = Math.floor(d.def.x / TILE), row = Math.round(d.def.y / TILE);
    // Le passage se libère quand la herse est à mi-course.
    this.after(0.62, () => {
      for (let r = row - 1; r >= 0 && this.world.code(col, r) === DOOR; r--) this.world.setCode(col, r, EMPTY);
    });
  }

  private stepEnemies(dt: number) {
    const p = this.player;
    for (const e of this.enemies) {
      // Mode Difficile : les ennemis vont plus vite (`dt` multiplié par `foeSpeed`), mais leur avertissement garde sa
      // durée (guide § 8.3 : jamais moins de 0,6 s) : entré en 'warn' à l'image d'avant, son temps est allongé d'autant.
      if (e.mode === 'warn' && e.lastMode !== 'warn') e.timer *= this.foeSpeed;
      // Le piqué des oiseaux (corbeau, cerf-volant, libellule, mouette) garde lui aussi sa durée : plus rapide, il
      // rattraperait en remontant le panda qui file sans s'arrêter, comme le conseille sa consigne.
      if (e.kind === 'crow' && e.mode === 'dash' && e.lastMode !== 'dash') e.timer *= this.foeSpeed;
      e.lastMode = e.mode;
      e.timer = Math.max(0, e.timer - dt);
      e.cool = Math.max(0, e.cool - dt);
      const dist = Math.abs(p.centerX - e.x);
      const sameFloor = Math.abs(p.bottom - e.def.y) < 80;
      const minX = e.def.minX ?? e.def.x - 96, maxX = e.def.maxX ?? e.def.x + 96;
      const patrol = (speed: number) => {
        e.x += e.dir * speed * dt;
        if (e.x < minX) { e.x = minX; e.dir = 1; }
        if (e.x > maxX) { e.x = maxX; e.dir = -1; }
      };

      if (e.kind === 'roncebulle') {
        if (e.mode === 'move') {
          // Avertissement lisible avant le premier contact possible (guide § 8.3 : ≥ 0,6 s).
          if (!e.warned && dist < 170 && sameFloor) {
            e.warned = true; e.mode = 'warn'; e.timer = RB_WARN; if (Math.abs(e.x - p.centerX) < 520) sfx('twigs');
            e.sprite.play(e.look ? fk(e, 'warn') : 'roncebulle_warn');
            e.sprite.setFlipX(p.centerX < e.x);
          } else {
            patrol(RB_SPEED);
            if (dist > 420) e.warned = false;
          }
        } else if (e.timer <= 0) {
          e.mode = 'move';
          // Pomme de pin : sa boule repart de l'endroit où elle s'était dressée (`from` : le zéro de sa rotation).
          if (e.look) { e.from = e.x; e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'move'), PINE_BALL.frame); }
          else e.sprite.play('roncebulle_roll');
        }
      } else if (e.kind === 'snail') {
        // Escargot : il rampe ; surpris de voir le panda, il s'arrête un instant (avertissement), puis repart.
        // À l'abri, sa coquille fermée ne blesse plus et fait rebondir le panda (§ 8.2, W01-03 : rebonds).
        if (e.mode === 'move') {
          if (!e.warned && dist < 200 && sameFloor) {
            e.warned = true; e.mode = 'warn'; e.timer = 0.75;
            e.sprite.anims.stop(); e.sprite.setTexture(shellLook(e).sheet, shellLook(e).warn);
            e.dir = p.centerX < e.x ? -1 : 1;
          } else {
            patrol(SNAIL_SPEED);
            if (dist > 420) e.warned = false;
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) { e.mode = 'move'; e.sprite.play(shellLook(e).crawl); }
        } else if (e.mode === 'shelter') {
          // L'antenne ressort juste avant qu'il ne reparte : on voit venir la fin de l'abri.
          const look = shellLook(e);
          if (e.timer < 0.7 && e.sprite.frame.name !== String(look.peek)) { e.sprite.anims.stop(); e.sprite.setTexture(look.sheet, look.peek); }
          if (e.timer <= 0) { e.mode = 'move'; e.warned = true; e.sprite.play(look.crawl); }
          const shellTop = e.def.y - SNAIL_SHELL;
          if (!this.finished && p.vy > 0 && p.bottom >= shellTop - 4 && p.bottom <= shellTop + 16 && Math.abs(p.centerX - e.x) < 24 + p.w / 2) {
            p.y = shellTop - p.h;
            p.bounce(tuning.flowerBounce * 0.86);
            sfx('bounce');
            if (isShellSpecies(e.species)) markFoeKnown(e.species); else markShellKnown();
            this.tweens.add({ targets: e.sprite, scaleY: SNAIL_SCALE * growOf(e) * 0.78, duration: 70, yoyo: true });
            e.timer = Math.max(e.timer, 1.2);
          }
        }
      } else if (e.kind === 'eclatillon') {
        // Éclatillon : immobile, il se ramasse en voyant le panda (ses élytres s'allument), puis bondit en arc vers lui.
        e.prevHop = e.hop;
        if (e.mode === 'move') {
          if (e.cool <= 0 && dist < 215 && sameFloor) {
            e.mode = 'warn'; e.timer = ECLAT_WARN;
            e.dir = p.centerX < e.x ? -1 : 1;
            e.sprite.anims.stop();
            e.sprite.setTexture(fk(e, 'hop'), 1);
            if (dist < 520) sfx('twigs');
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) { e.mode = 'dash'; e.timer = ECLAT_HOP_TIME; e.sprite.setFrame(2); }
        } else if (e.mode === 'dash') {
          e.x = Phaser.Math.Clamp(e.x + e.dir * ECLAT_HOP_SPEED * dt, minX, maxX);
          const k = 1 - e.timer / ECLAT_HOP_TIME;
          e.hop = 4 * ECLAT_HOP_HEIGHT * k * (1 - k);
          // Carte bonus : le sauteur d'un thème monte (2), passe le sommet (4) et redescend (5), planche B.
          if (e.look) e.sprite.setFrame(k < 0.35 ? 2 : k < 0.65 ? 4 : 5);
          if (e.timer <= 0) { e.hop = 0; e.mode = 'rest'; e.timer = ECLAT_REST; e.sprite.setFrame(3); }
        } else if (e.timer <= 0) {
          e.mode = 'move'; e.cool = ECLAT_COOL; e.hop = 0;
          e.sprite.clearTint().play(fk(e, 'idle'));
        }
      } else if (e.kind === 'crab') {
        const anemone = isStill(e.species);
        // Crabe-géode : il marche de côté ; en voyant le panda il se fige et tremble (avertissement), puis se jette de
        // côté vers lui, pince en avant, sur une courte distance. Il se repose ensuite : c'est le moment de passer.
        if (e.mode === 'move') {
          if (e.cool <= 0 && dist < CRAB_SEE && sameFloor) {
            e.mode = 'warn'; e.timer = CRAB_WARN;
            e.dir = p.centerX < e.x ? -1 : 1;
            e.sprite.play(fk(e, anemone ? 'warn' : 'idle'));
            if (dist < 520) sfx('twigs');
          } else if (!anemone) patrol(CRAB_SPEED);
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) {
            e.mode = 'dash'; e.timer = CRAB_LUNGE;
            // L'anémone se referme d'un coup sur place : ses tentacules happent ce qui est tout près d'elle.
            // Le marteau-pilon, lui, frappe le sol : un coup sourd.
            if (anemone) {
              e.sprite.play(fk(e, 'snap'));
              if (dist < 520) { if (e.species === 'hammer') sfx('land_heavy', { vol: 0.45, rate: 1.2 }); else sfx('thud', { vol: 0.35, rate: 1.7 }); }
            }
            else { e.sprite.play(fk(e, 'move')); e.sprite.anims.timeScale = 2.6; }
          }
        } else if (e.mode === 'dash') {
          if (!anemone) e.x = Phaser.Math.Clamp(e.x + e.dir * CRAB_LUNGE_SPEED * dt, minX, maxX);
          if (e.timer <= 0) {
            e.mode = 'rest'; e.timer = anemone ? ANEMONE_SHUT : CRAB_REST; e.sprite.anims.timeScale = 1;
            if (anemone) { e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'move'), 4); } else e.sprite.play(fk(e, 'idle'));
          }
        } else if (anemone && e.timer <= 0) {
          // Refermée un moment, elle se rouvre doucement.
          e.mode = 'move'; e.cool = 1.1;
          e.sprite.clearTint().play(fk(e, 'open')).chain(fk(e, 'idle'));
        } else if (e.timer <= 0) {
          // Reposé, il s'écarte du panda resté près de lui : il ne le touche jamais en marchant, seulement d'un coup de
          // pince, toujours annoncé. Le panda en plein saut au-dessus de lui (la consigne dit de le sauter pendant son
          // repos) : il s'écarte de l'endroit où le panda va retomber, pas de celui où il est, sinon il marcherait droit
          // sous sa retombée.
          e.mode = 'move'; e.cool = 1.1;
          const airborne = !p.onGround && p.bottom < e.def.y;
          if (dist < CRAB_SEE && (sameFloor || airborne)) {
            const g = tuning.gravity, drop = Math.max(0, e.def.y - p.bottom);
            const fall = airborne ? (-p.vy + Math.sqrt(p.vy * p.vy + 2 * g * drop)) / g : 0;
            e.dir = p.centerX + p.vx * fall < e.x ? 1 : -1;
          }
          e.sprite.clearTint().play(fk(e, 'move'));
        }
      } else if (e.kind === 'shade') {
        // Luciole d'ombre : posée en l'air à un bout de son couloir, elle s'assombrit quand le panda y entre
        // (avertissement), puis le traverse d'un trait jusqu'à l'autre bout, où elle reprend son souffle.
        if (e.mode === 'move') {
          const inside = p.centerX > minX - SHADE_SEE && p.centerX < maxX + SHADE_SEE;
          if (e.cool <= 0 && inside && Math.abs(p.bottom - e.def.y) < 100) {
            e.mode = 'warn'; e.timer = SHADE_WARN;
            e.dir = e.x < (minX + maxX) / 2 ? 1 : -1;
            if (dist < 520) sfx('twigs');
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) { e.mode = 'dash'; e.sprite.play(fk(e, 'move')); }
        } else if (e.mode === 'dash') {
          e.x += e.dir * SHADE_SPEED * dt;
          if (e.x <= minX || e.x >= maxX) {
            e.x = Phaser.Math.Clamp(e.x, minX, maxX);
            e.mode = 'rest'; e.timer = 0.7; e.sprite.play(fk(e, 'idle'));
          }
        } else if (e.timer <= 0) {
          e.mode = 'move'; e.cool = 1.3;
          e.sprite.clearTint().play(fk(e, 'idle'));
        }
      } else if (e.kind === 'top') {
        // Toupie de quartz : elle va et vient sans arrêt le long de ses balises, et marque une pause à chaque bout.
        // Rien ne l'attire : on la lit, on passe quand elle s'éloigne.
        if (e.mode === 'move') {
          e.x += e.dir * TOP_SPEED * dt;
          if (e.x <= minX || e.x >= maxX) {
            e.x = Phaser.Math.Clamp(e.x, minX, maxX);
            e.dir = e.x <= minX ? 1 : -1;
            e.mode = 'rest'; e.timer = TOP_PAUSE; e.sprite.play('top_idle');
          }
        } else if (e.timer <= 0) {
          e.mode = 'move';
          e.sprite.clearTint().play('top_move');
        }
      } else if (e.kind === 'slug') {
        // Limace-cristal : elle rampe sans s'occuper du panda ; à intervalles réguliers elle se ramasse (avertissement),
        // puis s'étire d'un coup droit devant elle. Rien ne l'attire : on lit son rythme, on saute juste après le coup.
        if (e.mode === 'move') {
          patrol(SLUG_SPEED);
          if (e.timer <= 0) {
            e.mode = 'warn'; e.timer = SLUG_WARN;
            e.sprite.play(e.look ? fk(e, 'warn') : 'slug_idle');
            if (dist < 420) sfx('twigs', { vol: 0.6 });
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) {
            e.mode = 'dash'; e.timer = SLUG_LUNGE;
            if (e.look) e.sprite.play(fk(e, 'lunge')); else { e.sprite.play('slug_move'); e.sprite.anims.timeScale = 2.4; }
          }
        } else if (e.mode === 'dash') {
          patrol(SLUG_LUNGE_SPEED);
          if (e.timer <= 0) { e.mode = 'rest'; e.timer = SLUG_REST; e.sprite.anims.timeScale = 1; e.sprite.play(e.look ? fk(e, 'idle') : 'slug_idle'); }
        } else if (e.mode === 'rest') {
          if (e.timer <= 0) { e.mode = 'move'; e.timer = SLUG_CRAWL; e.sprite.clearTint().play(e.look ? fk(e, 'crawl') : 'slug_move'); }
        } else {
          // Endormie : son dos de gelée ne blesse plus et fait rebondir. Elle rouvre un œil juste avant de repartir.
          if (e.timer < 0.7 && e.sprite.frame.name !== '1') { e.sprite.anims.stop(); e.sprite.setFrame(1); }
          if (e.timer <= 0) { e.mode = 'move'; e.timer = SLUG_CRAWL; e.sprite.play(e.look ? fk(e, 'crawl') : 'slug_move'); }
          const back = e.def.y - SLUG_TOP;
          if (!this.finished && p.vy > 0 && p.bottom >= back - 4 && p.bottom <= back + 16 && Math.abs(p.centerX - e.x) < 24 + p.w / 2) {
            p.y = back - p.h;
            p.bounce(tuning.flowerBounce * 0.86);
            sfx('bounce');
            markJellyKnown();
            this.tweens.add({ targets: e.sprite, scaleY: FOE_SCALE * growOf(e) * 0.72, duration: 70, yoyo: true });
            e.timer = Math.max(e.timer, 1.2);
          }
        }
      } else if (e.kind === 'mole') {
        // Taupe de géode : sous le sol, face à un panda qui vient vers elle, elle file se poster devant lui ; dépassée, elle
        // le suit sans pouvoir le rattraper. Postée, elle s'arrête : le monticule tremble (avertissement), puis elle
        // surgit, reste dressée un instant, et replonge. Le serpent et l'hermine, sortis, se jettent sur lui.
        e.prevHop = e.hop;
        const leap = e.species ? LEAPERS[e.species] : undefined;
        const inZone = sameFloor && p.centerX > minX - 30 && p.centerX < maxX + 30;
        if (e.mode === 'move') {
          if (inZone) {
            // Elle ne file se poster devant que face à un panda qui vient vers elle (ou arrêté) ; dépassée, elle traîne.
            const side = Math.abs(p.vx) > 20 ? Math.sign(p.vx) : p.facing;
            const ahead = Math.sign(e.x - p.centerX) === side;
            const lead = ahead ? side * SNAKE_POST : 0;
            const gap = Phaser.Math.Clamp(p.centerX + lead, minX, maxX) - e.x;
            if (Math.abs(gap) > 10) {
              const step = Math.min(Math.abs(gap), (ahead ? SNAKE_SPEED : MOLE_SPEED) * dt);
              e.dir = Math.sign(gap);
              e.x += e.dir * step;
              e.trail = (e.trail ?? 0) + step;
              if (e.trail > 26) { e.trail = 0; this.puff(e.x - e.dir * 14, e.def.y, 2); }
            } else if (e.cool <= 0) {
              e.mode = 'warn'; e.timer = MOLE_WARN;
              if (!e.species) e.sprite.setTexture('mole_move', 3);
              this.pebbles(e.x, e.def.y - 26, 2);
              if (dist < 520) sfx('crack', { vol: 0.5 });
            }
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) {
            e.mode = 'dash'; e.timer = leap ? SNAKE_WAIT : MOLE_UP; e.up = true;
            e.dir = p.centerX < e.x ? -1 : 1;
            if (leap) e.phase = 'out';
            e.sprite.play(fk(e, 'rise')).chain(fk(e, 'idle'));
            this.puff(e.x, e.def.y, 8);
            if (dist < 520) sfx('thud', { vol: 0.6, rate: 1.3 });
          }
        } else if (e.mode === 'dash') {
          let down = e.timer <= 0;
          if (leap && e.phase !== 'leap') {
            // Sorti, il regarde le panda ; à sa portée, il se ramasse et avertit, puis bondit sur lui.
            e.dir = p.centerX < e.x ? -1 : 1;
            if (e.phase === 'out' && SNAKE_WAIT - e.timer > SNAKE_SHOW && sameFloor && Math.abs(p.centerX - e.x) < SNAKE_REACH) {
              e.phase = 'aim'; e.timer = SNAKE_AIM; down = false;
              // Arrêter l'animation lancerait celle qui la suit : on vide d'abord la file.
              e.sprite.anims.chain(); e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'move'), leap[0]);
              if (dist < 520) sfx('twigs', { vol: 0.6, rate: 1.4 });
            } else if (e.phase === 'aim' && e.timer <= 0) {
              const reach = Phaser.Math.Clamp(Math.abs(p.centerX - e.x), 40, SNAKE_LUNGE);
              e.phase = 'leap'; e.timer = SNAKE_LEAP; down = false;
              e.from = e.x; e.to = Phaser.Math.Clamp(e.x + e.dir * reach, minX, maxX);
              e.sprite.clearTint().setTexture(fk(e, 'move'), leap[1]);
              this.puff(e.x, e.def.y, 6);
              if (dist < 520) sfx('thud', { vol: 0.5, rate: 1.5 });
            }
          } else if (leap) {
            // Le bond : il file vers le panda en arc, et replonge là où il retombe.
            const k = Phaser.Math.Clamp(1 - e.timer / SNAKE_LEAP, 0, 1);
            e.x = Phaser.Math.Linear(e.from ?? e.x, e.to ?? e.x, k);
            e.hop = Math.sin(Math.PI * k) * SNAKE_ARC;
            if (k > 0.15 && e.sprite.frame.name !== String(leap[2])) e.sprite.setTexture(fk(e, 'move'), leap[2]);
          }
          if (down) {
            if (leap) { if (e.phase === 'leap') this.puff(e.x, e.def.y, 6); e.hop = 0; e.phase = undefined; }
            e.mode = 'rest'; e.timer = MOLE_DIG; e.up = false; e.sprite.play(fk(e, 'dig'));
          }
        } else if (e.timer <= 0) {
          // Fin de la plongée, ou de l'apaisement : dehors, elle replonge d'abord ; sous le sol, elle repart.
          if (e.mode === 'shelter' && e.up) { e.mode = 'rest'; e.timer = MOLE_DIG; e.up = false; e.sprite.play(fk(e, 'dig')); }
          else { e.cool = leap && e.mode === 'rest' ? SNAKE_COOL : MOLE_COOL; e.mode = 'move'; e.sprite.clearTint(); this.moleUnder(e); }
        }
        // Lueur des profondeurs : elle sort de la vase, ou y replonge, en un instant ; sous la vase, seul son lumignon
        // dépasse, un peu plus (les yeux) pendant l'avertissement.
        if (e.species === 'angler' || e.species === 'snake' || e.species === 'stoat') {
          const goal = e.up ? 1 : e.mode === 'warn' ? ANGLER_WARN : ANGLER_LOW, cur = e.emerge ?? ANGLER_LOW;
          e.emerge = cur + Phaser.Math.Clamp(goal - cur, -ANGLER_RISE * dt, ANGLER_RISE * dt);
        }
      } else if (e.kind === 'hog') {
        // Hérisson-bogues : il ne regarde que devant lui ; il se met en boule, roule jusqu'au bout de son chemin et s'y
        // relève, toujours tourné du même côté. Rien ne l'arrête en route, sauf la lanterne ou une roulade du panda.
        if (e.mode === 'move') {
          const ahead = (p.centerX - e.x) * e.dir, room = e.dir > 0 ? maxX - e.x : e.x - minX;
          if (e.cool <= 0 && sameFloor && ahead > -10 && ahead < HOG_SEE && room > 24) {
            e.mode = 'warn'; e.timer = HOG_WARN;
            e.sprite.play(e.species || e.look ? fk(e, 'warn') : 'hog_curl');
            if (dist < 520) sfx('twigs');
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) {
            e.mode = 'dash';
            if (e.species || e.look) e.sprite.play(fk(e, 'charge')); else { e.sprite.anims.stop(); e.sprite.setTexture('hog_ball', 3); }
          }
        } else if (e.mode === 'dash') {
          e.x += e.dir * HOG_SPEED * dt;
          if (e.x <= minX || e.x >= maxX) {
            e.x = Phaser.Math.Clamp(e.x, minX, maxX);
            e.mode = 'rest'; e.timer = HOG_REST;
            e.sprite.play(e.species || e.look ? fk(e, 'stop') : 'hog_uncurl');
            this.puff(e.x + e.dir * 16, e.def.y, 4);
            if (dist < 520) sfx('thud', { vol: 0.45, rate: 1.4 });
          }
        } else if (e.timer <= 0) {
          // Relevé au bout de sa course, ou à la fin de l'apaisement : il se rassoit là où il est.
          e.mode = 'move'; e.cool = HOG_COOL;
          e.sprite.clearTint().play(fk(e, 'idle'));
        }
      } else if (e.kind === 'crow') {
        // Corbeau-brindilles : il guette depuis sa souche, bat des ailes (avertissement), pique là où il a vu le panda en
        // dernier, remonte et revient se poser.
        e.prevHop = e.hop;
        const home = e.def.x;
        if (e.mode === 'move') {
          // Il guette aussi le panda passé sur des planches au-dessus de lui : il pique alors dessous, sans l'atteindre.
          const below = p.bottom > e.def.y - 130 && p.bottom < e.def.y + 40;
          if (e.cool <= 0 && below && dist < CROW_SEE) {
            e.mode = 'warn'; e.timer = CROW_WARN;
            e.dir = p.centerX < e.x ? -1 : 1;
            e.sprite.play(fk(e, 'fly'));
            if (dist < 520) sfx('twigs', { vol: 0.7, rate: 1.3 });
          }
        } else if (e.mode === 'warn') {
          e.dir = p.centerX < e.x ? -1 : 1;
          if (e.timer <= 0) {
            // Le point visé est fixé maintenant : il ne corrige plus sa trajectoire.
            let to = Phaser.Math.Clamp(p.centerX, minX, maxX);
            if (Math.abs(to - e.x) < 30) to = Phaser.Math.Clamp(e.x + e.dir * 30, minX, maxX);
            e.from = e.x; e.to = to; e.dir = to < e.x ? -1 : 1;
            e.mode = 'dash'; e.timer = CROW_DIVE;
            e.sprite.play(fk(e, 'dive'));
          }
        } else if (e.mode === 'dash') {
          const k = 1 - e.timer / (CROW_DIVE * this.foeSpeed), from = e.from ?? home, to = e.to ?? home;
          e.x = Phaser.Math.Clamp(from + 2 * (to - from) * k, minX, maxX);
          e.hop = CROW_LOW + (CROW_PERCH - CROW_LOW) * (1 - 2 * k) ** 2;
          if (k > 0.5 && e.sprite.anims.currentAnim?.key !== fk(e, 'rise')) e.sprite.play(fk(e, 'rise'));
          if (e.timer <= 0) { e.mode = 'rest'; e.hop = CROW_PERCH; }
        } else if (e.mode === 'rest') {
          // Retour à la souche, à hauteur de perchoir : il ne blesse plus.
          const gap = home - e.x;
          if (Math.abs(gap) > 1) e.dir = Math.sign(gap);
          e.x += Math.sign(gap) * Math.min(Math.abs(gap), CROW_BACK * dt);
          e.hop = Math.min(CROW_PERCH, e.hop + 120 * dt);
          if (Math.abs(home - e.x) < 1 && e.hop >= CROW_PERCH) {
            e.x = home;
            if (e.calm) { e.calm = false; e.mode = 'shelter'; e.timer = 3; e.sprite.play(fk(e, 'shelter')); }
            else { e.mode = 'move'; e.cool = CROW_COOL; e.sprite.play(fk(e, 'idle')); }
          }
        } else if (e.timer <= 0) {
          e.mode = 'move'; e.cool = CROW_COOL / 2;
          e.sprite.clearTint().play(fk(e, 'idle'));
        }
      } else if (e.kind === 'squirrel') {
        // Écureuil à ressort : il bondit sur place, toujours tourné vers le panda ; une série de bonds, puis une pause.
        e.prevHop = e.hop;
        if (e.mode !== 'shelter' && e.mode !== 'dash' && dist > 8) e.dir = p.centerX < e.x ? -1 : 1;
        if (e.mode === 'move') {
          if (e.cool <= 0 && sameFloor && dist < SQ_SEE) {
            e.mode = 'warn'; e.timer = SQ_CROUCH; e.bounds = SQ_BOUNDS;
            e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'move'), e.species ? 1 : 0);
            if (dist < 520) sfx(e.species ? 'splash' : 'creak', e.species ? { rate: 1.8, vol: 0.3 } : { rate: 1.6, vol: 0.5 });
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) {
            e.mode = 'dash'; e.timer = SQ_AIR;
            e.sprite.play(fk(e, 'hop'));
            if (dist < 520) sfx('bounce', { rate: 1.3, vol: 0.45 });
          }
        } else if (e.mode === 'dash') {
          const k = 1 - e.timer / SQ_AIR;
          e.hop = 4 * SQ_HIGH * k * (1 - k);
          if (e.timer <= 0) {
            e.hop = 0; e.bounds = (e.bounds ?? 1) - 1;
            this.puff(e.x, e.def.y, 2);
            e.mode = 'rest'; e.timer = SQ_LAND;
            e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'move'), 5);
          }
        } else if (e.mode === 'rest') {
          if (e.timer <= 0) {
            if ((e.bounds ?? 0) > 0) { e.mode = 'warn'; e.timer = SQ_CROUCH2; e.sprite.setTexture(fk(e, 'move'), e.species ? 1 : 0); }
            else { e.mode = 'move'; e.cool = SQ_PAUSE; e.sprite.clearTint().play(fk(e, 'idle')); }
          }
        } else {
          // Apaisé : il redescend s'il était en l'air, et reste assis.
          e.hop = Math.max(0, e.hop - 320 * dt);
          if (e.timer <= 0) { e.mode = 'move'; e.cool = 1; e.sprite.clearTint().play(fk(e, 'idle')); }
        }
      } else if (e.kind === 'spider') {
        // Araignée de laiton : elle se laisse tomber sur le panda passé sous elle, puis remonte à son fil.
        e.prevHop = e.hop;
        if (e.mode === 'move') {
          const under = p.bottom > e.def.y - 90 && p.bottom < e.def.y + 12;
          if (e.cool <= 0 && under && dist < (e.species ? FALL_SEE : SP_SEE)) {
            e.mode = 'warn'; e.timer = e.species ? FALL_WARN : SP_WARN;
            e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'hang'), (e.look && LOOK_HANG[e.look]?.warn) ?? (e.species === 'icicle' ? 3 : 0));
            if (dist < 520) sfx('creak', { rate: 1.8, vol: 0.5 });
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) { e.mode = 'dash'; e.sprite.play(fk(e, 'drop')); }
        } else if (e.mode === 'dash') {
          // Elle tombe, puis reste en bas SP_HOLD s avant de remonter.
          if (e.hop > SP_LOW) {
            e.hop = Math.max(SP_LOW, e.hop - (e.species === 'medusa' ? MEDUSA_DROP : e.species === 'icicle' ? ICICLE_DROP : SP_DROP) * dt);
            if (e.hop <= SP_LOW) {
              e.timer = SP_HOLD; e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'hang'), (e.look && LOOK_HANG[e.look]?.low) ?? (e.species === 'icicle' ? 5 : 3));
              if (dist < 520) sfx('thud', { vol: 0.35, rate: 1.6 });
            }
          } else if (e.timer <= 0) { e.mode = 'rest'; e.sprite.play(fk(e, 'climb')); }
        } else if (e.mode === 'rest') {
          e.hop = Math.min(SP_HANG, e.hop + SP_CLIMB * dt);
          if (e.hop >= SP_HANG) { e.mode = 'move'; e.cool = SP_COOL; e.sprite.play(fk(e, 'idle')); }
        } else {
          // Apaisée : repliée sous son dôme, elle remonte vite à son fil et y reste.
          e.hop = Math.min(SP_HANG, e.hop + 300 * dt);
          if (e.timer <= 0 && e.hop >= SP_HANG) { e.mode = 'move'; e.cool = SP_COOL; e.sprite.clearTint().play(fk(e, 'idle')); }
        }
      } else if (e.kind === 'puppet') {
        // Poupon-poulie : en haut ('move'), il frémit ('warn'), descend puis se balance en bas ('dash'), remonte ('rest').
        e.prevHop = e.hop;
        if (e.mode === 'move') {
          if (e.timer <= 0) {
            e.mode = 'warn'; e.timer = PP_WARN;
            if (dist < 520) sfx('creak', { rate: 1.4, vol: 0.45 });
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) { e.mode = 'dash'; e.timer = PP_SWING; e.sprite.play('poupon_swing'); }
        } else if (e.mode === 'dash') {
          // Le balancement ne compte qu'une fois en bas.
          if (e.hop > PP_LOW) { e.hop = Math.max(PP_LOW, e.hop - PP_DROP * dt); e.timer = PP_SWING; }
          else if (e.timer <= 0) e.mode = 'rest';
        } else if (e.mode === 'rest') {
          e.hop = Math.min(PP_HIGH, e.hop + PP_CLIMB * dt);
          if (e.hop >= PP_HIGH) { e.mode = 'move'; e.timer = PP_UP; e.sprite.play('poupon_idle'); }
        } else {
          // Apaisé : bras croisés, il remonte vite en haut et y reste.
          e.hop = Math.min(PP_HIGH, e.hop + 300 * dt);
          if (e.timer <= 0 && e.hop >= PP_HIGH) { e.mode = 'move'; e.timer = PP_UP; e.sprite.clearTint().play('poupon_idle'); }
        }
      } else if (e.kind === 'beetle') {
        // Scarabée de cuivre : il file d'un bout à l'autre, s'arrête un instant à chaque bout et repart en sens inverse.
        if (e.mode === 'move') {
          e.x += e.dir * BT_SPEED * dt;
          if (e.x <= minX || e.x >= maxX) {
            e.x = Phaser.Math.Clamp(e.x, minX, maxX); e.dir = -e.dir;
            e.mode = 'rest'; e.timer = BT_PAUSE; e.sprite.play(fk(e, 'idle'));
          }
        } else if (e.timer <= 0) { e.mode = 'move'; e.sprite.clearTint().play(fk(e, 'walk')); }
      } else if (e.kind === 'paperbird') {
        // Oiseau de papier : navette entre les deux bouts ; à chaque bout il bat des ailes sur place ('rest'), dont un
        // avertissement juste avant de repartir.
        e.prevHop = e.hop;
        if (e.mode === 'move') {
          e.x += e.dir * PB_SPEED * dt;
          if (e.x <= minX || e.x >= maxX) { e.x = Phaser.Math.Clamp(e.x, minX, maxX); e.dir = -e.dir; e.mode = 'rest'; e.timer = PB_TURN; }
        } else if (e.mode === 'rest') {
          if (e.timer <= PB_WARN && !e.warned) { e.warned = true; if (dist < 520) sfx('swipe', { rate: 1.7, vol: 0.35 }); }
          if (e.timer <= 0) { e.mode = 'move'; e.warned = false; }
        } else {
          // Apaisé : replié, il se pose au sol ; puis il remonte à sa hauteur de vol.
          if (e.timer > 0) e.hop = Math.max(0, e.hop - 90 * dt);
          else {
            e.hop = Math.min(PB_FLY, e.hop + 70 * dt);
            if (e.hop >= PB_FLY) { e.mode = 'rest'; e.timer = PB_TURN; e.sprite.clearTint().play(fk(e, 'fly')); }
          }
        }
      } else if (e.kind === 'windbag') {
        // Ballotin de vent : il se gonfle ('warn'), souffle ('dash'), se repose ('rest').
        if (e.mode === 'move') {
          if (e.cool <= 0 && sameFloor && dist < WB_SEE) {
            e.mode = 'warn'; e.timer = WB_INFLATE; e.sprite.play(fk(e, 'inflate'));
            if (dist < 520) sfx('creak', { rate: 0.8, vol: 0.4 });
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) { e.mode = 'dash'; e.timer = WB_BLOW; e.sprite.play(fk(e, 'blow')); if (dist < 520) sfx('swipe', { rate: 0.6, vol: 0.6 }); }
        } else if (e.mode === 'dash') {
          // Le souffle : il repousse le panda debout qui est devant lui, à portée ; accroupi, il y résiste.
          const x0 = e.x + e.dir * 14, x1 = e.x + e.dir * WB_REACH;
          const inGust = p.x + p.w > Math.min(x0, x1) && p.x < Math.max(x0, x1) && p.bottom > e.def.y - WB_HIGH && p.y < e.def.y;
          if (inGust && !p.low && !this.finished) p.carry(e.dir * WB_PUSH * dt, 0);
          this.gustFx -= dt;
          if (this.gustFx <= 0 && Math.abs(e.x - p.centerX) < 700) { this.gustFx = 0.05; this.gustStreak(e); }
          if (e.timer <= 0) { e.mode = 'rest'; e.timer = WB_REST; e.sprite.anims.stop(); e.sprite.setTexture(fk(e, 'move'), e.species ? 0 : 5); }
        } else if (e.mode === 'rest') {
          if (e.timer <= 0) { e.mode = 'move'; e.cool = 0.3; e.sprite.play(fk(e, 'idle')); }
        } else if (e.timer <= 0) { e.mode = 'move'; e.cool = 1; e.sprite.clearTint().play(fk(e, 'idle')); }
      } else if (e.mode === 'move') {
        // Branchotin : il trottine, se fige en voyant le panda, puis charge droit devant.
        if (e.cool <= 0 && dist < 190 && sameFloor) {
          e.mode = 'warn'; e.timer = BR_WARN;
          e.dir = p.centerX < e.x ? -1 : 1;
          e.sprite.play('branchotin_warn');
        } else patrol(BR_SPEED);
      } else if (e.mode === 'warn') {
        if (e.timer <= 0) { e.mode = 'dash'; e.timer = BR_DASH; e.sprite.play('branchotin_walk'); e.sprite.anims.timeScale = 2.6; }
      } else if (e.mode === 'dash') {
        e.x += e.dir * BR_DASH_SPEED * dt;
        const stopped = e.x <= minX || e.x >= maxX;
        e.x = Phaser.Math.Clamp(e.x, minX, maxX);
        if (stopped || e.timer <= 0) { e.mode = 'rest'; e.timer = BR_REST; e.sprite.anims.timeScale = 1; e.sprite.anims.stop(); e.sprite.setFrame(0); }
      } else if (e.timer <= 0) {
        // Fin du repos ou de l'apaisement.
        e.mode = 'move'; e.cool = BR_COOL;
        e.sprite.clearTint().play('branchotin_walk');
      }

      if (this.finished || this.pendingRespawn > 0) continue;
      // L'anémone qui se referme happe un peu plus loin que son corps.
      const half = isStill(e.species) && e.mode === 'dash' ? ANEMONE_REACH : FOE_HALF[e.kind];
      // Passé sans dommage au-delà de sa zone : à la deuxième fois, la consigne de cette espèce n'est plus écrite.
      const kind = foeId(e);
      if (isHintedFoe(kind) && !this.foesPassed.has(e) && !p.invulnerable && p.centerX > maxX + 50 && sameFloor) {
        this.foesPassed.add(e);
        if ([...this.foesPassed].filter(o => foeId(o) === kind).length >= 2) markFoeKnown(kind);
      }
      // La taupe ne blesse que sortie du sol : ses cristaux qui filent sous la roche se traversent.
      if (e.kind === 'mole' && e.mode !== 'dash') continue;
      // Le corbeau ne blesse que pendant son piqué.
      if (e.kind === 'crow' && e.mode !== 'dash') continue;
      // Escargot : retomber sur son dos le fait rentrer dans sa coquille, qui renvoie le panda en l'air (seul un contact de
      // côté blesse). C'est le geste que tout joueur essaie d'abord ; la lanterne reste l'autre moyen.
      if (e.kind === 'snail' && e.mode !== 'shelter' && p.vy > 0 && p.bottom <= e.def.y - SNAIL_SHELL + 16
        && Math.abs(p.centerX - e.x) < 24 + p.w / 2 && p.bottom >= e.def.y - half * 2 - 2) {
        this.shelter(e);
        p.y = e.def.y - SNAIL_SHELL - p.h;
        p.bounce(tuning.flowerBounce * 0.86);
        sfx('bounce');
        if (isShellSpecies(e.species)) markFoeKnown(e.species); else markShellKnown();
        continue;
      }
      if (e.mode !== 'shelter' && overlaps(p.x, p.y, p.w, p.h, e.x - half, e.def.y - e.hop - half * 2 - 2, half * 2, half * 2)) {
        if (p.state === 'roll' && Math.abs(p.vx) >= tuning.rollShelterSpeed) this.shelter(e);
        else {
          // Difficile : les plus gros ennemis de chaque monde retirent deux pétales (pas à travers le voile de la lanterne-lotus).
          const shielded = p.shield;
          if (p.hurt(e.x) && !shielded && this.hard && isHeavy(e)) this.heavyHit = true;
        }
      }
    }
    // Pointes : un contact blesse, sans jamais tuer d'un coup (même règle que les ennemis).
    if (!this.finished && this.pendingRespawn <= 0) {
      for (const sp of this.spikes) {
        if (sp.drop?.mode === 'gone') continue;
        if (overlaps(p.x, p.y, p.w, p.h, sp.x, sp.y, sp.w, sp.h)) { p.hurt(sp.x + sp.w / 2); break; }
      }
    }
  }

  /**
   * Bulles porteuses de la lagune (W08-06) : un coquillage ouvert, au pied de la colonne, souffle des bulles qui montent en
   * se balançant et éclatent en haut ; une colonne d'eau claire, à peine visible, dit où elles portent.
   */
  /** Carte bonus : pose une image sur le sol par son pied mesuré (`footRow`), à `sink` px sous la ligne de marche `y` (px).
   *  Une image animée est posée par le plus bas de ses pieds (`frames` : les images de son animation). Ailleurs : rien. */
  private stand<T extends Phaser.GameObjects.Image>(img: T, y: number, frames?: (string | number)[], extra = 0): T {
    const sink = this.art.sink;
    if (sink == null) return img;
    const key = img.texture.key, foot = Math.max(...(frames ?? [img.frame.name]).map(f => footRow(this, key, f)));
    img.setOrigin(img.originX, (foot + 1) / img.frame.realHeight);
    img.y = y + sink + extra;
    // Repère pour le contrôle des écrans (`check-screens.mjs`) : il remesure le pied de chaque image ainsi posée.
    img.setName('posé').setData('feet', frames ?? [img.frame.name]);
    return img;
  }

  /** Roue d'une monture (`MoverKind.wheels`) : le disque de centre (cx, cy) et de rayon `r` de la première image de la
   *  planche, en texture à part (son centre au milieu), pour la faire tourner sur la roue dessinée. */
  private wheelDisc(sheet: string, i: number, cx: number, cy: number, r: number): string {
    const out = `${sheet}_wheel${i}`;
    if (this.textures.exists(out)) return out;
    const f = this.textures.getFrame(sheet, 0), half = Math.ceil(r) + 1, size = half * 2;
    const tex = this.textures.createCanvas(out, size, size)!, c = tex.context;
    c.drawImage(f.source.image as CanvasImageSource, f.cutX + cx - half, f.cutY + cy - half, size, size, 0, 0, size, size);
    c.globalCompositeOperation = 'destination-in';
    c.beginPath(); c.arc(half, half, r, 0, Math.PI * 2); c.fill();
    c.globalCompositeOperation = 'source-over';
    tex.refresh();
    return out;
  }

  /** Arbre-monde : colonne de bulles de sève (petites, moyennes, pleines) qui montent et éclatent en gouttes en haut. */
  private sapColumn(sheet: string, x: number, bottom: number, top: number, w: number) {
    const glow = this.add.image(x, (bottom - (bottom - top) / 2) * RS, 'glow').setTint(0xd6f27a).setBlendMode(Phaser.BlendModes.ADD)
      .setDisplaySize(w * RS * 1.2, (bottom - top) * RS).setAlpha(0.2).setDepth(Z.plank + 0.5);
    this.tweens.add({ targets: glow, alpha: 0.32, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    const n = Math.max(10, Math.round((bottom - top) / 20)), dur = ((bottom - top) / 120) * 1000;
    for (let i = 0; i < n; i++) {
      const frame = i % 3, size = [1, 0.62, 0.44][frame] * (0.85 + ((i * 7) % 5) * 0.06);
      const dx = (((i * 37) % 100) / 100 - 0.5) * w * 0.5 * RS;
      const b = this.add.sprite(x, bottom * RS, sheet, frame).setScale(size).setAlpha(0).setDepth(Z.plank + 0.6);
      // Liseré sombre derrière chaque bulle : verte sur un feuillage vert clair, elle se perdait (audit 0.93.2).
      const rim = this.add.sprite(x, bottom * RS, sheet, frame).setScale(size * 1.1).setAlpha(0).setTint(0x3d5a12).setDepth(Z.plank + 0.55);
      this.tweens.addCounter({
        from: 0, to: 1, duration: dur * (0.9 + frame * 0.08), delay: (i / n) * dur, repeat: -1,
        onUpdate: tw => {
          const k = tw.getValue() ?? 0;
          // En haut, la bulle éclate en gouttes (dessin 4) et s'efface.
          const a = Math.min(1, k / 0.08, (1 - k) / 0.07);
          b.setFrame(k > 0.93 ? 3 : frame);
          b.setPosition(x + dx + Math.sin(k * 9 + i) * 5 * RS, (bottom - 24 - (bottom - 24 - top) * k) * RS);
          b.setAlpha(0.92 * a);
          rim.setFrame(b.frame.name).setPosition(b.x, b.y).setAlpha(0.45 * a);
        },
      });
    }
  }

  /**
   * Arbre-monde : le panda qui plane dans un courant de sève monte dans une bulle pleine ; elle éclate quand il en sort.
   * La bulle passe derrière lui, un voile léger de la même bulle devant (le reflet) : on le voit bien, dedans.
   */
  private stepSap() {
    const p = this.player, sheet = this.art.sap!;
    if (p.wind && p.gliding && p.state === 'normal') {
      this.sapBubble ??= [this.add.sprite(0, 0, sheet, 2).setDepth(Z.panda - 0.5).setAlpha(0.8),
        this.add.sprite(0, 0, sheet, 2).setDepth(Z.panda + 0.5).setAlpha(0.3)];
      // Centrée sur le dessin du panda (en plané, il est plus haut que sa boîte de collision), assez grande pour l'entourer.
      const box = this.pandaSprite.getBounds(), k = SAP_BUBBLE * (1 + 0.04 * Math.sin(this.time.now / 160));
      for (const b of this.sapBubble) b.setPosition(box.centerX, box.centerY + SAP_DY).setScale(k);
    } else if (this.sapBubble) {
      const [back, front] = this.sapBubble;
      this.sapBubble = undefined;
      front.destroy();
      back.setFrame(3).setAlpha(0.9);
      this.tweens.add({ targets: back, alpha: 0, scale: SAP_BUBBLE * 1.25, duration: 260, onComplete: () => back.destroy() });
    }
  }

  private bubbleColumn(x: number, bottom: number, top: number, w: number) {
    this.add.sprite(x, bottom * RS + 6, 'lg_shell', 3).setOrigin(0.5, 169 / 174).setScale(0.55).setDepth(Z.object);
    const glow = this.add.image(x, (bottom - (bottom - top) / 2) * RS, 'glow').setTint(0xbff8f0).setBlendMode(Phaser.BlendModes.ADD)
      .setDisplaySize(w * RS * 1.1, (bottom - top) * RS).setAlpha(0.16).setDepth(Z.plank + 0.5);
    this.tweens.add({ targets: glow, alpha: 0.26, duration: 1200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    const n = Math.max(5, Math.round((bottom - top) / 34)), dur = ((bottom - top) / 150) * 1000;
    for (let i = 0; i < n; i++) {
      const size = 0.12 + ((i * 7) % 5) * 0.03, dx = (((i * 37) % 100) / 100 - 0.5) * w * 0.55 * RS;
      const b = this.add.sprite(x, bottom * RS, 'lg_bubble', 3).setScale(size).setAlpha(0).setDepth(Z.plank + 0.6);
      this.tweens.addCounter({
        from: 0, to: 1, duration: dur, delay: (i / n) * dur, repeat: -1,
        onUpdate: tw => {
          const k = tw.getValue() ?? 0;
          b.setPosition(x + dx + Math.sin(k * 11 + i) * 6 * RS, (bottom - 30 - (bottom - 30 - top) * k) * RS);
          b.setAlpha(0.9 * Math.min(1, k / 0.08, (1 - k) / 0.12)).setScale(size * (0.8 + 0.4 * k));
        },
      });
    }
  }

  /** Marées : leur cycle, la surface qui monte et descend (la bulle d'air y flotte et monte avec elle), le poteau gradué. */
  private stepTides(dt: number) {
    const p = this.player;
    for (const td of this.tides) {
      td.t += dt;
      const h = td.def.h ?? 90, level = tideLevel(td.t) * h, prevY = td.plat.y;
      td.level = level;
      const ny = td.def.y - level - 4;
      if (td.plat === p.platform && p.onGround) p.carry(0, ny - prevY);
      else if (ny < prevY && this.bubbleT > 0 && p.vy >= 0 && p.bottom <= prevY + 0.01 && p.bottom > ny && p.x + p.w > td.def.x && p.x < td.def.x + (td.def.w ?? 0)) p.y = ny - p.h;
      td.plat.y = ny;
      td.plat.off = this.bubbleT <= 0 || level < 12;
      // Le poteau : sec à marée basse ; l'eau y monte d'un anneau à l'autre.
      td.post.setFrame(Math.min(3, Math.round((level / h) * 3)));
      // Le panda passé de l'autre côté du bassin, sans y tomber : la marée est comprise.
      if (!td.passed && p.centerX > td.def.x + (td.def.w ?? 0) + 30 && Math.abs(p.bottom - td.def.y) < 140) { td.passed = true; markTideKnown(); }
    }
  }

  /** Bulle d'air (lagune, à partir de W08-04) : deux appuis rapprochés sur la lanterne enferment le panda dans une bulle qui
   *  flotte sur l'eau (un seul appui : l'onde de la lanterne, sans bulle). */
  private startBubble() {
    const p = this.player;
    this.bubbleT = (tuning.assisted ? BUBBLE_TIME * 1.5 : BUBBLE_TIME) * (this.pw('conch') ? CONCH_TIME : 1);
    if (this.pw('conch')) { this.spend('conch'); this.powerHint('conch'); }
    this.bubbleFloat = 0;
    for (const f of this.floats) f.off = false;
    this.fx('fx_airform', p.centerX, p.bottom - VEIL_LIFT, 0.62, { depth: Z.fx });
    if (!this.bubbleFx) this.bubbleFx = this.add.sprite(0, 0, 'fx_airfloat', 0).setDepth(Z.fx).setScale(BUBBLE_SCALE).setAlpha(0.9);
    this.bubbleFx.setVisible(true).play('fx_airfloat');
  }

  /** La bulle éclate : au bout de son temps, ou quand le panda reprend pied sur le sable après avoir flotté. */
  private popBubble(quiet = false) {
    if (this.bubbleT <= 0 && !this.bubbleFx?.visible) return;
    this.bubbleT = 0;
    for (const f of this.floats) f.off = true;
    for (const td of this.tides) td.plat.off = true;
    this.bubbleFx?.setVisible(false);
    if (quiet) return;
    const p = this.player;
    this.fx('fx_airpop', p.centerX, p.bottom - VEIL_LIFT, 0.62, { depth: Z.fx });
    sfx('bounce', { rate: 1.7, vol: 0.4 });
  }

  /** Pas de la bulle d'air : son temps, la chute lente qu'elle donne, ce qui la fait éclater. */
  private stepBubble(dt: number) {
    if (this.bubbleT <= 0) return;
    const p = this.player;
    this.bubbleT -= dt;
    const afloat = p.onGround && (this.floats.includes(p.platform as Platform) || this.tides.some(td => td.plat === p.platform));
    if (afloat) { this.bubbleFloat += dt; if (this.bubbleFloat >= BUBBLE_KNOWN) markBubbleKnown(); }
    if (!p.onGround && p.vy > BUBBLE_FALL) p.vy = BUBBLE_FALL;
    if (this.bubbleT <= 0 || (this.bubbleFloat > 0.3 && p.onGround && !afloat)) this.popBubble();
  }

  /** Un trait de vent qui part de la bouche du ballotin et file devant lui. */
  /** Colonne dessinée d'un courant des îles-nuages (O23) : posée en pile du bas en haut, chaque pièce décalée dans
   *  l'animation pour que la pile ne se répète pas. */
  private updraftArt(x: number, top: number, bottom: number, w: number): Phaser.GameObjects.Sprite[] {
    const out: Phaser.GameObjects.Sprite[] = [];
    if (!this.art.updraft) return out;
    const sc = Math.min(1.5, (w * RS * 0.75) / 77), step = 260 * sc;
    for (let i = 0, yy = bottom * RS; yy > top * RS + 60; i++, yy -= step) {
      const sp = this.add.sprite(x, yy + 40 * sc, this.art.updraft, 0).setOrigin(0.5, 1).setScale(sc).setFlipX(i % 2 === 1)
        .setAlpha(0.85).setDepth(Z.plank + 0.55);
      sp.play({ key: this.art.updraft, startFrame: (i * 3) % 4 });
      // La pièce du haut s'efface vers le haut de la colonne.
      if (yy - 362 * sc < top * RS) sp.setCrop(0, Math.max(0, 362 - (yy - top * RS) / sc), 175, 362);
      out.push(sp);
    }
    return out;
  }

  /** Rubans du souffle des aurores (FX22) dans un courant éveillé. */
  private auroraArt(x: number, top: number, bottom: number, w: number): Phaser.GameObjects.Sprite[] {
    const out: Phaser.GameObjects.Sprite[] = [];
    const sc = (w * RS * 1.1) / 181, step = 300 * sc;
    for (let i = 0, yy = bottom * RS; yy > top * RS + 80; i++, yy -= step) {
      const sp = this.add.sprite(x, yy, 'fx_aurora', 0).setOrigin(0.5, 0.95).setScale(sc).setFlipX(i % 2 === 1)
        .setBlendMode(Phaser.BlendModes.ADD).setDepth(Z.plank + 0.5);
      sp.play({ key: 'fx_aurora', startFrame: (i * 2) % 6 });
      out.push(sp);
    }
    return out;
  }

  /** Rafales : leur cycle, la poussée sur le panda, les traits de vent. */
  private stepGusts(dt: number) {
    const p = this.player;
    let gusted = false;
    for (const g of this.gusts) {
      const near = Math.abs(g.def.x - p.centerX) < 600;
      g.timer -= dt;
      if (g.timer <= 0 && g.slide) {
        // Avalanche : le tas tremble (annonce), se rompt, la coulée dévale la zone puis s'étale et s'efface.
        if (g.mode === 'calm') {
          g.mode = 'warn'; g.timer = GUST_WARN;
          g.sign.setTexture('pk_heap_1');
          if (near) sfx('creak', { rate: 0.7, vol: 0.4 });
        } else if (g.mode === 'warn') {
          g.mode = 'blow'; g.timer = GUST_BLOW;
          g.sign.setTexture('pk_heap_2');
          if (near) sfx('collapse', { rate: 0.7, vol: 0.6 });
        } else {
          g.mode = 'calm'; g.timer = GUST_CALM;
          g.sign.setTexture('pk_heap_0');
          this.tweens.add({ targets: g.slide, alpha: 0, duration: 400 });
        }
      } else if (g.timer <= 0 && g.flow) {
        // Courant marin : l'eau se trouble (annonce), puis file ; il s'apaise.
        if (g.mode === 'calm') { g.mode = 'warn'; g.timer = GUST_WARN; if (near) sfx('splash', { rate: 0.6, vol: 0.3 }); }
        else if (g.mode === 'warn') { g.mode = 'blow'; g.timer = GUST_BLOW; if (near) sfx('swipe', { rate: 0.45, vol: 0.5 }); }
        else { g.mode = 'calm'; g.timer = GUST_CALM; }
      } else if (g.timer <= 0) {
        const storm = !!this.art.storm;
        if (g.mode === 'calm') {
          g.mode = 'warn'; g.timer = GUST_WARN;
          // Tempête : le rideau de sable se lève (annonce) ; ailleurs, le panneau frémit.
          if (storm) { this.tweens.killTweensOf(g.sign); g.sign.setFrame(0); this.tweens.add({ targets: g.sign, alpha: 0.85, duration: GUST_WARN * 900 }); }
          else { g.sign.play('cl_sign'); g.sign.anims.timeScale = 1; }
          if (near) sfx('creak', { rate: 1.3, vol: 0.35 });
        } else if (g.mode === 'warn') {
          g.mode = 'blow'; g.timer = GUST_BLOW;
          if (storm) g.sign.setFrame(1).setAlpha(1); else g.sign.anims.timeScale = 1.8;
          // Son à elle, pas celui de la plumette d'orage (« swipe ») : on croyait entendre une plumette invisible.
          if (near) sfx('gust', { vol: 0.7 });
        } else {
          g.mode = 'calm'; g.timer = GUST_CALM;
          if (storm) { g.sign.setFrame(2); this.tweens.add({ targets: g.sign, alpha: 0, duration: 700, ease: 'Sine.easeIn' }); }
          else { g.sign.anims.stop(); g.sign.setFrame(0); }
        }
      }
      if (g.slide) {
        // Le tas qui tremble ; la coulée qui grossit en dévalant, puis s'étale au bout de la zone.
        const x0 = g.def.minX ?? g.def.x - 200, x1 = g.def.maxX ?? g.def.x + 200, from = g.dir > 0 ? x0 : x1;
        g.sign.x = from * RS + (g.mode === 'warn' ? Math.sin(this.time.now / 22) * 3 : 0);
        if (g.mode === 'blow') {
          const k = Phaser.Math.Clamp(1 - g.timer / GUST_BLOW, 0, 1);
          g.slide.setTexture(k < 0.2 ? 'pk_slide_0' : k < 0.45 ? 'pk_slide_1' : k < 0.8 ? 'pk_slide_2' : 'pk_slide_3')
            .setX((from + g.dir * (x1 - x0) * Math.min(1, k * 1.15)) * RS).setAlpha(k > 0.85 ? (1 - k) / 0.15 : 1);
        }
      }
      if (g.flow) {
        // La bande défile dans le sens du courant ; ses deux moitiés gardent la même eau.
        const goal = g.mode === 'blow' ? 0.72 : g.mode === 'warn' ? 0.3 : 0, a = g.flow[0].alpha;
        const alpha = a + Phaser.Math.Clamp(goal - a, -1.6 * dt, 1.6 * dt);
        const speed = g.mode === 'blow' ? CURRENT_FAST : g.mode === 'warn' ? CURRENT_SLOW : CURRENT_SLOW / 2;
        for (const band of g.flow) band.tilePositionX -= g.dir * speed * dt;
        g.flow[0].setAlpha(0, 0, alpha, alpha);
        g.flow[1].setAlpha(alpha, alpha, 0, 0);
      }
      if (g.mode !== 'blow') continue;
      const x0 = g.def.minX ?? g.def.x - 200, x1 = g.def.maxX ?? g.def.x + 200;
      const inside = p.centerX > x0 && p.centerX < x1 && p.bottom <= g.def.y + 2 && p.bottom > g.def.y - (g.def.h ?? GUST_HIGH);
      // Accroupi au sol, le panda résiste ; debout ou en l'air, le vent le repousse.
      const braced = p.onGround && p.low;
      if (inside && !braced && !this.finished && this.pendingRespawn <= 0) {
        p.carry(g.dir * GUST_PUSH * (this.pw('vane') ? VANE_PUSH : 1) * dt, 0);
        gusted = true;
        if (this.pw('vane')) this.powerHint('vane');
      }
      if (inside && braced) this.gustBraced += dt;
      g.fx -= dt;
      // L'avalanche se voit à sa coulée : pas de traits de vent.
      if (g.fx <= 0 && near && !g.slide && !g.flow) {
        g.fx = 0.035;
        const y = (g.def.y - 6 - Math.random() * ((g.def.h ?? GUST_HIGH) - 20)) * RS, len = 40 + Math.random() * 44;
        const from = g.dir < 0 ? x1 : x0;
        const line = this.add.rectangle((from + (Math.random() * 0.3) * (x0 - x1) * g.dir * -1) * RS, y, len * RS, 5, this.art.windTint ?? 0xffffff, 0.85)
          .setOrigin(g.dir > 0 ? 0 : 1, 0.5).setDepth(Z.fx);
        this.tweens.add({ targets: line, x: line.x + g.dir * (x1 - x0) * 0.7 * RS, alpha: 0, duration: 520, ease: 'Sine.easeOut', onComplete: () => line.destroy() });
      }
    }
    this.hold('vane', gusted);
  }

  /** Courants d'aurore éveillés : ils s'essoufflent (clignent la dernière seconde) puis se rendorment. */
  private stepSocles(dt: number) {
    if (this.player.carried) this.auroraRide += dt;
    for (const sc of this.socles) {
      if (sc.timer <= 0) continue;
      sc.timer -= dt;
      if (sc.timer < 1.2) for (const a of sc.art) a.setAlpha(0.5 + 0.4 * Math.cos(sc.timer * 18));
      if (sc.timer <= 0) {
        sc.wind.off = true;
        if (this.art.geyser) (sc.base as Phaser.GameObjects.Sprite).stop().setFrame(0);
        else sc.base.setTint(0xb9b4d6);
        this.tweens.add({ targets: sc.art, alpha: 0, duration: 300 });
      }
    }
  }

  /** Consigne des ennemis des îles-nuages et du marais lunaire, selon ce qu'ils font. */
  private skyFoeHint(e: Enemy): string {
    switch (e.species) {
      case 'frog': return e.mode === 'warn' ? 'La grenouille de nacre se ramasse : elle va bondir vers toi, écarte-toi !'
        : e.mode === 'rest' ? 'La grenouille reprend son souffle après son bond : passe maintenant' : foeTip('frog');
      case 'moth': return e.mode === 'warn' ? 'La mite lunaire frémit : baisse-toi, elle va traverser !' : foeTip('moth');
      case 'reed': return foeTip('reed');
      case 'angler': return e.mode === 'warn' ? 'Le lumignon tremble devant toi : la lueur des profondeurs va surgir là !'
        : e.mode === 'dash' ? 'La lueur des profondeurs est sortie : saute par-dessus, ou calme-la avec la lanterne' : foeTip('angler');
      case 'medusa': return e.mode === 'warn' ? 'La méduse de nuage frémit : elle va descendre, ne reste pas dessous !' : foeTip('medusa');
      case 'plume': return e.mode === 'warn' ? 'La plumette d\'orage se gonfle : accroupis-toi, son souffle va te repousser !'
        : e.mode === 'dash' ? 'Accroupi, tu résistes au souffle de la plumette' : foeTip('plume');
      case 'skyfish': return e.mode === 'rest' && e.timer <= PB_WARN ? 'Le poisson-volant frétille : il repart, baisse-toi !' : foeTip('skyfish');
      case 'sheep': return e.mode === 'warn' ? 'Le mouton-nuage baisse la tête : il va foncer droit devant, saute par-dessus !'
        : e.mode === 'rest' ? 'Le mouton s\'arrête au bout de sa course : saute par-dessus maintenant' : foeTip('sheep');
      case 'kite': return e.mode === 'warn' ? 'Le cerf-volant se balance : il va piquer là où tu es, ne t\'arrête pas !' : foeTip('kite');
      case 'dragonfly': return e.mode === 'warn' ? 'La libellule recule en battant des ailes : elle va filer là où tu es, ne t\'arrête pas !' : foeTip('dragonfly');
      case 'scorpion': return e.mode === 'warn' ? 'Le scorpion lève la queue : il va foncer droit devant, saute par-dessus !'
        : e.mode === 'rest' ? 'Le scorpion s\'arrête au bout de sa course : saute par-dessus maintenant' : foeTip('scorpion');
      case 'snake': return e.mode === 'warn' ? 'Le sable tremble devant toi : le serpent va sortir !'
        : e.mode === 'dash' && e.phase === 'out' ? 'Le serpent est sorti : il bondit si tu t\'approches ; attends qu\'il replonge, ou calme-le avec la lanterne'
        : e.mode === 'dash' ? 'Il se jette sur toi : recule, ou calme-le avec la lanterne' : foeTip('snake');
      case 'cactus': return e.mode === 'warn' ? 'Le cactus-grelot tourne plus vite : recule, il va foncer !'
        : e.mode === 'rest' ? 'Le cactus reprend son souffle : saute par-dessus maintenant' : foeTip('cactus');
      case 'jerboa': return e.mode === 'warn' ? 'La gerboise se ramasse : elle va bondir vers toi, écarte-toi !'
        : e.mode === 'rest' ? 'La gerboise reprend son souffle après son bond : passe maintenant' : foeTip('jerboa');
      case 'lizard': return foeTip('lizard');
      case 'penguin': return e.mode === 'warn' ? 'Le pingouin se penche : il va filer à plat ventre droit devant, saute par-dessus !'
        : e.mode === 'rest' ? 'Le pingouin se relève au bout de sa glissade : saute par-dessus maintenant' : foeTip('penguin');
      case 'snowball': return e.mode === 'warn' ? 'La boule de neige tourne plus vite : recule, elle va foncer !'
        : e.mode === 'rest' ? 'La boule de neige reprend son souffle : saute par-dessus maintenant' : foeTip('snowball');
      case 'stoat': return e.mode === 'warn' ? 'La neige frémit devant toi : l\'hermine va sortir !'
        : e.mode === 'dash' && e.phase === 'out' ? 'L\'hermine est sortie : elle bondit si tu t\'approches ; attends qu\'elle replonge, ou calme-la avec la lanterne'
        : e.mode === 'dash' ? 'Elle se jette sur toi : recule, ou calme-la avec la lanterne' : foeTip('stoat');
      case 'icicle': return e.mode === 'warn' ? 'Le glaçon ailé frissonne : il va piquer, ne reste pas dessous !' : foeTip('icicle');
      case 'pup': return foeTip('pup');
      case 'flake': return e.mode === 'warn' ? 'Le flocon tourne plus vite : baisse-toi, il va traverser !' : foeTip('flake');
      case 'urchin': return e.mode === 'warn' ? 'L\'oursin se hérisse : il va rouler droit devant, saute par-dessus !'
        : e.mode === 'rest' ? 'L\'oursin s\'arrête au bout de sa course : saute par-dessus maintenant' : foeTip('urchin');
      case 'puffer': return e.mode === 'warn' ? 'Le poisson-globe se gonfle : il va bondir, passe dessous quand il est en l\'air !'
        : e.mode === 'dash' ? 'Le poisson-globe est en l\'air : passe dessous maintenant' : foeTip('puffer');
      case 'gull': return e.mode === 'warn' ? 'La mouette bat des ailes : elle va piquer là où tu es, ne t\'arrête pas !' : foeTip('gull');
      case 'shrimp': return e.mode === 'warn' ? 'La crevette se ramasse : elle va bondir vers toi, écarte-toi !'
        : e.mode === 'rest' ? 'La crevette reprend son souffle après son bond : passe maintenant' : foeTip('shrimp');
      case 'anemone': return e.mode === 'warn' ? 'L\'anémone tremble : elle va se refermer d\'un coup, recule !'
        : e.mode === 'rest' ? 'L\'anémone est fermée en bouton : saute par-dessus maintenant' : foeTip('anemone');
      case 'soot': return e.mode === 'warn' ? 'La boule de suie gonfle ses plumes : baisse-toi, elle va traverser !' : foeTip('soot');
      case 'hammer': return e.mode === 'warn' ? 'Le marteau-pilon se lève : il va frapper le sol, recule !'
        : e.mode === 'rest' ? 'Le marteau-pilon est écrasé au sol : saute par-dessus maintenant' : foeTip('hammer');
      case 'ant': return foeTip('ant');
      case 'cauldron': return e.mode === 'warn' ? 'Le chaudron se ramasse : il va bondir vers toi, écarte-toi !'
        : e.mode === 'rest' ? 'Le chaudron reprend son souffle après son bond : passe maintenant' : foeTip('cauldron');
      case 'spark': return e.mode === 'rest' && e.timer <= PB_WARN ? 'L\'étincelle crépite : elle repart, baisse-toi !' : foeTip('spark');
      case 'lantern': return foeTip('lantern');
      case 'ashmoth': return e.mode === 'warn' ? 'Le papillon de cendre frémit des ailes : baisse-toi, il va traverser !' : foeTip('ashmoth');
      case 'statue': return e.mode === 'warn' ? 'La statuette se ramasse : elle va bondir vers toi, écarte-toi !'
        : e.mode === 'rest' ? 'La statuette reprend son souffle après son bond : passe maintenant' : foeTip('statue');
      case 'shroud': return e.mode === 'warn' ? 'Le voile se gonfle : il va glisser au ras du sol, saute par-dessus !'
        : e.mode === 'rest' ? 'Le voile s\'arrête au bout de sa glissade : saute par-dessus maintenant' : foeTip('shroud');
      case 'glass': return e.mode === 'warn' ? 'Le miroir tourne plus vite : recule, il va foncer !'
        : e.mode === 'rest' ? 'Le miroir reprend son souffle : saute par-dessus maintenant' : foeTip('glass');
      case 'wisp': return e.mode === 'rest' && e.timer <= PB_WARN ? 'La lueur tremble : elle va filer, baisse-toi !' : foeTip('wisp');
      case 'jar': return e.mode === 'warn' ? 'La cruche s\'éveille et penche : elle va rouler droit devant, saute par-dessus !'
        : e.mode === 'rest' ? 'La cruche s\'arrête au bout de sa course : saute par-dessus maintenant' : foeTip('jar');
      default: return e.mode === 'warn' ? 'Le tourbillon tourne plus vite : recule, il va foncer !'
        : e.mode === 'rest' ? 'Le tourbillon s\'essouffle : saute par-dessus maintenant' : foeTip('whirl');
    }
  }

  private gustStreak(e: Enemy) {
    const y = (e.def.y - 8 - Math.random() * (WB_HIGH - 16)) * RS, len = 26 + Math.random() * 30;
    const line = this.add.rectangle((e.x + e.dir * 20) * RS, y, len * RS, 3, 0xffffff, 0.75).setOrigin(e.dir > 0 ? 0 : 1, 0.5).setDepth(Z.fx);
    this.tweens.add({ targets: line, x: line.x + e.dir * (WB_REACH - 30) * RS, alpha: 0, duration: 420, ease: 'Sine.easeOut', onComplete: () => line.destroy() });
  }

  /** Taupe de géode sous le sol (seuls ses cristaux dépassent) ; lueur des profondeurs qui nage dans la vase. */
  private moleUnder(e: Enemy) {
    if (!e.species) { e.sprite.anims.stop(); e.sprite.setTexture('mole_move', 2); return; }
    const swim = fk(e, 'swim');
    if (e.sprite.anims.currentAnim?.key !== swim || !e.sprite.anims.isPlaying) e.sprite.play(swim);
  }

  /** Lanterne ou roulade : l'ennemi se calme trois secondes et ne blesse plus. */
  private shelter(e: Enemy) {
    const hide = e.kind === 'snail' ? SNAIL_HIDE : e.kind === 'slug' ? SLUG_HIDE : 3;
    if (e.kind === 'crow' && (e.mode === 'dash' || e.mode === 'rest')) {
      // Apaisé en vol : il remonte sans blesser et se tassera sur sa souche.
      if (!e.calm) { this.fx('fx_shelter', e.x, e.def.y - e.hop - 40, 0.7); sfx('shelter'); }
      if (e.mode === 'dash') e.sprite.play(fk(e, 'rise'));
      e.mode = 'rest'; e.calm = true;
      return;
    }
    if (e.mode === 'shelter') {
      e.timer = hide;
      if (e.kind === 'snail') e.sprite.setTexture(shellLook(e).sheet, shellLook(e).closed);
      else if (e.kind === 'slug') e.sprite.setFrame(3);
      return;
    }
    e.mode = 'shelter'; e.timer = hide;
    if (e.kind === 'snail') e.sprite.play(shellLook(e).hide);
    else if (e.kind === 'roncebulle') e.sprite.play(e.look ? fk(e, 'shelter') : 'roncebulle_shelter');
    else if (e.kind === 'eclatillon') { e.hop = 0; e.sprite.play(fk(e, 'shelter')); }
    else if (e.kind === 'crab' || e.kind === 'shade' || e.kind === 'top') { e.sprite.anims.timeScale = 1; e.sprite.clearTint().play(fk(e, 'shelter')); }
    else if (e.kind === 'slug') { e.sprite.anims.timeScale = 1; e.sprite.clearTint().setScale(FOE_SCALE * growOf(e)).play(e.look ? fk(e, 'shelter') : 'slug_shelter'); }
    else if (e.kind === 'hog' || e.kind === 'crow' || e.kind === 'squirrel' || e.kind === 'spider' || e.kind === 'puppet' || e.kind === 'beetle' || e.kind === 'paperbird' || e.kind === 'windbag') {
      e.sprite.clearTint().setRotation(0).setScale(FOE_SCALE * growOf(e)).play(fk(e, 'shelter'));
    }
    else if (e.kind === 'mole') {
      // Dehors, elle se couche et s'endort ; sous le sol, ses cristaux s'arrêtent. Le serpent (ou l'hermine) apaisé
      // en plein bond retombe au sol.
      e.sprite.clearTint();
      e.hop = 0; e.phase = undefined;
      if (e.up) e.sprite.play(fk(e, 'shelter')); else this.moleUnder(e);
    }
    else {
      e.sprite.anims.timeScale = 1;
      e.sprite.anims.stop();
      e.sprite.setFrame(5).setTint(0xcfe6c8);
    }
    this.fx('fx_shelter', e.x, e.def.y - e.hop - 52, 0.7);
    sfx('shelter');
  }

  private insideBlock(def: EntityDef) {
    return this.world.solid(Math.floor(def.x / TILE), Math.floor(def.y / TILE));
  }

  /** Vrai si l'objet est à l'air libre (`level/openAir.ts`) : le bocal n'attire pas les lucioles d'une cache fermée. */
  private inOpenAir(def: EntityDef) {
    const w = this.world;
    this.openAir ??= openAirMap(w.grid, w.cols, w.rows, this.level.spawn);
    return inOpenAir(this.openAir, w.cols, w.rows, def.x, def.y);
  }

  // ───────────────────────── Événements ─────────────────────────

  private lanternPulse() {
    const p = this.player, r = tuning.lanternRadius * (this.pw('pocketprism') ? PRISM_REACH : 1);
    if (this.pw('pocketprism')) { this.spend('pocketprism'); this.powerHint('pocketprism'); }
    const cx = p.centerX, cy = p.y + p.h / 2;
    // Onde visible : un anneau qui s'élargit jusqu'au rayon réel.
    sfx('lantern');
    // Lumière lunaire (W05-04) : l'onde est argentée, et l'anneau de lune (FX23) s'élargit avec elle.
    // Écho des dunes (W06-04) : l'onde est turquoise, et l'anneau de l'écho (FX31) s'élargit avec elle.
    // Chaleur de la lanterne (W07-04) : l'onde est ambrée, et l'anneau de chaleur (FX32) s'élargit avec elle.
    // Cœur de braise (W09-04) : l'onde est rouge-orangé ; la braise s'embrase dans la lanterne, l'onde de chaleur (FX34) s'élargit.
    // Mémoire des lanternes (W10-03) : l'onde est blanc doré ; les lueurs des contrées se rassemblent dans la lanterne (FX35).
    const moon = !!this.info.moon, echo = !!this.info.echo, heat = !!this.info.heat, ember = !!this.info.ember;
    const memory = !!this.info.memory && !!this.art.memory;
    const tone = memory ? 0xffeab8 : moon ? 0xd4e8ff : echo ? 0x9ff0e0 : heat ? 0xffb35a : ember ? 0xff8a44 : 0xffd27a;
    const ring = this.add.circle(cx * RS, cy * RS, r * RS, tone, 0).setStrokeStyle(6, tone, 0.9).setDepth(Z.top).setScale(0.1);
    if (moon) this.fx('fx_moon', cx, cy, (r * RS * 2) / 170, { depth: Z.top }).setBlendMode(Phaser.BlendModes.ADD);
    if (echo) this.fx('fx_echo', cx, cy, (r * RS * 2) / 133, { depth: Z.top }).setBlendMode(Phaser.BlendModes.ADD);
    if (heat) this.fx('fx_heat', cx, cy, (r * RS * 2) / 134, { depth: Z.top }).setBlendMode(Phaser.BlendModes.ADD);
    if (memory) this.fx('fx_memory', cx, cy - 6, 1.1, { depth: Z.top }).setBlendMode(Phaser.BlendModes.ADD);
    if (ember) {
      this.fx('fx_emberwave', cx, cy, (r * RS * 2) / 120, { depth: Z.top }).setBlendMode(Phaser.BlendModes.ADD);
      this.fx('fx_ember', cx, cy + 8, 1, { depth: Z.top, originY: 1 }).setBlendMode(Phaser.BlendModes.ADD);
    }
    this.tweens.add({ targets: ring, scale: 1, alpha: 0, duration: 420, ease: 'Cubic.easeOut', onComplete: () => ring.destroy() });
    this.lanternGlow.setAlpha(0.9).setScale((r * RS * 2) / 256 * 0.6);
    this.tweens.add({ targets: this.lanternGlow, alpha: 0, scale: (r * RS * 2) / 256 * 1.15, duration: 520 });

    // Révèle les passages secrets à portée.
    for (const b of [...this.blocks]) {
      if (this.world.code(b.col, b.row) !== SECRET) continue;
      if (Math.hypot((b.col + 0.5) * TILE - cx, (b.row + 0.5) * TILE - cy) <= r + TILE / 2) this.revealSecret(b.col, b.row);
    }
    // Apaise les ennemis à portée : ils se mettent à l'abri.
    for (const e of this.enemies) {
      if (Math.hypot(e.x - cx, e.def.y - e.hop - 20 - cy) > r) continue;
      if (e.mode !== 'shelter') this.fx('fx_calm', e.x, e.def.y - e.hop - 30, 0.5);
      this.shelter(e);
    }
    // Lien des sentiers : l'onde actionne les leviers à portée.
    if (this.info.link) {
      for (const l of this.levers) {
        if (l.used || Math.hypot(l.def.x - cx, l.def.y - 40 - cy) > r + 40) continue;
        l.used = true; l.timer = 0;
        this.tweens.killTweensOf(l.halo);
        this.tweens.add({ targets: l.halo, alpha: 0, duration: 300 });
        sfx('lever');
        // Le lien lui-même (FX04) : une ligne d'énergie ambre tendue de la lanterne au levier.
        const lx = l.def.x, ly = l.def.y - 40, len = Math.hypot(lx - cx, ly - cy);
        this.fx('fx_link', cx, cy, 1, { depth: Z.top }).setOrigin(0.03, 0.5).setRotation(Math.atan2(ly - cy, lx - cx))
          .setScale(Math.max(0.2, len * RS / 340), Phaser.Math.Clamp(len * RS / 340, 0.55, 1)).setBlendMode(Phaser.BlendModes.ADD);
        if (++this.linkUses >= 2) markLinkKnown();
      }
    }
    // Relais à portée : ils s'allument pour de bon.
    for (const rl of this.relays) {
      // Forges : seul le cœur de braise (W09-04) rallume une forge.
      if (this.art.ember && !this.info.ember) break;
      if (!rl.lit && Math.hypot(rl.def.x - cx, rl.def.y - 40 - cy) <= r + 40) { this.lightRelay(rl); if (this.art.ember) markEmberKnown(); }
    }
    // Prismes à portée : ils résonnent (et relancent leur durée s'ils résonnaient déjà).
    for (const pr of this.prisms) {
      if (!this.prismLocked(pr) && Math.hypot(pr.def.x - cx, pr.def.y - 40 - cy) <= r + 40) this.wakePrism(pr);
    }
    // Plateformes lumineuses : elles prennent corps quelques secondes.
    for (const l of this.lumis) {
      if (Math.hypot(l.def.x - cx, l.def.y - cy) > r + 70) continue;
      if (!l.on) { l.on = true; l.plat.off = false; l.sprite.setAlpha(1).play(this.art.lumi.on); sfx('lumi'); }
      l.timer = tuning.assisted ? 9 : 6;
    }
    // Dalles : la feuille s'allume quelques secondes. Sceaux libres : ils s'éveillent et ouvrent leur herse.
    let pearled = false;
    for (const sl of this.slabs) {
      if (sl.done || Math.hypot(sl.def.x - cx, sl.def.y - 18 - cy) > r + 30) continue;
      if (!sl.lit) { sl.lit = true; sfx('lumi'); this.sparks.explode(8, sl.def.x * RS, (sl.def.y - 20) * RS); }
      sl.timer = (tuning.assisted ? SLAB_TIME * 1.5 : SLAB_TIME) * (this.pw('pearl') ? PEARL_TIME : 1);
      if (this.pw('pearl')) { pearled = true; this.powerHint('pearl'); }
      sl.sprite.setFrame(1); sl.glow.setAlpha(0.55);
    }
    if (pearled) this.spend('pearl');
    // Écho des dunes : les dalles de sable chantant à portée se lèvent (et restent levées un peu plus longtemps si elles
    // l'étaient déjà).
    if (echo) {
      for (const e of this.echoes) {
        if (Math.abs(e.def.x - cx) > r + 50 || Math.abs(e.def.y - cy) > r + 40) continue;
        if (!e.up) {
          e.up = true;
          e.sprite.setAlpha(1).play('du_slab_rise');
          this.fx('fx_echo_sand', e.def.x, e.def.y, 1.3, { originY: 1 }).setBlendMode(Phaser.BlendModes.ADD);
          this.after(0.16, () => { if (e.up) e.plat.off = false; });
          sfx('lumi', { rate: 0.8 });
          markEchoKnown();
        }
        e.timer = tuning.assisted ? ECHO_TIME * 1.5 : ECHO_TIME;
      }
    }
    // Lumière lunaire (W05-04) : l'onde dissipe les ombres bloquantes à portée. Chaleur (W07-04) : elle fait fondre les
    // murs de glace.
    if (moon || heat) {
      for (const g of this.glooms) {
        if (g.gone || Math.abs(g.def.x - cx) > r + 50 || cy < g.r0 * TILE - 60 || cy > (g.r1 + 1) * TILE + 60) continue;
        this.dispelGloom(g);
      }
    }
    // Souffle des aurores (W04-04) : l'onde éveille les socles à portée, leur courant porte le panda quelques secondes.
    // Forges : les geysers ne se réveillent qu'au cœur de braise (W09-04).
    if (this.info.aurora && (!this.art.ember || this.info.ember)) {
      for (const sc of this.socles) {
        if (Math.hypot(sc.def.x - cx, sc.def.y - 30 - cy) > r + 60) continue;
        if (sc.timer <= 0) {
          sfx('lumi'); this.sparks.explode(12, sc.def.x * RS, (sc.def.y - 20) * RS);
          if (this.art.geyser) { (sc.base as Phaser.GameObjects.Sprite).play('fo_geyser_on'); sfx('gust', { vol: 0.5, rate: 1.3 }); }
        }
        sc.timer = tuning.assisted ? AURORA_TIME * 1.5 : AURORA_TIME;
        sc.wind.off = false;
        sc.base.clearTint();
        this.tweens.killTweensOf(sc.art);
        this.tweens.add({ targets: sc.art, alpha: 0.9, duration: 350 });
      }
    }
    this.checkSeals();
    for (const se of this.seals) {
      if (se.awake || se.locked || Math.hypot(se.def.x - cx, se.def.y - 34 - cy) > r + 30) continue;
      this.wakeSeal(se);
    }
    // Pierres-indices : leur gravure s'allume.
    for (const h of this.hints) {
      if (Math.hypot(h.def.x - cx, h.def.y - 14 - cy) > r + 40) continue;
      h.timer = 4;
      h.sprite.setFrame((h.def.frame ?? 0) + 3);
    }
    this.fight?.onPulse(cx, cy, r);
    for (const w of this.wardens) w.onPulse(cx, cy, r);
  }

  /** L'ombre bloquante se déchire (P19 : traversée de lumière, puis des volutes qui s'effacent) et libère sa colonne. */
  private dispelGloom(g: Gloom) {
    g.gone = true;
    if (g.cubes) {
      // Mur de glace : le bloc du bas fond jusqu'à la flaque, qui s'évapore ; ceux du dessus fondent et s'effacent.
      g.sprite.play('pk_melt');
      this.tweens.add({ targets: g.sprite, alpha: 0, delay: 650, duration: 500 });
      g.cubes.forEach((c, i) => {
        c.play({ key: 'pk_melt_top', delay: 60 * (i + 1) });
        this.tweens.add({ targets: c, alpha: 0, y: c.y + 30, delay: 200 + 60 * i, duration: 380 });
      });
      this.sparks.explode(14, g.def.x * RS, (g.def.y - 90) * RS);
      sfx('secret', { rate: 1.2 });
      markHeatKnown();
      this.after(0.3, () => { for (let r = g.r0; r <= g.r1; r++) if (this.world.code(g.col, r) === DOOR) this.world.setCode(g.col, r, EMPTY); });
      return;
    }
    this.tweens.killTweensOf(g.sprite);
    g.sprite.setFrame(1).setAlpha(1).setScale(GLOOM_SCALE);
    this.after(0.22, () => g.sprite.setFrame(2));
    this.tweens.add({ targets: g.sprite, alpha: 0, delay: 260, duration: 650, onComplete: () => g.sprite.setVisible(false) });
    this.sparks.explode(14, g.def.x * RS, (g.def.y - 90) * RS);
    sfx('secret');
    markMoonKnown();
    this.after(0.3, () => { for (let r = g.r0; r <= g.r1; r++) if (this.world.code(g.col, r) === DOOR) this.world.setCode(g.col, r, EMPTY); });
  }

  /**
   * Grelot de mousse : il tinte quand le panda passe tout près d'un trésor caché (luciole ou fragment encore enfermé dans un
   * bloc, ou l'entrée fermée d'une pièce secrète), une fois toutes les BELL_GAP secondes au plus.
   */
  private stepBell(dt: number) {
    this.bellGap -= dt;
    if (this.bellGap > 0 || !this.pw('bell')) return;
    const p = this.player, cx = p.centerX, cy = p.y + p.h / 2;
    const near = (x: number, y: number) => Math.hypot(x - cx, y - cy) < BELL_NEAR;
    const room = this.level.room;
    const hidden = this.fragments.some(f => !f.taken && this.insideBlock(f.def) && near(f.def.x, f.def.y))
      || this.fireflies.some(f => !f.taken && this.insideBlock(f.def) && near(f.def.x, f.def.y))
      || (!!room && !room.closed && this.world.code(room.col, room.row) === SECRET && near((room.col + 0.5) * TILE, (room.row + 0.5) * TILE));
    if (!hidden) return;
    this.bellGap = BELL_GAP;
    this.spend('bell');
    sfx('firefly', { rate: 1.7, vol: 0.8 });
    this.sparks.explode(6, cx * RS, (p.y - 8) * RS);
    this.powerHint('bell');
  }

  /** Marteau de braise : en retombant d'un saut sur un bloc fissuré, le panda le casse. */
  private hammerLand() {
    const p = this.player, row = Math.round(p.bottom / TILE);
    let broke = false;
    for (let c = Math.floor(p.x / TILE); c <= Math.floor((p.x + p.w - 1) / TILE); c++) {
      if (this.world.code(c, row) !== BREAKABLE) continue;
      this.breakBlock(c, row);
      broke = true;
    }
    if (!broke) return;
    this.spend('hammer');
    sfx('crack');
    this.cameras.main.shake(90, 0.003);
    this.powerHint('hammer');
  }

  /** Un passage secret s'ouvre en entier : les blocs voisins s'effritent avec lui. */
  private revealSecret(col: number, row: number) {
    if (this.world.code(col, row) !== SECRET) return;
    this.fx('fx_secret', (col + 0.5) * TILE, (row + 0.5) * TILE, 0.8);
    sfx('secret');
    // Entrée d'une pièce secrète : elle éclate comme un bloc cassable (débris, souffle, bruit du mur), sa plaque avec.
    const entry = this.level.room && !this.level.room.closed && col === this.level.room.col && row === this.level.room.row;
    if (entry) sfx('wall');
    this.breakBlock(col, row, !!entry);
    this.revealSecret(col - 1, row); this.revealSecret(col + 1, row);
    this.revealSecret(col, row - 1); this.revealSecret(col, row + 1);
  }

  private breakBlock(col: number, row: number, boom = true) {
    this.world.setCode(col, row, 0);
    this.openAir = null;
    this.grassUnder.get(row * this.world.cols + col)?.setVisible(true);
    const i = this.blocks.findIndex(b => b.col === col && b.row === row);
    if (i < 0) return;
    const [b] = this.blocks.splice(i, 1);
    b.sprite.destroy();
    for (let k = 0; k < 4; k++) {
      const [debris, frames] = b.debris ?? this.art.breakable.debris;
      const d = this.add.image(b.sprite.x, b.sprite.y, debris, frames[k % frames.length]).setScale(0.3 + Math.random() * 0.15).setDepth(Z.fx);
      this.tweens.add({
        targets: d, x: d.x + (Math.random() - 0.5) * 220, y: d.y + 160 + Math.random() * 80, angle: (Math.random() - 0.5) * 360,
        alpha: 0, duration: 650, ease: 'Quad.easeIn', onComplete: () => d.destroy(),
      });
    }
    this.puff((col + 0.5) * TILE, (row + 0.5) * TILE, 8);
    if (boom) this.fx('fx_boom', (col + 0.5) * TILE, (row + 0.5) * TILE, 0.6);
  }

  private onHurt() {
    this.vigour -= this.heavyHit ? 2 : 1;
    this.heavyHit = false;
    this.hurts++;
    sfx('hurt');
    this.cameras.main.shake(140, 0.004);
    hud.set({ vigour: Math.max(0, this.vigour) });
    if (this.vigour <= 0) this.pendingRespawn = 0.7;
  }

  private onFell(sound: 'fall' | 'splash' = 'fall') {
    sfx(sound);
    this.vigour--;
    this.hurts++;
    hud.set({ vigour: Math.max(0, this.vigour) });
    this.cameras.main.fadeOut(220, 20, 30, 24);
    this.pendingRespawn = 0.35;
  }

  /** Le jeu se met en pause et propose le mode assisté pour ce niveau (`assist.ts`). */
  private offerAssist() {
    this.setPaused(true);
    hud.set({ assistOffer: true, notice: null });
  }

  /** Lotus pour le HUD ; en mode assisté, pas de compteur : le retour à la balise est sans limite. */
  private lotusHud() { return { lotus: Math.max(0, this.lotus), lotusMax: tuning.assisted ? 0 : lotusPerLevel(this.info.world) }; }

  /**
   * Retour à la dernière balise. À 0 pétale, un lotus est perdu et la vigueur restaurée (guide § 4.5) ; le dernier
   * lotus perdu, le niveau recommence depuis le début (lucioles et fragments remis en place). Pas en mode assisté.
   */
  private respawn(fromDamage: boolean) {
    let offer = false;
    if (fromDamage && this.vigour <= 0 && !tuning.assisted) {
      this.lotus--;
      if (!isTraining(this.levelId)) { lotusLost(this.levelId); offer = shouldOfferAssist(this.levelId); }
      if (this.lotus <= 0) {
        outOfLotus = true; this.lotusRestarts++;
        this.scene.restart();
        return;
      }
      hud.set({ notice: this.lotus === 1 ? 'Un lotus perdu : c\'est le dernier ! Perdu, le niveau recommence'
        : `Un lotus perdu : encore ${this.lotus}. Au dernier perdu, le niveau recommence` });
    }
    if (!fromDamage || this.vigour <= 0) this.vigour = 3;
    for (const f of this.fragiles) if (f.state !== 'idle') this.restoreFragile(f);
    for (const tl of this.tilts) { this.tweens.killTweensOf(tl); tl.state = 'idle'; tl.angle = 0; tl.timer = 0; tl.plat.off = false; }
    this.resetCrates();
    this.resetDrops();
    this.fight?.onRespawn();
    for (const w of this.wardens) w.onRespawn();
    this.popBubble(true);
    this.player.respawnAt(this.respawnPoint.x, this.respawnPoint.y);
    this.player.glideCharges = this.info.glides ?? Infinity; // les planés sont rendus à chaque réapparition
    this.player.shield = this.pw('lotus'); // la balise rallume le voile de la lanterne-lotus
    this.prev = { x: this.player.x, y: this.player.y };
    this.pandaSprite.play('panda_respawn');
    sfx('respawn');
    this.camX = this.camClamp(this.player.centerX - this.viewW / 2);
    this.cameras.main.fadeIn(260, 20, 30, 24);
    hud.set({ vigour: this.vigour, ...this.lotusHud() });
    if (offer) this.offerAssist();
  }

  private win() {
    if (this.finished) return;
    this.finished = true;
    this.target = null;
    const p = this.player;
    p.win();
    const guardian = !!this.info.guardian;
    const fragments = hud.get().fragments;
    // Sans faute : tout trouvé et aucun dégât. Le panda danse.
    this.perfect = this.hurts === 0 && (guardian || fragments.every(Boolean));
    this.sparks.explode(30, p.centerX * RS, p.y * RS);
    this.confetti.explode(this.perfect ? 60 : 34, p.centerX * RS, (p.y - 10) * RS);
    sfx('victory');
    if (this.exit) this.fx('fx_portal', this.exit.def.x, this.exit.def.y - 66, 1.1, { depth: Z.object });
    // Gardien : la deuxième distinction récompense un combat presque sans faute. L'entraînement n'enregistre rien.
    const training = isTraining(this.levelId);
    // Niveau passé : le compte des lotus perdus repart de zéro, et un coup de pouce accordé pour lui prend fin.
    const assistEnded = tempAssistLevel() === this.levelId && endTempAssist();
    if (!training) clearStuck(this.levelId);
    if (training) markTrained();
    else recordResult(this.levelId, {
      time: this.elapsed, fireflies: this.collected, hurts: this.hurts,
      fragments: guardian ? [0, 1, 2].map(() => this.hurts <= 1) : fragments,
    });
    // Toute l'aventure vient de s'achever (le dernier niveau bonus, en général) : l'écran de fin mène à la scène de fin.
    const finale = !training && adventureComplete() && !finaleSeen();
    this.time.delayedCall(guardian ? 1200 : 1900, () => hud.set({
      prompt: null,
      results: {
        levelId: this.levelId, levelName: this.level.name, guardian, next: training ? null : nextLevel(this.levelId), training,
        time: this.elapsed, fireflies: this.collected, firefliesTotal: hud.get().firefliesTotal,
        fragments: fragments.filter(Boolean).length, hurts: this.hurts, assistEnded, ...(finale ? { finale } : {}),
      },
    }));
  }

  /** Effet ponctuel : joue l'animation une fois, puis disparaît. Position en unités. */
  private fx(key: string, x: number, y: number, scale = 1, opts: { flip?: boolean; originY?: number; depth?: number } = {}) {
    const s = this.add.sprite(x * RS, y * RS, key, 0).setScale(scale).setOrigin(0.5, opts.originY ?? 0.5)
      .setFlipX(!!opts.flip).setDepth(opts.depth ?? Z.fx);
    s.play(key);
    s.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => s.destroy());
    return s;
  }

  private puff(x: number, y: number, n: number) { this.dust.explode(n, x * RS, y * RS); }

  private collectFx(sprite: Phaser.GameObjects.Sprite, destroy = false) {
    this.tweens.add({
      targets: sprite, y: sprite.y - 50, scale: sprite.scale * 1.5, alpha: 0, duration: 260, ease: 'Quad.easeOut',
      onComplete: () => { if (destroy) sprite.destroy(); else sprite.setVisible(false); },
    });
  }

  // ───────────────────────── Rendu ─────────────────────────

  private render(alpha: number, dt: number) {
    this.weather?.update(dt);
    const p = this.player;
    const px = Phaser.Math.Linear(this.prev.x, p.x, alpha) + p.w / 2;
    const py = Phaser.Math.Linear(this.prev.y, p.y, alpha) + p.h;

    this.renderPanda(px, py);
    // La bulle de sève suit le dessin du panda une fois posé : sans retard d'une image (bien visible quand le jeu ralentit).
    if (this.art.sap) this.stepSap();
    this.updateCamera(px, py, dt);
    this.room?.render(this.time.now / 1000);

    const t = this.time.now / 1000;
    for (const f of this.fireflies) if (!f.taken) f.sprite.y = (f.baseY + Math.sin(t * 2.2 + f.phase) * 4) * RS;
    for (const f of this.pulled) if (!f.taken) f.sprite.x = f.def.x * RS;
    for (const it of this.powerItems) {
      if (it.taken) continue;
      const hidden = this.insideBlock(it.def);
      const y = (it.def.y + Math.sin(t * 1.8 + it.phase) * 4) * RS;
      it.sprite.setVisible(!hidden).setY(y);
      it.glow.setVisible(!hidden).setY(y).setAlpha(0.45 + Math.sin(t * 3 + it.phase) * 0.15);
    }
    this.renderPerks(px, py, t);
    for (const f of this.fragments) {
      if (f.taken) continue;
      f.sprite.setVisible(!this.insideBlock(f.def));
      f.sprite.y = (f.baseY + Math.sin(t * 1.6 + f.phase) * 3) * RS;
    }
    for (const e of this.enemies) {
      const ex = Phaser.Math.Linear(e.prevX, e.x, alpha), g = growOf(e);
      e.sprite.setPosition(ex * RS, (e.def.y - Phaser.Math.Linear(e.prevHop, e.hop, alpha)) * RS);
      if (e.kind === 'eclatillon') {
        // Dessiné tourné vers la droite. Pendant l'avertissement, il tremble et ses élytres s'éclairent.
        e.sprite.setFlipX(e.dir < 0).setScale(ECLAT_SCALE * g);
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xbff6ff); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'snail') {
        if (g !== 1 && !this.tweens.isTweening(e.sprite)) e.sprite.setScale(SNAIL_SCALE * g);
        // Petit sursaut pendant la surprise ; la coquille ne se retourne pas quand il est caché.
        if (e.mode !== 'shelter') e.sprite.setFlipX(e.dir < 0);
        if (e.mode === 'warn') e.sprite.y -= Math.max(0, Math.sin((0.75 - e.timer) * 14)) * 5;
      } else if (e.kind === 'crab') {
        // Dessiné tourné vers la droite. Pendant l'avertissement il tremble, la géode de sa carapace s'éclaire.
        e.sprite.setFlipX(e.dir < 0).setScale(FOE_SCALE * g);
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffb8f0); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'shade') {
        // Elle flotte en se balançant ; pendant l'avertissement elle s'assombrit par à-coups et frémit.
        e.sprite.setFlipX(e.dir < 0).setScale(FOE_SCALE * g);
        if (e.mode !== 'dash') e.sprite.y += Math.sin(t * 2.6 + e.def.x) * 3 * RS;
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0x8a78c8); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'top') {
        e.sprite.setFlipX(e.dir < 0).setScale(FOE_SCALE * g);
      } else if (e.kind === 'slug') {
        // Dessinée tournée vers la droite. Elle se ramasse pendant l'avertissement (plus courte, plus haute, ses cristaux
        // rosissent), puis s'étire pendant le coup. Endormie, elle ne se retourne pas.
        if (e.mode !== 'shelter') {
          // Le ver luisant (`look`) a ses propres images ramassées et étirées : son dessin n'est pas déformé.
          const squash = e.look ? 1 : e.mode === 'warn' ? 0.84 : e.mode === 'dash' ? 1.2 : 1;
          e.sprite.setFlipX(e.dir < 0).setScale(FOE_SCALE * g * squash, FOE_SCALE * g * (e.look ? 1 : e.mode === 'warn' ? 1.16 : e.mode === 'dash' ? 0.88 : 1));
        }
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffb8f0); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'mole') {
        // Dessinée tournée vers la droite. Pendant l'avertissement, le monticule tremble et ses cristaux rosissent.
        e.sprite.setFlipX(e.dir < 0).setScale(FOE_SCALE * g);
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 3; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : e.species ? 0xc8f0ff : 0xffb8f0); }
        else if (e.phase === 'aim') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc8a0); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
        if (e.species === 'angler' || e.species === 'snake' || e.species === 'stoat') {
          // Le bas du dessin est sous la vase (sous le sable) : l'image descend d'autant, et ce qui dépasserait sous le sol
          // est coupé. Le serpent a une case 1,5 fois plus grande.
          const big = e.species === 'snake' || e.species === 'stoat' ? 1.5 : 1;
          const body = e.species === 'snake' ? (e.sprite.texture.key === 'snake_move' ? SNAKE_H[Number(e.sprite.frame.name)] ?? 80 : 120) : ANGLER_BODY * big;
          const k = e.emerge ?? 1, sunk = (1 - k) * body;
          e.sprite.y += sunk * FOE_SCALE * g;
          e.sprite.setCrop(0, 0, 264 * big, ANGLER_FOOT * big - sunk);
        }
      } else if (e.kind === 'hog') {
        // Dessiné tourné vers la droite. En roulade, la boule tourne sur elle-même autour de son centre.
        e.sprite.setScale(FOE_SCALE * g);
        if (e.mode === 'dash' && !e.species && !e.look) {
          const r = (HOG_GROUND - HOG_BALL) * FOE_SCALE * g;
          e.sprite.setOrigin(0.5, HOG_BALL / 180).setFlipX(false).setRotation((ex * RS) / r);
          e.sprite.y -= r;
        } else {
          e.sprite.setOrigin(0.5, HOG_GROUND / 180).setRotation(0);
          if (e.mode !== 'shelter') e.sprite.setFlipX(e.dir < 0);
        }
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc890); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'crow') {
        // Dessiné tourné vers la droite. Posé, l'image tient par les pattes ; en vol, par le milieu du corps.
        const big = isKiteLike(e.species);
        e.sprite.setScale((big ? KITE_SCALE : CROW_SCALE) * g);
        // Papillon crépusculaire : une seconde planche de vol (`_act`) ; près de son perchoir, il vole un peu plus haut.
        const tex = e.sprite.texture.key;
        if (tex === fk(e, 'fly') || tex === fk(e, 'act')) {
          e.sprite.setOrigin(0.5, 0.5); e.sprite.y -= (big ? KITE_BODY : CROW_BODY) * RS;
          if (e.look === 'duskfly') e.sprite.y -= DUSK_LIFT * RS * Phaser.Math.Clamp((e.hop - (CROW_PERCH - 20)) / 20, 0, 1);
        }
        else e.sprite.setOrigin(0.5, big ? KITE_FOOT : 184 / 190);
        if (e.mode !== 'shelter') e.sprite.setFlipX(e.dir < 0);
        if (e.mode === 'warn') { e.sprite.y -= Math.abs(Math.sin(t * 14)) * 6; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc890); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'squirrel') {
        // Dessiné tourné vers la droite. Ramassé sur son ressort pendant l'avertissement.
        const low = e.mode === 'warn' ? 1 - 0.14 * Phaser.Math.Clamp(1 - e.timer / SQ_CROUCH2, 0, 1) : 1;
        e.sprite.setScale(FOE_SCALE * g * (2 - low), FOE_SCALE * g * low);
        if (e.mode !== 'shelter') e.sprite.setFlipX(e.dir < 0);
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc890); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'spider') {
        // Dessinée tournée vers la droite. Sur son fil, l'image tient par le haut du dôme ; les images d'attente et d'abri
        // (planche A), par le bas du corps. Elle se balance un peu en attendant, frémit avant de tomber.
        const hang = e.sprite.texture.key === fk(e, 'hang');
        e.sprite.setScale(FOE_SCALE * g).setFlipX(e.dir < 0);
        const body = (e.look && LOOK_HANG[e.look]?.body) || SP_BODY * g;
        if (hang) { e.sprite.setOrigin(0.5, 4 / 200); e.sprite.y -= body * RS; } else e.sprite.setOrigin(0.5, 184 / 190);
        if (e.mode === 'move') e.sprite.y += Math.sin(t * 2.2 + e.def.x) * 2 * RS;
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc890); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
        // Le fil : du haut du niveau (ou de sa poutre) au haut du dôme.
        const top = (e.def.h ? e.def.y - e.def.h : 0) * RS, dome = e.sprite.y - (hang ? 0 : (body - 2) * RS);
        e.thread?.setPosition(e.sprite.x, top).setSize(3, Math.max(0, dome - top));
      } else if (e.kind === 'puppet') {
        // Pendu par sa poulie (le haut de l'image) ; la corde descend de sa poutre, ou du haut du niveau, jusqu'à elle.
        e.sprite.setScale(FOE_SCALE * g).setFlipX(e.dir < 0);
        e.sprite.y -= PP_BODY * RS;
        if (e.mode === 'move') e.sprite.setRotation(Math.sin(t * 1.8 + e.def.x) * 0.04);
        else e.sprite.setRotation(0);
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc890); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
        const top = (e.def.h ? e.def.y - e.def.h : 0) * RS;
        e.thread?.setPosition(e.sprite.x, top).setSize(4, Math.max(0, e.sprite.y + 3 * RS - top));
      } else if (e.kind === 'beetle' || e.kind === 'windbag') {
        // Dessinés tournés vers la droite. Le ballotin enfle pendant qu'il se gonfle.
        const puff = e.kind === 'windbag' && e.mode === 'warn' ? 1 + 0.1 * Phaser.Math.Clamp(1 - e.timer / WB_INFLATE, 0, 1) : 1;
        e.sprite.setScale((e.kind === 'beetle' ? BT_SCALE : FOE_SCALE) * g * puff);
        if (e.mode !== 'shelter') e.sprite.setFlipX(e.dir < 0);
        if (e.mode === 'warn') e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc890);
        else if (e.mode !== 'shelter') e.sprite.clearTint();
        hideRod(e, BT_SCALE * g);
      } else if (e.kind === 'paperbird') {
        // Dessiné tourné vers la droite. Il flotte un peu en vol ; avant de repartir, il bat des ailes plus vite.
        e.sprite.setScale(FOE_SCALE * g);
        if (e.mode !== 'shelter') {
          e.sprite.setFlipX(e.dir < 0);
          e.sprite.y += Math.sin(t * 5 + e.def.x) * 1.5 * RS;
          e.sprite.anims.timeScale = e.mode === 'rest' && e.timer <= PB_WARN ? 1.8 : 1;
        }
        if (e.mode === 'rest' && e.timer <= PB_WARN) e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xffc890);
        else if (e.mode !== 'shelter') e.sprite.clearTint();
        hideRod(e, FOE_SCALE * g);
      } else if (e.kind === 'branchotin') {
        // Tremblement pendant l'avertissement, tassé quand il est apaisé.
        e.sprite.setFlipX(e.dir < 0).setScale(0.56, e.mode === 'shelter' ? 0.48 : 0.56);
        if (e.mode === 'warn') e.sprite.x += Math.sin(t * 60) * 2;
      } else if (e.look) {
        // Pomme de pin roulante : sa boule tourne sans glisser autour de son centre (angle = distance / rayon) et se
        // soulève quand sa pousse passe dessous ; dressée ou endormie, elle tient par ses pieds.
        e.sprite.setScale(FOE_SCALE * g);
        if (e.mode === 'move') {
          const r = PINE_BALL.r * FOE_SCALE * g, a = ((ex - (e.from ?? e.def.x)) * RS) / r;
          e.sprite.setOrigin(0.5, PINE_BALL.cy / 288).setFlipX(false).setRotation(a);
          e.sprite.y -= r + Math.max(0, -Math.cos(a)) * PINE_BALL.sprout * FOE_SCALE * g;
        } else e.sprite.setOrigin(0.5, 188 / 192).setRotation(0);
      } else if (e.mode === 'move') e.sprite.setScale(0.5).setFlipX(e.dir < 0);
      // La planche de roulement est plus grande que celle des réactions : deux échelles pour une même boule.
      else e.sprite.setScale(0.82);
    }
    for (const m of this.movers) {
      const mx = Phaser.Math.Linear(m.prevX, m.x, alpha) * RS, my = Phaser.Math.Linear(m.prevY, m.y, alpha) * RS;
      m.sprite.setPosition(mx, my);
      if (m.face && m.x !== m.prevX) m.sprite.setFlipX(m.x < m.prevX);
      if (m.spin) {
        // Draisine, wagonnet : les roues roulent sans glisser (angle = distance / rayon) ; le levier de la draisine pompe à
        // l'allure de la course, et s'arrête avec elle (aux bouts du trajet, ou tant qu'elle attend son levier).
        const sprite = m.sprite as Phaser.GameObjects.Sprite;
        if (m.frameDx && sprite.anims?.currentFrame) sprite.x = mx + (m.frameDx[sprite.anims.currentFrame.index - 1] ?? 0);
        for (const w of m.spin) w.img.setPosition(mx + w.ox, my + w.oy).setRotation(mx / m.spinR!);
        if (sprite.anims?.isPlaying !== undefined && m.def.dx) {
          const top = Math.abs(m.def.dx) * Math.PI / (m.def.period ?? 5) * DT; // pas le plus long, au milieu du trajet
          sprite.anims.timeScale = Phaser.Math.Clamp(Math.abs(m.x - m.prevX) / top, 0, 1) * 1.6;
        }
      }
      // Chariot : ses roues tournent sur le rail, d'un angle qui suit la distance parcourue.
      for (const w of m.wheels ?? []) {
        w.setPosition(mx + (w.getData('side') as number) * CART_WHEEL_X * RS, my + CART_AXLE * RS);
        w.setRotation(mx / (w.displayWidth / 2));
      }
      const ropeTop = my - m.sprite.displayHeight * m.sprite.originY;
      const k = m.def.kind === 3 ? this.art.hang : m.def.kind === 4 ? this.art.nacelle : undefined;
      const rx = (k?.ropeX ?? 101) * m.sprite.scaleX, hookY = ropeTop + (k?.hook ?? 6) * m.sprite.scaleY;
      if (m.ropes.length === 1) m.ropes[0].setPosition(mx, 0).setSize(7, Math.max(0, hookY));
      else m.ropes.forEach((r, i) => r.setPosition(mx + (i ? rx : -rx), 0).setSize(7, Math.max(0, ropeTop + 6)));
      if (m.lines) {
        const ay = ((m.def.y - (m.def.h ?? 0)) * RS), g = m.lines.clear().lineStyle(6, 0xc39a5c, 1);
        if (m.block) {
          // Nacelle : la moufle roule sur le câble au-dessus d'elle, une corde descend jusqu'au crochet.
          m.block.setPosition(mx, ay);
          g.lineBetween(mx, ay + m.block.displayHeight * 0.9, mx, hookY);
        } else if (m.pulley) {
          // Les cordes montent vers la poulie, qui tourne quand la plateforme bouge.
          const px = m.pulley.x;
          if (m.def.kind === 4) g.lineBetween(mx, hookY, px, ay + 40);
          else { g.lineBetween(mx - rx, ropeTop + 6, px - 40, ay); g.lineBetween(mx + rx, ropeTop + 6, px + 40, ay); }
          m.pulley.setFrame(Math.floor(((my / 14) % 4 + 4) % 4));
        }
      }
    }
    for (const sp of this.spinners) {
      if (!sp.rot) { sp.sprite.setFrame(Math.floor(((t * 5 * sp.dir + sp.phase) % 4 + 4) % 4)); continue; }
      // Grande roue : elle tourne tant que sa plateforme est en marche (toujours, si elle n'en a pas).
      const m = sp.target ? this.movers.find(mv => mv.def.id === sp.target) : undefined;
      if (!m || !m.asleep) sp.phase += sp.dir * 0.6 * (this.game.loop.delta / 1000);
      sp.sprite.setRotation(sp.phase * Math.PI * 2);
    }
    for (const f of this.fragiles) f.sprite.x = (f.def.x + (f.state === 'shake' ? Math.sin(t * 70) * 1.5 : 0)) * RS;
    for (const tl of this.tilts) {
      const shake = tl.state === 'shake' ? Math.sin(t * 70) * 1.2 : 0;
      tl.sprite.setAngle(TILT_DRAWN + tl.angle + shake);
    }
    for (const b of this.bridges) {
      const pr = this.prisms.find(q => q.def.id === b.def.target);
      if (b.on && pr && pr.timer < PRISM_FADE) b.sprite.setAlpha(0.55 + 0.45 * Math.sin(t * 22));
      else if (b.on && b.sprite.alpha < 1 && !this.tweens.isTweening(b.sprite)) b.sprite.setAlpha(1);
      b.ghost.setVisible(!b.on).setAlpha(0.45 + 0.25 * Math.sin(t * 3 + b.def.x));
    }
    for (const pr of this.prisms) if (pr.on) pr.glow.setScale(1.1 + 0.08 * Math.sin(t * 4 + pr.def.x));
    for (const e of this.echoes) if (e.up) e.sprite.setAlpha(e.timer < 1.2 ? 0.65 + 0.35 * Math.sin(t * 20) : 1);
    for (const l of this.lumis) {
      if (l.on) l.sprite.setAlpha(l.timer < 1.5 ? 0.6 + 0.4 * Math.sin(t * 20) : 1);
      l.ghost.setVisible(!l.on).setAlpha(0.5 + 0.25 * Math.sin(t * 3 + l.def.x));
    }
    for (const a of this.animals) {
      if (a.kind === 'env_squirrel') { a.sprite.setFlipX(p.centerX < a.def.x); continue; }
      const wide = a.kind === 'env_bird';
      const ax = a.def.x + Math.sin(t * (wide ? 0.45 : 0.8) + a.phase) * (wide ? 120 : 30);
      const ay = a.def.y + Math.sin(t * (wide ? 1.3 : 2.1) + a.phase * 2) * (wide ? 16 : 12);
      a.sprite.setFlipX(Math.cos(t * (wide ? 0.45 : 0.8) + a.phase) < 0).setPosition(ax * RS, ay * RS);
    }
    for (const w of this.waters) { w.top.tilePositionX = t * 26; w.body.tilePositionX = t * 9; }
    for (const td of this.tides) {
      // L'eau du bassin : sa bande de vagues à la surface, son corps jusqu'au fond (un peu dans le sable, sous la bande).
      const surface = (td.def.y - td.level) * RS, floor = (td.def.y + 10) * RS, a = Phaser.Math.Clamp((td.level - 4) / 14, 0, 1);
      td.top.setY(surface).setAlpha(a * 0.95);
      td.top.tilePositionX = t * 30;
      td.body.setY(surface + 20).setSize(td.body.width, Math.max(1, floor - surface - 20)).setAlpha(a * 0.92);
      td.body.tilePositionX = t * 10;
    }
    if (this.mist) this.mist.tilePositionX = this.camX * RS * 0.9 + t * 16;
    this.handIcon.setVisible(!!this.target && !this.target.locked);
    if (this.target) this.handIcon.setPosition(this.target.x * RS, (this.target.y + Math.sin(t * 4) * 3) * RS);
    this.fight?.render(alpha, t);
    for (const w of this.wardens) w.render(alpha, t);

    this.debug.clear();
    if (tuning.showHitboxes) this.drawDebug();
  }

  /** Pouvoir allumé, et en Difficile pas encore usé dans ce niveau (ou en cours d'utilisation : un plané commencé finit). */
  private pw = (id: PowerId) => powerOn(id) && (!this.hard || this.powerHeld.has(id) || (this.uses.get(id) ?? POWER_USES) > 0);

  /** Difficile : une utilisation de plus ; la dernière dite au joueur. */
  private spend(id: PowerId) {
    if (!this.hard || !powerOn(id)) return;
    const left = Math.max(0, (this.uses.get(id) ?? POWER_USES) - 1);
    this.uses.set(id, left);
    if (left === 0) this.usedUp.push(id);
  }

  /** Effet qui dure (plané, roulade, glissade, rafale, aiguille, lucioles attirées) : une utilisation à chaque début. */
  private hold(id: PowerId, active: boolean) {
    if (!active) { this.powerHeld.delete(id); return; }
    if (this.powerHeld.has(id) || !this.pw(id)) return;
    this.spend(id);
    this.powerHeld.add(id);
  }

  /** Le pouvoir agit pour la première fois : sa phrase d'explication sera montrée dès que la bande des messages est libre. */
  private powerHint(id: PowerId) {
    if (!this.pw(id) || powerHintSeen(id) || this.hintQueue.includes(id)) return;
    this.hintQueue.push(id);
  }

  /** Voile de la lanterne-lotus et aiguille de la boussole, autour du panda (position interpolée, pieds en `py`). */
  private renderPerks(px: number, py: number, t: number) {
    const p = this.player, cy = py - VEIL_LIFT;
    // Première fois qu'un pouvoir agit : sa phrase d'explication, une seule fois.
    if (p.gliding && p.perks.feather) this.powerHint('feather');
    if (p.state === 'roll' && p.perks.goggles) this.powerHint('goggles');
    if (this.hintQueue.length && !hud.get().notice && !this.finished) {
      const id = this.hintQueue.shift()!;
      markPowerHintSeen(id);
      hud.set({ notice: POWER[id].hint });
    }
    else if (this.usedUp.length && !hud.get().notice && !this.finished) {
      const id = this.usedUp.shift()!;
      hud.set({ notice: `${POWER[id].name} : plus d’effet jusqu’à la fin du niveau` });
    }
    if (this.bubbleFx?.visible) {
      // Bulle d'air : elle suit le panda et palpite ; elle clignote sa dernière seconde.
      const blink = this.bubbleT < 1 && Math.floor(this.bubbleT * 8) % 2 === 0;
      this.bubbleFx.setPosition(px * RS, cy * RS).setScale(BUBBLE_SCALE * (1 + Math.sin(t * 3) * 0.03)).setAlpha(blink ? 0.35 : 0.9);
    }
    if (this.veil) {
      const on = p.shield && !this.finished && p.state !== 'respawn';
      if (on) this.powerHint('lotus');
      if (on) this.veil.setPosition(px * RS, cy * RS).setScale(1 + Math.sin(t * 2.4) * 0.03).setAlpha(0.8 + Math.sin(t * 2.4) * 0.15);
      else if (!this.tweens.isTweening(this.veil)) this.veil.setAlpha(0);
    }
    const needle = this.needle;
    if (!needle) return;
    // Boussole : le fragment le plus proche pas encore pris, posé ou dans un coffre fermé. Dans la pièce secrète, la
    // sortie (le passage du fond) : les fragments sont restés dans le niveau, du côté de l'entrée, et la flèche aurait
    // montré le chemin par où l'on est venu (0.83.2).
    let target: { x: number; y: number } | null = null, best = Infinity;
    const room = this.room?.inside ? this.level.room : null;
    if (this.pw('compass') && room) { target = { x: room.arch, y: room.floorY - 40 }; best = Math.hypot(room.arch - px, room.floorY - 40 - cy); }
    else if (this.pw('compass') && !this.finished && !this.info.guardian) {
      const consider = (x: number, y: number) => { const d = Math.hypot(x - px, y - cy); if (d < best) { best = d; target = { x, y }; } };
      for (const f of this.fragments) if (!f.taken) consider(f.def.x, f.def.y);
      for (const c of this.chests) if (c.def.reward === 'fragment' && c.state === 'closed') consider(c.def.x, c.def.y - 30);
    }
    if (!target || best < 70) { needle.setVisible(false); this.hold('compass', false); return; }
    // Difficile : chaque fois que l'aiguille paraît compte pour une utilisation.
    this.hold('compass', true);
    if (!this.pw('compass')) { needle.setVisible(false); return; }
    this.powerHint('compass');
    const { x: tx, y: ty } = target as { x: number; y: number };
    const a = Math.atan2(ty - cy, tx - px), r = (VEIL_R + 8) * RS;
    const ox = px * RS + Math.cos(a) * r, oy = cy * RS + Math.sin(a) * r;
    const len = 20 * RS, half = 9 * RS;
    const tip = [ox + Math.cos(a) * len, oy + Math.sin(a) * len];
    const l = [ox + Math.cos(a + Math.PI / 2) * half, oy + Math.sin(a + Math.PI / 2) * half];
    const rr = [ox + Math.cos(a - Math.PI / 2) * half, oy + Math.sin(a - Math.PI / 2) * half];
    needle.clear().setVisible(true).setAlpha(0.75 + Math.sin(t * 4) * 0.2);
    needle.lineStyle(2 * RS, 0x5a3a12, 1).fillStyle(0xffd451, 1);
    needle.fillTriangle(tip[0], tip[1], l[0], l[1], rr[0], rr[1]).strokeTriangle(tip[0], tip[1], l[0], l[1], rr[0], rr[1]);
  }

  private renderPanda(px: number, py: number) {
    const p = this.player, s = this.pandaSprite;
    s.setFlipX(p.facing < 0);
    s.setRotation(0).setOrigin(0.5, PANDA_ORIGIN_Y).setScale(PANDA_SCALE);
    let y = py;

    const loop = (key: string, rate = 1) => {
      if (s.anims.currentAnim?.key !== key || !s.anims.isPlaying) s.play(key);
      s.anims.timeScale = rate;
    };
    const pose = (sheet: string, frame: number) => { s.anims.stop(); s.setTexture(sheet, frame); };

    switch (p.state) {
      case 'victory': loop(this.perfect ? 'panda_party' : 'panda_victory'); break;
      case 'busy':
        if (p.busyKind === 'chest') pose('panda_chest', Math.min(5, Math.floor(p.timeInState / 0.2)));
        else pose('panda_interact', Math.min(3, Math.floor(p.timeInState / 0.13)));
        break;
      case 'respawn': if (s.anims.currentAnim?.key !== 'panda_respawn') s.play('panda_respawn'); break;
      case 'hurt': pose('panda_hurt', Math.min(3, Math.floor(p.timeInState / 0.12))); break;
      case 'roll': {
        // La boule tourne dans le moteur, autour de son centre.
        pose('panda_roll', 2);
        const radius = LOW_H * 0.92;
        s.setOrigin(0.5, (236 - 80) / 256).setScale(PANDA_SCALE * 0.82).setRotation(p.rollAngle);
        y = py - radius;
        break;
      }
      case 'slide': pose('panda_slide', p.slideProgress < 0.12 ? 1 : p.slideProgress < 0.55 ? 2 : p.slideProgress < 0.85 ? 3 : 4); break;
      case 'crouch': pose('panda_crouch', p.timeInState < 0.06 ? 1 : 2); break;
      case 'climb':
        if (p.climbDir) loop('panda_climb', p.climbDir < 0 ? 1 : 0.8);
        else pose('panda_climb', 0);
        break;
      default:
        if (!p.onGround) {
          if (p.carried) loop('panda_carried');
          else if (p.gliding) loop('panda_glide');
          else pose('panda_jump', p.vy < -280 ? 2 : p.vy < -90 ? 3 : p.vy < 90 ? 4 : p.vy < 320 ? 5 : 6);
        } else if (p.pulseTime > 0 && Math.abs(p.vx) < 30) {
          pose(this.info.moon ? 'panda_moon' : 'panda_lantern', Math.min(5, Math.floor((0.45 - p.pulseTime) / 0.075)));
        } else if (p.landTime > 0 && Math.abs(p.vx) < 60) {
          pose('panda_land', p.landTime > 0.07 ? 1 : 2);
        } else {
          const speed = Math.abs(p.vx);
          if (this.pushing) {
            loop('panda_push', 0.5 + speed / PUSH_SPEED * 0.6);
          } else if (speed < 8) loop('panda_idle');
          else if (speed < 150) loop('panda_walk', 0.6 + speed / 150);
          else loop('panda_run', 0.7 + 0.3 * speed / tuning.maxSpeed);
        }
    }

    // Sur la liane, ce sont les mains qui la tiennent, pas le centre du corps. En poussant, les mains sont sur la caisse.
    const handX = p.state === 'climb' ? -p.facing * CLIMB_HANDS : this.pushing && p.state === 'normal' ? p.facing * PUSH_HANDS : 0;
    s.setPosition((px + handX) * RS, y * RS);
    // Clignotement pendant l'invulnérabilité.
    s.setAlpha(p.invulnerable > 0 && p.state !== 'respawn' && Math.floor(this.time.now / 70) % 2 === 0 ? 0.45 : 1);
    this.lanternGlow.setPosition(px * RS, (py - p.h / 2) * RS);
    // Boule assez rapide pour briser la terre fissurée : halo doré qui palpite, et des étincelles derrière elle.
    const breaking = p.state === 'roll' && Math.abs(p.vx) >= eff.breakSpeed();
    const glowA = this.rollGlow.alpha + ((breaking ? 1 : 0) - this.rollGlow.alpha) * 0.3;
    const beat = Math.sin(this.time.now / 70);
    this.rollGlow.setAlpha(glowA).setPosition(px * RS, (py - LOW_H * 0.92) * RS).setScale(1.15 + 0.1 * beat);
    this.rollShine.setAlpha(glowA * (0.75 + 0.15 * beat)).setPosition(this.rollGlow.x, this.rollGlow.y).setScale(0.62);
    if (breaking && (this.rollSpark -= 1) <= 0) {
      this.rollSpark = 3;
      this.sparks.explode(2, (px - Math.sign(p.vx) * 18) * RS, (py - 14) * RS);
    }
    // Traînée de vent pendant le plané.
    this.glideFx.setVisible(p.gliding).setFlipX(p.facing < 0).setPosition((px - p.facing * 30) * RS, (py - 44) * RS);
  }

  /**
   * Taille de la vue, recalculée quand la place offerte à la scène change (écran tourné, plein écran, fenêtre).
   * - Largeur : hors de l'arène, la scène occupe toute la largeur d'un écran plus allongé que le 16:9 (les téléphones),
   *   jusqu'à 2,4:1 (MAX_ASPECT) ; l'interface React suit (classe `wide` de la scène, voir App.tsx).
   * - Rapprochement : sur un téléphone, la scène ne fait que 360 à 430 pixels de haut et le panda y serait minuscule. La
   *   caméra se rapproche donc, jusqu'à × 1,6 (MAX_ZOOM) ; grâce à la largeur gagnée, on voit presque aussi loin devant soi.
   * L'arène du gardien tient dans un écran 16:9, sur une illustration fixe. Sur un téléphone, la caméra s'y rapproche
   *   comme dans les niveaux (le panda et le gardien paraissaient 1,6 fois plus petits qu'ailleurs) ; l'écran s'élargit
   *   alors jusqu'au format du téléphone, tant que la vue reste dans l'illustration, et la caméra suit le combat.
   */
  private applyView() {
    // Le jeu peut être détruit (rechargement, sortie) avant que l'observateur de taille ne se taise.
    if (!this.sys?.game?.canvas?.isConnected) return;
    const arena = this.level.theme === 'arena';
    const parent = this.scale.parent as HTMLElement | null;
    const pw = parent?.clientWidth ?? 0, ph = parent?.clientHeight ?? 0;
    const touch = !!pw && !!ph && window.matchMedia('(pointer: coarse)').matches;
    const arenaZoom = arena && touch ? Phaser.Math.Clamp(ZOOM_REF_HEIGHT / Math.min(ph, (pw * 9) / 16), 1, MAX_ZOOM) : 1;
    const aspect = !pw || !ph ? 16 / 9 : arena ? Phaser.Math.Clamp(pw / ph, 16 / 9, Math.min(MAX_ASPECT, (16 / 9) * arenaZoom)) : Phaser.Math.Clamp(pw / ph, 16 / 9, MAX_ASPECT);
    const gameW = Math.round((VIEW_H * RS * aspect) / 2) * 2, gameH = VIEW_H * RS;
    this.scale.getParentBounds();
    if (this.scale.gameSize.width !== gameW || this.scale.gameSize.height !== gameH) this.scale.setGameSize(gameW, gameH);
    else this.scale.refresh();
    this.cameras.main.setSize(gameW, gameH);
    this.screenW = gameW / RS;
    for (const l of this.parallax) l.sprite.setSize(gameW, gameH);
    this.mist?.setSize(gameW, 150);
    this.duskGlow?.setDisplaySize(gameW, gameH);

    const forced = import.meta.env.DEV ? Number(new URLSearchParams(window.location.search).get('zoom')) : 0;
    let zoom = 1;
    if (forced > 0) zoom = forced;
    else if (arena) zoom = Math.max(arenaZoom, this.screenW / VIEW_W);
    else if (touch) {
      const shown = Math.min(ph, pw / aspect); // hauteur de la scène à l'écran, en pixels CSS
      zoom = Phaser.Math.Clamp(ZOOM_REF_HEIGHT / shown, 1, MAX_ZOOM);
    }
    this.zoom = Math.round(zoom * 100) / 100;
    this.arenaZoom = arena ? [this.zoom, Math.min(this.zoom, this.screenW / VIEW_W)] : [this.zoom, this.zoom];
    this.viewW = this.screenW / this.zoom;
    this.viewH = VIEW_H / this.zoom;
    this.cameras.main.setZoom(this.zoom);
  }

  /** Caméra : zone morte de 20 % de la largeur, avance de 64 u dans le sens du regard, amortissement 0,12 (guide § 10.8). */
  /** Bord gauche de la vue (u), gardé dans le niveau (sans la pièce secrète qui est à sa droite) ou, pendant la visite, dans la pièce. */
  private camClamp(x: number) {
    const [lo, hi] = this.room?.camRange(this.viewW) ?? [0, this.world.width - this.viewW];
    return Phaser.Math.Clamp(x, lo, Math.max(lo, hi));
  }

  /** Ce que la pièce secrète demande à la scène. */
  private roomHost() {
    return {
      scene: this as Phaser.Scene, world: this.world, player: this.player,
      z: { shade: Z.shade, ground: Z.ground, grass: Z.grass, decor: Z.decor, plank: Z.plank, object: Z.object, block: Z.block, top: Z.top },
      secret: this.art.secret, secretBase: this.art.secretBase, fill: this.art.fill, shadeTint: this.art.shade,
      // Bord haut visible de la bande du dessus du sol, posée `lift` u au-dessus de la ligne de marche (voir l'herbe).
      surfaceTop: -this.art.lift * RS + visibleBox(this, this.art.top).top,
      levelLayers: (visible: boolean) => { this.mist?.setVisible(visible); this.weather?.setVisible(visible); },

      dropGrass: (col: number, row: number) => {
        const k = row * this.world.cols + col;
        this.grassUnder.get(k)?.destroy();
        this.grassUnder.delete(k);
      },
      viewW: () => this.viewW,
      snapCamera: () => {
        const p = this.player;
        this.camX = this.camClamp(p.centerX - this.viewW / 2);
        this.camY = this.room?.inside ? this.world.height - this.viewH : Phaser.Math.Clamp(p.bottom - this.viewH * 0.68, 0, this.world.height - this.viewH);
        this.lookAhead = 0;
        this.prev = { x: p.x, y: p.y };
      },
      taken: () => !!this.level.room && powerFound(this.level.room.power),
      notice: (text: string) => hud.set({ notice: text }),
    };
  }

  private updateCamera(px: number, py: number, dt: number) {
    const p = this.player;
    // Arène rapprochée : la caméra recule quand le gardien s'éloigne du panda, pour les garder tous deux à l'écran, et se
    // rapproche quand ils sont proches (jamais au-delà de toute l'illustration).
    const [zMax, zMin] = this.arenaZoom;
    if (this.level.theme === 'arena' && this.fight && zMax > zMin + 0.01) {
      const f = this.fight, fy = 'y' in f ? f.y : undefined;
      let want = this.screenW / (Math.abs(px - f.x) + 280);
      if (fy !== undefined) want = Math.min(want, VIEW_H / Math.max(1, this.world.height - fy + 170));
      want = Phaser.Math.Clamp(want, zMin, zMax);
      const z = this.zoom + (want - this.zoom) * (1 - Math.pow(1 - 0.05, dt * 60));
      if (Math.abs(z - this.zoom) > 0.0005) {
        this.zoom = z;
        this.viewW = this.screenW / z;
        this.viewH = VIEW_H / z;
        this.cameras.main.setZoom(z);
      }
    }
    const k = 1 - Math.pow(1 - 0.12, dt * 60);
    this.lookAhead += (p.facing * 64 - this.lookAhead) * (1 - Math.pow(1 - 0.05, dt * 60));
    // Arène rapprochée : on vise le milieu entre le panda et le gardien, le panda gardé à 90 u des bords.
    const fight = this.level.theme === 'arena' && this.viewW < VIEW_W - 1 ? this.fight : null;
    const focus = fight ? Phaser.Math.Clamp((px + fight.x) / 2, px - this.viewW / 2 + 90, px + this.viewW / 2 - 90) : px + this.lookAhead;
    const dead = fight ? 0 : this.viewW * 0.1;
    let targetX = this.camX;
    const center = this.camX + this.viewW / 2;
    if (focus > center + dead) targetX = focus - dead - this.viewW / 2;
    else if (focus < center - dead) targetX = focus + dead - this.viewW / 2;
    this.camX += (targetX - this.camX) * k;

    // Vertical : suit le sol ; en l'air, ne bouge que si le panda sort d'une bande centrale.
    let targetY = this.camY;
    const screenY = py - this.camY;
    if (p.onGround) targetY = py - this.viewH * 0.68;
    else if (screenY < this.viewH * 0.25) targetY = py - this.viewH * 0.25;
    else if (screenY > this.viewH * 0.78) targetY = py - this.viewH * 0.78;
    this.camY += (targetY - this.camY) * k * 0.7;
    // Arène : la vue reste dans l'illustration ; rapprochée, elle monte avec le panda ou vers un gardien qui vole.
    if (this.level.theme === 'arena') {
      const fy = fight && 'y' in fight ? fight.y : undefined;
      if (fy !== undefined) this.camY = Math.min(this.camY, fy - this.viewH * 0.3);
      this.camY = Phaser.Math.Clamp(this.camY, this.world.height - VIEW_H, this.world.height - this.viewH);
    }

    // Pièce secrète : la vue reste dans la pièce, calée sur son sol.
    if (this.room?.inside) this.camY = this.world.height - this.viewH;
    this.camX = this.camClamp(this.camX);
    this.camY = Phaser.Math.Clamp(this.camY, 0, this.world.height - this.viewH);
    // Phaser zoome autour du centre de l'écran : on décale le défilement pour que (camX, camY) reste le coin haut-gauche visible.
    // Arrondi au pixel du canevas, pas au pixel du décor : avec le rapprochement des téléphones (× 1,6), un pixel du décor
    // en fait 1,6 à l'écran, et la caméra avançait par crans inégaux (4,8 puis 6,4 px par image à 120 images/s), d'où
    // une saccade du décor quand le panda court. Sans rapprochement (ordinateur), le calcul est le même qu'avant.
    const z = this.zoom;
    const sx = Math.round((this.camX - (this.screenW - this.viewW) / 2) * RS * z) / z;
    const sy = Math.round((this.camY - (VIEW_H - this.viewH) / 2) * RS * z) / z;
    this.cameras.main.setScroll(sx, sy);
    // Fond en parallaxe : suit la position arrondie de la caméra, comme le sol, pour ne pas glisser contre lui.
    const shownX = sx / RS + (this.screenW - this.viewW) / 2;
    for (const l of this.parallax) l.sprite.tilePositionX = shownX * RS * l.factor;
    if (this.deep) this.deep.sprite.setAlpha(Phaser.Math.Clamp((this.camY - this.deep.from) / (this.deep.to - this.deep.from), 0, 1));
  }

  private drawDebug() {
    const g = this.debug, p = this.player;
    g.lineStyle(2, 0x00ff88, 1).strokeRect(p.x * RS, p.y * RS, p.w * RS, p.h * RS);
    g.lineStyle(2, 0xff4466, 1);
    for (const e of this.enemies) {
      const half = FOE_HALF[e.kind];
      g.strokeRect((e.x - half) * RS, (e.def.y - e.hop - half * 2 - 2) * RS, half * 2 * RS, half * 2 * RS);
    }
    this.fight?.debug(g);
    for (const w of this.wardens) w.debug(g);
    g.lineStyle(2, 0xffcc00, 1);
    for (const f of this.flowers) g.strokeRect((f.def.x - f.w / 2) * RS, (f.def.y - f.hit) * RS, f.w * RS, f.hit * RS);
    g.lineStyle(2, 0x66aaff, 1);
    for (const pl of this.world.platforms) if (!pl.off) g.lineBetween(pl.x * RS, pl.y * RS, (pl.x + pl.w) * RS, pl.y * RS);
    g.lineStyle(1, 0xffffff, 0.35);
    const c0 = Math.floor(this.camX / TILE), c1 = Math.ceil((this.camX + this.viewW) / TILE);
    for (let r = 0; r < this.world.rows; r++) for (let c = c0; c <= c1; c++) {
      if (this.world.solid(c, r)) g.strokeRect(c * TILE * RS, r * TILE * RS, TILE * RS, TILE * RS);
    }
  }
}
