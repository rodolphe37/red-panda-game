// Moteur de la scène de fin (`FinaleScene.tsx`) : une scène 16:9 qui couvre l'écran, une caméra (zoom, cadrage,
// secousse), des personnages animés pris dans les planches du jeu, et des lumières dessinées sur un canevas (lucioles,
// étincelles, lanternes célestes). Tout se place en fractions de la scène : x de 0 (gauche) à 1 (droite), y de 0 (haut)
// à 1 (bas) ; les tailles sont des fractions de la HAUTEUR de la scène.
import sheets from './sheets.json';

export type SheetKey = keyof typeof sheets;
type Sheet = (typeof sheets)[SheetKey];
const BASE = import.meta.env.BASE_URL;
export const sheetUrl = (k: SheetKey) => BASE + sheets[k].file;
export const SHEET_KEYS = Object.keys(sheets) as SheetKey[];
export const sheetFrames = (k: SheetKey) => sheets[k].frames;

/**
 * Hauteur de saut de chaque image (fraction de la hauteur du personnage) pour les planches dont le découpage pose toutes
 * les images au sol : la joie de Nima (PL27) saute en vrai, mesurée sur la planche d'origine (images 5 à 7 en l'air),
 * un peu amplifiée pour se voir de loin. Entre deux images, la hauteur glisse au lieu de sauter.
 */
const FRAME_LIFT: Partial<Record<SheetKey, number[]>> = {
  panda_joy: [0, 0, 0, 0.04, 0.24, 0.36, 0.17, 0, 0, 0, 0, 0],
};

/** Largeur de la scène pour une hauteur de 1. */
export const ASPECT = 16 / 9;

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** Avancement de 0 à 1 entre les instants a et b. */
export const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const out3 = (p: number) => 1 - Math.pow(1 - p, 3);
/** Sortie avec un léger dépassement (apparitions). */
export const outBack = (p: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };

/**
 * Un personnage : une planche horizontale du jeu, affichée par son image en cours. `x`, `y` : ses pieds (y) et le milieu
 * de son dessin (x). `size` : hauteur de son dessin (sans le vide de la case), en fraction de la hauteur de la scène.
 */
export class Actor {
  readonly el: HTMLSpanElement;
  private sheet!: Sheet;
  key!: SheetKey;
  /** Hauteur de la case, en fraction de la hauteur de la scène (gardée d'une planche à l'autre de même case). */
  private cell = 0;
  private ax = 0.5;
  private anim = { start: 0, fps: 8, loop: true, from: 0, to: 0 };
  /** L'animation en cours (planche, départ, réglages) : `keep` ne la relance que si on en demande une autre. */
  private playing = '';
  x = 0; y = 0; flip = false; alpha = 1; sx = 1; sy = 1;
  /** Décollage du sol (sauts), en fraction de la hauteur de la scène. */
  lift = 0;
  /** L'image affichée au dernier rendu. */
  shown = 0;
  /** Image imposée (sinon celle de l'animation en cours). */
  frame: number | null = null;
  private last = '';

  /** `anchor` : point d'appui horizontal dans la case ; 'game' : celui du jeu (`ox`), repris à chaque planche. */
  private game = false;

  constructor(layer: HTMLElement, key: SheetKey, size: number, opts: { anchor?: number | 'game' } = {}) {
    this.el = document.createElement('span');
    this.el.className = 'fin-actor';
    layer.appendChild(this.el);
    const s = sheets[key];
    this.cell = size / (s.bottom - s.top);
    this.game = opts.anchor === 'game';
    this.ax = typeof opts.anchor === 'number' ? opts.anchor : this.game ? s.ox : (s.left + s.right) / 2;
    this.use(key);
    // Toute la planche en boucle dès la création (sinon le personnage resterait figé sur sa première image).
    this.play(key, 0);
  }

  private use(key: SheetKey) {
    if (this.key === key) return;
    const s = sheets[key];
    // Même taille de case que la planche d'avant : même échelle (les planches du panda ont toutes une case de 256 px).
    if (this.sheet && this.sheet.h !== s.h) this.cell *= s.h / this.sheet.h;
    this.key = key;
    this.sheet = s;
    if (this.game) this.ax = s.ox;
    this.last = '';
    const st = this.el.style;
    st.backgroundImage = `url(${sheetUrl(key)})`;
    st.backgroundSize = `${s.cols * 100}% ${s.rows * 100}%`;
    st.height = `${this.cell * 100}cqh`;
    st.width = `${this.cell * (s.w / s.h) * 100}cqh`;
    st.transformOrigin = `${this.ax * 100}% ${s.bottom * 100}%`;
  }

  /** Joue une animation de la planche `key` à partir de l'instant `t` (secondes de la scène). */
  play(key: SheetKey, t: number, o: { fps?: number; loop?: boolean; from?: number; to?: number } = {}) {
    this.use(key);
    const s = sheets[key];
    this.anim = { start: t, fps: o.fps ?? s.fps, loop: o.loop ?? true, from: o.from ?? 0, to: o.to ?? s.frames - 1 };
    this.playing = `${key}|${t}|${this.anim.fps}|${this.anim.loop}|${this.anim.from}|${this.anim.to}`;
    this.frame = null;
  }

  /** L'animation `key` jouée depuis `start`, sans la relancer si c'est déjà elle (appelé à chaque image). */
  keep(key: SheetKey, start: number, o: { fps?: number; loop?: boolean; from?: number; to?: number } = {}) {
    const s = sheets[key];
    const want = `${key}|${start}|${o.fps ?? s.fps}|${o.loop ?? true}|${o.from ?? 0}|${o.to ?? s.frames - 1}`;
    if (want !== this.playing) this.play(key, start, o);
  }

  /** Hauteur du dessin et largeur de la case, en fractions de la scène (pour placer une lumière dans la main). */
  get cellH() { return this.cell; }
  get cellW() { return (this.cell * (this.sheet.w / this.sheet.h)) / ASPECT; }
  get top() { return this.y - (this.sheet.bottom - this.sheet.top) * this.cell - this.lift; }
  /** Un point de la case (fractions de la case) dans la scène. */
  point(cx: number, cy: number) {
    return { x: this.x + (cx - this.ax) * this.cellW * (this.flip ? -1 : 1), y: this.y - (this.sheet.bottom - cy) * this.cell - this.lift };
  }

  render(t: number) {
    const a = this.anim, n = a.to - a.from + 1;
    const k = Math.max(0, Math.floor((t - a.start) * a.fps));
    const f = this.frame ?? a.from + (a.loop ? k % n : Math.min(k, n - 1));
    this.shown = f;
    const s = this.sheet;
    let lift = this.lift;
    const table = FRAME_LIFT[this.key];
    if (table && this.frame === null) {
      const p = (t - a.start) * a.fps - k, nx = a.from + (a.loop ? (k + 1) % n : Math.min(k + 1, n - 1));
      lift += lerp(table[f] ?? 0, table[nx] ?? 0, Math.max(0, Math.min(1, p))) * (s.bottom - s.top) * this.cell;
    }
    const liftPct = (lift / this.cell) * 100;
    const key = `${f}|${this.x.toFixed(4)}|${this.y.toFixed(4)}|${liftPct.toFixed(2)}|${this.flip}|${this.alpha.toFixed(3)}|${this.sx.toFixed(3)}|${this.sy.toFixed(3)}`;
    if (key === this.last) return;
    this.last = key;
    const st = this.el.style;
    const c = f % s.cols, r = Math.floor(f / s.cols);
    st.backgroundPosition = `${s.cols > 1 ? (c / (s.cols - 1)) * 100 : 0}% ${s.rows > 1 ? (r / (s.rows - 1)) * 100 : 0}%`;
    st.left = `${this.x * 100}%`;
    st.top = `${this.y * 100}%`;
    st.opacity = this.alpha >= 0.999 ? '' : this.alpha.toFixed(3);
    st.visibility = this.alpha <= 0.001 ? 'hidden' : '';
    st.transform = `translate(${-this.ax * 100}%, ${-s.bottom * 100 - liftPct}%) scale(${(this.flip ? -1 : 1) * this.sx}, ${this.sy})`;
    st.zIndex = String(Math.round(this.y * 1000));
  }
}

/**
 * Caméra : `z` (zoom, 1 = toute la scène en largeur ou en hauteur), le point de la scène visé (`fx`, `fy`), la secousse.
 * Le cadre ne sort jamais de l'image : le point visé glisse plutôt que de montrer un bord.
 */
export type Cam = { z: number; fx: number; fy: number; shake: number; rot?: number };

export function applyCam(el: HTMLElement, cam: Cam, vw: number, vh: number, t: number) {
  const sw = Math.max(vw, vh * ASPECT), sh = sw / ASPECT;
  // Roulis (degrés) : l'image tourne autour du centre de l'écran ; elle grossit d'autant qu'il faut pour que ses coins
  // ne se voient jamais.
  const rot = cam.rot ?? 0, th = Math.abs(rot) * Math.PI / 180;
  const cover = Math.cos(th) + Math.sin(th) * Math.max(vw / vh, vh / vw);
  const z = Math.max(1, cam.z) * cover;
  let tx = vw / 2 - cam.fx * sw * z, ty = vh / 2 - cam.fy * sh * z;
  tx = Math.min(0, Math.max(vw - sw * z, tx));
  ty = Math.min(0, Math.max(vh - sh * z, ty));
  if (cam.shake > 0) {
    const a = cam.shake * Math.min(vw, vh) * 0.012;
    tx = Math.min(0, Math.max(vw - sw * z, tx + a * Math.sin(t * 53)));
    ty = Math.min(0, Math.max(vh - sh * z, ty + a * Math.cos(t * 61)));
  }
  el.style.width = `${sw}px`;
  el.style.height = `${sh}px`;
  const turn = rot ? `translate(${vw / 2}px, ${vh / 2}px) rotate(${rot.toFixed(3)}deg) translate(${-vw / 2}px, ${-vh / 2}px) ` : '';
  el.style.transform = `${turn}translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${z.toFixed(4)})`;
}

// ── Lumières ──

type Rgb = [number, number, number];
export const GOLD: Rgb = [255, 206, 110];
export const WARM: Rgb = [255, 160, 70];
export const FIREFLY: Rgb = [214, 255, 120];
export const WHITE: Rgb = [255, 248, 226];
export const PINK: Rgb = [255, 150, 190];
export const SKY: Rgb = [150, 220, 255];

/** Une lumière qui vit sa vie : `step` la fait bouger (sinon elle file tout droit), elle s'éteint au bout de `life`. */
export type Spark = {
  x: number; y: number; vx: number; vy: number; age: number; life: number;
  size: number; color: Rgb; glow: number; twinkle: number;
  /** Lanterne céleste : un petit papier lumineux plutôt qu'un point. */
  paper?: boolean;
  /** Famille (lucioles d'ambiance, poussière de soleil…), pour en garder un nombre constant. */
  tag?: string;
  gravity?: number; drag?: number;
  step?: (s: Spark, dt: number, t: number) => void;
};

const glowCache = new Map<string, HTMLCanvasElement>();
function glowSprite(c: Rgb): HTMLCanvasElement {
  const id = c.join(',');
  let cv = glowCache.get(id);
  if (cv) return cv;
  cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,245,1)');
  grad.addColorStop(0.12, `rgba(${c[0]},${c[1]},${c[2]},0.95)`);
  grad.addColorStop(0.4, `rgba(${c[0]},${c[1]},${c[2]},0.28)`);
  grad.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  glowCache.set(id, cv);
  return cv;
}

/** Le canevas des lumières, posé sur toute la scène (il suit la caméra). */
export class Lights {
  readonly cv: HTMLCanvasElement;
  private g: CanvasRenderingContext2D;
  private w = 1; private h = 1;
  sparks: Spark[] = [];
  /** Lumières dessinées une seule image (orbe qui monte, halos) : remises à zéro à chaque image. */
  orbs: { x: number; y: number; size: number; color: Rgb; alpha: number }[] = [];
  /** Un dessin de lumière en plus (traits), tracé après les lumières, en mode additif ; W et H : taille du canevas. */
  overlay: ((g: CanvasRenderingContext2D, W: number, H: number) => void) | null = null;

  constructor(parent: HTMLElement) {
    this.cv = document.createElement('canvas');
    this.cv.className = 'fin-lights';
    parent.appendChild(this.cv);
    this.g = this.cv.getContext('2d')!;
  }

  /** Taille en pixels de la scène (le canevas reste léger : au plus 1,5 pixel par point). */
  resize(sw: number, sh: number) {
    const d = Math.min(1.5, window.devicePixelRatio || 1);
    const w = Math.round(sw * d), h = Math.round(sh * d);
    if (w === this.w && h === this.h) return;
    this.w = this.cv.width = w;
    this.h = this.cv.height = h;
  }

  add(s: Partial<Spark> & { x: number; y: number }): Spark | null {
    if (this.sparks.length > 900) return null;
    const sp: Spark = { vx: 0, vy: 0, age: 0, life: 1, size: 0.02, color: GOLD, glow: 1, twinkle: Math.random() * 6.28, ...s };
    this.sparks.push(sp);
    return sp;
  }

  /** Une gerbe de `n` lumières autour d'un point. */
  burst(x: number, y: number, n: number, o: { colors?: Rgb[]; speed?: number; life?: number; size?: number; gravity?: number } = {}) {
    const colors = o.colors ?? [GOLD, WHITE];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (o.speed ?? 0.25) * (0.35 + Math.random() * 0.65);
      this.add({
        x, y, vx: Math.cos(a) * v / ASPECT, vy: Math.sin(a) * v, life: (o.life ?? 1.1) * (0.6 + Math.random() * 0.6),
        size: (o.size ?? 0.018) * (0.6 + Math.random() * 0.7), color: colors[i % colors.length], gravity: o.gravity ?? 0.12, drag: 1.6,
      });
    }
  }

  clear() { this.sparks = []; }

  count(tag: string) { let n = 0; for (const s of this.sparks) if (s.tag === tag) n++; return n; }

  update(dt: number, t: number) {
    const list = this.sparks;
    for (let i = list.length - 1; i >= 0; i--) {
      const s = list[i];
      s.age += dt;
      if (s.age >= s.life) { list.splice(i, 1); continue; }
      if (s.step) s.step(s, dt, t);
      else {
        if (s.drag) { const k = Math.exp(-s.drag * dt); s.vx *= k; s.vy *= k; }
        if (s.gravity) s.vy += s.gravity * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
      }
    }
  }

  draw(t: number) {
    const g = this.g, W = this.w, H = this.h;
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    for (const s of this.sparks) {
      const fadeIn = Math.min(1, s.age / (s.paper ? 1.5 : 0.25)), fadeOut = Math.min(1, (s.life - s.age) / 0.5);
      const tw = 0.75 + 0.25 * Math.sin(t * 7 + s.twinkle);
      const a = fadeIn * fadeOut * tw * s.glow;
      if (a <= 0.01) continue;
      const r = s.size * H;
      if (s.paper) {
        g.globalAlpha = a * 0.55;
        g.drawImage(glowSprite(WARM), s.x * W - r * 2, s.y * H - r * 2, r * 4, r * 4);
        g.globalAlpha = a;
        g.fillStyle = 'rgb(255,190,110)';
        g.beginPath();
        g.ellipse(s.x * W, s.y * H, r * 0.42, r * 0.58, 0, 0, Math.PI * 2);
        g.fill();
        continue;
      }
      g.globalAlpha = a;
      g.drawImage(glowSprite(s.color), s.x * W - r, s.y * H - r, r * 2, r * 2);
    }
    for (const o of this.orbs) {
      if (o.alpha <= 0.01) continue;
      const r = o.size * H;
      g.globalAlpha = o.alpha;
      g.drawImage(glowSprite(o.color), o.x * W - r, o.y * H - r, r * 2, r * 2);
    }
    this.orbs = [];
    if (this.overlay) { g.globalAlpha = 1; this.overlay(g, W, H); }
    g.globalAlpha = 1;
  }
}

/** Petit aléa reproductible (une même scène d'une fois à l'autre). */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
