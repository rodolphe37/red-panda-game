// Tronçons de niveau (guide § 10.11) : des morceaux de parcours dessinés à la main avec le même `LevelBuilder` que les
// niveaux, décalés d'une colonne de départ, puis mis bout à bout. Chaque tronçon porte sa fiche (mondes, mécaniques,
// difficulté, raccords, emplacements) et le parcours du robot de contrôle (`tools/robot/robot.js`), écrit en même
// temps que lui : ce qu'un joueur fait à cet endroit, avec les seules touches du jeu.
import { LevelBuilder } from '../builder';
import { DOOR, EMPTY, SOLID, TILE, type EntityDef, type EntityType, type LevelData, type PlanStep, type WardenSpecies } from '../types';
import type { PowerId } from '../../save';

export type Fiche = {
  /** Mondes où le tronçon peut servir. */
  worlds: number[];
  /** Mécaniques demandées au joueur. */
  mechanics: string[];
  /** 1 (repos) à 5 (épreuve). */
  difficulty: 1 | 2 | 3 | 4 | 5;
  /** Ligne du sol à l'entrée et à la sortie : deux tronçons se raccordent si elles sont égales. */
  in: number; out: number;
  /** Ce qu'il peut porter : un fragment (`fragment`, ou `secret` s'il est caché), des lucioles. */
  slots: ('fragment' | 'secret' | 'fireflies')[];
  /** Tronçon de repos : entrée, balise, portail. */
  calm?: boolean;
};

/** Réglages d'un tronçon, figés par le tirage : `frag` pose son fragment, `n` répète son motif, `hard` le durcit ;
 * `plain` : la salle secrète garde son coffre, mais il donne des lucioles (passage d'un niveau du chapitre 1, `lengthen`) ;
 * `power` : le tronçon cache cet objet à pouvoir (`game/powers.ts`), pour les tronçons qui le prévoient (planches de la
 * forêt, grenier du village) ; `v` : la variante du tronçon (0.69.0, voir `Chunk.variants`). Les listes faites main et
 * le générateur l'écrivent, pour tenir la longueur voulue et ne jamais reposer une suite déjà vue ailleurs ; absente,
 * `resolve` la tire. */
export type Opts = { frag?: boolean; n?: number; hard?: boolean; foe?: EntityType; plain?: boolean; warden?: WardenSpecies; power?: PowerId; v?: number };

export type Chunk = {
  id: string;
  fiche: Fiche;
  /**
   * Variantes (0.69.0) : autant d'agencements différents du même tronçon (hauteurs, écarts, longueurs, ordre des éléments,
   * ennemis et pièges associés), choisis par `v` (0 à `variants` − 1 ; 0 : l'agencement d'origine). Absent : une seule.
   * Un niveau ne pose jamais deux fois la même variante d'un tronçon (`resolve`, contrôlé par `scripts/check-levels.mjs`).
   */
  variants?: number;
  /** Largeur en tuiles (8 à 24 pour une épreuve). */
  width(o: Opts): number;
  build(s: Section, o: Opts): void;
};

type Shared = { frags: number };
type JumpOpts = { glide?: boolean; for?: PlanStep['for']; via?: number };

/** Un tronçon en cours de pose : mêmes gestes que `LevelBuilder`, en colonnes comptées depuis le début du tronçon. */
export class Section {
  /** Hauteur du sol (ligne 10) et du fond du niveau. */
  readonly G = 10 * TILE;
  readonly b: LevelBuilder;
  private c0: number;
  private shared: Shared;
  private optional = false;

  constructor(b: LevelBuilder, c0: number, shared: Shared) { this.b = b; this.c0 = c0; this.shared = shared; }

  get bottom() { return this.b.rows * TILE; }
  x(col: number) { return (this.c0 + col) * TILE; }
  top(row: number) { return row * TILE; }

  ground(c0: number, c1: number, row = 10) { this.b.ground(this.c0 + c0, this.c0 + c1, row); }
  block(c0: number, c1: number, r0: number, r1: number, code?: number) { this.b.block(this.c0 + c0, this.c0 + c1, r0, r1, code); }
  clear(c0: number, c1: number, r0: number, r1: number) { this.b.clear(this.c0 + c0, this.c0 + c1, r0, r1); }
  set(col: number, row: number, code: number) { this.b.set(this.c0 + col, row, code); }
  water(c0: number, c1: number) { this.b.water(this.c0 + c0, this.c0 + c1, 10); }
  shade(c0: number, c1: number, r0: number, r1: number) { this.b.shade(this.c0 + c0, this.c0 + c1, r0, r1); }
  plank(col: number, widthTiles: number, y: number) { this.b.plank(this.c0 + col, widthTiles, y); }
  fireflies(c0: number, c1: number, y: number, type: 'firefly' | 'gold' = 'firefly') { this.b.fireflies(this.c0 + c0, this.c0 + c1, y, type); }
  arc(c0: number, c1: number, yBase: number, height: number) { this.b.arc(this.c0 + c0, this.c0 + c1, yBase, height); }
  add(type: EntityType, col: number, y: number, extra: Partial<EntityDef> = {}) { return this.b.add(type, this.x(col), y, extra); }

  /** Plafond des colonnes c0 à c1 (lignes 0 à 3 : bas à 192 u). */
  ceiling(c0: number, c1: number) { this.block(c0, c1, 0, 3); }
  /** Ennemi au sol, qui va de la colonne `c0` à la colonne `c1`. */
  foe(type: EntityType, col: number, c0: number, c1: number, y = this.G) { return this.add(type, col, y, { minX: this.x(c0), maxX: this.x(c1) }); }
  /** Stalactite qui se détache, sous un plafond de quatre lignes. */
  drop(col: number, frame = 0) { return this.add('spikes', col, this.top(4), { down: true, fall: true, frame, scale: 1.4 }); }
  /** Cristal-pilon sous un plafond de quatre lignes ; course jusqu'au sol. */
  crusher(col: number, period: number, phase = 0) { return this.add('crusher', col, this.top(4), { h: this.G - this.top(4) - 126, period, phase }); }
  prism(col: number, y = this.G, period?: number) { return this.add('prism', col, y, period ? { period } : {}); }
  relay(col: number, y: number, prism: EntityDef) { return this.add('relay', col, y, { target: prism.id }); }
  /** Pont de cristal des colonnes c0 à c1 (incluses), tenu par un prisme. */
  bridge(c0: number, c1: number, prism: EntityDef, y = this.G) {
    return this.add('bridge', (c0 + c1 + 1) / 2, y, { w: (c1 - c0 + 1) * TILE, target: prism.id, kind: 1 });
  }
  checkpoint(col: number, y = this.G) { return this.add('checkpoint', col, y); }
  /** Fragment : son numéro (0 à 2) suit l'ordre de pose dans le niveau. */
  fragment(col: number, y: number) { return this.add('fragment', col, y, { index: this.shared.frags++ }); }
  chest(col: number, y: number, plain = false) {
    return plain ? this.add('chest', col, y, { reward: 'fireflies' }) : this.add('chest', col, y, { reward: 'fragment', index: this.shared.frags++ });
  }

  // ── Parcours du robot : ce que fait un joueur, dans l'ordre ──
  private step(st: PlanStep) { this.b.plan.push(this.optional ? { ...st, opt: true } : st); }
  /** Détour facultatif (un fragment) : le robot pressé le saute. Il se finit sur le chemin principal. */
  opt(steps: () => void) { this.optional = true; steps(); this.optional = false; }
  /** Marcher jusqu'à la colonne. */
  go(col: number) { this.step({ do: 'go', x: this.x(col) }); }
  /** Marcher jusqu'à la colonne et s'y arrêter. */
  stop(col: number) { this.step({ do: 'stop', x: this.x(col) }); }
  /** Sauter de la colonne `col` et retomber à la colonne `to` ; `glide` : en planant ; `for` : attendre d'abord. */
  jump(col: number, to: number, o: JumpOpts = {}) { this.step({ do: 'jump', x: this.x(col), to: this.x(to), ...o, ...(o.via != null ? { via: this.x(o.via) } : {}) }); }
  /** S'arrêter à la colonne, au bord d'un bassin à marée, jusqu'à ce que la marée basse laisse le temps de le traverser. */
  tideWait(col: number) { this.step({ do: 'stop', x: this.x(col), for: 'tide' }); }
  /** Lanterne à la colonne (le robot attend qu'elle soit rechargée). */
  pulse(col: number) { this.step({ do: 'pulse', x: this.x(col) }); }
  /** Coffre à la colonne : s'arrêter devant et l'ouvrir. */
  open(col: number) { this.step({ do: 'open', x: this.x(col) }); }
  /** Endormir la limace qui vit près de la colonne `col`, sauter sur son dos et viser la colonne `to`. */
  bounce(col: number, to: number) { this.step({ do: 'bounce', x: this.x(col), to: this.x(to) }); }
  /** Courant ascendant : sauter dedans à la colonne `col`, monter en planant jusqu'à la hauteur `y`, sortir vers `to`. */
  rise(col: number, wind: number, y: number, to: number) { this.step({ do: 'rise', x: this.x(col), y, to: this.x(to), t: this.x(wind) }); }
  /** Le même tronçon, `cols` colonnes plus loin (cadres des variantes, `framed`). */
  sub(cols: number) { return new Section(this.b, this.c0 + cols, this.shared); }
}

/** Sol d'un monde : terre pleine (forêt, grottes), planchers (village), îlots (îles-nuages). Surface en haut de `row`. */
export type Floor = (s: Section, c0: number, c1: number, row?: number) => void;

/**
 * Bouts de terrain des cadres (0.69.0), posés avant ou après le cœur d'un tronçon. Tous entrent et sortent au sol de la
 * ligne 10. `saut` : une trouée de deux tuiles ; `marches` : deux marches d'une tuile qu'on monte d'un saut chacune, puis
 * qu'on redescend en marchant ; `gue` : deux trouées et une pierre au milieu (de l'eau dessous en forêt et dans les grottes).
 */
type Bit = 'saut' | 'marches' | 'gue';
const BITS: Record<Bit, { w: number; draw(s: Section, floor: Floor, wet: boolean): void }> = {
  saut: {
    w: 7,
    draw(s, floor) {
      floor(s, 0, 2);
      floor(s, 5, 6);
      s.arc(2, 5, s.G - 60, 40);
      s.jump(2.5, 5.6);
      s.go(6.5);
    },
  },
  marches: {
    w: 12,
    draw(s, floor) {
      floor(s, 0, 1);
      floor(s, 2, 5, 9);
      floor(s, 6, 8, 8);
      floor(s, 9, 10, 9);
      floor(s, 11, 11);
      s.fireflies(3, 4, s.top(9) - 30);
      s.fireflies(6, 8, s.top(8) - 30, 'gold');
      s.jump(1.2, 3);
      s.jump(5.2, 7);
      s.go(11.5);
    },
  },
  gue: {
    w: 9,
    draw(s, floor, wet) {
      floor(s, 0, 1);
      floor(s, 4, 5);
      floor(s, 8, 8);
      if (wet) { s.water(2, 3); s.water(6, 7); }
      s.arc(1, 4, s.G - 60, 40);
      s.arc(5, 8, s.G - 60, 40);
      s.jump(1.5, 4.6);
      s.jump(5.5, 8.6);
      s.go(8.9);
    },
  },
};
/** Cadres : rien, puis un bout de terrain avant ou après le cœur du tronçon. */
const FRAMES: [Bit | null, Bit | null][] = [
  [null, null], ['saut', null], [null, 'marches'], ['gue', null], [null, 'saut'], ['marches', null], [null, 'gue'],
];

/**
 * Tronçon encadré (0.69.0) : ses variantes propres (`variants`), chacune seule ou précédée ou suivie d'un bout de terrain
 * (`FRAMES`). `v` = variante propre + nombre de variantes propres × cadre ; `v` 0 reste le tronçon d'origine. Le cœur
 * garde son parcours, décalé : le robot joue le bout de terrain, puis le cœur, puis l'autre bout.
 */
export function framed(ch: Chunk, floor: Floor, wet = false): Chunk {
  const own = ch.variants ?? 1;
  const split = (o: Opts) => {
    const v = o.v ?? 0;
    return { core: { ...o, v: v % own }, frame: FRAMES[Math.floor(v / own) % FRAMES.length] };
  };
  const bw = (b: Bit | null) => (b ? BITS[b].w : 0);
  return {
    ...ch,
    variants: own * FRAMES.length,
    width(o) { const { core, frame } = split(o); return bw(frame[0]) + ch.width(core) + bw(frame[1]); },
    build(s, o) {
      const { core, frame: [lead, tail] } = split(o);
      if (lead) BITS[lead].draw(s, floor, wet);
      ch.build(s.sub(bw(lead)), core);
      if (tail) BITS[tail].draw(s.sub(bw(lead) + ch.width(core)), floor, wet);
    },
  };
}

/**
 * Signature d'une épreuve (0.69.0) : le tronçon et ce qui change son parcours (variante, nombre de motifs, version dure,
 * ennemi ajouté, gardien). Le fragment, le coffre à lucioles et l'objet à pouvoir n'y entrent pas : ils ne changent pas
 * le chemin. Deux épreuves de même signature sont le même parcours.
 */
export function signature(ch: Chunk, o: Opts = {}): string {
  let sig = ch.id;
  if (o.v) sig += `/v${o.v}`;
  if ((o.n ?? 1) !== 1) sig += `/n${o.n}`;
  if (o.hard) sig += '/dur';
  if (o.foe) sig += `/${o.foe}`;
  if (o.warden) sig += `/${o.warden}`;
  return sig;
}

/** Empreinte FNV-1a d'un texte : un nombre stable, pour les tirages reproductibles. */
function fnv(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

/**
 * Variantes d'un niveau (0.69.0) : chaque épreuve sans `v` écrit reçoit une variante de son tronçon tirée d'après
 * l'identifiant du niveau, parmi celles que le niveau n'a pas encore posées. Deux niveaux qui posent le même tronçon en
 * ont ainsi, le plus souvent, deux agencements différents, et un niveau n'en pose jamais deux fois le même (si toutes
 * sont prises, la dernière revient, et le contrôle des niveaux le signale). `used` : signatures déjà posées.
 */
export function resolve(levelId: string, parts: [Chunk, Opts?][], used = new Set<string>()): [Chunk, Opts][] {
  return parts.map(([ch, o0]) => {
    const o: Opts = { ...(o0 ?? {}) };
    if (ch.fiche.calm) return [ch, o];
    // Un objet à pouvoir est posé à sa place dans l'agencement d'origine du tronçon.
    if (o.power != null && o.v == null) o.v = 0;
    const count = ch.variants ?? 1;
    if (o.v == null && count > 1) {
      const order = [...Array(count).keys()].sort((a, b) => fnv(`${levelId}/${ch.id}/${a}`) - fnv(`${levelId}/${ch.id}/${b}`));
      o.v = order.find(v => !used.has(signature(ch, { ...o, v }))) ?? order[order.length - 1];
    }
    used.add(signature(ch, o));
    return [ch, o];
  });
}

/** Largeur de la clairière d'un gardien de passage. */
export const CLEARING_W = 24;

/**
 * Clairière d'un gardien de passage (`scenes/Warden.ts`) : une balise à l'entrée, quinze cases où il attaque, le voile qui
 * la ferme (quatre cases `DOOR` au-dessus du sol, plus haut que le saut du panda), des lucioles dorées derrière.
 * `floor` pose le sol du monde (terre, ou planchers du village). Le robot traverse : il esquive, puis calme le gardien.
 */
export function clearing(s: Section, species: WardenSpecies, floor: (c0: number, c1: number) => void) {
  floor(0, CLEARING_W - 1);
  s.checkpoint(2.5);
  s.add('warden', species === 'mg09' ? 15 : 14, s.G, { species, minX: s.x(5), maxX: s.x(20) });
  s.block(20, 20, 6, 9, DOOR);
  s.fireflies(21, 23, s.G - 30, 'gold');
  s.go(CLEARING_W - 1);
}

/** Largeur totale et pose bout à bout : un niveau de 14 lignes, sol à la ligne 10, dans le décor `theme` (grottes par défaut). */
export function assemble(
  id: string, name: string, seed: number, parts: [Chunk, Opts?][], mood?: LevelData['mood'], theme: LevelData['theme'] = 'caves',
): LevelData {
  const placed = resolve(id, parts);
  const cols = placed.reduce((n, [ch, o]) => n + ch.width(o), 0);
  const b = new LevelBuilder(id, name, cols, 14);
  b.theme = theme;
  b.mood = mood;
  const shared: Shared = { frags: 0 };
  const route: NonNullable<LevelData['route']> = [];
  let c = 0;
  for (const [ch, o] of placed) {
    if (!ch.fiche.calm) route.push({ x: c * TILE, sig: signature(ch, o) });
    ch.build(new Section(b, c, shared), o);
    c += ch.width(o);
  }
  if (shared.frags !== 3) throw new Error(`${id} : ${shared.frags} fragments posés, il en faut 3`);
  b.dress(seed);
  return { ...b.build(), route };
}

/**
 * Allonge un niveau fait main (chapitre 1) : chaque passage `[colonne, tronçons]` est posé à cette colonne du niveau
 * d'origine, dont la suite glisse d'autant vers la droite, intacte. Un passage se pose sur un sol plat de la ligne 10,
 * entre deux colonnes où rien ne déborde de l'une à l'autre (plateforme, eau, patrouille, trajet d'une plateforme mobile,
 * zone sombre) ; il n'a ni entrée, ni portail, ni fragment : ceux du niveau restent les siens. Son décor est tiré à part
 * (`seed`), ses objets reçoivent des identifiants neufs. Le parcours du robot ne couvre que les passages (`segments`).
 */
/**
 * Coupure d'un passage : un fragment perché (plus de `PERCH` u au-dessus du sol du raccord) à moins de `CUT_REACH` colonnes
 * ne doit pas avoir, de l'autre côté, un plancher d'où l'on plonge vers lui (plus haut que `PERCH_FROM` u sous lui).
 */
const CUT_REACH = 12, PERCH = 100, PERCH_FROM = 60;
/**
 * Coupure entre deux appuis (0.93.3, mode Difficile seulement : `lengthen(…, strict)` depuis `level/hard.ts`) : pas de
 * coupure entre deux appuis à moins de `LINK` colonnes l'un de l'autre, un de chaque côté. Un appui : une plateforme, un
 * objet posé en l'air, de quoi monter (îlot mobile, plateforme fragile ou lumineuse, fleur-tremplin, liane…), ou un sol
 * plus haut que le raccord (deux sols seuls ne comptent pas : le passage les relie). Sinon le passage écarte ce qui se
 * franchit d'un saut à l'autre : en Difficile, W01-01 perdait la marche du milieu de l'escalier du fragment 1, partie
 * 55 colonnes plus loin, seule au-dessus du sol et trop haute pour un saut. Les coupures du mode Normal, écrites à la main
 * en 0.58.0 et jouées depuis, ne changent pas.
 */
const LINK = 6;
/** Ce qui sert d'appui pour monter, quelle que soit sa hauteur. */
const AIDS = new Set<EntityType>(['mover', 'fragile', 'lumi', 'flower', 'vine', 'bridge', 'tilt', 'socle', 'crate']);
/** Ce qui n'est jamais un appui (décor, lucioles, panneaux, repères, eau et courants, vérifiés à part). */
const NOT_AIDS = new Set<EntityType>(['decor', 'animal', 'firefly', 'gold', 'hint', 'sign', 'checkpoint', 'exit', 'water', 'wind', 'current']);

/** Raison pour laquelle la coupure en `X` (raccord à la ligne `row`) sépare deux appuis proches, ou null. */
export function splitsAids(lv: LevelData, X: number, row: number): string | null {
  type Aid = { lo: number; hi: number; what: string; ground?: boolean };
  const aids: Aid[] = [];
  for (const p of lv.platforms) aids.push({ lo: p.x, hi: p.x + p.w, what: `une plateforme (colonne ${Math.floor(p.x / TILE)})` });
  for (const e of lv.entities) {
    if (NOT_AIDS.has(e.type) || (!AIDS.has(e.type) && e.y >= row * TILE - TILE / 2)) continue;
    const lo = Math.min(e.x, e.minX ?? e.x, e.type === 'mover' ? e.x + Math.min(0, e.dx ?? 0) : e.x);
    const hi = Math.max(e.x, e.maxX ?? e.x, e.type === 'mover' ? e.x + Math.max(0, e.dx ?? 0) : e.x) + (e.w ?? 0);
    aids.push({ lo, hi, what: e.id });
  }
  const col = Math.round(X / TILE);
  for (let c = Math.max(0, col - LINK); c < Math.min(lv.cols, col + LINK); c++) {
    for (let r = 1; r < row; r++) {
      if (lv.grid[r * lv.cols + c] === SOLID && lv.grid[(r - 1) * lv.cols + c] === EMPTY) { aids.push({ lo: c * TILE, hi: (c + 1) * TILE, what: `le sol de la colonne ${c}`, ground: true }); break; }
    }
  }
  const left = aids.filter(a => a.hi <= X), right = aids.filter(a => a.lo >= X);
  for (const l of left) for (const r of right) {
    if (r.lo - l.hi < LINK * TILE && !(l.ground && r.ground)) return `${l.what} et ${r.what}, de part et d'autre, s'atteignent l'un de l'autre`;
  }
  return null;
}

export function lengthen(lv: LevelData, inserts: [number, [Chunk, Opts?][]][], seed: number, strict = false): LevelData {
  // De droite à gauche : les colonnes d'origine des passages suivants restent justes.
  // Les variantes se tirent de gauche à droite, sur tout le niveau : aucune ne revient d'un passage à l'autre.
  const used = new Set<string>();
  const placed = [...inserts].sort((a, b) => a[0] - b[0]).map(([col, parts]) => [col, resolve(lv.id, parts, used)] as [number, [Chunk, Opts][]]);
  const sorted = placed.sort((a, b) => b[0] - a[0]);
  let out: LevelData = { ...lv, route: lv.route ?? [{ x: 0, sig: `#${lv.id}` }] };
  sorted.forEach(([col, parts], k) => { out = splice(out, col, parts, seed + 7 * k, strict); });
  return out;
}

function splice(lv: LevelData, col: number, parts: [Chunk, Opts][], seed: number, strict: boolean): LevelData {
  const W = parts.reduce((n, [ch, o]) => n + ch.width(o), 0);
  const X = col * TILE, DX = W * TILE;
  const fail = (why: string) => { throw new Error(`${lv.id} : passage à la colonne ${col} impossible, ${why}`); };
  // 1. Le raccord : un sol plat (ligne 8 à 11), rien au-dessus sur six lignes, des deux côtés de la coupure. Le passage,
  // dessiné au sol de la ligne 10, est posé à cette hauteur.
  const at = (c: number, r: number) => lv.grid[r * lv.cols + c];
  let row = -1;
  for (let r = 8; r <= 11; r++) if (at(col, r) === SOLID && at(col, r - 1) === EMPTY) { row = r; break; }
  if (row < 0) fail('pas de sol entre les lignes 8 et 11');
  for (const c of [col - 2, col - 1, col, col + 1]) {
    if (at(c, row) !== SOLID) fail(`pas de sol à la ligne ${row} en colonne ${c}`);
    for (let r = row - 6; r < row; r++) if (at(c, r) !== EMPTY) fail(`colonne ${c} encombrée à la ligne ${r}`);
  }
  for (const p of lv.platforms) if (p.x < X && p.x + p.w > X) fail('une plateforme passe par-dessus');
  // Un saut (ou toute étape du parcours) qui part avant la coupure et retombe après : le passage s'ouvrirait sous lui, et ce
  // qu'il franchit (des pointes posées pile sur la coupure) glisserait loin de lui (W02-12 en mode Difficile, 0.88.0).
  // Dans les deux sens : un détour facultatif peut repartir en arrière par les hauteurs (W04-01 : une montée vers un
  // coffre), et ses étapes suivantes restent sur ce chemin d'en haut jusqu'au retour : elles comptent aussi.
  let prev: { end: number; opt: boolean } | null = null;
  for (const st of lv.plan ?? []) {
    // La pièce secrète est ailleurs (après le portail) : ses étapes ne passent pas sur le parcours.
    if (st.room) { prev = null; continue; }
    const xs = [st.x, st.to ?? st.x, st.t ?? st.x, st.via ?? st.x];
    if (st.opt && prev?.opt) xs.push(prev.end);
    const lo = Math.min(...xs), hi = Math.max(...xs);
    if (lo < X && hi >= X) fail(`l'étape ${st.do} de ${Math.round(lo)} à ${Math.round(hi)} passe par la coupure`);
    prev = { end: st.to ?? st.x, opt: !!st.opt };
  }
  for (const s of lv.shades) if (s.x < X && s.x + s.w > X) fail('une zone sombre passe par-dessus');
  const split = strict ? splitsAids(lv, X, row) : null;
  if (split) fail(split);
  // Un levier, un relais (ou la roue qui tourne avec) et ce qu'ils commandent restent du même côté : séparés, le levier
  // restait au début du niveau et sa plateforme 75 cases plus loin (W03-02 et W03-09, de la 0.58.0 à la 0.67.0).
  for (const e of lv.entities) {
    const t = e.target ? lv.entities.find(o => o.id === e.target) : undefined;
    if (t && (e.x < X) !== (t.x < X)) fail(`${e.id} et ${t.id}, qu'il commande, seraient séparés`);
  }
  for (const e of lv.entities) {
    if (e.type === 'decor' || e.type === 'animal') continue;
    const lo = Math.min(e.x, e.minX ?? e.x, e.type === 'mover' ? e.x + Math.min(0, e.dx ?? 0) : e.x);
    let hi = Math.max(e.x, e.maxX ?? e.x, e.type === 'mover' ? e.x + Math.max(0, e.dx ?? 0) : e.x);
    if (e.type === 'water') hi = e.x + (e.w ?? 0);
    if (lo < X && hi >= X) fail(`${e.id} passe d'un côté à l'autre`);
    // Un fragment (ou un objet à pouvoir) perché près de la coupure peut s'atteindre d'un plané parti de l'autre côté : le
    // passage l'en éloignerait de toute sa largeur, hors d'atteinte (W03-04, fragment 3, de la 0.58.0 à la 0.66.4).
    if ((e.type === 'fragment' || e.type === 'power') && Math.abs(e.x - X) < CUT_REACH * TILE && e.y < row * TILE - PERCH) {
      const other = (x: number) => (e.x < X ? x >= X : x < X) && Math.abs(x - e.x) < CUT_REACH * TILE;
      const above = (y: number) => y < e.y + PERCH_FROM;
      const high = lv.platforms.some(p => (other(p.x) || other(p.x + p.w)) && above(p.y));
      let ground = false;
      for (let c = 0; c < lv.cols && !ground; c++) {
        if (!other((c + 0.5) * TILE)) continue;
        for (let r = 1; r < lv.rows; r++) if (at(c, r) === SOLID && at(c, r - 1) === EMPTY && above(r * TILE)) { ground = true; break; }
      }
      if (high || ground) fail(`${e.id} est perché près de la coupure, sous un plancher de l'autre côté`);
    }
  }

  // 2. Le passage, construit à part avec le décor du niveau, au sol de la ligne 10.
  const b = new LevelBuilder(lv.id, lv.name, W, lv.rows);
  b.theme = lv.theme;
  b.mood = lv.mood;
  const shared: Shared = { frags: 0 };
  const passage: NonNullable<LevelData['route']> = [];
  let c = 0;
  for (const [ch, o] of parts) {
    if (!ch.fiche.calm) passage.push({ x: X + c * TILE, sig: signature(ch, o) });
    ch.build(new Section(b, c, shared), o);
    c += ch.width(o);
  }
  if (shared.frags) fail('un tronçon y pose un fragment');
  if (b.entities.some(e => e.type === 'exit')) fail('un tronçon y pose un portail');
  b.dress(seed);
  // Puis glissé à la hauteur du sol du raccord : `dr` lignes plus bas (plus haut si négatif). Le bas du niveau se
  // remplit comme la dernière ligne du passage (sol plein, vide ou eau jusqu'en bas), le haut comme la première.
  const dr = row - 10, DY = dr * TILE;
  // Plus bas, les dernières lignes du passage sortent du niveau : une salle creusée sous le sol n'y aurait plus de fond.
  if (dr > 0 && b.shades.some(s => s.y + s.h > (lv.rows - dr) * TILE)) fail(`le sol y est ${dr} ligne(s) plus bas : une salle sous le sol sortirait du niveau`);
  // De même pour tout ce qui est sous le sol (W01-08 en Difficile : une cave sans zone sombre, son coffre posé sur un fond
  // qui disparaissait) : les lignes perdues doivent être pareilles à la dernière gardée, et rien n'y est posé.
  if (dr > 0) {
    const keep = lv.rows - 1 - dr;
    for (let r = keep + 1; r < lv.rows; r++) for (let x = 0; x < W; x++) {
      if (b.grid[r * W + x] !== b.grid[keep * W + x]) fail(`le sol y est ${dr} ligne(s) plus bas : le fond du passage sortirait du niveau`);
    }
    // L'eau et les courants montent du bas du niveau : ils sont recalés plus bas (ci-dessous).
    const lost = b.entities.find(e => e.type !== 'water' && e.type !== 'wind' && e.y >= (lv.rows - dr) * TILE);
    if (lost) fail(`le sol y est ${dr} ligne(s) plus bas : ${lost.id} (${lost.type}, y = ${lost.y}) sortirait du niveau`);
  }
  const src = (r: number) => Math.min(lv.rows - 1, Math.max(0, r - dr));

  // 3. La grille : la gauche, le passage, la droite.
  const cols = lv.cols + W;
  const grid = new Uint8Array(cols * lv.rows);
  for (let r = 0; r < lv.rows; r++) {
    grid.set(lv.grid.subarray(r * lv.cols, r * lv.cols + col), r * cols);
    grid.set(b.grid.subarray(src(r) * W, (src(r) + 1) * W), r * cols + col);
    grid.set(lv.grid.subarray(r * lv.cols + col, (r + 1) * lv.cols), r * cols + col + W);
  }

  // 4. Ce qui suit la coupure glisse ; les objets du passage prennent des numéros après ceux du niveau.
  const right = (x: number) => x >= X;
  const sx = (x: number) => (right(x) ? x + DX : x);
  const moved = lv.entities.map(e => (right(e.x) ? { ...e, x: e.x + DX, ...(e.minX != null ? { minX: e.minX + DX } : {}), ...(e.maxX != null ? { maxX: e.maxX + DX } : {}) } : e));
  const last: Record<string, number> = {};
  for (const e of lv.entities) {
    const m = /-(\d+)$/.exec(e.id);
    if (m) last[e.type] = Math.max(last[e.type] ?? 0, Number(m[1]));
  }
  const ids = new Map<string, string>();
  for (const e of b.entities) {
    const n = (last[e.type] = (last[e.type] ?? 0) + 1);
    ids.set(e.id, `${e.type}-${String(n).padStart(3, '0')}`);
  }
  const added = b.entities.map(e => ({
    ...e, id: ids.get(e.id)!, x: e.x + X, y: e.y + DY,
    ...(e.minX != null ? { minX: e.minX + X } : {}), ...(e.maxX != null ? { maxX: e.maxX + X } : {}),
    ...(e.target != null ? { target: ids.get(e.target) ?? e.target } : {}),
    // L'eau et les courants vont jusqu'au bas du niveau.
    ...((e.type === 'water' || e.type === 'wind') && e.h != null ? { h: e.h - (e.type === 'water' ? DY : 0) } : {}),
  }));
  const shift = (st: PlanStep): PlanStep => ({ ...st, x: sx(st.x), ...(st.to != null ? { to: sx(st.to) } : {}), ...(st.t != null ? { t: sx(st.t) } : {}), ...(st.via != null ? { via: sx(st.via) } : {}) });
  const offset = (st: PlanStep): PlanStep => ({
    ...st, x: st.x + X, ...(st.to != null ? { to: st.to + X } : {}), ...(st.t != null ? { t: st.t + X } : {}),
    ...(st.via != null ? { via: st.via + X } : {}), ...(st.y != null ? { y: st.y + DY } : {}),
  });
  const plan = (lv.plan ?? []).map(shift);
  const k = plan.findIndex(st => st.x >= X + DX);
  plan.splice(k < 0 ? plan.length : k, 0, ...b.plan.map(offset));
  const segments = (lv.segments ?? []).map(s => ({ x0: sx(s.x0), x1: sx(s.x1) }));
  segments.push({ x0: X, x1: X + DX });
  segments.sort((a, b2) => a.x0 - b2.x0);

  return {
    ...lv, cols, grid,
    platforms: [...lv.platforms.map(p => ({ ...p, x: sx(p.x) })), ...b.platforms.map(p => ({ ...p, x: p.x + X, y: p.y + DY }))],
    entities: [...moved, ...added],
    spawn: { ...lv.spawn, x: sx(lv.spawn.x) },
    shades: [...lv.shades.map(s => ({ ...s, x: sx(s.x) })), ...b.shades.map(s => ({ ...s, x: s.x + X, y: s.y + DY }))],
    ...(lv.lessons ? { lessons: lv.lessons.map(l => ({ ...l, x0: sx(l.x0), x1: sx(l.x1) })) } : {}),
    plan, segments,
    // Le parcours : ce qui suit la coupure glisse, le passage s'insère, puis la partie faite main reprend.
    route: [...(lv.route ?? []).map(r => ({ ...r, x: sx(r.x) })), ...passage, { x: X + DX, sig: `#${lv.id}` }].sort((a, b2) => a.x - b2.x),
  };
}
