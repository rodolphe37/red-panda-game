/** iPhone, iPad ou iPod. */
export function isIOS(): boolean {
  if (/android/i.test(navigator.userAgent)) return false;
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    // iPadOS 13+ se fait passer pour un Mac.
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

/**
 * Safari sur iPhone ou iPad : il n'envoie jamais `beforeinstallprompt`, l'installation se fait à la main par
 * « Partager → Sur l'écran d'accueil ». Les autres navigateurs d'iOS n'ont pas ce menu au même endroit.
 */
export function isIosSafari(): boolean {
  const ua = navigator.userAgent;
  return isIOS() && /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
}

/**
 * Navigateur intégré d'une application (Facebook, Messenger, Instagram) : une vue web sans plein écran ni installation,
 * qui ne couche pas l'écran. Le jeu demande alors de l'ouvrir dans le vrai navigateur.
 */
export function inAppBrowser(): 'Facebook' | 'Instagram' | null {
  const ua = navigator.userAgent;
  if (/Instagram/i.test(ua)) return 'Instagram';
  if (/FBAN|FBAV|FB_IAB|FBIOS|Messenger/i.test(ua)) return 'Facebook';
  return null;
}

/** Écran tactile (téléphone, tablette). */
export const isTouch = () => window.matchMedia('(pointer: coarse)').matches;

/**
 * Le jeu a-t-il été lancé comme une application installée ? Lu une seule fois, au chargement : plus tard, le plein écran
 * demandé par le bouton du jeu répond lui aussi à `display-mode: fullscreen`.
 */
export const launchedInstalled =
  window.matchMedia('(display-mode: standalone)').matches ||
  window.matchMedia('(display-mode: fullscreen)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;
