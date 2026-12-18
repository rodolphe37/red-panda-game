// Contrat de niveau simplifié (guide § 10.6). Les collisions viennent des données, jamais du dessin.
import type { PowerId } from '../save';
import type { BonusFoe } from './bonus';
import type { WorldLook } from './looks';

export const TILE = 48;

/** Codes de collision de la grille. */
export const EMPTY = 0;
export const SOLID = 1;
/** Bloc fissuré : cassé par une roulade assez rapide. */
export const BREAKABLE = 7;
/** Passage secret : s'effrite sous l'impulsion de la lanterne. */
export const SECRET = 8;
/** Porte fermée : mur tant que son levier n'est pas actionné. */
export const DOOR = 9;
/** Case pleine dessinée par son objet, pas par la terre du monde (voûte du tunnel du train, carte bonus). */
export const BUILT = 10;

export type PlatformStyle = 'plank' | 'none';
/** Plateforme traversable. `off` : provisoirement absente (fragile tombée, lumineuse éteinte). */
export type Platform = { x: number; y: number; w: number; style?: PlatformStyle; off?: boolean };

export type EntityType =
  | 'firefly' | 'gold' | 'fragment' | 'checkpoint' | 'flower' | 'roncebulle' | 'exit'
  | 'branchotin' | 'chest' | 'mover' | 'fragile' | 'lumi' | 'lever' | 'door'
  | 'sign' | 'hint' | 'decor' | 'animal' | 'water' | 'relay' | 'jam'
  | 'eclatillon' | 'crab' | 'shade' | 'top' | 'slug' | 'mole' | 'hog' | 'crow' | 'squirrel' | 'spider' | 'puppet' | 'beetle' | 'paperbird' | 'windbag' | 'medusa' | 'plume' | 'skyfish' | 'whirl' | 'sheep' | 'kite' | 'gust' | 'socle' | 'tilt' | 'frog' | 'moth' | 'reed' | 'angler' | 'dragonfly' | 'turtle' | 'scorpion' | 'snake' | 'cactus' | 'jerboa' | 'lizard' | 'jar' | 'echo' | 'penguin' | 'snowball' | 'stoat' | 'icicle' | 'pup' | 'flake' | 'ice' | 'gloom' | 'snail' | 'louse' | 'slab' | 'seal' | 'spikes' | 'vine' | 'wind' | 'crate' | 'prism' | 'bridge' | 'crusher' | 'cog' | 'current' | 'warden' | 'power' | 'heart'
  | 'hermit' | 'urchin' | 'puffer' | 'anemone' | 'tide' | 'gull' | 'shrimp'
  | 'lavasnail' | 'soot' | 'hammer' | 'ant' | 'cauldron' | 'spark' | 'belt'
  | 'lantern' | 'ashmoth' | 'statue' | 'shroud' | 'glass' | 'wisp'
  | 'tunnel' | 'pipe';

/** Gardiens de passage (`scenes/Warden.ts`) : hulotte des averses, phalène des fougères (forêt), chauve-souris de quartz,
 *  grande luciole d'ombre (grottes), cerf-volant d'orage, araignée tisseuse (village). */
export type WardenSpecies = 'mg02' | 'mg03' | 'mg05' | 'mg06' | 'mg08' | 'mg09';

export type EntityDef = {
  id: string;
  type: EntityType;
  /** Collectibles : centre. Objets posés : milieu de la base. Plateformes : milieu du dessus. Eau : coin haut-gauche. */
  x: number;
  y: number;
  /** Caisse : milieu de la base, une tuile de côté ; on la pousse en avançant contre elle. */
  /** Ennemis : limites de patrouille. Luciole d'ombre (`shade`) : les deux bouts de son couloir ; `y` est le sol sous elle.
   * Toupie (`top`) : les deux bouts de son trajet balisé. Limace-cristal (`slug`) : sa patrouille. Taupe de géode
   * (`mole`) : le terrain où elle suit le panda sous le sol. Hérisson-bogues (`hog`) : les deux bouts de sa roulade.
   * Corbeau-brindilles (`crow`) : `x` sa souche, les bouts de son piqué. Écureuil à ressort (`squirrel`) : `x` son poste.
   * Araignée de laiton (`spider`) : `x` son fil, `y` le plancher sous elle, `h` (facultatif) la hauteur de la poutre où
   * son fil s'attache (sinon, le haut du niveau). Poupon-poulie (`puppet`) : `x` sa corde, `y` le plancher sous lui, `h`
   * (facultatif) la hauteur de la poutre où sa corde s'attache, `phase` (0 à 1) où il en est de sa descente au départ.
   * Scarabée de cuivre (`beetle`) : sa patrouille. Oiseau de papier (`paperbird`) : les deux bouts de son vol ; il part
   * de `maxX` (de `minX` avec `flip`). Ballotin de vent (`windbag`) : `x` son poste ; il souffle vers la gauche (vers la
   * droite avec `flip`). Îles-nuages : méduse de nuage (`medusa`) comme l'araignée, sans fil ; plumette d'orage (`plume`)
   * comme le ballotin ; poisson-volant (`skyfish`) comme l'oiseau de papier ; tourbillon de coton (`whirl`) comme le
   * crabe ; au chapitre 2, mouton-nuage (`sheep`) comme le hérisson-bogues et cerf-volant vivant (`kite`) comme le
   * corbeau-brindilles, sans souche (il plane à hauteur de perchoir). Marais lunaire : grenouille de nacre (`frog`) comme
   * l'éclatillon, mite lunaire (`moth`) comme la luciole d'ombre, roseau marcheur (`reed`) comme le scarabée de cuivre,
   * lueur des profondeurs (`angler`) comme la taupe de géode ; au chapitre 2, libellule d'argent (`dragonfly`) comme le
   * cerf-volant vivant, tortue de vase (`turtle`) comme l'escargot de mousse. Ombre bloquante (`gloom`, P19) : `x` milieu de sa colonne,
   * `y` le sol ; elle barre les quatre cases au-dessus du sol (cases `DOOR`) jusqu'à ce que la lumière lunaire la dissipe. Rafale (`gust`) : `x` son panneau, `minX`–`maxX` la zone où le vent souffle, vers la gauche (vers la droite
   * avec `flip`), `phase` (0 à 1) où il en est de son cycle au départ. Lagune : bernard-l'ermite (`hermit`) comme la
   * tortue de vase, oursin roulant (`urchin`) comme le pingouin-luge, poisson-globe (`puffer`) comme l'écureuil à ressort,
   * anémone claqueuse (`anemone`) comme le crabe-géode, sans marche ni élan ; au chapitre 2, mouette de corail (`gull`)
   * comme le corbeau-brindilles (son perchoir est un pilier de coquilles), crevette sauteuse (`shrimp`) comme
   * l'éclatillon. Forges : escargot de lave (`lavasnail`) comme l'escargot de mousse, boule de suie (`soot`) comme la
   * luciole d'ombre, marteau-pilon (`hammer`) comme l'anémone claqueuse (il frappe sur place), fourmi de cuivre (`ant`)
   * comme le scarabée de cuivre ; au chapitre 2, chaudron sautillant (`cauldron`) comme l'éclatillon, étincelle errante
   * (`spark`) comme l'oiseau de papier. Sanctuaire : lanterne errante (`lantern`) comme le scarabée de cuivre, papillon
   * de cendre (`ashmoth`) comme la luciole d'ombre, statuette éveillée (`statue`) comme l'éclatillon, voile d'oubli
   * (`shroud`) comme le hérisson ; au chapitre 2, miroir errant (`glass`, pour ne pas partager le drapeau des miroirs de lune du marais) comme le tourbillon, lueur égarée (`wisp`)
   * comme l'oiseau de papier. Pendule du sanctuaire : un `crusher` de `kind` 4, `x` son pivot, `y` le dessous du plafond
   * où il est accroché, `h` la longueur de sa tige (u), `period` son aller et retour (s), `phase` (0 à 1) où il en est au départ. Tapis de laiton (`belt`) : `x` bord gauche, `y` le dessus du sol où il est posé,
   * `w` sa largeur (u) ; il emporte vers la droite (vers la gauche avec `flip`) le panda qui marche dessus. Marée montante (`tide`) : `x` bord gauche du
   * bassin, `w` sa largeur, `y` son fond (le sable de la marée basse), `h` la hauteur de la marée haute au-dessus du fond,
   * `period` son cycle (s), `phase` (0 à 1) où elle en est au départ ; son poteau est posé à gauche du bassin. */
  minX?: number;
  maxX?: number;
  /** Fragment : numéro 0 à 2. */
  index?: number;
  /** Caisse : tombée plus bas que son étage (dans un vide ou sur un plancher d'en bas), elle revient à sa place. Pour
   * une caisse dont on a besoin là où elle est, qu'une poussée du mauvais côté ferait perdre (W03-06, 0.71.1). */
  home?: boolean;
  /** Eau, plateformes : taille en unités. Liane : `y` est le haut de la branche, `h` sa longueur.
   * Courant ascendant : `x` milieu, `y` bas de la colonne, `w` largeur, `h` hauteur. Socle des aurores (`socle`) : de
   * même ; son courant dort jusqu'à ce que l'onde de la lanterne l'éveille (souffle des aurores, monde 4). */
  w?: number;
  h?: number;
  /** Plateforme mobile : déplacement total et durée d'un aller-retour (s). */
  dx?: number;
  dy?: number;
  period?: number;
  /** Plateforme mobile : 0 petite, 1 moyenne, 2 grande, 3 suspendue à des cordes, 4 nacelle. `h` (3 et 4) : poulie
   * ou câble `h` u au-dessus du départ ; `phase` (0 à 1) : avance dans l'aller-retour au départ. */
  kind?: number;
  /** Plateforme mobile d'un niveau bonus (`bonus.ts`) : le monde dont vient son tronçon. Elle a la largeur de celle de
   * ce monde, pour laquelle l'épreuve a été dessinée ; l'image du niveau est mise à cette largeur. */
  origin?: Exclude<LevelData['theme'], 'arena' | BonusTheme>;
  /** Décor, panneau, indice, animal : planche et image. */
  sheet?: string;
  frame?: number;
  scale?: number;
  flip?: boolean;
  /** Décor : derrière le terrain (arbres), au sol, ou devant le panda. */
  layer?: 'far' | 'back' | 'front';
  /** Pointes : accrochées au plafond (sinon posées au sol). */
  down?: boolean;
  /** Stalactite (pointes `down`) qui se détache : elle tremble quand le panda passe dessous, puis tombe et se brise.
   * En touchant la roche fissurée, elle la brise. */
  fall?: boolean;
  /** Levier, sceau : identifiant de la porte ouverte. Dalle : identifiant du sceau qu'elle réveille. */
  target?: string;
  /** Prisme : durée de la résonance (s) ; absent, il reste allumé. Pont de cristal : `target` est l'identifiant du
   * prisme, `x` le milieu, `y` le dessus, `w` la largeur (u), `kind` 0 dalle de quartz, 1 pont. */
  /** Cristal-pilon : `y` bas du plafond, `h` course (u), `period` cycle (s), `phase` décalage dans le cycle (0 à 1).
   * Forges : `kind` 1 piston de forge (P32, même course), 2 coulée de lave (P30 : la lave sort du bec planté sous le
   * plafond et descend jusqu'au sol ; toute la coulée brûle), 3 grille de vapeur (P31 : `y` le sol où elle est posée,
   * `h` la hauteur du jet, qui part du sol et brûle sur toute sa hauteur). */
  phase?: number;
  /** Coffre : récompense. */
  reward?: 'fireflies' | 'fragment';
  /** Gardien de passage : son espèce. `x` sa place, `y` le sol de sa clairière, `minX` à `maxX` la clairière ; le voile
   * qui la ferme est dans la colonne qui suit `maxX`, sur les quatre lignes au-dessus du sol (cases `DOOR`). */
  species?: WardenSpecies;
  /** Objet à pouvoir (`game/powers.ts`) : lequel. `x`, `y` : centre de l'objet, qui flotte. Caché dans un bloc secret ou
   * fissuré, il n'apparaît (et ne se ramasse) qu'une fois le bloc ouvert. */
  power?: PowerId;
  /** Carte bonus (`level/bonus.ts`) : l'allure de l'ennemi, un ennemi du thème (EN62 à EN79) qui garde le comportement
   *  de son type (scarabée de cuivre, oiseau de papier, éclatillon). */
  look?: BonusFoe | WorldLook;
};

/** Thèmes de la carte bonus (guide § 12.64). */
export type BonusTheme = 'library' | 'kitchen' | 'toys' | 'train' | 'rapids' | 'market' | 'tree' | 'observatory' | 'theatre' | 'voyage';

export type LevelData = {
  id: string;
  name: string;
  cols: number;
  rows: number;
  grid: Uint8Array;
  platforms: Platform[];
  entities: EntityDef[];
  spawn: { x: number; y: number };
  /** Monde : forêt, grottes de cristal, village perché, îles-nuages, marais lunaire ou dunes chantantes en parallaxe, ou arène du gardien. */
  theme: 'forest' | 'caves' | 'village' | 'clouds' | 'marsh' | 'dunes' | 'peaks' | 'lagoon' | 'forge' | 'sanctuary' | 'arena' | BonusTheme;
  /** Zones sombres derrière le décor : tunnels et grottes. */
  shades: { x: number; y: number; w: number; h: number }[];
  /** Pièce secrète (guide § 8.5), dans un niveau par monde. */
  room?: RoomInfo;
  /** Ambiance du chapitre (guide § 8.4), obtenue dans le moteur à partir du décor de jour : `dusk` = crépuscule. */
  mood?: 'dusk';
  /** Arène : le gardien à apaiser (Sylvandre si `kind` est absent). `royalcrab`, `roncemere`, `poupon` : les mini-gardiens du chapitre 2. */
  boss?: { x: number; minX: number; maxX: number; groundY: number; kind?: 'sylvandre' | 'prismal' | 'brindacier' | 'royalcrab' | 'roncemere' | 'poupon' | 'nimbelis' | 'medusaqueen' | 'selunacre' | 'giantfrog' | 'givrelune' | 'ibex' | 'dunaroc' | 'scarab' | 'coralene' | 'hermitcrab' | 'braseole' | 'golem' | 'lumaelle' | 'woodecho' };
  /** Arène d'un autre monde que la forêt : son illustration, le décor de son monde, et un sol dessiné si
   *  l'illustration n'en montre pas. */
  arena?: { bg: string; art: 'forest' | 'caves' | 'village' | 'clouds' | 'marsh' | 'dunes' | 'peaks' | 'lagoon' | 'forge' | 'sanctuary'; ground?: boolean };
  /** Niveau d'entraînement : la consigne écrite tant que le panda est entre `x0` et `x1` (u). */
  lessons?: Lesson[];
  /** Parcours du robot de contrôle (guide § 10.11), écrit par les tronçons ; le jeu ne le lit jamais. */
  plan?: PlanStep[];
  /**
   * Niveau fait main allongé par des passages en tronçons (`lengthen` dans `chunks/kit.ts`) : où sont ces passages (u).
   * Le parcours du robot ne couvre qu'eux ; il les joue un par un, en partant juste avant chacun. Le jeu ne le lit jamais.
   */
  segments?: { x0: number; x1: number }[];
  /**
   * Parcours du niveau en tronçons (0.69.0), pour le contrôle de diversité (`scripts/check-levels.mjs`) : la signature de
   * chaque épreuve posée par `assemble` ou `lengthen` (tronçon et variante), dans l'ordre, à sa colonne de départ (u). Les
   * parties faites main d'un niveau allongé y sont marquées `#` suivi de l'identifiant du niveau. Le jeu ne le lit jamais.
   */
  route?: { x: number; sig: string }[];
  /** Carte bonus : un parcours du robot par étage (`plan` est celui du milieu). Le jeu ne le lit jamais. */
  routes?: Record<'haut' | 'milieu' | 'bas', PlanStep[]>;
  /** Carte bonus : hauteur (u) du dessus du sol de chaque étage, du haut vers le bas (caméra, fond du bas, contrôles). */
  floors?: number[];
};

/**
 * Un pas du parcours du robot de contrôle (`tools/robot/robot.js`) : ce qu'un joueur ferait à cet endroit, avec les
 * seules touches du jeu. Positions en unités. `go` : marcher jusqu'à `x` ; `stop` : s'y arrêter ; `jump` : sauter à
 * `x` et retomber à `to` (`glide` : en planant ; `for: 'crusher'` : attendre que le cristal-pilon soit en haut) ;
 * `pulse` : lanterne à `x` ; `open` : ouvrir le coffre ; `bounce` : endormir la limace près de `x`, sauter sur son
 * dos et viser `to` ; `rise` : sauter à `x` dans le courant d'axe `t`, monter jusqu'à la hauteur `y`, sortir vers
 * `to`. Les ennemis, les cristaux-pilons et les ponts éteints ne sont pas écrits : le robot les lit à l'écran.
 */
export type PlanStep = {
  do: 'go' | 'stop' | 'jump' | 'pulse' | 'open' | 'bounce' | 'rise';
  /** `for: 'tide'` (sur `stop`) : attendre que la marée du bassin qui suit commence à descendre. */
  x: number; to?: number; y?: number; t?: number; glide?: boolean; for?: 'crusher' | 'tide';
  /** Saut sur une fleur élastique (ou une coquille) en `via` : le panda y rebondit, puis vise `to`. */
  via?: number;
  /** Détour facultatif (fragment) : sauté par le style « fonceur ». */
  opt?: boolean;
  /** Étape de la visite de la pièce secrète (`level/secretRoom.ts`) : jamais reprise après un retour à la balise. */
  room?: boolean;
};

/** Pièce secrète d'un niveau (`level/secretRoom.ts`, guide § 8.5) : l'entrée dans le sol du niveau, la pièce à droite. */
export type RoomInfo = {
  world: number;
  power: PowerId;
  /** Entrée : colonne du bloc secret, ligne du sol où il est posé (le passage descend dans la ligne d'en dessous). */
  col: number; row: number;
  /** Codes d'origine des deux cases du passage, et de la case de son fond, remis quand l'entrée se referme. */
  under: [number, number];
  /** Colonnes du niveau : la terre n'est dessinée qu'avant `cut` ; la pièce commence à `col0` (après une cloison). */
  cut: number; col0: number;
  /** Dessus du sol de la pièce (u). */
  floorY: number;
  /** Plateformes de la pièce (u) : petite, moyenne, grande (ST22). */
  plats: { x: number; y: number; w: number; size: 's' | 'm' | 'l' }[];
  /** Arrivée, piédestal (objet), passage de sortie : milieux (u). */
  arrival: number; pedestal: number; arch: number;
  /** Refermée (objet déjà pris) : ni passage, ni bloc secret, ni pièce. */
  closed?: boolean;
};

/** Bouton qu'une consigne de l'entraînement demande d'utiliser. */
export type LessonKey = 'right' | 'jump' | 'down' | 'lantern' | 'interact';

/**
 * Une consigne de l'entraînement, liée à un tronçon du niveau. `key` : le bouton à utiliser (la main le montre sur les
 * boutons tactiles, la touche s'écrit devant la consigne au clavier) ; `at` : l'endroit que la main montre dans le niveau.
 */
export type Lesson = { x0: number; x1: number; text: string; key?: LessonKey; at?: { x: number; y: number } };
