/**
 * Manette de jeu (0.89.0, API Gamepad, disposition standard : Xbox, PlayStation, Switch Pro, la plupart des manettes
 * USB et Bluetooth). Lue à chaque image du navigateur.
 *
 * En jeu (un niveau affiché, sans fenêtre par-dessus), elle tient les mêmes actions que le clavier (`input.ts`) :
 * croix ou stick gauche pour marcher, Haut, Bas ; A (croix sur PlayStation) pour sauter, X (carré) pour la lanterne,
 * B ou Y (rond, triangle) pour ouvrir un coffre ou actionner un levier, Start (Options) pour la pause.
 *
 * Dans les menus (accueil, carte, réglages, fenêtres, pause, fin de niveau), la croix ou le stick déplace la sélection
 * vers le bouton le plus proche dans cette direction (un curseur se règle avec Gauche et Droite), A appuie sur le bouton
 * choisi, B revient en arrière (comme Échap), Start aussi en pause, sinon comme A.
 *
 * Tant que la manette est la dernière chose touchée, `hud.gamepad` est vrai : les consignes nomment ses boutons
 * (`ui/Hud.tsx`) et la sélection des menus est soulignée (classe `gamepad-on` sur la page).
 */
import { input, type Action } from './input';
import { hud } from './store';

/** Boutons de la disposition standard (W3C) : 0 A, 1 B, 2 X, 3 Y, 9 Start, 12 à 15 la croix. */
export const PAD = { a: 0, b: 1, x: 2, y: 3, start: 9, up: 12, down: 13, left: 14, right: 15 } as const;
/** Ce que fait chaque bouton en jeu. */
const PLAY: [number, Action][] = [
  [PAD.a, 'jump'], [PAD.x, 'lantern'], [PAD.b, 'interact'], [PAD.y, 'interact'], [PAD.start, 'pause'],
  [PAD.up, 'up'], [PAD.down, 'down'], [PAD.left, 'left'], [PAD.right, 'right'],
];
/** Stick gauche : au-delà de cette inclinaison, il vaut la croix. */
const DEAD = 0.5;
/** Dans les menus, une direction tenue répète : d'abord après REPEAT0 s, puis toutes les REPEAT s. */
const REPEAT0 = 0.4, REPEAT = 0.15;

type Dir = 'up' | 'down' | 'left' | 'right';
const DIRS: Dir[] = ['up', 'down', 'left', 'right'];

/** Nom du bouton de la manette pour chaque touche écrite dans une consigne (`hud.promptKey`). */
export const PAD_LABEL = { F: 'B', E: 'X', Espace: 'A', '→': '→', '↓': '↓' } as const;

// Réglages de la manette, gardés à part : activée (oui par défaut), guide illustré déjà montré à sa première connexion.
const KEY = 'panda-aventurier.pad.v1';
type PadPrefs = { off?: boolean; guideSeen?: boolean };
function prefs(): PadPrefs {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as PadPrefs; } catch { return {}; }
}
function savePrefs(p: PadPrefs) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* stockage refusé : le réglage vaut jusqu'à la fermeture */ }
  current_ = p;
}
let current_ = prefs();
/** Réglages → Jeu → Manette : jouer à la manette (oui par défaut). */
export const padEnabled = () => !current_.off;
export function setPadEnabled(on: boolean) {
  savePrefs({ ...current_, off: !on });
  if (!on) { input.releasePad(); setPadMode(false); }
}
/** Le guide illustré s'ouvre tout seul à la première manette branchée, une fois. */
export const padGuideSeen = () => !!current_.guideSeen;
export function markPadGuideSeen() { if (!current_.guideSeen) savePrefs({ ...current_, guideSeen: true }); }

let prev = new Set<string>();
const heldSince = new Map<Dir, number>();
const lastRepeat = new Map<Dir, number>();
let playing = false;

/** Ce qui est appuyé sur toutes les manettes branchées : boutons (`b0`…) et directions du stick (`up`…). */
function read(): Set<string> {
  const now = new Set<string>();
  const pads = navigator.getGamepads?.() ?? [];
  for (const gp of pads) {
    if (!gp || !gp.connected) continue;
    gp.buttons.forEach((b, i) => { if (b.pressed || b.value > 0.5) now.add(`b${i}`); });
    const [ax = 0, ay = 0] = gp.axes;
    if (ax < -DEAD) now.add('left'); else if (ax > DEAD) now.add('right');
    if (ay < -DEAD) now.add('up'); else if (ay > DEAD) now.add('down');
  }
  return now;
}

const dirHeld = (s: Set<string>, d: Dir) => s.has(d) || s.has(`b${PAD[d]}`);

/** Un niveau en cours, sans rien par-dessus : la manette joue. Sinon, elle navigue dans ce qui est affiché. */
function inPlay(): boolean {
  const h = hud.get();
  if (h.screen !== 'game' || h.paused || h.results || h.settings || h.assistOffer || h.packLoading) return false;
  return !document.querySelector('.overlay');
}

function setPadMode(on: boolean) {
  if (hud.get().gamepad !== on) hud.set({ gamepad: on });
  document.documentElement.classList.toggle('gamepad-on', on);
}

// ───────────────────────── Menus ─────────────────────────

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Ce qui est au premier plan : la dernière fenêtre ouverte, sinon la page. */
function scope(): Element {
  const layers = [...document.querySelectorAll('.overlay')];
  return layers[layers.length - 1] ?? document.body;
}

function targets(root: Element): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(el => {
    if ((el as HTMLButtonElement).disabled || el.closest('[aria-hidden="true"], [inert]')) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  });
}

/** Donne la main à `el` sans faire défiler la page (`pinPage.ts`) : seul le cadre qui défile autour de lui bouge. */
function focus(el: HTMLElement) {
  for (const o of document.querySelectorAll('.pad-focus')) o.classList.remove('pad-focus');
  el.focus({ preventScroll: true });
  el.classList.add('pad-focus');
  let box = el.parentElement;
  while (box && !(box.scrollHeight > box.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
  if (!box || box === document.body || box === document.documentElement) return;
  const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
  if (r.top < b.top + 8) box.scrollTop -= b.top + 8 - r.top;
  else if (r.bottom > b.bottom - 8) box.scrollTop += r.bottom - (b.bottom - 8);
}

/** Le bouton à prendre quand rien n'est choisi : celui que la fenêtre met en avant, sinon le premier. */
function first(list: HTMLElement[]): HTMLElement | undefined {
  return list.find(el => el.matches('[autofocus], .primary')) ?? list[0];
}

function current(list: HTMLElement[]): HTMLElement | undefined {
  const a = document.activeElement as HTMLElement | null;
  return a && list.includes(a) ? a : undefined;
}

/** Même déplacement pour les flèches du clavier, dans une fenêtre qui le demande (`ui/WorldPicker.tsx`). */
export const moveFocus = (d: Dir) => move(d);

/** Sélection vers le bouton le plus proche dans la direction `d` (distance dans l'axe, écart de côté compté double). */
function move(d: Dir) {
  const list = targets(scope());
  const cur = current(list);
  if (!cur) { const f = first(list); if (f) focus(f); return; }
  // Un curseur se règle avec Gauche et Droite.
  if (cur instanceof HTMLInputElement && cur.type === 'range' && (d === 'left' || d === 'right')) {
    if (d === 'left') cur.stepDown(); else cur.stepUp();
    cur.dispatchEvent(new Event('input', { bubbles: true }));
    cur.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }
  const c = cur.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2;
  let best: HTMLElement | undefined, score = Infinity;
  for (const el of list) {
    if (el === cur) continue;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const along = d === 'left' ? cx - x : d === 'right' ? x - cx : d === 'up' ? cy - y : y - cy;
    const side = d === 'left' || d === 'right' ? Math.abs(y - cy) : Math.abs(x - cx);
    if (along <= 4) continue;
    const s = along + 2 * side;
    if (s < score) { score = s; best = el; }
  }
  if (best) focus(best);
}

/** A : appuie sur le bouton choisi (ou choisit le premier). */
function activate() {
  const list = targets(scope());
  const cur = current(list);
  if (cur) cur.click();
  else { const f = first(list); if (f) focus(f); }
}

/** B : comme Échap au clavier (ferme la fenêtre, les réglages, reprend la partie en pause). */
function back() {
  const opts = { code: 'Escape', key: 'Escape', bubbles: true, cancelable: true };
  window.dispatchEvent(new KeyboardEvent('keydown', opts));
  window.dispatchEvent(new KeyboardEvent('keyup', opts));
}

// ───────────────────────── Boucle ─────────────────────────

function frame(t: number) {
  requestAnimationFrame(frame);
  const now = read();
  if (!padEnabled()) { prev = now; playing = false; return; }
  const pressed = [...now].filter(k => !prev.has(k));
  if (pressed.length) setPadMode(true);
  const play = inPlay();
  if (play) {
    // Une même action peut venir de deux boutons (B et Y ; croix et stick) : tenue tant que l'un d'eux la tient, appuyée
    // quand le premier s'enfonce. Un bouton déjà tenu en entrant dans le niveau (le A de « Niveau suivant ») ne compte pas.
    const holds = (s: Set<string>, a: Action) => PLAY.some(([b, x]) => x === a && s.has(`b${b}`)) || (DIRS.includes(a as Dir) && dirHeld(s, a as Dir));
    for (const a of new Set(PLAY.map(([, x]) => x))) {
      const down = holds(now, a), was = holds(prev, a);
      if (down !== was) input.setPad(a, down, down);
    }
  } else {
    if (playing) input.releasePad();
    const sec = t / 1000;
    for (const d of DIRS) {
      if (!dirHeld(now, d)) { heldSince.delete(d); continue; }
      if (!heldSince.has(d)) { heldSince.set(d, sec); lastRepeat.set(d, sec); move(d); continue; }
      if (sec - heldSince.get(d)! >= REPEAT0 && sec - lastRepeat.get(d)! >= REPEAT) { lastRepeat.set(d, sec); move(d); }
    }
    if (pressed.includes(`b${PAD.a}`)) activate();
    if (pressed.includes(`b${PAD.b}`)) back();
    if (pressed.includes(`b${PAD.start}`)) { if (hud.get().paused) back(); else activate(); }
  }
  playing = play;
  prev = now;
}

/** Démarre la lecture de la manette (une fois, au lancement du jeu). */
export function startGamepad() {
  if (!('getGamepads' in navigator)) return;
  // Le bouton choisi porte la classe `pad-focus` (`index.css`) : `:focus` ne s'applique pas quand la fenêtre n'a pas la
  // main du système, et le navigateur ne souligne pas une sélection qui ne vient pas du clavier.
  document.addEventListener('focusin', e => (e.target as HTMLElement).classList?.add('pad-focus'));
  document.addEventListener('focusout', e => (e.target as HTMLElement).classList?.remove('pad-focus'));
  // Le clavier, la souris ou le doigt reprennent la main : les consignes nomment de nouveau les touches.
  const off = () => setPadMode(false);
  window.addEventListener('keydown', e => { if (e.isTrusted) off(); });
  window.addEventListener('pointerdown', off);
  const refresh = () => {
    const name = connectedPad();
    hud.set({ padName: name });
    // Première manette branchée, manette activée : le guide illustré s'ouvre, une fois (`ui/PadGuide.tsx`).
    if (name && padEnabled() && !padGuideSeen()) { markPadGuideSeen(); hud.set({ padGuide: true }); }
  };
  window.addEventListener('gamepadconnected', refresh);
  window.addEventListener('gamepaddisconnected', () => { refresh(); if (!connectedPad()) { setPadMode(false); input.releasePad(); } });
  requestAnimationFrame(frame);
}

/** Nom de la première manette branchée, ou `null`. */
export function connectedPad(): string | null {
  for (const gp of navigator.getGamepads?.() ?? []) if (gp?.connected) return gp.id.replace(/\s*\(.*\)\s*$/, '').trim() || 'Manette';
  return null;
}
