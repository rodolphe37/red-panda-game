// Tronçons de niveau (guide § 10.11) : des morceaux de parcours dessinés à la main avec le même `LevelBuilder` que les
// niveaux, décalés d'une colonne de départ, puis mis bout à bout. Chaque tronçon porte sa fiche (mondes, mécaniques,
// difficulté, raccords, emplacements) et le parcours du robot de contrôle (`tools/robot/robot.js`), écrit en même
// temps que lui : ce qu'un joueur fait à cet endroit, avec les seules touches du jeu.
import { LevelBuilder } from '../builder';
import { TILE, type EntityDef, type EntityType, type LevelData, type PlanStep } from '../types';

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

/** Réglages d'un tronçon, figés par le tirage : `frag` pose son fragment, `n` répète son motif, `hard` le durcit. */
export type Opts = { frag?: boolean; n?: number; hard?: boolean; foe?: EntityType };

export type Chunk = {
  id: string;
  fiche: Fiche;
  /** Largeur en tuiles (8 à 24 pour une épreuve). */
  width(o: Opts): number;
  build(s: Section, o: Opts): void;
};

type Shared = { frags: number };
type JumpOpts = { glide?: boolean; for?: PlanStep['for'] };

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
  chest(col: number, y: number) { return this.add('chest', col, y, { reward: 'fragment', index: this.shared.frags++ }); }

  // ── Parcours du robot : ce que fait un joueur, dans l'ordre ──
  private step(st: PlanStep) { this.b.plan.push(this.optional ? { ...st, opt: true } : st); }
  /** Détour facultatif (un fragment) : le robot pressé le saute. Il se finit sur le chemin principal. */
  opt(steps: () => void) { this.optional = true; steps(); this.optional = false; }
  /** Marcher jusqu'à la colonne. */
  go(col: number) { this.step({ do: 'go', x: this.x(col) }); }
  /** Marcher jusqu'à la colonne et s'y arrêter. */
  stop(col: number) { this.step({ do: 'stop', x: this.x(col) }); }
  /** Sauter de la colonne `col` et retomber à la colonne `to` ; `glide` : en planant ; `for` : attendre d'abord. */
  jump(col: number, to: number, o: JumpOpts = {}) { this.step({ do: 'jump', x: this.x(col), to: this.x(to), ...o }); }
  /** Lanterne à la colonne (le robot attend qu'elle soit rechargée). */
  pulse(col: number) { this.step({ do: 'pulse', x: this.x(col) }); }
  /** Coffre à la colonne : s'arrêter devant et l'ouvrir. */
  open(col: number) { this.step({ do: 'open', x: this.x(col) }); }
  /** Endormir la limace qui vit près de la colonne `col`, sauter sur son dos et viser la colonne `to`. */
  bounce(col: number, to: number) { this.step({ do: 'bounce', x: this.x(col), to: this.x(to) }); }
  /** Courant ascendant : sauter dedans à la colonne `col`, monter en planant jusqu'à la hauteur `y`, sortir vers `to`. */
  rise(col: number, wind: number, y: number, to: number) { this.step({ do: 'rise', x: this.x(col), y, to: this.x(to), t: this.x(wind) }); }
}

/** Largeur totale et pose bout à bout : un niveau de 14 lignes, sol à la ligne 10, dans le décor `theme` (grottes par défaut). */
export function assemble(
  id: string, name: string, seed: number, parts: [Chunk, Opts?][], mood?: LevelData['mood'], theme: LevelData['theme'] = 'caves',
): LevelData {
  const cols = parts.reduce((n, [ch, o]) => n + ch.width(o ?? {}), 0);
  const b = new LevelBuilder(id, name, cols, 14);
  b.theme = theme;
  b.mood = mood;
  const shared: Shared = { frags: 0 };
  let c = 0;
  for (const [ch, o] of parts) {
    ch.build(new Section(b, c, shared), o ?? {});
    c += ch.width(o ?? {});
  }
  if (shared.frags !== 3) throw new Error(`${id} : ${shared.frags} fragments posés, il en faut 3`);
  b.dress(seed);
  return b.build();
}
