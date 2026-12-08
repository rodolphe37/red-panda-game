// Petites fonctions d'animation, dans l'esprit des vidéos de Gemmora Blast : des ressorts qui font jaillir les éléments.
import { Easing, interpolate, spring } from 'remotion';
import { FPS } from './theme';

export const ease = Easing.bezier(0.45, 0, 0.2, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Ressort 0 → 1 démarrant à `delai` images. */
export function pop(frame: number, delai = 0, config: { damping?: number; stiffness?: number; mass?: number } = {}) {
  return spring({ frame: frame - delai, fps: FPS, config: { damping: 11, stiffness: 150, mass: 0.7, ...config } });
}

/** Rampe 0 → 1 bornée entre deux images. */
export function ramp(frame: number, de: number, a: number, easing: (t: number) => number = ease) {
  return interpolate(frame, [de, a], [0, 1], { ...clamp, easing });
}

/** Interpole une suite de clés [image, valeur]. */
export function keys(frame: number, k: [number, number][], easing: (t: number) => number = ease) {
  return interpolate(frame, k.map(x => x[0]), k.map(x => x[1]), { ...clamp, easing });
}

/** Présence : 0 avant `de`, 1 pendant, 0 après `a` (fondus de `len` images). */
export function span(frame: number, de: number, a = Infinity, len = 8) {
  return Math.min(ramp(frame, de, de + len), a === Infinity ? 1 : 1 - ramp(frame, a - len, a));
}

/** Nombre pseudo-aléatoire stable entre 0 et 1 (pas de Math.random : chaque image doit se rendre à l'identique). */
export function rand(i: number, sel = 0): number {
  const x = Math.sin(i * 127.1 + sel * 311.7) * 43758.5453;
  return x - Math.floor(x);
}
