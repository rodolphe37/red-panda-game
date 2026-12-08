// Collisions AABB contre la grille, résolues axe par axe (X puis Y), avec sous-pas (guide § 10.4).
import { EMPTY, TILE, type LevelData, type Platform } from './level/types';

export type Body = {
  /** Coin haut-gauche de la hitbox, en unités. */
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  onGround: boolean;
  /** −1 mur à gauche, 1 mur à droite, 0 aucun, pour ce pas. */
  hitWall: number;
  hitCeiling: boolean;
  /** Vrai si le sol sous les pieds est une plateforme traversable. */
  onPlatform: boolean;
  /** La plateforme traversable sous les pieds, pour être emporté quand elle bouge. */
  platform: Platform | null;
};

export type MoveOptions = {
  /** Traverser les plateformes fines (bas + saut). */
  dropThrough?: boolean;
  /** Appelé avant de bloquer sur une tuile ; renvoyer true si la tuile a été retirée. */
  onTile?: (code: number, col: number, row: number, axis: 'x' | 'y') => boolean;
};

const EPS = 0.001;

export class World {
  readonly cols: number;
  readonly rows: number;
  readonly grid: Uint8Array;
  readonly platforms: Platform[];
  readonly width: number;
  readonly height: number;

  constructor(level: LevelData) {
    this.cols = level.cols;
    this.rows = level.rows;
    this.grid = Uint8Array.from(level.grid);
    // Copie : les plateformes mobiles, fragiles et lumineuses s'ajoutent en cours de niveau.
    this.platforms = level.platforms.map(p => ({ ...p }));
    this.width = level.cols * TILE;
    this.height = level.rows * TILE;
  }

  /** Code de la tuile. Les bords gauche et droit du niveau sont des murs ; le haut et le bas sont ouverts. */
  code(col: number, row: number): number {
    if (col < 0 || col >= this.cols) return 1;
    if (row < 0 || row >= this.rows) return EMPTY;
    return this.grid[row * this.cols + col];
  }

  solid(col: number, row: number): boolean { return this.code(col, row) !== EMPTY; }

  setCode(col: number, row: number, code: number) {
    if (col >= 0 && col < this.cols && row >= 0 && row < this.rows) this.grid[row * this.cols + col] = code;
  }

  /** Vrai si le rectangle touche une tuile pleine. */
  rectHitsSolid(x: number, y: number, w: number, h: number): boolean {
    const c0 = Math.floor(x / TILE), c1 = Math.floor((x + w - EPS) / TILE);
    const r0 = Math.floor(y / TILE), r1 = Math.floor((y + h - EPS) / TILE);
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (this.solid(c, r)) return true;
    return false;
  }
}

export function moveBody(world: World, b: Body, dt: number, opts: MoveOptions = {}) {
  b.hitWall = 0;
  b.hitCeiling = false;
  b.onGround = false;
  b.onPlatform = false;
  b.platform = null;
  const dist = Math.max(Math.abs(b.vx), Math.abs(b.vy)) * dt;
  const steps = Math.max(1, Math.ceil(dist / (TILE / 2)));
  const sdt = dt / steps;
  for (let i = 0; i < steps; i++) {
    moveX(world, b, b.vx * sdt, opts);
    moveY(world, b, b.vy * sdt, opts);
  }
}

function blocked(world: World, col: number, row: number, axis: 'x' | 'y', opts: MoveOptions): boolean {
  const code = world.code(col, row);
  if (code === EMPTY) return false;
  if (opts.onTile && opts.onTile(code, col, row, axis)) return world.solid(col, row);
  return true;
}

function moveX(world: World, b: Body, dx: number, opts: MoveOptions) {
  if (!dx) return;
  let nx = b.x + dx;
  const r0 = Math.floor(b.y / TILE), r1 = Math.floor((b.y + b.h - EPS) / TILE);
  if (dx > 0) {
    const col = Math.floor((nx + b.w - EPS) / TILE);
    for (let r = r0; r <= r1; r++) if (blocked(world, col, r, 'x', opts)) { nx = col * TILE - b.w; b.vx = 0; b.hitWall = 1; break; }
  } else {
    const col = Math.floor(nx / TILE);
    for (let r = r0; r <= r1; r++) if (blocked(world, col, r, 'x', opts)) { nx = (col + 1) * TILE; b.vx = 0; b.hitWall = -1; break; }
  }
  b.x = nx;
}

function moveY(world: World, b: Body, dy: number, opts: MoveOptions) {
  if (!dy) return;
  let ny = b.y + dy;
  const c0 = Math.floor(b.x / TILE), c1 = Math.floor((b.x + b.w - EPS) / TILE);
  if (dy > 0) {
    const row = Math.floor((ny + b.h - EPS) / TILE);
    let landed = false;
    for (let c = c0; c <= c1; c++) if (blocked(world, c, row, 'y', opts)) { ny = row * TILE - b.h; landed = true; break; }
    if (!landed && !opts.dropThrough) {
      // Plateforme traversable : seulement en descente, si les pieds étaient au-dessus au pas précédent.
      const prevBottom = b.y + b.h, bottom = ny + b.h;
      for (const p of world.platforms) {
        if (!p.off && prevBottom <= p.y + EPS && bottom >= p.y && b.x + b.w > p.x && b.x < p.x + p.w) {
          ny = p.y - b.h; landed = true; b.onPlatform = true; b.platform = p; break;
        }
      }
    }
    if (landed) { b.vy = 0; b.onGround = true; }
  } else {
    const row = Math.floor(ny / TILE);
    for (let c = c0; c <= c1; c++) if (blocked(world, c, row, 'y', opts)) { ny = (row + 1) * TILE; b.vy = 0; b.hitCeiling = true; break; }
  }
  b.y = ny;
}

export function overlaps(ax: number, ay: number, aw: number, ah: number, bx: number, by: number, bw: number, bh: number) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}
