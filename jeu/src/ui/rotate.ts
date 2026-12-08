/**
 * Écran trop petit pour jouer (principe repris de Gemmora Blast et de Lumélia Tile, en miroir) : Panda aventurier se joue en
 * paysage. Plutôt qu'un niveau injouable, la partie se met en attente derrière un panneau (ui/RotateHint.tsx) :
 * - sur mobile, téléphone tenu debout : « Tourne ton téléphone » ;
 * - sur ordinateur, fenêtre trop petite : « Agrandis la fenêtre ».
 *
 * Du TypeScript pur, pour que la règle puisse être testée sans navigateur.
 */

/** Téléphone debout : en dessous de cette largeur, il ne reste qu'une bande étroite à la scène. Tous les téléphones debout sont
 *  en dessous (320 à 440 px) ; les tablettes debout (600 px et plus) gardent une scène jouable, commandes dessous. */
export const MIN_PLAY_WIDTH = 500;

/** Ordinateur : taille de fenêtre en dessous de laquelle la scène et son interface deviennent illisibles. */
export const MIN_WINDOW_WIDTH = 560;
export const MIN_WINDOW_HEIGHT = 320;

export interface ScreenShape {
  /** Largeur et hauteur de la page, en pixels CSS. */
  width: number;
  height: number;
  /** Écran tactile (téléphone, tablette) plutôt que fenêtre d'ordinateur. */
  touch: boolean;
  /** L'appareil est tenu debout, d'après l'appareil lui-même quand le navigateur le dit. */
  portrait: boolean;
}

export type ScreenProblem = 'rotate' | 'enlarge' | null;

/** Ce qui empêche de jouer : tourner le téléphone, agrandir la fenêtre, ou rien. */
export function screenProblem({ width, height, touch, portrait }: ScreenShape): ScreenProblem {
  if (touch) return portrait && height > width && width <= MIN_PLAY_WIDTH ? 'rotate' : null;
  return width < MIN_WINDOW_WIDTH || height < MIN_WINDOW_HEIGHT ? 'enlarge' : null;
}

type LegacyWindow = Window & { orientation?: number };

/** Lit la forme de l'écran dans le navigateur. */
export function readScreenProblem(): ScreenProblem {
  const touch = window.matchMedia('(pointer: coarse)').matches;
  const width = window.innerWidth, height = window.innerHeight;
  let portrait = height > width;
  if (touch) {
    const type = window.screen?.orientation?.type;
    const angle = (window as LegacyWindow).orientation;
    if (type) portrait = type.startsWith('portrait');
    // iPhone d'avant iOS 16.4 : l'angle de l'appareil (0 ou 180 quand il est debout).
    else if (typeof angle === 'number') portrait = angle === 0 || angle === 180;
  }
  return screenProblem({ width, height, touch, portrait });
}

export function subscribeScreen(onChange: () => void) {
  window.addEventListener('resize', onChange);
  const orientation = window.screen?.orientation;
  orientation?.addEventListener?.('change', onChange);
  return () => {
    window.removeEventListener('resize', onChange);
    orientation?.removeEventListener?.('change', onChange);
  };
}
