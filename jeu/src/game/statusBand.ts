import { isIOS } from './platform';

/**
 * Bande grise en haut du jeu installé sur Android (0.60.4).
 *
 * Mesuré sur un Galaxy A55 (Chrome 158, Android 17), jeu installé ouvert en plein écran : à beaucoup de lancements
 * (7 sur 9), Chrome garde au-dessus de la page la place de la barre d'état, 84 pixels peints dans son gris clair
 * (#F8F8FA), alors que la barre elle-même est cachée. La page mesure alors 354 au lieu de 384. La bande est là dès
 * l'écran de chargement, quelle que soit la façon dont le jeu a été fermé (bouton « Quitter le jeu » ou touche Retour),
 * et elle reste : ni le plein écran du navigateur, ni un verrou sur l'orientation en cours ne la font partir.
 *
 * Ce qui la fait partir à tous les coups : faire tourner l'affichage, ce qui oblige Chrome à recalculer la place des
 * barres. Le jeu passe donc un instant en paysage inversé, puis revient à l'orientation de départ et rend la main au
 * capteur (paysage dans les deux sens, comme le demande le manifeste). Seulement quand la bande est mesurée, sur Android,
 * jeu installé en plein écran et tenu en paysage. Une demande de rotation peut ne jamais répondre (vu en passant par le
 * portrait, abandonné pour ça) : chaque demande a un délai, et la dernière rend toujours le paysage libre.
 */
type Lockable = ScreenOrientation & { lock?: (orientation: string) => Promise<void> };

const orientation = window.screen.orientation as Lockable | undefined;
const wait = (ms: number) => new Promise<void>(done => window.setTimeout(done, ms));
const lock = (to: string) =>
  Promise.race([orientation?.lock?.(to).catch(() => undefined), wait(1500)]);

/** La page laisse-t-elle une bande au-dessus d'elle ? (côté court de l'écran contre hauteur de la page) */
export function hasStatusBand() {
  const short = Math.min(window.screen.width, window.screen.height);
  return window.innerWidth > window.innerHeight && window.innerHeight < short - 2;
}

const concerned = () =>
  /android/i.test(navigator.userAgent) &&
  !isIOS() &&
  window.matchMedia('(display-mode: fullscreen)').matches &&
  typeof orientation?.lock === 'function' &&
  orientation.type.startsWith('landscape');

let running = false;
/** Échecs de suite : au-delà de deux, on n'insiste plus (téléphone où la rotation ne change rien). */
let failures = 0;

export async function clearStatusBand() {
  if (running || failures >= 2 || !concerned() || !hasStatusBand()) return;
  running = true;
  const start = orientation!.type;
  try {
    await lock(start === 'landscape-primary' ? 'landscape-secondary' : 'landscape-primary');
    await wait(100);
    await lock(start);
    await wait(800);
  } finally {
    await lock('landscape');
    failures = hasStatusBand() ? failures + 1 : 0;
    running = false;
  }
}

/** Au lancement, et à chaque retour dans le jeu (la bande peut revenir quand Android rend la main à l'appli). */
export function watchStatusBand() {
  // Laisser à la fenêtre le temps de prendre sa taille de départ avant de mesurer.
  window.setTimeout(() => void clearStatusBand(), 300);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') window.setTimeout(() => void clearStatusBand(), 300);
  });
}
