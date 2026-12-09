import { useEffect, useRef, useState, type RefObject } from 'react';
import { input, type Action } from '../game/input';
import { useHud } from '../game/store';
import { Sprite } from './Sprite';
import { uiUrl } from './util';

/** Entraînement : la main qui tapote le bouton à utiliser (`hud.tutoKey`). */
/** Main de l'entraînement : l'enveloppe bouge, l'image porte l'ombre (jamais filtre et animation sur un même élément). */
const Hand = () => <span className="tuto-hand"><img src={uiUrl('tuto_hand')} alt="" draggable={false} /></span>;

type Finger = { x: number; y: number };
type Fingers = ReadonlyMap<string, Finger>;

/**
 * Suit les doigts posés sur un élément, et prévient à chaque changement (`fresh` : doigts qui viennent de se poser).
 *
 * Sur un écran tactile, la vérité est la liste `touches` du navigateur, relue à CHAQUE événement tactile de la page.
 * Avant, chaque bouton attendait son propre « doigt levé » : quand le téléphone ne l'envoyait pas (deux pouces levés
 * presque ensemble, geste du système au bord de l'écran), la direction restait enfoncée et le panda avançait tout seul.
 * Ici, un doigt qui n'est plus dans la liste est relâché, même si son événement s'est perdu ; et tout est relâché
 * quand la page perd la main (autre application, verrouillage) ou quand les boutons quittent l'écran.
 * La souris et le stylet passent par les événements de pointeur.
 */
function useFingers(el: RefObject<HTMLElement | null>, onChange: (fingers: Fingers, fresh: number) => void) {
  const cb = useRef(onChange);
  useEffect(() => { cb.current = onChange; });

  useEffect(() => {
    const node = el.current!;
    const fingers = new Map<string, Finger>();
    const emit = (fresh = 0) => cb.current(fingers, fresh);
    const touchEvents = 'ontouchstart' in window;

    /** Aligne nos doigts sur ceux que le navigateur voit vraiment à l'écran. */
    const reconcile = (e: TouchEvent) => {
      const live = new Map<string, Touch>();
      for (const t of Array.from(e.touches)) live.set(`t${t.identifier}`, t);
      let changed = false;
      for (const [id, f] of fingers) {
        if (id[0] !== 't') continue;
        const t = live.get(id);
        if (!t) { fingers.delete(id); changed = true; }
        else if (t.clientX !== f.x || t.clientY !== f.y) { f.x = t.clientX; f.y = t.clientY; changed = true; }
      }
      if (changed) emit();
    };
    const start = (e: TouchEvent) => {
      // Ni défilement, ni zoom, ni menu d'appui long, ni clic de souris simulé.
      if (e.cancelable) e.preventDefault();
      let fresh = 0;
      for (const t of Array.from(e.changedTouches)) {
        const id = `t${t.identifier}`;
        if (!fingers.has(id)) fresh++;
        fingers.set(id, { x: t.clientX, y: t.clientY });
      }
      if (fresh) emit(fresh);
    };

    const pointerDown = (e: PointerEvent) => {
      if (touchEvents && e.pointerType === 'touch') return;
      e.preventDefault();
      // Garde l'appui même si le pointeur glisse hors du bouton.
      try { node.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
      fingers.set(`p${e.pointerId}`, { x: e.clientX, y: e.clientY });
      emit(1);
    };
    const pointerMove = (e: PointerEvent) => {
      const f = fingers.get(`p${e.pointerId}`);
      if (!f) return;
      f.x = e.clientX; f.y = e.clientY;
      emit();
    };
    const pointerUp = (e: PointerEvent) => { if (fingers.delete(`p${e.pointerId}`)) emit(); };

    const releaseAll = () => { if (fingers.size) { fingers.clear(); emit(); } };
    const onHide = () => { if (document.visibilityState !== 'visible') releaseAll(); };
    const noMenu = (e: Event) => e.preventDefault();

    const page = { capture: true, passive: true } as const;
    node.addEventListener('touchstart', start, { passive: false });
    for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel'] as const) window.addEventListener(type, reconcile, page);
    node.addEventListener('pointerdown', pointerDown);
    node.addEventListener('pointermove', pointerMove);
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) node.addEventListener(type, pointerUp);
    node.addEventListener('contextmenu', noMenu);
    window.addEventListener('blur', releaseAll);
    window.addEventListener('pagehide', releaseAll);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      node.removeEventListener('touchstart', start);
      for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel'] as const) window.removeEventListener(type, reconcile, page);
      node.removeEventListener('pointerdown', pointerDown);
      node.removeEventListener('pointermove', pointerMove);
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) node.removeEventListener(type, pointerUp);
      node.removeEventListener('contextmenu', noMenu);
      window.removeEventListener('blur', releaseAll);
      window.removeEventListener('pagehide', releaseAll);
      document.removeEventListener('visibilitychange', onHide);
      releaseAll();
    };
  }, [el]);
}

/**
 * Un bouton tactile. Plusieurs boutons se tiennent en même temps (avancer et sauter) : chacun suit ses propres doigts.
 * `minHold` : durée minimale de l'appui transmis au jeu. Un tapotement du pouce dure 60 à 90 ms, bien moins qu'une touche
 * de clavier ; sans ce plancher, le saut serait coupé aussitôt et le panda ne ferait qu'un petit bond.
 */
function Pad({ action, label, frame, className, minHold = 0, hand = false }: { action: Action; label: string; frame: number; className: string; minHold?: number; hand?: boolean }) {
  const button = useRef<HTMLButtonElement>(null);
  const [down, setDown] = useState(false);
  const pressed = useRef(false);
  const since = useRef(0);
  const timer = useRef(0);

  useFingers(button, (fingers, fresh) => {
    if (fresh) {
      // Chaque doigt qui se pose compte pour un appui, même si un relâchement précédent attend encore son délai.
      window.clearTimeout(timer.current);
      since.current = performance.now();
      pressed.current = true;
      setDown(true);
      for (let i = 0; i < fresh; i++) input.setTouch(action, true, true);
    }
    if (fingers.size > 0 || !pressed.current) return;
    pressed.current = false;
    const off = () => { setDown(false); input.setTouch(action, false); };
    const left = minHold - (performance.now() - since.current);
    if (left > 0) timer.current = window.setTimeout(off, left);
    else off();
  });
  // Le bouton quitte l'écran pendant le délai du saut : l'appui ne doit pas lui survivre.
  useEffect(() => () => { window.clearTimeout(timer.current); input.setTouch(action, false); }, [action]);

  return (
    <button ref={button} className={`pad ${className}${down ? ' down' : ''}`} aria-label={label} tabIndex={-1}>
      <Sprite sheet="ui_pad" frames={7} frame={frame} />
      {hand && <Hand />}
    </button>
  );
}

const DIRS = ['left', 'down', 'right'] as const;
type Dir = (typeof DIRS)[number];

/**
 * Croix directionnelle : une seule zone pour gauche, bas et droite. Le pouce y glisse sans se relever :
 * la direction suit sa position. « Bas » ne se déclenche que si le pouce se POSE sur son bouton ; un pouce qui
 * glisse de gauche à droite, ou qui déborde un peu, ne l'active jamais (sinon : glissade, roulade ou chute
 * à travers la plateforme au moment de sauter).
 */
function DirPad({ hand }: { hand: Dir | null }) {
  const zone = useRef<HTMLDivElement>(null);
  /** Direction de chaque doigt posé sur la croix. */
  const dirs = useRef(new Map<string, Dir>());
  /** Directions transmises au jeu : la référence, l'affichage (`held`) ne fait que la suivre. */
  const active = useRef<ReadonlySet<Dir>>(new Set());
  const [held, setHeld] = useState<ReadonlySet<Dir>>(new Set());

  const rects = () => {
    const out = {} as Record<Dir, DOMRect>;
    for (const el of zone.current!.querySelectorAll<HTMLElement>('[data-dir]')) out[el.dataset.dir as Dir] = el.getBoundingClientRect();
    return out;
  };
  const pick = (x: number, y: number, current: Dir | undefined): Dir => {
    const r = rects();
    const d = r.down;
    if (!current && x >= d.left && x <= d.right && y >= d.top) return 'down';
    if (current === 'down' && x >= d.left - d.width * 0.25 && x <= d.right + d.width * 0.25) return 'down';
    // Gauche ou droite : de part et d'autre du milieu du bouton Bas, avec un peu d'inertie pour ne pas osciller.
    const mid = d.left + d.width / 2;
    const slack = current === 'left' ? d.width * 0.3 : current === 'right' ? -d.width * 0.3 : 0;
    return x < mid + slack ? 'left' : 'right';
  };

  useFingers(zone, fingers => {
    for (const id of [...dirs.current.keys()]) if (!fingers.has(id)) dirs.current.delete(id);
    for (const [id, f] of fingers) dirs.current.set(id, pick(f.x, f.y, dirs.current.get(id)));
    const now = new Set(dirs.current.values());
    const before = active.current;
    let changed = false;
    for (const a of DIRS) {
      if (now.has(a) === before.has(a)) continue;
      changed = true;
      if (now.has(a)) input.setTouch(a, true, true); else input.setTouch(a, false);
    }
    if (!changed) return;
    active.current = now;
    setHeld(now);
  });

  const pad = (dir: Dir, frame: number, cls: string) => (
    <span className={`pad dir ${cls}${held.has(dir) ? ' down' : ''}`} data-dir={dir}>
      <Sprite sheet="ui_pad" frames={7} frame={frame} />
      {hand === dir && <Hand />}
    </span>
  );
  return (
    <div ref={zone} className="touch-left" role="group" aria-label="Gauche, bas, droite">
      {pad('left', 0, '')}
      {pad('down', 3, 'small')}
      {pad('right', 1, '')}
    </div>
  );
}

/** Boutons tactiles (guide § 6.1) : gauche, bas, droite sous le pouce gauche ; interaction, lanterne et saut sous le droit. */
export function TouchControls() {
  // Affichés seulement sur les écrans tactiles.
  const [touch] = useState(() => window.matchMedia('(any-pointer: coarse)').matches || navigator.maxTouchPoints > 0);
  // Le jeu propose la lanterne (plateforme lumineuse, gardien) : son bouton bat pour qu'on le trouve.
  const lanternCall = useHud(s => s.prompt != null && s.promptKey === 'E');
  // Le jeu explique le plané : c'est le bouton de saut qui bat.
  const jumpCall = useHud(s => s.prompt != null && s.promptKey === 'Espace');
  const tuto = useHud(s => s.tutoKey);
  if (!touch) return null;
  return (
    <div className="touch">
      <DirPad hand={tuto === 'right' || tuto === 'down' ? tuto : null} />
      <div className="touch-right">
        <Pad action="interact" label="Interagir" frame={5} className="act small" hand={tuto === 'interact'} />
        <Pad action="lantern" label="Lanterne" frame={6} className={lanternCall ? 'act small call' : 'act small'} hand={tuto === 'lantern'} />
        {/* Flèche vers le haut : sur téléphone, la patte de la planche I10 ne se lisait pas comme « sauter ». */}
        <Pad action="jump" label="Saut" frame={2} className={jumpCall ? 'act call' : 'act'} minHold={130} hand={tuto === 'jump'} />
      </div>
    </div>
  );
}
