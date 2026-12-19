// Progression gardée dans le navigateur : niveaux terminés et meilleures distinctions.
import { isHard, LIVES } from './difficulty';
import { BONUS_LEVELS, LEVELS } from './level';
import { hud } from './store';
import { STAR_LOTUS } from './powers';
import { tuning } from './tuning';

export type LevelSave = {
  done: boolean;
  /** Fragments trouvés, toutes parties confondues. */
  fragments: boolean[];
  /** Niveau terminé au moins une fois sans dégât. */
  noHurt: boolean;
  bestTime: number;
  bestFireflies: number;
};
/** Drapeaux « le joueur sait déjà faire ceci » : on ne lui explique plus. */
const FLAGS = ['intro', 'glide', 'shell', 'vine', 'wind', 'spring', 'push', 'drop', 'prism', 'crusher', 'link', 'trained', 'crab', 'shade', 'top', 'slug', 'mole', 'jelly', 'hog', 'crow', 'squirrel', 'spider', 'puppet', 'beetle', 'paperbird', 'windbag', 'tilt', 'roncebulle', 'branchotin', 'eclatillon', 'medusa', 'plume', 'skyfish', 'whirl', 'gust', 'aurora', 'sheep', 'kite', 'louse', 'frog', 'moth', 'reed', 'angler', 'moon', 'mirror', 'dragonfly', 'turtle', 'scorpion', 'snake', 'cactus', 'jerboa', 'lizard', 'jar', 'echo', 'penguin', 'snowball', 'stoat', 'icicle', 'pup', 'flake', 'heat', 'slip', 'hermit', 'urchin', 'puffer', 'anemone', 'bubble', 'tide', 'gull', 'shrimp', 'lavasnail', 'soot', 'hammer', 'ant', 'cauldron', 'spark', 'ember', 'belt', 'vent', 'lantern', 'ashmoth', 'statue', 'shroud', 'glass', 'wisp', 'memory', 'pendulum',
  // Jeu fini : le passage au mode au-dessus a déjà été proposé depuis Facile, depuis Normal (`difficulty.ts`).
  'upEasy', 'upNormal',
  // Scène de fin vue (0.98.0, `ui/finale`).
  'finale',
  // Jeu fini : l'ouverture de la carte bonus a déjà été annoncée (écran de fin, `ui/Overlays.tsx`).
  'bonusOpen',
  // Carte bonus : ennemis des thèmes déjà passés deux fois (consigne en jeu).
  'book', 'mouse', 'pea', 'teapot', 'dustsheep', 'spintop', 'suitcase', 'owl', 'salmon', 'kingfisher', 'umbrellafrog', 'raccoon', 'caterpillar', 'ladybug', 'meteor', 'planet', 'shadowcrow', 'shadowhog',
  // Nouvelles espèces (0.97.0, `level/looks.ts` et `level/bonus.ts`) déjà passées deux fois.
  'duskfly', 'pinecone', 'boarlet', 'hopper', 'glowworm', 'rooster', 'rhino', 'dandelion', 'newt', 'fennec', 'yeti', 'cub', 'seahorse', 'pelican', 'bellows', 'candle', 'handbell',
  'inkpot', 'popcorn', 'robot', 'watch', 'pebble', 'basket', 'acorn', 'spyglass', 'shadowfox'] as const;
type Flag = typeof FLAGS[number];
/**
 * Toute la progression : niveaux, drapeaux des explications déjà données, dernier jour joué (pour le rappel du jour).
 * C'est elle qui part dans la sauvegarde en ligne et dans le fichier de sauvegarde (game/cloud.ts).
 */
export type SaveData = {
  levels: Record<string, LevelSave>;
  /** Dernier jour joué, « AAAA-MM-JJ », heure de l'appareil. */
  played?: string;
  /** Ennemis déjà croisés (leur `kind`), pour le carnet des rencontres (`game/bestiary.ts`). */
  seen?: string[];
  /**
   * Objets à pouvoir trouvés (`game/powers.ts`) : présent = trouvé ; la valeur dit si le joueur garde le pouvoir allumé
   * (interrupteur de l'inventaire).
   */
  powers?: Partial<Record<PowerId, boolean>>;
  /** Pouvoirs dont la phrase d'explication a déjà été montrée en jeu, la première fois qu'ils ont agi. */
  powerHints?: PowerId[];
  /** Mondes dont le cœur caché a été trouvé (`level/heart.ts`) : un lotus de plus dans les niveaux de ce monde. */
  hearts?: number[];
} & Partial<Record<Flag, boolean>>;

/** Objets à pouvoir, dans l'ordre où on les trouve (catalogue : `game/powers.ts`). */
export const POWER_IDS = [
  'jar', 'feather', 'compass', 'lotus', 'goggles', 'scarf',
  // Objets des pièces secrètes (guide § 8.5), un par monde : on les trouve dans l'ordre des mondes.
  'bell', 'pocketprism', 'spring', 'vane', 'pearl', 'hourglass', 'mittens', 'conch', 'hammer', 'star',
] as const;
export type PowerId = typeof POWER_IDS[number];
type Save = SaveData;

const KEY = 'panda-aventurier.save.v1';
/** En développement, « ?tout=1 » ouvre tous les niveaux pour les essayer sans refaire la chaîne. */
const ALL_OPEN = import.meta.env.DEV && new URLSearchParams(window.location.search).has('tout');

/** Lit une progression venue du stockage, d'un fichier ou du serveur ; `null` si ce n'en est pas une. */
export function parseSave(raw: unknown): SaveData | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const s = raw as Record<string, unknown>;
  if (!s.levels || typeof s.levels !== 'object' || Array.isArray(s.levels)) return null;
  const out: SaveData = { levels: s.levels as Record<string, LevelSave> };
  for (const f of FLAGS) if (s[f] === true) out[f] = true;
  if (typeof s.played === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s.played)) out.played = s.played;
  if (Array.isArray(s.seen)) out.seen = [...new Set(s.seen.filter((k): k is string => typeof k === 'string' && /^[a-z]{1,24}$/.test(k)))];
  if (s.powers && typeof s.powers === 'object' && !Array.isArray(s.powers)) {
    const raw = s.powers as Record<string, unknown>;
    const powers: Partial<Record<PowerId, boolean>> = {};
    for (const id of POWER_IDS) if (typeof raw[id] === 'boolean') powers[id] = raw[id] as boolean;
    if (Object.keys(powers).length) out.powers = powers;
  }
  if (Array.isArray(s.powerHints)) {
    const hints = POWER_IDS.filter(id => (s.powerHints as unknown[]).includes(id));
    if (hints.length) out.powerHints = hints;
  }
  return out;
}

function read(): Save {
  try {
    return parseSave(JSON.parse(localStorage.getItem(KEY) ?? '{}')) ?? { levels: {} };
  } catch {
    return { levels: {} };
  }
}

let save = read();

function write() {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* stockage refusé : la partie continue sans sauvegarde */ }
  hud.set({ saveTick: hud.get().saveTick + 1 });
}

/** La progression telle qu'elle est (à ne pas modifier : passer par les fonctions de ce fichier). */
export const getSave = (): SaveData => save;

/** Remplace toute la progression (fichier importé, code de récupération, sauvegarde en ligne d'un autre appareil). */
export function replaceSave(next: SaveData) {
  const played = save.played;
  save = parseSave(next) ?? { levels: {} };
  // Le dernier jour joué reste le plus récent des deux (il sert au rappel du jour).
  if (played && (!save.played || played > save.played)) save.played = played;
  write();
}

/** Jour local « AAAA-MM-JJ ». */
export function dayKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/** Une partie commence aujourd'hui : le rappel du jour n'a plus à sonner. */
export function markPlayedToday() {
  const today = dayKey();
  if (save.played === today) return;
  save.played = today;
  write();
}

export function levelSave(id: string): LevelSave | undefined { return save.levels[id]; }

/**
 * Un niveau s'ouvre quand le précédent de la chaîne est terminé ; seul le tout premier niveau du jeu est ouvert
 * d'emblée. La chaîne suit l'ordre des niveaux : les chapitres d'un monde, puis le monde suivant (W02-01 s'ouvre en
 * finissant W01-20). Un niveau déjà fini reste ouvert (sauvegardes d'avant la 0.47.0, où le premier niveau de chaque
 * monde était ouvert d'office pour essayer les mondes en construction).
 */
export function isUnlocked(id: string): boolean {
  const i = LEVELS.findIndex(l => l.id === id);
  if (i < 0) {
    // Carte bonus : elle s'ouvre quand les 200 niveaux sont finis, puis un niveau après l'autre.
    const b = BONUS_LEVELS.findIndex(l => l.id === id);
    if (b < 0 || !(ALL_OPEN || gameFinished())) return false;
    return ALL_OPEN || b === 0 || !!save.levels[id]?.done || !!save.levels[BONUS_LEVELS[b - 1].id]?.done;
  }
  if (ALL_OPEN || i === 0 || save.levels[id]?.done) return true;
  return !!save.levels[LEVELS[i - 1].id]?.done;
}

export function recordResult(id: string, r: { time: number; fireflies: number; fragments: boolean[]; hurts: number }) {
  const old = save.levels[id];
  save.levels[id] = {
    done: true,
    fragments: [0, 1, 2].map(i => !!r.fragments[i] || !!old?.fragments?.[i]),
    noHurt: r.hurts === 0 || !!old?.noHurt,
    bestTime: old?.done ? Math.min(old.bestTime, r.time) : r.time,
    bestFireflies: Math.max(old?.bestFireflies ?? 0, r.fireflies),
  };
  write();
}

/** Les 200 niveaux sont finis. */
export function gameFinished(): boolean { return LEVELS.every(l => save.levels[l.id]?.done); }

/** Toute l'aventure finie : les 200 niveaux et les dix niveaux de la carte bonus. La scène de fin se joue alors. */
export function adventureComplete(): boolean { return gameFinished() && BONUS_LEVELS.every(l => save.levels[l.id]?.done); }
/** La scène de fin a déjà été jouée : elle ne revient plus d'elle-même (Réglages → Jeu → Revoir → La fin). */
export function finaleSeen(): boolean { return save.finale === true; }
export function markFinaleSeen() {
  if (save.finale) return;
  save.finale = true;
  write();
}

/** Jeu fini : le passage de `from` au mode au-dessus a déjà été proposé (une fois par mode). */
export function modeUpOffered(from: 'easy' | 'normal'): boolean { return save[from === 'easy' ? 'upEasy' : 'upNormal'] === true; }
export function markModeUpOffered(from: 'easy' | 'normal') {
  const f = from === 'easy' ? 'upEasy' : 'upNormal';
  if (save[f]) return;
  save[f] = true;
  write();
}

/** Jeu fini : l'ouverture de la carte bonus n'a pas encore été annoncée. Elle ne l'est qu'une fois. */
export function bonusToAnnounce(): boolean { return gameFinished() && save.bonusOpen !== true; }
export function markBonusAnnounced() {
  if (save.bonusOpen) return;
  save.bonusOpen = true;
  write();
}

/** L'entraînement a été fini au moins une fois. */
export function trainedOnce(): boolean { return save.trained === true; }
export function markTrained() {
  if (save.trained) return;
  save.trained = true;
  write();
}

/**
 * Le niveau sur lequel la carte s'ouvre : le plus avancé des niveaux ouverts. Les 200 niveaux finis, c'est sur la carte
 * bonus qu'il se trouve (0.94.0 : la carte s'ouvrait toujours sur le dernier niveau du monde 10, même au milieu de la
 * carte bonus).
 */
export function furthestLevelId(): string {
  return ([...LEVELS, ...BONUS_LEVELS].reverse().find(l => isUnlocked(l.id)) ?? LEVELS[0]).id;
}

/**
 * Niveau où reprendre, gardé sur cet appareil (0.98.1, règle du joueur) : le niveau après le dernier fini, même s'il est
 * déjà fait (le jeu fini, on peut refaire l'aventure depuis n'importe quel niveau) ; un niveau lancé sans être fini, ce
 * niveau-là. Un niveau seulement touché sur la carte ne compte pas. « Jouer » y ramène au lancement. Le plus avancé des
 * niveaux ouverts ne suffit pas : le jeu fini, tout est ouvert jusqu'au bonus 10, et un joueur qui recommençait au
 * monde 1 (en Difficile, par exemple) y était renvoyé. Rangé à part de la progression (rien à synchroniser) : sans lui,
 * ou s'il n'est plus ouvert, le plus avancé.
 */
const CURRENT_KEY = 'panda-aventurier.current.v1';
const isMapLevel = (id: string) => LEVELS.some(l => l.id === id) || BONUS_LEVELS.some(l => l.id === id);

export function resumeLevelId(): string {
  let id: string | null = null;
  try { id = localStorage.getItem(CURRENT_KEY); } catch { /* stockage refusé */ }
  return id && isMapLevel(id) && isUnlocked(id) ? id : furthestLevelId();
}

let followed: string | null = null;
/** Suit le niveau où reprendre (appelé une fois, au démarrage) : niveau lancé, puis son suivant une fois fini. */
export function followCurrentLevel() {
  const keep = () => {
    const { screen, levelId, results } = hud.get();
    if (!isMapLevel(levelId) || (screen !== 'game' && !results)) return; // entraînement, carte, accueil
    // Fini sans suivant dans sa liste : W10-20, la carte bonus vient d'ouvrir (le plus avancé) ; le bonus 10, le monde 1.
    const last = levelId === BONUS_LEVELS[BONUS_LEVELS.length - 1].id;
    const id = results ? results.next ?? (last ? LEVELS[0].id : furthestLevelId()) : levelId;
    if (id === followed) return;
    followed = id;
    try { localStorage.setItem(CURRENT_KEY, id); } catch { /* stockage refusé : on reprendra au plus avancé */ }
  };
  keep();
  hud.subscribe(keep);
}

export function introSeen(): boolean { return save.intro === true; }
export function markIntroSeen() {
  if (save.intro) return;
  save.intro = true;
  write();
}

export function glideKnown(): boolean { return save.glide === true; }
export function markGlideKnown() {
  if (save.glide) return;
  save.glide = true;
  write();
}

export function shellKnown(): boolean { return save.shell === true; }
export function markShellKnown() {
  if (save.shell) return;
  save.shell = true;
  write();
}

export function vineKnown(): boolean { return save.vine === true; }
export function markVineKnown() {
  if (save.vine) return;
  save.vine = true;
  write();
}

export function windKnown(): boolean { return save.wind === true; }
export function markWindKnown() {
  if (save.wind) return;
  save.wind = true;
  write();
}

export function springKnown(): boolean { return save.spring === true; }
export function markSpringKnown() {
  if (save.spring) return;
  save.spring = true;
  write();
}

export function pushKnown(): boolean { return save.push === true; }
export function markPushKnown() {
  if (save.push) return;
  save.push = true;
  write();
}

export function dropKnown(): boolean { return save.drop === true; }
export function markDropKnown() {
  if (save.drop) return;
  save.drop = true;
  write();
}

export function prismKnown(): boolean { return save.prism === true; }
export function markPrismKnown() {
  if (save.prism) return;
  save.prism = true;
  write();
}

export function tiltKnown(): boolean { return save.tilt === true; }
/** Dalle basculante du village (P12) : le joueur en a passé une sans tomber. */
export function markTiltKnown() {
  if (save.tilt) return;
  save.tilt = true;
  write();
}
export function crusherKnown(): boolean { return save.crusher === true; }
export function markCrusherKnown() {
  if (save.crusher) return;
  save.crusher = true;
  write();
}

export function linkKnown(): boolean { return save.link === true; }
/** Rafales des îles-nuages : le joueur a déjà résisté accroupi à l'une d'elles. */
export function gustKnown(): boolean { return save.gust === true; }
export function markGustKnown() { if (save.gust) return; save.gust = true; write(); }
/** Souffle des aurores (W04-04) : le joueur s'est déjà laissé porter par un courant éveillé. */
export function auroraKnown(): boolean { return save.aurora === true; }
export function markAuroraKnown() { if (save.aurora) return; save.aurora = true; write(); }
/** Lumière lunaire (W05-04) : le joueur a déjà dissipé une ombre bloquante. */
export function moonKnown(): boolean { return save.moon === true; }
export function markMoonKnown() { if (save.moon) return; save.moon = true; write(); }
/** Écho des dunes (W06-04) : le joueur a déjà fait monter une dalle de sable chantant. */
export function echoKnown(): boolean { return save.echo === true; }
export function markEchoKnown() { if (save.echo) return; save.echo = true; write(); }
/** Chaleur de la lanterne (W07-04) : le joueur a déjà fait fondre un mur de glace. */
export function heatKnown(): boolean { return save.heat === true; }
export function markHeatKnown() { if (save.heat) return; save.heat = true; write(); }
/** Lagune (monde 8) : la bulle d'air (W08-04) et la marée montante sont expliquées tant que le joueur ne s'en est pas servi
 *  (bulle) ou n'a pas traversé un bassin à marée basse. */
export function bubbleKnown(): boolean { return save.bubble === true; }
export function markBubbleKnown() { if (save.bubble) return; save.bubble = true; write(); }
export function tideKnown(): boolean { return save.tide === true; }
export function markTideKnown() { if (save.tide) return; save.tide = true; write(); }
/** Forges (monde 9) : le cœur de braise (W09-04 : le joueur a déjà réveillé un geyser ou rallumé une forge), le tapis de
 *  laiton (il en a déjà traversé un) et les dangers des forges (coulée, grille de vapeur, piston : il en a passé trois). */
export function emberKnown(): boolean { return save.ember === true; }
export function markEmberKnown() { if (save.ember) return; save.ember = true; write(); }
export function beltKnown(): boolean { return save.belt === true; }
export function markBeltKnown() { if (save.belt) return; save.belt = true; write(); }
export function ventKnown(): boolean { return save.vent === true; }
export function markVentKnown() { if (save.vent) return; save.vent = true; write(); }
/** Sanctuaire (monde 10) : la mémoire des lanternes (W10-03 : le joueur a déjà rallumé deux lanternes-souvenirs) et le
 *  pendule (il en a déjà passé trois). */
export function memoryKnown(): boolean { return save.memory === true; }
export function markMemoryKnown() { if (save.memory) return; save.memory = true; write(); }
export function pendulumKnown(): boolean { return save.pendulum === true; }
export function markPendulumKnown() { if (save.pendulum) return; save.pendulum = true; write(); }
/** Glace glissante des cimes (P24) : le joueur a déjà traversé une plaque de glace. */
export function slipKnown(): boolean { return save.slip === true; }
export function markSlipKnown() { if (save.slip) return; save.slip = true; write(); }
/** Miroirs lunaires (O24, W05-03) : le joueur en a déjà fait briller deux (les prismes des grottes ont leur propre réglage). */
export function mirrorKnown(): boolean { return save.mirror === true; }
export function markMirrorKnown() { if (save.mirror) return; save.mirror = true; write(); }
export function markLinkKnown() {
  if (save.link) return;
  save.link = true;
  write();
}

/** Ennemis dont le jeu écrit la consigne : ceux des grottes (crabe-géode, luciole d'ombre, toupie, limace-cristal, taupe de
 *  géode), ceux du chapitre 2 de la forêt (hérisson-bogues, corbeau-brindilles) et du village (écureuil à ressort, araignée
 *  de laiton). */
export type CaveFoe = 'roncebulle' | 'branchotin' | 'eclatillon' | 'crab' | 'shade' | 'top' | 'slug' | 'mole' | 'hog' | 'crow' | 'squirrel' | 'spider' | 'puppet' | 'beetle' | 'paperbird' | 'windbag'
  | 'medusa' | 'plume' | 'skyfish' | 'whirl' | 'sheep' | 'kite' | 'louse' | 'frog' | 'moth' | 'reed' | 'angler' | 'dragonfly' | 'turtle'
  | 'scorpion' | 'snake' | 'cactus' | 'jerboa' | 'lizard' | 'jar'
  | 'penguin' | 'snowball' | 'stoat' | 'icicle' | 'pup' | 'flake'
  | 'hermit' | 'urchin' | 'puffer' | 'anemone' | 'gull' | 'shrimp'
  | 'lavasnail' | 'soot' | 'hammer' | 'ant' | 'cauldron' | 'spark'
  | 'lantern' | 'ashmoth' | 'statue' | 'shroud' | 'glass' | 'wisp'
  // Carte bonus (`level/bonus.ts`, `BonusFoe`).
  | 'book' | 'mouse' | 'pea' | 'teapot' | 'dustsheep' | 'spintop' | 'suitcase' | 'owl' | 'salmon' | 'kingfisher' | 'umbrellafrog' | 'raccoon' | 'caterpillar' | 'ladybug' | 'meteor' | 'planet' | 'shadowcrow' | 'shadowhog'
  // Nouvelles espèces (0.97.0) : celles des mondes (`level/looks.ts`, `WorldLook`), puis celles de la carte bonus.
  | 'duskfly' | 'pinecone' | 'boarlet' | 'hopper' | 'glowworm' | 'rooster' | 'rhino' | 'dandelion' | 'newt' | 'fennec' | 'yeti' | 'cub' | 'seahorse' | 'pelican' | 'bellows' | 'candle' | 'handbell'
  | 'inkpot' | 'popcorn' | 'robot' | 'watch' | 'pebble' | 'basket' | 'acorn' | 'spyglass' | 'shadowfox';
/** Le joueur en a déjà passé deux de cette espèce. */
export function foeKnown(kind: CaveFoe): boolean { return save[kind] === true; }
export function markFoeKnown(kind: CaveFoe) {
  if (save[kind]) return;
  save[kind] = true;
  write();
}

/** Un ennemi est passé à l'écran : il entre dans le carnet des rencontres. */
export function markFoeSeen(kind: string) {
  if (save.seen?.includes(kind)) return;
  save.seen = [...(save.seen ?? []), kind];
  write();
}

/** Objet à pouvoir trouvé (allumé ou non). */
export function powerFound(id: PowerId): boolean { return save.powers?.[id] !== undefined; }
/** Pouvoir trouvé et allumé dans l'inventaire. */
export function powerOn(id: PowerId): boolean { return save.powers?.[id] === true; }
/** Lotus d'un niveau : le réglage, plus celui de la lanterne-étoile (pièce secrète du monde 10) si elle est allumée, plus
 * celui du cœur caché du monde `world` s'il a été trouvé (`level/heart.ts` ; dans son monde seulement). */
/** Difficile : un seul lotus (`difficulty.ts`) ; la lanterne-étoile et le cœur en ajoutent un dans tous les modes. */
export function lotusPerLevel(world?: number): number {
  return (isHard() ? LIVES.hard : tuning.lives) + (powerOn('star') ? STAR_LOTUS : 0) + (world != null && heartFound(world) ? 1 : 0);
}
/** Le cœur caché du monde a été trouvé. */
export function heartFound(world: number): boolean { return !!save.hearts?.includes(world); }
/** Cœur caché ramassé : gardé aussitôt. Rend faux s'il l'était déjà. */
export function markHeartFound(world: number): boolean {
  if (heartFound(world)) return false;
  save.hearts = [...(save.hearts ?? []), world].sort((a, b) => a - b);
  write();
  return true;
}
/** Objet ramassé dans un niveau : gardé aussitôt, pouvoir allumé. Rend faux s'il l'était déjà. */
export function markPowerFound(id: PowerId): boolean {
  if (powerFound(id)) return false;
  save.powers = { ...save.powers, [id]: true };
  write();
  return true;
}
/** Interrupteur de l'inventaire (seulement pour un objet déjà trouvé). */
export function setPowerOn(id: PowerId, on: boolean) {
  if (!powerFound(id) || powerOn(id) === on) return;
  save.powers = { ...save.powers, [id]: on };
  write();
}

/** La phrase d'explication de ce pouvoir a déjà été montrée en jeu. */
export function powerHintSeen(id: PowerId): boolean { return !!save.powerHints?.includes(id); }
export function markPowerHintSeen(id: PowerId) {
  if (powerHintSeen(id)) return;
  save.powerHints = [...(save.powerHints ?? []), id];
  write();
}

/**
 * Robot de contrôle (`tools/robot/robot.js`) : chaque partie commence sans aucun objet (`false`, un objet ramassé
 * pendant un détour ne sert pas aux parties suivantes) ou avec tous les pouvoirs allumés (`true`, option `--pouvoirs`).
 */
export function setAllPowersForRobot(all: boolean) {
  if (all) save.powers = Object.fromEntries(POWER_IDS.map(id => [id, true]));
  else delete save.powers;
  // Le cœur caché revient à chaque partie : le robot fait le détour et le reprend.
  delete save.hearts;
  write();
}

/** Le joueur a déjà rebondi sur une limace-cristal endormie. */
export function jellyKnown(): boolean { return save.jelly === true; }
export function markJellyKnown() {
  if (save.jelly) return;
  save.jelly = true;
  write();
}

export function resetSave() {
  save = { levels: {} };
  followed = null;
  try { localStorage.removeItem(CURRENT_KEY); } catch { /* stockage refusé */ }
  hud.set({ levelId: LEVELS[0].id });
  write();
}

/**
 * Niveaux et cartes de monde déjà ouverts sur cet appareil : leur écran de chargement ne s'affiche qu'à la première
 * ouverture. Rangés à part de la progression (rien à synchroniser) ; un niveau déjà joué compte comme ouvert.
 */
const OPENED_KEY = 'panda-aventurier.opened.v1';
function readOpened(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(OPENED_KEY) ?? '[]');
    return new Set(Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : []);
  } catch { return new Set(); }
}
function markOpened(key: string, already: boolean): boolean {
  const opened = readOpened();
  if (opened.has(key)) return false;
  opened.add(key);
  try { localStorage.setItem(OPENED_KEY, JSON.stringify([...opened])); } catch { /* stockage refusé : l'écran reviendra */ }
  return !already;
}
/** Marque le niveau comme ouvert ; vrai si c'est sa première ouverture. */
export function markLevelOpened(id: string): boolean { return markOpened(id, !!getSave().levels[id]); }
/** Cartes déjà ouvertes depuis le démarrage du jeu (en mémoire seulement : le prochain démarrage repart de zéro). */
const mapsThisRun = new Set<number>();
/** Vrai à la première ouverture de la carte du monde depuis le démarrage du jeu (0.71.0, demandé par le joueur) : l'écran
 *  de chargement laisse le temps aux images du monde d'arriver en arrière-plan, à chaque démarrage. */
export function mapFirstOpen(world: number): boolean { return !mapsThisRun.has(world); }
/** Retient que la carte du monde a été ouverte depuis le démarrage. */
export function markMapOpened(world: number) { mapsThisRun.add(world); }
