// Scène de fin (0.98.0, guide § 12.72) : jouée une fois, quand toute l'aventure est finie (les 200 niveaux et la carte
// bonus) ; on la revoit depuis Réglages → Jeu → Revoir. Trois tableaux dans la forêt des lucioles, là où l'histoire a
// commencé (intro A19) :
//  1. la forêt éteinte : Nima arrive sous la Grande Lanterne, lève sa flamme, une étincelle la rallume, et sa lumière
//     court de lanterne en lanterne jusqu'à rallumer toute la forêt ; les lucioles reviennent ;
//  2. la clairière en fête : les dix gardiens, les mini-gardiens et les créatures des mondes accourent pour fêter Nima,
//     des lanternes s'envolent, des gerbes de lumière éclatent dans le ciel ;
//  3. l'aube : Nima revient à la racine où il avait trouvé sa lanterne ; les lucioles y font leur nid.
// Puis l'écran « L'aventure est accomplie » : le mode au-dessus est proposé (ou, en Difficile, l'invitation à rejouer),
// et le jeu revient à la carte, sur le monde 1.
// Les décors (FIN-01a/b, FIN-02, FIN-03) sont vides : tous les personnages sont ceux du jeu, animés par leurs planches
// (`engine.ts`, tailles mesurées par `scripts/make-finale-sheets.mjs`). Une caméra cadre, suit, zoome et secoue.
import { useEffect, useRef, useState } from 'react';
import { sfx } from '../../game/audio';
import { MODES, mode, setMode, type Mode } from '../../game/difficulty';
import { GUARDIANS, MINI_GUARDIANS } from '../../game/guardians';
import { BONUS_LEVELS, LEVELS } from '../../game/level';
import { markFinaleSeen, markModeUpOffered } from '../../game/save';
import { hud } from '../../game/store';
import { Card } from '../Card';
import { GameTitle } from '../GameTitle';
import {
  Actor, ASPECT, FIREFLY, GOLD, Lights, PINK, SHEET_KEYS, SKY, WARM, WHITE, applyCam, inOut, lerp, out3, rng, seg,
  sheetFrames, sheetUrl, type Cam, type SheetKey, type Spark,
} from './engine';

const BASE = import.meta.env.BASE_URL;
const IMG = {
  dark: `${BASE}assets/shared/finale/foret_eteinte.webp`,
  lit: `${BASE}assets/shared/finale/foret_rallumee.webp`,
  clearing: `${BASE}assets/shared/finale/clairiere.webp`,
  dawn: `${BASE}assets/shared/finale/aube.webp`,
};

// ── Le temps (secondes) ──
const T2 = 30;      // la clairière
const T3 = 58.5;    // l'aube
const END = 81.5;   // l'écran de fin

const CAPTIONS: [number, number, string][] = [
  [0.8, 8.0, 'Au bout de son long voyage, Nima revient au cœur de la forêt des lucioles, là où les lanternes s’étaient éteintes.'],
  [8.6, 13.4, 'Il lève bien haut la petite flamme qu’il a portée à travers les dix contrées…'],
  [13.8, 21.2, '… et la Grande Lanterne se rallume ! Sa lumière court de lanterne en lanterne.'],
  [21.6, 29.0, 'Les lucioles reviennent : toute la forêt brille de nouveau. Nima a réussi !'],
  [30.6, 37.0, 'La nouvelle fait le tour des dix contrées : tous les amis de Nima accourent pour fêter son retour !'],
  [37.4, 45.6, 'Les gardiens qu’il a apaisés viennent le remercier, de Sylvandre à Lumaëlle.'],
  [46.0, 51.6, 'Petits gardiens et créatures de tous les mondes se joignent à la fête.'],
  [52.0, 57.8, 'Des lanternes s’envolent dans le ciel : la forêt entière chante pour son petit héros.'],
  [59.4, 65.8, 'Au lever du jour, Nima retrouve la vieille racine où tout avait commencé.'],
  [66.4, 72.0, 'Alors, de toute la forêt, les lucioles accourent pour y faire leur nid…'],
  [72.6, 81.2, '… puis s’envolent ensemble et dessinent dans le ciel la lanterne de Nima. Grâce à lui, la forêt brillera longtemps.'],
];

// ── Tableau 1 : la forêt des lucioles (images FIN-01a éteinte et FIN-01b rallumée, même cadrage) ──
/** La Grande Lanterne : milieu de son corps, et la zone de l'image rallumée qui la montre (demi-axes). */
const GREAT = { x: 0.515, y: 0.47, rx: 0.115, ry: 0.3, flame: { x: 0.515, y: 0.535 } };
/** Flammes des petites lanternes, mesurées sur la différence des deux images ; rallumées de la plus proche à la plus loin. */
const SMALL = ([[0.181, 0.423], [0.236, 0.361], [0.299, 0.536], [0.378, 0.457], [0.637, 0.545], [0.681, 0.35], [0.725, 0.539], [0.82, 0.413], [0.899, 0.536], [0.943, 0.373]] as const)
  .map(([x, y]) => ({ x, y, d: Math.hypot((x - GREAT.x) * ASPECT, y - GREAT.y) }))
  .sort((a, b) => a.d - b.d)
  .map((l, i) => ({ ...l, dep: 14.4 + i * 0.5, arr: 14.4 + i * 0.5 + 0.8 }));
const N1 = { size: 0.183, feet: 0.828, anchor: 0.47, from: -0.09, walk: [0.6, 8.1] as const, raise: 9.4, victory: 22.0 };
/** La lanterne levée (image 4 de `panda_moon`), dans la case : juste sous la Grande Lanterne. */
/**
 * La flamme de la petite lanterne de Nima, image par image (fractions de la case, mesurées sur les planches PL31 et PL30) :
 * sa lueur suit la lanterne dessinée, qu'elle se balance à la sacoche ou monte au bout de ses bras.
 */
const LAMP: Partial<Record<SheetKey, [number, number][]>> = {
  panda_walk_lantern: [[0.457, 0.833], [0.427, 0.831], [0.458, 0.826], [0.449, 0.79], [0.455, 0.81], [0.464, 0.819], [0.476, 0.813], [0.466, 0.756]],
  panda_lift: [[0.484, 0.754], [0.506, 0.807], [0.704, 0.734], [0.731, 0.606], [0.735, 0.591], [0.751, 0.5], [0.707, 0.266], [0.719, 0.21]],
};
const LANTERN_UP = { cx: 0.719, cy: 0.21 };
// Case de Nima : celle de sa marche (PL31, dessin de 0,168 à 0,922 de la case).
const N1_X = GREAT.flame.x - (LANTERN_UP.cx - N1.anchor) * ((N1.size / (0.922 - 0.168)) / ASPECT);
const ORB = [10.4, 12.8] as const;
const FLASH = 12.8;

// ── Tableau 2 : la clairière en fête (FIN-02) ──
/**
 * Un invité de la fête. Il arrive du bord le plus proche avec sa planche de marche (ou de vol, de nage, de roulade),
 * se réveille heureux (les dernières images de son apaisement), puis vit sa vie : sauts de joie en rythme, et son
 * attente animée du jeu (`idle`) entre deux ; sans attente qui sourit, il garde son visage heureux et respire.
 */
type Guest = {
  key: SheetKey; enter: SheetKey; idle?: SheetKey; name: string;
  x: number; y: number; size: number; at: number; side: -1 | 1;
  /** Arrive en volant et se pose (`land`) ou reste en l'air. */
  fly?: 'land' | 'stay'; from: number;
};
const g = (key: SheetKey, enter: SheetKey, idle: SheetKey | undefined, name: string, x: number, y: number, size: number, side: -1 | 1, fly?: 'land' | 'stay'): Omit<Guest, 'at' | 'from'> =>
  ({ key, enter, idle, name, x, y, size, side, fly });
/** Rangs de la fête : les gardiens au fond (deux rangs), les mini-gardiens devant eux, les créatures au premier rang. */
const ROW = { back: 0.735, front: 0.79, minis: 0.845, creatures: 0.905 };
/**
 * Les dix gardiens, dans l'ordre des mondes. Tailles : celles du jeu (échelle de leur combat comparée à celle du panda),
 * réduites pour la profondeur (× 0,66 au fond, × 0,76 devant). Personne n'est minuscule ; chacun a sa place, sans se
 * cacher derrière un autre : cinq au fond, régulièrement espacés, quatre devant entre eux, Nimbélis dans le ciel.
 */
const GUESTS: Guest[] = [
  g('sylv_appease', 'sylv_walk', undefined, GUARDIANS[1].name, 0.2, ROW.front, 0.2, -1),
  g('prism_appease', 'prism_walk', 'prism_idle', GUARDIANS[2].name, 0.1, ROW.back, 0.244, -1),
  g('brind_appease', 'brind_fly', 'brind_idle', GUARDIANS[3].name, 0.9, ROW.back, 0.23, 1, 'land'),
  g('nimb_appease', 'nimb_fly', 'nimb_idle', GUARDIANS[4].name, 0.25, 0.42, 0.25, -1, 'stay'),
  g('selu_appease', 'selu_walk', undefined, GUARDIANS[5].name, 0.385, ROW.front, 0.22, -1),
  g('duna_appease', 'duna_walk', undefined, GUARDIANS[6].name, 0.3, ROW.back, 0.208, -1),
  g('givre_appease', 'givre_fly', undefined, GUARDIANS[7].name, 0.7, ROW.back, 0.158, 1, 'land'),
  g('coral_appease', 'coral_swim', 'coral_idle', GUARDIANS[8].name, 0.615, ROW.front, 0.19, 1),
  g('bras_appease', 'bras_walk', 'bras_idle', GUARDIANS[9].name, 0.8, ROW.front, 0.13, 1),
  g('luma_appease', 'luma_walk', 'luma_idle', GUARDIANS[10].name, 0.5, ROW.back, 0.19, 1),
].map((x, i) => ({ ...x, at: 3.0 + i * 1.1, from: 3 }));
const MINIS: Guest[] = [
  g('mg01_appease', 'mg01_roll', 'mg01_idle', MINI_GUARDIANS['w01-20'].name, 0.1, ROW.minis, 0.16, -1),
  g('mg28_appease', 'mg28_charge', 'mg28_idle', MINI_GUARDIANS['w10-20'].name, 0.27, ROW.minis, 0.17, -1),
  g('mg10_appease', 'mg10_idle', 'mg10_idle', MINI_GUARDIANS['w04-20'].name, 0.75, 0.4, 0.17, 1, 'stay'),
  g('mg13_appease', 'mg13_jump', undefined, MINI_GUARDIANS['w05-20'].name, 0.73, ROW.minis, 0.17, 1),
  g('mg19_appease', 'mg19_charge', 'mg19_idle', MINI_GUARDIANS['w07-20'].name, 0.9, ROW.minis, 0.17, 1),
].map((x, i) => ({ ...x, at: 12.6 + i * 0.7, from: 2 }));
const GUARDIAN_SPEED = 0.2;
/** Les créatures des mondes, au premier rang de part et d'autre de Nima : elles accourent, puis sautent de joie. */
const CREATURES: { move: SheetKey; idle: SheetKey; x: number }[] = [
  { move: 'fennec_move', idle: 'fennec_idle', x: 0.065 }, { move: 'penguin_move', idle: 'penguin_idle', x: 0.15 },
  { move: 'cub_move', idle: 'cub_idle', x: 0.235 }, { move: 'raccoon_move', idle: 'raccoon_idle', x: 0.32 },
  { move: 'jerboa_hop', idle: 'jerboa_idle', x: 0.4 },
  { move: 'umbrellafrog_hop', idle: 'umbrellafrog_idle', x: 0.6 }, { move: 'mouse_move', idle: 'mouse_idle', x: 0.68 },
  { move: 'teapot_move', idle: 'teapot_idle', x: 0.765 }, { move: 'robot_move', idle: 'robot_idle', x: 0.85 },
  { move: 'frog_hop', idle: 'frog_idle', x: 0.935 },
];
const CREATURE_SIZE = 0.11;
const FLYERS: { key: SheetKey; a: number; b: number; y: number; rtl?: boolean; size: number }[] = [
  { key: 'paperbird_move', a: 8, b: 16, y: 0.3, size: 0.075 },
  { key: 'skyfish_move', a: 13, b: 21, y: 0.2, rtl: true, size: 0.08 },
  { key: 'moth_move', a: 17, b: 24, y: 0.36, size: 0.07 },
  { key: 'paperbird_move', a: 22.5, b: 28.5, y: 0.24, rtl: true, size: 0.075 },
];
/** Nima, le héros de la fête : au premier rang, au milieu, avec de la place autour de lui. */
const N2 = { size: 0.175, feet: 0.9, anchor: 0.47, run: [0.3, 2.9] as const, x: 0.5 };
/** Nima saute de joie : quand tout le monde est arrivé, et sous les gerbes de lumière. */
const N2_JOY = [17.2, 24.2];
/** Où est un invité à l'instant u du tableau 2 (il entre par le bord, au pas des gardiens). */
const guestStart = (gs: Guest) => (gs.side < 0 ? -0.16 : 1.16);
const guestArrive = (gs: Guest) => gs.at + Math.abs(gs.x - guestStart(gs)) / GUARDIAN_SPEED;
const guestX = (gs: Guest, u: number) => lerp(guestStart(gs), gs.x, seg(u, gs.at, guestArrive(gs)));

// ── Tableau 3 : l'aube (FIN-03) ──
// Le creux de la racine (FIN-03 v4, 0.99.4) : le même que celui où Nima trouve sa lanterne dans l'introduction (A19-3),
// à la même échelle par rapport à lui, soit environ 8 % de la hauteur de l'image.
const HOLLOW = { x: 0.764, y: 0.71 };
/**
 * Nima n'a plus sa lanterne (elle est restée dans la Grande Lanterne) : il arrive sur le sentier, s'arrête devant la racine
 * et saute de joie quand les lucioles tourbillonnent autour de lui, quand le creux s'embrase, puis sous la lanterne du ciel.
 */
const N3 = { size: 0.19, feet: 0.8, anchor: 0.47, walk: [0.6, 6.6] as const, x: 0.5 };
const N3_JOY: [number, number][] = [[9.8, 12.8], [14.3, 16.3], [19.6, 99]];
/**
 * Les lucioles (secondes du tableau 3) : à RIVER, elles partent des lanternes et des bords de la forêt en rivières de
 * lumière, tournent autour de Nima et entrent dans le creux de la racine ; à BLOOM, le creux s'embrase ; elles en
 * ressortent en spirale et, à SKY_DONE, dessinent la lanterne de Nima dans le ciel du matin. Une partie reste au nid.
 */
const RIVER = 7.4, BLOOM = 14.0, SKY_DONE = 19.4;
const SKYL = { x: 0.62, y: 0.3, h: 0.5 };
const NEST = 56;
const SOURCES: [number, number][] = [
  [0.2, 0.19], [0.105, 0.23], [0.29, 0.14], [0.385, 0.22], [0.63, 0.22], [0.66, 0.12], [0.775, 0.19],
  [-0.03, 0.45], [-0.03, 0.62], [1.03, 0.42], [1.03, 0.28], [0.45, -0.03], [0.3, -0.03],
];
/**
 * Le trait de la lanterne du ciel (mêmes unités que ses points) : anneau, chapeau, flancs bombés, montants, socle.
 * `a` : son intensité (0 à 1).
 */
function drawSkyLantern(g: CanvasRenderingContext2D, W: number, H: number, a: number, t: number) {
  if (a <= 0.01) return;
  const h = SKYL.h * H, cx = SKYL.x * W, cy = SKYL.y * H;
  const P = (x: number, y: number): [number, number] => [cx + x * h, cy + y * h];
  g.save();
  g.lineCap = 'round'; g.lineJoin = 'round';
  const stroke = (width: number, color: string, blur: number) => {
    g.lineWidth = width * h; g.strokeStyle = color; g.shadowColor = 'rgba(255,190,90,0.95)'; g.shadowBlur = blur * h;
    g.beginPath();
    g.moveTo(...P(0.05, -0.46)); g.arc(cx, cy - 0.46 * h, 0.05 * h, 0, Math.PI * 2);
    g.moveTo(...P(-0.08, -0.4)); g.lineTo(...P(0.08, -0.4)); g.lineTo(...P(0.24, -0.3)); g.lineTo(...P(-0.24, -0.3)); g.closePath();
    for (const sd of [-1, 1]) {
      g.moveTo(...P(sd * 0.2, -0.28));
      for (let i = 1; i <= 24; i++) { const p = i / 24; g.lineTo(...P(sd * (0.2 + 0.05 * Math.sin(p * Math.PI)), lerp(-0.28, 0.28, p))); }
    }
    g.moveTo(...P(-0.07, -0.27)); g.lineTo(...P(-0.07, 0.27)); g.moveTo(...P(0.07, -0.27)); g.lineTo(...P(0.07, 0.27));
    g.moveTo(...P(-0.24, 0.3)); g.lineTo(...P(0.24, 0.3)); g.lineTo(...P(0.14, 0.38)); g.lineTo(...P(-0.14, 0.38)); g.closePath();
    g.stroke();
  };
  g.globalAlpha = a * 0.55; stroke(0.026, 'rgba(255,170,70,0.6)', 0.09);
  g.globalAlpha = a; stroke(0.009, 'rgba(255,236,180,1)', 0.04);
  // La flamme : une goutte dorée qui danse.
  const fl = 1 + 0.06 * Math.sin(t * 7) + 0.04 * Math.sin(t * 11.3);
  const grad = g.createRadialGradient(cx, cy + 0.05 * h, 0, cx, cy + 0.02 * h, 0.13 * h * fl);
  grad.addColorStop(0, 'rgba(255,255,235,1)'); grad.addColorStop(0.35, 'rgba(255,214,120,0.95)'); grad.addColorStop(1, 'rgba(255,150,50,0)');
  g.shadowBlur = 0; g.globalAlpha = a; g.fillStyle = grad;
  g.beginPath();
  g.moveTo(...P(0, -0.1 * fl));
  g.bezierCurveTo(...P(0.075, 0.0), ...P(0.075, 0.1), ...P(0, 0.11));
  g.bezierCurveTo(...P(-0.075, 0.1), ...P(-0.075, 0.0), ...P(0, -0.1 * fl));
  g.fill();
  g.restore();
}

/** Les points de la lanterne du ciel (unités : sa hauteur ; x vers la droite, y vers le bas, origine au milieu). */
function lanternShape() {
  const pts: { x: number; y: number; flame: boolean }[] = [];
  const line = (x0: number, y0: number, x1: number, y1: number, n: number) => {
    for (let i = 0; i < n; i++) { const p = (i + 0.5) / n; pts.push({ x: lerp(x0, x1, p), y: lerp(y0, y1, p), flame: false }); }
  };
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; pts.push({ x: Math.cos(a) * 0.05, y: -0.46 + Math.sin(a) * 0.05, flame: false }); }
  line(-0.08, -0.4, 0.08, -0.4, 7); line(-0.08, -0.4, -0.22, -0.3, 8); line(0.08, -0.4, 0.22, -0.3, 8); line(-0.24, -0.3, 0.24, -0.3, 14);
  for (const side of [-1, 1]) for (let i = 0; i < 30; i++) { const p = (i + 0.5) / 30; pts.push({ x: side * (0.2 + 0.05 * Math.sin(p * Math.PI)), y: lerp(-0.28, 0.28, p), flame: false }); }
  line(-0.07, -0.27, -0.07, 0.27, 14); line(0.07, -0.27, 0.07, 0.27, 14);
  line(-0.24, 0.3, 0.24, 0.3, 14); line(-0.2, 0.31, -0.14, 0.38, 4); line(0.2, 0.31, 0.14, 0.38, 4); line(-0.14, 0.38, 0.14, 0.38, 7);
  for (let i = 0; i < 40; i++) {
    const r = Math.sqrt((i + 0.5) / 40), a = i * 2.39996;
    let x = Math.cos(a) * r * 0.07;
    const y = Math.sin(a) * r * 0.1;
    if (y < 0) x *= 1 + y * 5;
    pts.push({ x, y: y + 0.02, flame: true });
  }
  return pts;
}

/**
 * Cadence d'une marche ou d'une course sans glissade : en jeu, le panda avance de 0,103 fois sa hauteur par image de
 * marche (90 u/s, animation à 12 images/s, 72,8 u de haut) et de 0,216 en courant (220 u/s, 14 images/s). Les créatures
 * avancent de 0,125 fois leur hauteur par image (environ 50 u/s, 10 images/s, 40 u de haut).
 */
const stepFps = (dist: number, secs: number, size: number, perFrame: number) => ((dist / secs) * ASPECT) / (perFrame * size);
const N1_FPS = stepFps(N1_X - N1.from, N1.walk[1] - N1.walk[0], N1.size, 0.103);
const N2_FPS = stepFps(N2.x + 0.1, N2.run[1] - N2.run[0], N2.size, 0.216);
const N3_FPS = stepFps(N3.x + 0.1, N3.walk[1] - N3.walk[0], N3.size, 0.103);
const CREATURE_SPEED = 0.14;

/** Typographie française : espace insécable avant « ! ? : ; » et dans les guillemets (jamais de signe seul à la ligne). */
const nb = (text: string) => text.replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

const mix = (a: Cam, b: Omit<Cam, 'shake'>, p: number): Cam =>
  ({ z: lerp(a.z, b.z, p), fx: lerp(a.fx, b.fx, p), fy: lerp(a.fy, b.fy, p), shake: a.shake, rot: lerp(a.rot ?? 0, b.rot ?? 0, p) });
/** Une impulsion qui monte vite et retombe doucement (coups de zoom). */
const pulse = (t: number, at: number, len = 0.6) => (t < at ? 0 : Math.exp(-((t - at) / len) * 3) * Math.min(1, (t - at) / 0.08));

type Built = { t1: HTMLElement; t2: HTMLElement; t3: HTMLElement; tick: (t: number, dt: number) => void; skip: () => void };

function el(parent: HTMLElement, cls: string, style: Partial<CSSStyleDeclaration> = {}) {
  const e = document.createElement('div');
  e.className = cls;
  Object.assign(e.style, style);
  parent.appendChild(e);
  return e;
}

function maskAt(e: HTMLElement, x: number, y: number, ry: number, rx = ry / ASPECT) {
  const m = `radial-gradient(${(rx * 100).toFixed(2)}% ${(ry * 100).toFixed(2)}% at ${(x * 100).toFixed(2)}% ${(y * 100).toFixed(2)}%, #000 42%, rgba(0,0,0,0) 100%)`;
  e.style.maskImage = m;
  e.style.setProperty('-webkit-mask-image', m);
}

/** Construit les trois tableaux dans la scène et renvoie de quoi les jouer image par image. */
function build(stage: HTMLElement, fx: { back: Lights; front: Lights }, still: boolean): Built {
  const R = rng(7);
  const triggers: { at: number; fn: () => void; done?: boolean }[] = [];
  const on = (at: number, fn: () => void) => triggers.push({ at, fn });

  // Tableau 1.
  const t1 = el(stage, 'fin-tab');
  el(t1, 'fin-bg', { backgroundImage: `url(${IMG.dark})` });
  const litAll = el(t1, 'fin-bg', { backgroundImage: `url(${IMG.lit})`, opacity: '0' });
  const litGreat = el(t1, 'fin-bg', { backgroundImage: `url(${IMG.lit})`, opacity: '0' });
  maskAt(litGreat, GREAT.x, GREAT.y, GREAT.ry, GREAT.rx);
  const litSmall = SMALL.map(l => { const e = el(t1, 'fin-bg', { backgroundImage: `url(${IMG.lit})`, opacity: '0' }); maskAt(e, l.x, l.y - 0.01, 0.095); return e; });
  const rays1 = el(t1, 'fin-rays', { left: `${GREAT.flame.x * 100}%`, top: `${(GREAT.flame.y - 0.02) * 100}%`, opacity: '0' });
  const a1 = el(t1, 'fin-actors');
  const nima1 = new Actor(a1, 'panda_walk_lantern', N1.size, { anchor: N1.anchor });

  // Tableau 2.
  const t2 = el(stage, 'fin-tab');
  el(t2, 'fin-bg', { backgroundImage: `url(${IMG.clearing})` });
  const a2 = el(t2, 'fin-actors');
  const nima2 = new Actor(a2, 'panda_run_free', N2.size, { anchor: N2.anchor });
  const guests = [...GUESTS, ...MINIS].map(gs => {
    const actor = new Actor(a2, gs.key, gs.size, { anchor: 'game' });
    actor.y = gs.y; actor.alpha = 0;
    // Pas des gardiens : environ 0,09 fois leur hauteur par image de marche.
    const fps = Math.min(14, Math.max(6, stepFps(1, 1 / GUARDIAN_SPEED, gs.size, 0.09)));
    return { gs, actor, arr: guestArrive(gs), show: 0, fps, phase: R() * 6.28 };
  });
  // Le moment où l'on voit bien chacun (`show`) : un par un, dans l'ordre des arrivées, à 0,75 s d'écart au moins. Son
  // nom s'y affichait jusqu'en 0.99.3 ; retiré en 0.99.4 (demande du joueur), le rythme des plans de la caméra reste.
  [...guests].sort((a, b) => a.arr - b.arr).reduce((prev, g) => (g.show = Math.max(g.arr + 0.3, prev + 0.75)), -99);
  // Les plans de l'arrivée des gardiens (0.99.4) : la caméra ne suit plus chacun depuis le bord (elle cadrait alors un
  // bord vide, et traversait la clairière toutes les secondes) ; elle attend chaque groupe du côté où il arrive, une
  // seconde avant le premier, et y reste le temps des réveils : quatre plans, gauche, droite, gauche, droite. Elle ne
  // part que 0,8 s après le dernier `show` du plan, sans arriver plus de 0,4 s avant le premier du suivant.
  const SHOTS2 = [['sylv', 'prism'], ['brind'], ['nimb', 'selu', 'duna'], ['givre', 'coral', 'bras']]
    .map(ids => guests.filter(x => ids.some(id => x.gs.key === `${id}_appease`)))
    .reduce<{ fx: number; fy: number; z: number; a: number; b: number; last: number }[]>((shots, who, i) => {
      const fx = who.reduce((m, x) => m + x.gs.x, 0) / who.length;
      const fy = who.reduce((m, x) => m + x.gs.y - x.gs.size * 0.5, 0) / who.length;
      const first = Math.min(...who.map(x => x.arr)), last = Math.max(...who.map(x => x.show));
      const a = Math.min(Math.max(first - 1.0, i ? shots[i - 1].last + 0.8 : 2.9), first - 0.4);
      shots.push({ fx, fy, z: 1.32, a, b: a + 0.9, last });
      return shots;
    }, []);
  /** Puis un plan large sur le milieu : Lumaëlle et les petits gardiens arrivent de partout. */
  const WIDE2 = SHOTS2[SHOTS2.length - 1].last + 0.4;
  const creatures = CREATURES.map((c, i) => {
    const actor = new Actor(a2, c.move, CREATURE_SIZE);
    const left = c.x < 0.5;
    const start = left ? -0.08 : 1.08;
    const at = 4.0 + i * 0.45;
    const arr = at + Math.abs(c.x - start) / CREATURE_SPEED;
    actor.y = ROW.creatures; actor.flip = !left; actor.alpha = 1;
    return { c, actor, start, at, arr, fps: Math.min(18, stepFps(1, 1 / CREATURE_SPEED, CREATURE_SIZE, 0.125)), phase: R() * 6.28 };
  });
  const flyers = FLYERS.map(f => { const actor = new Actor(a2, f.key, f.size); actor.flip = !!f.rtl; actor.alpha = 0; return { f, actor }; });

  // Tableau 3.
  const t3 = el(stage, 'fin-tab');
  el(t3, 'fin-bg', { backgroundImage: `url(${IMG.dawn})` });
  const rays3 = el(t3, 'fin-rays sun', { left: '57%', top: '3%' });
  const a3 = el(t3, 'fin-actors');
  const nima3 = new Actor(a3, 'panda_walk_free', N3.size, { anchor: N3.anchor });

  // ── Lumières ──
  const firefly = (x: number, y: number, life: number, tag = 'amb', drift = 0.018): Partial<Spark> & { x: number; y: number } => ({
    x, y, life, size: 0.011 + R() * 0.009, color: FIREFLY, glow: 0.9, twinkle: R() * 6.28,
    vx: (R() - 0.5) * 0.01, vy: (R() - 0.5) * 0.01,
    step: (s, dt, t) => { s.x += (Math.sin(t * 0.9 + s.twinkle * 3) * drift + s.vx) * dt; s.y += (Math.cos(t * 0.7 + s.twinkle * 2) * drift * 0.8 + s.vy) * dt; },
    tag,
  });
  /** Des lucioles qui viennent d'un point et tournent autour d'un autre avant de s'y fondre (arrivée d'un invité). */
  const swirl = (x: number, y: number, r: number) => {
    for (let i = 0; i < 22; i++) {
      const a0 = R() * 6.28, d0 = r * (1.6 + R()), w = 3 + R() * 2;
      fx.front.add({
        x, y, life: 0.9, size: 0.012 + R() * 0.01, color: i % 3 ? FIREFLY : GOLD,
        step: (s) => { const p = s.age / s.life, d = d0 * (1 - p), a = a0 + p * w; s.x = x + (Math.cos(a) * d) / ASPECT; s.y = y + Math.sin(a) * d * 0.8; },
      });
    }
  };
  const trail = (l: Lights, x: number, y: number, color = GOLD) =>
    l.add({ x, y, vx: (R() - 0.5) * 0.04, vy: (R() - 0.2) * 0.05, life: 0.5 + R() * 0.4, size: 0.008 + R() * 0.008, color, drag: 2 });

  // Sons accordés sur la musique (« A Mushroom », en do majeur : do, ré, mi, sol, la ; mesuré par spectre) : chaque son
  // est transposé d'un nombre entier de demi-tons vers une note de cette gamme, jamais à une hauteur au hasard (fausses
  // notes entendues par le joueur). Notes d'origine : apaisement sol + ré, carillon mi, luciole fa dièse, relais fa ;
  // la lanterne et la victoire sont déjà en do majeur, l'éclair (« secret ») est un souffle sans note.
  const semi = (n: number) => 2 ** (n / 12);
  const PENTA = [0, 2, 4, 7, 9];
  /** Demi-tons depuis le do du degré `n` de la gamme pentatonique de do (0 = do, 2 = mi, 5 = do à l'octave…). */
  const deg = (n: number) => 12 * Math.floor(n / 5) + PENTA[((n % 5) + 5) % 5];
  /** Carillon (mi) monté sur le degré `n`. */
  const lumiAt = (n: number) => semi(deg(n) - 4);
  // Les dix petites lanternes : une montée qui se pose sur le do aigu.
  const RELAY = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5];
  // Apaisement (quinte sol-ré) : seulement sur do, ré, sol et la, dont la quinte reste dans la gamme ; une phrase qui
  // monte puis redescend au fil des arrivées.
  const GREET = [-5, 0, 2, 5, 7, 5, 2, 0];
  const FIREFLY_AT = [semi(-2), semi(1), semi(3)]; // fa dièse → mi, sol, la
  const CHECK = semi(-1); // fa → mi

  // Tableau 1 : moments ponctuels.
  on(N1.raise + 0.1, () => sfx('lantern'));
  on(FLASH, () => {
    sfx('secret');
    fx.front.burst(GREAT.flame.x, GREAT.flame.y, 90, { colors: [GOLD, WHITE, WARM], speed: 0.55, life: 1.4, size: 0.02, gravity: 0.08 });
  });
  SMALL.forEach((l, i) => on(l.arr, () => {
    sfx('lumi', { rate: lumiAt(RELAY[i % RELAY.length]), vol: 0.8 });
    fx.front.burst(l.x, l.y, 26, { colors: [GOLD, WHITE], speed: 0.22, life: 0.9, size: 0.014 });
  }));
  on(20.0, () => sfx('checkpoint', { rate: CHECK }));
  on(19.6, () => { for (let i = 0; i < 70; i++) fx.back.add(firefly(R(), 0.15 + R() * 0.75, 10 + R() * 12)); sfx('firefly', { rate: FIREFLY_AT[1] }); });
  on(N1.victory, () => { sfx('victory'); fx.front.burst(N1_X, N1.feet - 0.12, 40, { colors: [FIREFLY, GOLD], speed: 0.3, life: 1.2 }); });
  on(T2, () => { fx.back.clear(); fx.front.clear(); });

  // Tableau 2.
  // Chaque invité arrivé à sa place : un tourbillon de lucioles, et il se réveille heureux.
  [...guests].sort((a, b) => a.arr - b.arr).forEach(({ gs, arr }, rank) => {
    on(T2 + arr - 0.2, () => swirl(gs.x, gs.y - gs.size * 0.5, gs.size * 0.5));
    on(T2 + arr + 0.3, () => {
      sfx('appease', { rate: semi(GREET[rank % GREET.length]), vol: 0.32 });
      fx.front.burst(gs.x, gs.y - gs.size * 0.6, 24, { colors: [FIREFLY, GOLD, WHITE], speed: 0.28, life: 1 });
    });
  });
  on(T2 + 0.2, () => { for (let i = 0; i < 40; i++) fx.back.add(firefly(R(), 0.1 + R() * 0.6, 8 + R() * 10)); });
  on(T2 + N2_JOY[0], () => { sfx('victory', { vol: 0.6 }); fx.front.burst(N2.x, N2.feet - 0.1, 36, { colors: [GOLD, PINK, FIREFLY], speed: 0.3 }); });
  for (let k = 0; k < 11; k++) {
    const at = T2 + 20.6 + k * 0.62;
    on(at, () => {
      const colors = [[GOLD, WHITE], [FIREFLY, GOLD], [PINK, WHITE], [SKY, WHITE]][k % 4];
      fx.back.burst(0.3 + R() * 0.4, 0.08 + R() * 0.22, 46, { colors, speed: 0.24, life: 1.7, size: 0.014, gravity: 0.05 });
      if (k % 2 === 0) sfx('firefly', { vol: 0.3, rate: FIREFLY_AT[(k / 2) % 3] });
    });
  }
  on(T3, () => { fx.back.clear(); fx.front.clear(); });

  // Tableau 3 : les rivières de lucioles, le nid, la lanterne du ciel. La place de chaque luciole ne dépend que de l'instant
  // (elle se calcule aussi bien en sautant à la fin).
  const shape = lanternShape();
  const swarm: { sp: Spark; start: number; moving: (v: number) => boolean }[] = [];
  const makeSwarm = () => {
    swarm.length = 0;
    const total = shape.length + NEST;
    const nx = N3.x, ny = N3.feet - N3.size * 0.55;
    for (let i = 0; i < total; i++) {
      const src = SOURCES[i % SOURCES.length];
      const sx = src[0] + (R() - 0.5) * 0.05, sy = src[1] + (R() - 0.5) * 0.05;
      const start = RIVER + (i / total) * 1.6 + R() * 0.25;
      const a0 = Math.atan2(sy - ny, (sx - nx) * ASPECT) + (R() - 0.5) * 0.6, orbit = 0.1 + R() * 0.08, turn = (0.8 + R() * 0.7) * Math.PI * 2;
      const ox = nx + (Math.cos(a0) * orbit) / ASPECT, oy = ny + Math.sin(a0) * orbit * 0.75;
      const cx = lerp(sx, ox, 0.5) + (R() - 0.5) * 0.25, cy = Math.min(sy, oy) - 0.08 - R() * 0.12;
      const ex = nx + (Math.cos(a0 + turn) * orbit) / ASPECT, ey = ny + Math.sin(a0 + turn) * orbit * 0.75;
      const hx = HOLLOW.x + (R() - 0.5) * 0.036, hy = HOLLOW.y + (R() - 0.5) * 0.045;
      const T_FLY = 1.8, T_ORBIT = 1.6, T_IN = 1.1, inAt = start + T_FLY + T_ORBIT + T_IN;
      const pt = i < shape.length ? shape[i] : null;
      const rise = pt ? BLOOM + 0.3 + (i / shape.length) * 1.6 : Infinity, T_RISE = 3.2;
      const tx = pt ? SKYL.x + (pt.x * SKYL.h) / ASPECT : 0, ty = pt ? SKYL.y + pt.y * SKYL.h : 0;
      const ph = R() * 6.28, arc = 0.05 + R() * 0.08;
      const sp = fx.front.add({
        x: sx, y: sy, life: 1e6, size: pt?.flame ? 0.022 + R() * 0.008 : 0.017 + R() * 0.009, color: pt ? (pt.flame || i % 3 ? GOLD : FIREFLY) : i % 5 ? FIREFLY : GOLD, glow: 0,
        step: (s, _dt, t) => {
          const v = t - T3;
          const jx = (Math.sin(t * 1.3 + ph) * 0.01) / ASPECT, jy = Math.cos(t * 1.1 + ph * 1.7) * 0.012;
          if (v < start) { s.glow = 0; s.x = sx; s.y = sy; return; }
          s.glow = 0.95;
          if (v < start + T_FLY) {
            const q = inOut((v - start) / T_FLY), u = 1 - q;
            s.x = u * u * sx + 2 * u * q * cx + q * q * ox; s.y = u * u * sy + 2 * u * q * cy + q * q * oy;
          } else if (v < start + T_FLY + T_ORBIT) {
            const a = a0 + turn * ((v - start - T_FLY) / T_ORBIT), r = orbit * (1 + 0.15 * Math.sin(t * 3 + ph));
            s.x = nx + (Math.cos(a) * r) / ASPECT; s.y = ny + Math.sin(a) * r * 0.75;
          } else if (v < inAt) {
            const q = inOut((v - start - T_FLY - T_ORBIT) / T_IN);
            s.x = lerp(ex, hx, q); s.y = lerp(ey, hy, q) - Math.sin(q * Math.PI) * arc;
          } else if (v < rise) {
            s.x = hx + jx; s.y = hy + jy;
          } else if (v < rise + T_RISE) {
            const q = (v - rise) / T_RISE, e = inOut(q), w = (1 - e) * 0.08;
            s.x = lerp(hx, tx, e) + (Math.cos(q * Math.PI * 5 + ph) * w) / ASPECT;
            s.y = lerp(hy, ty, e) + Math.sin(q * Math.PI * 5 + ph) * w * 0.4;
          } else {
            s.x = tx + jx * 0.25; s.y = ty + jy * 0.25;
            s.glow = pt?.flame ? 0.85 + 0.15 * Math.sin(t * 6 + ph) : 0.95;
          }
        },
      });
      if (sp) swarm.push({ sp, start, moving: v => (v >= start && v < inAt) || (v >= rise && v < rise + T_RISE) });
    }
  };
  /** L'onde de lumière qui sort du creux quand il s'embrase. */
  const ring = () => {
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      fx.front.add({
        x: HOLLOW.x, y: HOLLOW.y, life: 1.6, size: 0.012, color: i % 2 ? GOLD : WHITE,
        step: (s) => { const r = out3(s.age / s.life) * 0.42; s.x = HOLLOW.x + (Math.cos(a) * r) / ASPECT; s.y = HOLLOW.y + Math.sin(a) * r * 0.55; s.glow = 1 - s.age / s.life; },
      });
    }
  };
  on(T3, () => { fx.back.clear(); fx.front.clear(); fx.back.overlay = null; makeSwarm(); });
  on(T3 + RIVER, () => sfx('firefly', { rate: FIREFLY_AT[0] }));
  for (let k = 0; k < 8; k++) on(T3 + RIVER + 1.6 + k * 0.55, () => sfx('lumi', { rate: lumiAt(k), vol: 0.4 }));
  on(T3 + N3_JOY[0][0], () => sfx('victory', { vol: 0.5 }));
  on(T3 + BLOOM, () => {
    sfx('secret');
    ring();
    fx.front.burst(HOLLOW.x, HOLLOW.y, 110, { colors: [GOLD, WHITE, FIREFLY], speed: 0.5, life: 1.5, size: 0.016, gravity: -0.05 });
  });
  on(T3 + BLOOM + 0.5, () => sfx('firefly', { rate: FIREFLY_AT[2] }));
  on(T3 + SKY_DONE, () => {
    sfx('checkpoint', { rate: CHECK });
    fx.front.burst(SKYL.x, SKYL.y, 60, { colors: [GOLD, WHITE], speed: 0.32, life: 1.4, size: 0.014, gravity: 0.03 });
  });
  on(T3 + SKY_DONE + 0.3, () => sfx('victory', { vol: 0.6 }));
  on(END, () => sfx('ui_open', { rate: semi(1) })); // fa dièse + do dièse → sol + ré

  /** La lanterne que Nima tient à la main (marche, attente, danse : mesurée sur `panda_walk`) : son halo, et sa flamme. */
  const nimaLight = (n: Actor, alpha: number, size = 0.1) => {
    const at = LAMP[n.key]?.[n.shown] ?? [0.44, 0.79];
    const p = n.point(at[0], at[1]);
    fx.back.orbs.push({ x: p.x, y: p.y - 0.02, size: size * 2, color: WARM, alpha: alpha * 0.7 });
    fx.front.orbs.push({ x: p.x, y: p.y, size: 0.022, color: GOLD, alpha: Math.min(1, alpha * 1.6) });
  };

  /**
   * Nima sans sa lanterne (planches PL27 et PL28) : marche, debout qui respire (première image de la joie), ou saut de
   * joie en boucle depuis `start`.
   */
  const cheer = (n: Actor, t: number, mode: 'walk' | 'stand' | 'jump' | 'wave', start: number, fps = N3_FPS) => {
    n.sy = 1;
    if (mode === 'walk') { n.frame = null; n.keep('panda_walk_free', start, { fps }); return; }
    if (mode === 'jump') { n.frame = null; n.keep('panda_joy', start); return; }
    // Il lève le poing et le rebaisse, en rythme (images 9 à 12 de la joie).
    if (mode === 'wave') { n.frame = null; n.keep('panda_joy', start, { from: 8, to: 11, fps: 5 }); return; }
    n.keep('panda_joy', start);
    n.frame = 0;
    n.sy = 1 + 0.012 * Math.sin(t * 2.4);
  };

  const tick = (t: number, dt: number) => {
    for (const tr of triggers) if (!tr.done && t >= tr.at) { tr.done = true; tr.fn(); }
    t1.style.display = t < T2 ? '' : 'none';
    t2.style.display = t >= T2 && t < T3 ? '' : 'none';
    t3.style.display = t >= T3 ? '' : 'none';
    let cam: Cam = { z: 1, fx: 0.5, fy: 0.5, shake: 0 };

    if (t < T2) {
      // Nima : marche, s'arrête, lève sa lanterne et la garde levée, puis saute de joie et danse.
      const walkP = seg(t, N1.walk[0], N1.walk[1]);
      nima1.x = lerp(N1.from, N1_X, walkP);
      nima1.y = N1.feet;
      // Sa lanterne part avec l'étincelle dans la Grande Lanterne : sous l'éclair, il a les pattes vides et le poing levé.
      nima1.frame = null; nima1.sy = 1;
      if (t < N1.walk[1]) nima1.keep('panda_walk_lantern', 0, { fps: N1_FPS });
      else if (t < N1.raise) { nima1.keep('panda_lift', N1.walk[1]); nima1.frame = 0; nima1.sy = 1 + 0.012 * Math.sin(t * 2.4); }
      else if (t < FLASH) nima1.keep('panda_lift', N1.raise, { fps: 8, loop: false });
      else if (t < FLASH + 1.4) { nima1.keep('panda_joy', FLASH); nima1.frame = 8; }
      else if (t < N1.victory) cheer(nima1, t, 'stand', FLASH + 1.4);
      else {
        const k = Math.floor((t - N1.victory) / 2.25);
        cheer(nima1, t, k % 2 ? 'wave' : 'jump', N1.victory + k * 2.25);
      }
      nima1.render(t);
      const up = nima1.point(LANTERN_UP.cx, LANTERN_UP.cy);
      const lit = seg(t, FLASH - 0.05, FLASH + 0.35);
      // La seule lumière de la forêt éteinte : la lanterne de Nima.
      if (t < N1.raise + 1.0) nimaLight(nima1, 0.75, 0.13);
      else if (t < FLASH) {
        const glow = (0.5 + 0.4 * seg(t, N1.raise + 0.4, ORB[0])) * (1 - 0.6 * seg(t, ORB[0], FLASH));
        fx.back.orbs.push({ x: up.x, y: up.y, size: 0.12, color: WARM, alpha: glow * (1 - 0.5 * lit) });
        fx.front.orbs.push({ x: up.x, y: up.y, size: 0.035, color: GOLD, alpha: glow });
      }
      // L'étincelle monte en spirale autour de la Grande Lanterne, puis plonge dans sa flamme.
      if (t >= ORB[0] && t < FLASH) {
        const p = inOut(seg(t, ORB[0], ORB[1]));
        const climb = Math.min(1, p / 0.72), dive = Math.max(0, (p - 0.72) / 0.28);
        const ox = GREAT.flame.x + Math.sin(p * Math.PI * 4.5) * 0.072 * (1 - dive);
        const oy = dive > 0 ? lerp(0.27, GREAT.flame.y, dive) : lerp(up.y, 0.27, climb);
        fx.front.orbs.push({ x: ox, y: oy, size: 0.05 + 0.02 * Math.sin(t * 20), color: GOLD, alpha: 1 });
        fx.back.orbs.push({ x: ox, y: oy, size: 0.14, color: WARM, alpha: 0.5 });
        for (let k = 0; k < 3; k++) trail(fx.front, ox, oy);
      }
      // La Grande Lanterne, puis chaque petite lanterne, et enfin toute l'image rallumée.
      litGreat.style.opacity = lit.toFixed(3);
      const raysA = t < FLASH ? 0 : Math.min(0.8 * seg(t, FLASH, FLASH + 0.5), 0.8 - 0.5 * seg(t, 16, 21));
      rays1.style.opacity = raysA.toFixed(3);
      rays1.style.transform = `translate(-50%, -50%) rotate(${(t * 7).toFixed(2)}deg)`;
      if (t >= FLASH) fx.back.orbs.push({ x: GREAT.flame.x, y: GREAT.flame.y - 0.03, size: 0.3 + 0.015 * Math.sin(t * 5), color: WARM, alpha: 0.42 * lit });
      SMALL.forEach((l, i) => {
        if (t >= l.dep && t < l.arr) {
          const p = inOut(seg(t, l.dep, l.arr));
          const cx = (GREAT.flame.x + l.x) / 2, cy = Math.min(GREAT.flame.y, l.y) - 0.16;
          const x = (1 - p) * (1 - p) * GREAT.flame.x + 2 * (1 - p) * p * cx + p * p * l.x;
          const y = (1 - p) * (1 - p) * (GREAT.flame.y - 0.05) + 2 * (1 - p) * p * cy + p * p * l.y;
          fx.front.orbs.push({ x, y, size: 0.03, color: GOLD, alpha: 1 });
          trail(fx.front, x, y);
        }
        const on1 = seg(t, l.arr - 0.05, l.arr + 0.35);
        litSmall[i].style.opacity = on1.toFixed(3);
        if (on1 > 0) {
          const pop = 1 - seg(t, l.arr, l.arr + 1);
          fx.back.orbs.push({ x: l.x, y: l.y, size: 0.07 + 0.05 * pop + 0.006 * Math.sin(t * 6 + i), color: WARM, alpha: on1 * (0.35 + 0.5 * pop) });
        }
      });
      litAll.style.opacity = inOut(seg(t, 19.8, 22.0)).toFixed(3);
      if (t > 22 && fx.back.count('amb') < 45) fx.back.add(firefly(R(), 0.15 + R() * 0.75, 10 + R() * 8));

      // Caméra : une grue descend des branches jusqu'à Nima ; un travelling l'accompagne, au rythme de ses pas ; elle lève
      // les yeux vers la Grande Lanterne, plonge en gros plan sur la lanterne qu'il lève, suit l'étincelle qui monte en
      // spirale et plonge avec elle dans la flamme ; l'éclair la secoue et la fait reculer en tournant, un petit coup de
      // zoom à chaque lanterne rallumée, puis elle revient lentement vers Nima qui danse.
      const steps = t < N1.walk[1] ? Math.abs(Math.sin(((t - N1.walk[0]) * N1_FPS * Math.PI) / 4)) : 0;
      cam = { z: 1.2, fx: 0.3, fy: 0.35, shake: 0, rot: -1.5 };
      cam = mix(cam, { z: 1.45, fx: nima1.x + 0.08, fy: 0.64 - 0.006 * steps, rot: 0.5 * Math.sin(t * 0.8) }, inOut(seg(t, 0.3, 3.2)));
      cam = mix(cam, { z: 1.25, fx: 0.5, fy: 0.55, rot: 0 }, inOut(seg(t, 7.4, 9.2)));
      cam = mix(cam, { z: 2.3, fx: up.x, fy: up.y + 0.02, rot: 0.8 }, inOut(seg(t, 9.3, 10.3)));
      if (t >= ORB[0] - 0.2 && t < FLASH + 0.2) {
        const p = inOut(seg(t, ORB[0], ORB[1])), climb = Math.min(1, p / 0.72), dive = Math.max(0, (p - 0.72) / 0.28);
        const oy = dive > 0 ? lerp(0.27, GREAT.flame.y, dive) : lerp(up.y, 0.27, climb);
        cam = mix(cam, { z: 1.9, fx: GREAT.flame.x, fy: oy, rot: -0.6 }, inOut(seg(t, ORB[0] - 0.2, ORB[0] + 0.5)));
      } else if (t >= FLASH + 0.2) cam = { z: 1.9, fx: GREAT.flame.x, fy: GREAT.flame.y, shake: 0, rot: -0.6 };
      cam = mix(cam, { z: 1, fx: 0.5, fy: 0.5, rot: 0 }, inOut(seg(t, FLASH + 0.5, 16.6)));
      cam = mix(cam, { z: 1.07, fx: 0.535, fy: 0.47, rot: 0.6 }, inOut(seg(t, 16.6, 21.5)));
      cam = mix(cam, { z: 1.35, fx: 0.49, fy: 0.63, rot: -0.4 }, inOut(seg(t, 22.0, 29.5)));
      cam.z += 0.14 * pulse(t, FLASH, 0.9);
      for (const l of SMALL) cam.z += 0.03 * pulse(t, l.arr, 0.5);
      cam.z += 0.04 * pulse(t, N1.victory + 0.2, 0.8);
      if (t >= FLASH && !still) cam.shake = Math.max(0, 1 - (t - FLASH) / 0.8);
    } else if (t < T3) {
      const u = t - T2;
      // Nima accourt au milieu de la clairière et danse ; il saute de joie quand tout le monde est là.
      nima2.x = lerp(-0.1, N2.x, seg(u, N2.run[0], N2.run[1]));
      nima2.y = N2.feet;
      const joy = N2_JOY.find(j => u >= j && u < j + 2);
      nima2.frame = null; nima2.sy = 1;
      if (u < N2.run[1]) nima2.keep('panda_run_free', 0, { fps: N2_FPS });
      else if (joy !== undefined) cheer(nima2, t, 'jump', T2 + joy);
      else cheer(nima2, t, 'wave', T2 + N2.run[1]);
      nima2.render(t);

      // Les invités : entrée (marche, vol, nage), réveil heureux, puis sauts de joie et attente animée, en boucle.
      for (const { gs, actor, arr, fps, phase } of guests) {
        const x = guestX(gs, u), moving = u >= gs.at && u < arr;
        actor.alpha = u < gs.at ? 0 : 1;
        actor.x = x;
        actor.sx = 1; actor.sy = 1; actor.lift = 0;
        if (u < arr) {
          // En chemin : il regarde où il va ; un oiseau descend se poser, un nuage vole à sa hauteur.
          actor.flip = gs.side > 0;
          actor.keep(gs.enter, T2 + gs.at, { fps: gs.enter.endsWith('_idle') ? undefined : fps });
          if (gs.fly === 'land') actor.lift = 0.2 * (1 - out3(seg(u, gs.at, arr)));
          if (gs.fly === 'stay') actor.lift = 0.012 * Math.sin(u * 1.7 + phase);
        } else {
          // Arrivé : il se tourne vers Nima, se réveille heureux, puis fait la fête.
          actor.flip = gs.x > N2.x;
          const awake = u - arr, beat = (awake - 1.0 + phase) % 3.4;
          if (awake < 1.0) actor.keep(gs.key, T2 + arr, { loop: false, from: gs.from, fps: 5 });
          else if (beat < 1.3 || !gs.idle) {
            actor.keep(gs.key, T2 + arr, { loop: false, from: gs.from, fps: 5 });
            actor.frame = sheetFrames(gs.key) - 1;
            const hop = beat < 1.3 ? Math.abs(Math.sin((beat / 0.65) * Math.PI)) : 0;
            const breath = 0.018 * Math.sin(u * 2.6 + phase);
            if (gs.fly === 'stay') actor.lift = 0.014 * Math.sin(u * 1.7 + phase) + hop * 0.01;
            else { actor.lift = hop * 0.018; actor.sy = 1 + breath * (1 - hop); actor.sx = 1 - breath * 0.5 * (1 - hop); }
          } else {
            actor.keep(gs.idle, T2 + arr + 1.0);
            if (gs.fly === 'stay') actor.lift = 0.014 * Math.sin(u * 1.7 + phase);
          }
        }
        if (!moving && u < gs.at) actor.x = guestStart(gs);
        actor.render(t);
      }
      // Les créatures accourent du bord le plus proche, puis sautent de joie, regardent autour d'elles, et recommencent.
      for (const { c, actor, start, at, arr, fps, phase } of creatures) {
        actor.x = u < at ? start : lerp(start, c.x, seg(u, at, arr));
        const there = u >= arr;
        actor.sx = 1; actor.sy = 1; actor.lift = 0;
        if (!there) { actor.keep(c.move, T2 + at, c.move.endsWith('_hop') ? {} : { fps }); actor.flip = c.x > 0.5; }
        else {
          const beat = (u - arr + phase) % 2.6;
          const hop = beat < 1.0 ? Math.abs(Math.sin((beat / 0.5) * Math.PI)) : 0;
          actor.keep(c.idle, T2 + arr);
          actor.lift = hop * 0.03;
          const squash = beat < 1.0 ? 0.06 * (1 - hop) : 0;
          actor.sx = 1 + squash; actor.sy = 1 - squash;
          // Elles regardent vers Nima, et de temps en temps de l'autre côté.
          const look = ((u - arr + phase * 2) % 6.5) > 5.4;
          actor.flip = (c.x > 0.5) !== look;
        }
        actor.render(t);
      }
      for (const { f, actor } of flyers) {
        const p = seg(u, f.a, f.b);
        actor.alpha = p > 0 && p < 1 ? 1 : 0;
        actor.x = f.rtl ? lerp(1.1, -0.1, p) : lerp(-0.1, 1.1, p);
        actor.y = f.y + 0.03 * Math.sin(u * 2.2 + f.a);
        actor.keep(f.key, T2 + f.a);
        actor.render(t);
      }
      // Lanternes célestes et lucioles.
      if (u > 5 && R() < dt * 1.3) {
        const x0 = 0.34 + R() * 0.32, sway = R() * 6.28;
        fx.back.add({ x: x0, y: 0.46, life: 9 + R() * 4, size: 0.022 + R() * 0.012, paper: true, color: WARM, twinkle: sway,
          step: (s, d, tt) => { s.y -= (0.045 + 0.01 * Math.sin(sway)) * d; s.x = x0 + 0.012 * Math.sin(tt * 0.8 + sway); } });
      }
      if (fx.back.count('amb') < 35) fx.back.add(firefly(R(), 0.1 + R() * 0.6, 8 + R() * 8));

      // Caméra : une grue descend du ciel plein de lanternes jusqu'à Nima qui accourt ; puis elle attend chaque groupe
      // de gardiens là où il arrive (SHOTS2), passe en plan large pour les petits gardiens, recule pour montrer toute la
      // fête, lève les yeux vers le ciel quand les lanternes s'envolent et que les gerbes éclatent, et redescend.
      cam = { z: 1.35, fx: 0.5, fy: 0.28, shake: 0, rot: -1.2 };
      cam = mix(cam, { z: 1.35, fx: nima2.x + 0.06, fy: 0.74, rot: 0.4 }, inOut(seg(u, 0.2, 2.8)));
      SHOTS2.forEach((sh, i) => { cam = mix(cam, { z: sh.z, fx: sh.fx, fy: sh.fy, rot: i % 2 ? -0.4 : 0.4 }, inOut(seg(u, sh.a, sh.b))); });
      cam = mix(cam, { z: 1.15, fx: 0.5, fy: 0.56, rot: 0 }, inOut(seg(u, WIDE2, WIDE2 + 1.2)));
      cam = mix(cam, { z: 1, fx: 0.5, fy: 0.52, rot: 0 }, inOut(seg(u, 17.6, 20.0)));
      cam = mix(cam, { z: 1.28, fx: 0.5, fy: 0.27, rot: -0.8 }, inOut(seg(u, 20.6, 23.4)));
      cam = mix(cam, { z: 1.02, fx: 0.5, fy: 0.55, rot: 0 }, inOut(seg(u, 24.6, 27.0)));
      cam = mix(cam, { z: 1.1, fx: 0.5, fy: 0.6, rot: 0.5 }, inOut(seg(u, 27.0, 28.5)));
      // Un coup de zoom quand Nima saute de joie (plus à chaque réveil : quinze à-coups en quinze secondes, brouillon).
      for (const j of N2_JOY) cam.z += 0.05 * pulse(u, j + 0.2, 0.8);
    } else {
      const v = t - T3;
      nima3.x = lerp(-0.1, N3.x, seg(v, N3.walk[0], N3.walk[1]));
      nima3.y = N3.feet;
      const jump3 = N3_JOY.find(([a, b]) => v >= a && v < b);
      if (v < N3.walk[1]) cheer(nima3, t, 'walk', T3);
      else if (jump3) cheer(nima3, t, 'jump', T3 + jump3[0]);
      else cheer(nima3, t, 'stand', T3 + N3.walk[1]);
      nima3.render(t);

      // Le soleil se lève : son halo grandit, ses rayons tournent lentement et s'avivent quand le creux s'embrase.
      const bloom = pulse(v, BLOOM, 1.4), sky = pulse(v, SKY_DONE, 1.2);
      fx.back.orbs.push({ x: 0.575, y: 0.07, size: 0.22 + 0.1 * seg(v, 0, 22), color: WARM, alpha: 0.3 + 0.15 * seg(v, 0, 22) });
      rays3.style.opacity = (0.3 + 0.08 * Math.sin(t * 0.7) + 0.35 * bloom + 0.2 * sky).toFixed(3);
      rays3.style.transform = `translate(-50%, -50%) rotate(${(t * 2.5).toFixed(2)}deg) scale(${(1 + 0.15 * bloom).toFixed(3)})`;
      // Le creux de la racine : il s'allume à mesure que les lucioles entrent, s'embrase, puis garde une lueur de nid.
      const fill = seg(v, RIVER + 2.2, BLOOM);
      const hollowA = v < BLOOM ? 0.15 + 0.45 * fill : 0.55 + 0.45 * bloom;
      fx.back.orbs.push({ x: HOLLOW.x, y: HOLLOW.y + 0.005, size: (v < BLOOM ? 0.05 + 0.04 * fill : 0.1 + 0.2 * bloom) + 0.005 * Math.sin(t * 2.3), color: WARM, alpha: v >= RIVER ? hollowA : 0 });
      fx.front.orbs.push({ x: HOLLOW.x, y: HOLLOW.y + 0.008, size: 0.025 + 0.05 * bloom, color: GOLD, alpha: v >= RIVER + 2.2 ? 0.25 + 0.5 * fill * (1 - 0.4 * seg(v, BLOOM, BLOOM + 3)) + 0.5 * bloom : 0 });
      // La lanterne du ciel : son trait de lumière s'allume quand les lucioles s'y posent, un halo doré respire derrière.
      const skyA = seg(v, SKY_DONE - 1.5, SKY_DONE + 0.5);
      const lineA = seg(v, SKY_DONE - 0.6, SKY_DONE + 0.4) * (0.85 + 0.15 * Math.sin(t * 2.2)) + 0.25 * sky;
      fx.back.overlay = lineA > 0 ? (g, W, H) => drawSkyLantern(g, W, H, Math.min(1, lineA), t) : null;
      if (skyA > 0) {
        fx.back.orbs.push({ x: SKYL.x, y: SKYL.y, size: 0.4 + 0.03 * Math.sin(t * 1.6), color: WARM, alpha: skyA * (0.35 + 0.35 * sky) });
        fx.back.orbs.push({ x: SKYL.x, y: SKYL.y + 0.02 * SKYL.h, size: 0.11, color: GOLD, alpha: skyA * (0.6 + 0.1 * Math.sin(t * 5)) });
      }
      // Les rivières laissent derrière elles une traînée de poussière d'or.
      if (!still) for (let k = 0; k < 14; k++) {
        const m = swarm[Math.floor(R() * swarm.length)];
        if (m && m.moving(v)) trail(fx.front, m.sp.x, m.sp.y, R() < 0.5 ? FIREFLY : GOLD);
      }
      // Pollen et pétales dans la lumière du matin.
      if (fx.back.count('dust') < 30) {
        const x0 = 0.3 + R() * 0.6, y0 = 0.05 + R() * 0.6;
        fx.back.add({ x: x0, y: y0, life: 6 + R() * 5, size: 0.005 + R() * 0.006, color: WHITE, glow: 0.6, twinkle: R() * 6.28,
          step: (s, d, tt) => { s.x += (0.006 + 0.004 * Math.sin(tt + s.twinkle)) * d; s.y += 0.004 * d; }, tag: 'dust' });
      }
      if (fx.front.count('petal') < 14) {
        const left = R() < 0.6;
        fx.front.add({ x: left ? R() * 0.35 : 0.75 + R() * 0.25, y: -0.03, life: 12, size: 0.006 + R() * 0.004, color: R() < 0.5 ? PINK : WHITE, glow: 0.55, twinkle: R() * 6.28,
          step: (s, d, tt) => { s.x += (0.012 + 0.03 * Math.sin(tt * 1.4 + s.twinkle)) * d; s.y += (0.035 + 0.01 * Math.cos(tt * 2 + s.twinkle)) * d; }, tag: 'petal' });
      }

      // Caméra : elle descend du soleil levant, accompagne Nima au rythme de ses pas, recule pour montrer les rivières de
      // lumière, plonge au milieu du tourbillon autour de Nima, file vers le creux qui s'embrase (secousse), suit la
      // spirale qui monte dans le ciel, se pose sur la lanterne des lucioles, puis recule sur tout le tableau.
      const steps3 = v < N3.walk[1] ? Math.abs(Math.sin(((v - N3.walk[0]) * N3_FPS * Math.PI) / 4)) : 0;
      cam = { z: 1.5, fx: 0.575, fy: 0.12, shake: 0, rot: 1.0 };
      cam = mix(cam, { z: 1.35, fx: nima3.x + 0.1, fy: 0.62 - 0.006 * steps3, rot: 0.4 * Math.sin(v * 0.7) }, inOut(seg(v, 0.3, 3.6)));
      cam = mix(cam, { z: 1.45, fx: 0.62, fy: 0.6, rot: -0.4 }, inOut(seg(v, 6.4, 8.0)));
      cam = mix(cam, { z: 1.12, fx: 0.55, fy: 0.48, rot: 0.3 }, inOut(seg(v, 8.0, 10.2)));
      cam = mix(cam, { z: 1.6, fx: 0.55, fy: 0.64, rot: -0.7 * Math.sin(v * 0.8) }, inOut(seg(v, 10.2, 12.0)));
      cam = mix(cam, { z: 1.75, fx: 0.72, fy: 0.62, rot: 0.5 }, inOut(seg(v, 12.4, 13.5)));
      cam = mix(cam, { z: 1.35, fx: 0.64, fy: 0.34, rot: -0.5 }, inOut(seg(v, 14.2, 17.0)));
      cam = mix(cam, { z: 1.28, fx: SKYL.x, fy: SKYL.y + 0.02, rot: 0 }, inOut(seg(v, 17.0, 19.0)));
      cam = mix(cam, { z: 1.0, fx: 0.55, fy: 0.5, rot: 0 }, inOut(seg(v, 19.8, 22.6)));
      cam.z += 0.16 * bloom + 0.06 * sky;
      if (!still && v >= BLOOM) cam.shake = Math.max(0, 1 - (v - BLOOM) / 0.9);
    }
    applyCam(stage, cam, stage.parentElement!.clientWidth, stage.parentElement!.clientHeight, t);
  };

  const skip = () => {
    for (const tr of triggers) tr.done = true;
    fx.back.clear();
    fx.front.clear();
    makeSwarm();
  };

  return { t1, t2, t3, tick, skip };
}

/** Les images à avoir avant de commencer : les quatre décors et toutes les planches. */
function preload(): Promise<void> {
  const urls = [...Object.values(IMG), ...SHEET_KEYS.map(sheetUrl)];
  const one = (u: string) => new Promise<void>(res => {
    const im = new Image();
    im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).finally(() => res()); };
    im.onerror = () => res();
    im.src = u;
  });
  return Promise.race([Promise.all(urls.map(one)).then(() => {}), new Promise<void>(res => setTimeout(res, 12000))]);
}

export function FinaleScene() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const keys = useRef(false);
  const [ready, setReady] = useState(false);
  const [cap, setCap] = useState(-1);
  /** L'écran de fin est là ; `focus` : le joueur joue au clavier ou à la manette (son bouton principal est choisi). */
  const [ended, setEnded] = useState<{ focus: boolean } | null>(null);

  useEffect(() => { markFinaleSeen(); }, []);
  useEffect(() => {
    let alive = true;
    void preload().then(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!ready || !stage.current) return;
    const st = stage.current;
    st.replaceChildren();
    // La scène (que la caméra déplace) porte les trois tableaux et, entre leurs décors et leurs personnages, les lumières
    // du fond ; celles du devant passent par-dessus tout.
    const scene = el(st, 'fin-scene');
    const back = new Lights(scene), front = new Lights(scene);
    back.cv.classList.add('back');
    const built = build(scene, { back, front }, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let t = 0, last = performance.now(), raf = 0, capIdx = -1, done = false, paused = false;
    skipRef.current = () => { if (t < END) { t = END; built.skip(); } };
    // En développement : `__fin.at(s)` saute à un instant (les moments passés se jouent d'un coup), `__fin.pause(true)` fige.
    if (import.meta.env.DEV) {
      (window as unknown as { __fin: object }).__fin = { at: (s: number) => { t = s; }, pause: (p: boolean) => { paused = p; }, get t() { return t; } };
    }
    const frame = (now: number) => {
      const dt = paused ? 0 : Math.min(0.1, (now - last) / 1000);
      last = now;
      t += dt;
      built.tick(t, dt);
      back.resize(scene.offsetWidth, scene.offsetHeight);
      front.resize(scene.offsetWidth, scene.offsetHeight);
      back.update(dt, t); front.update(dt, t);
      back.draw(t); front.draw(t);
      // Les fondus : du noir au début, un éclair doré quand la Grande Lanterne se rallume, un éblouissement vers la fête,
      // puis le noir de la nuit qui passe avant l'aube.
      const black = Math.max(1 - seg(t, 0, 1.4), t < T3 ? seg(t, T3 - 0.7, T3) : 1 - seg(t, T3, T3 + 1));
      const white = Math.max(t >= FLASH ? 0.85 * (1 - out3(seg(t, FLASH, FLASH + 1.1))) : 0, t < T2 ? seg(t, T2 - 0.8, T2) : 1 - seg(t, T2, T2 + 1));
      if (fade.current) fade.current.style.opacity = black.toFixed(3);
      if (flash.current) flash.current.style.opacity = white.toFixed(3);
      const c = t < END ? CAPTIONS.findIndex(([a, b]) => t >= a && t < b) : -1;
      if (c !== capIdx) { capIdx = c; setCap(c); }
      if (!done && t >= END) { done = true; setEnded({ focus: keys.current || document.documentElement.classList.contains('gamepad-on') }); }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { keys.current = true; if (e.code === 'Escape') skipRef.current(); };
    const onPointer = () => { keys.current = false; };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onPointer); };
  }, []);

  return (
    <div className="intro fin" ref={root}>
      <div className="fin-stage" ref={stage} />
      <div className="fin-vignette" />
      <div className="fin-flash" ref={flash} />
      <div className="fin-fade" ref={fade} />
      {!ready && <p className="fin-wait" aria-live="polite">Nima rentre à la maison…</p>}
      {ready && !ended && <button className="intro-skip" data-sfx="back" onClick={() => skipRef.current()}>Passer</button>}
      {cap >= 0 && !ended && (
        <div className="fin-cap"><p key={cap} aria-live="polite">{nb(CAPTIONS[cap][2])}</p></div>
      )}
      {ended && <FinaleEnd focus={ended.focus} />}
    </div>
  );
}

/** Fin de la scène : bravo, le mode au-dessus (ou l'invitation à rejouer en Difficile), puis la carte du monde 1. */
function FinaleEnd({ focus }: { focus: boolean }) {
  const [from] = useState<Mode>(() => mode());
  const up: Mode | null = from === 'easy' ? 'normal' : from === 'normal' ? 'hard' : null;
  const name = (m: Mode) => MODES.find(x => x.id === m)!.name;
  // La carte s'ouvre sur le niveau après celui qu'on vient de faire : après le bonus 10, qui n'en a pas, le monde 1 ;
  // revue depuis les réglages, sur le niveau en cours, que le mode change ou non (0.98.1, demandé par le joueur).
  const toMap = () => {
    const { levelId } = hud.get();
    hud.set({ screen: 'map', levelId: levelId === BONUS_LEVELS[BONUS_LEVELS.length - 1].id ? LEVELS[0].id : levelId });
  };
  const choose = (take: boolean) => {
    if (from !== 'hard') markModeUpOffered(from);
    if (take && up) setMode(up);
    toMap();
  };
  return (
    <div className="fin-end">
      <Card title="L’aventure est accomplie">
        <GameTitle as="div" className="fin-title" />
        <p className="set-text">
          {nb('Les 200 niveaux des dix mondes et les dix voyages de la carte bonus : tu as tout terminé ! Merci d’avoir joué avec Nima.')}
        </p>
        {up ? (
          <>
            <p className="set-text">
              {nb(`Envie d’un nouveau défi ? Refais l’aventure en mode ${name(up)}, à partir du monde 1. Tu pourras changer de mode à tout moment : Réglages → Jeu.`)}
            </p>
            <button className="primary" autoFocus={focus} onClick={() => choose(true)}>Passer en mode {name(up)}</button>
            <button onClick={() => choose(false)}>Rester en mode {name(from)}</button>
          </>
        ) : (
          <>
            <p className="set-text">
              {nb('Tu as fini toute l’aventure en mode Difficile : chapeau ! Rejoue chaque monde quand tu veux, pour battre tes temps, décrocher toutes les distinctions, ou simplement pour flâner dans la forêt.')}
            </p>
            <button className="primary" autoFocus={focus} onClick={() => toMap()}>Retour à la carte</button>
          </>
        )}
      </Card>
    </div>
  );
}
