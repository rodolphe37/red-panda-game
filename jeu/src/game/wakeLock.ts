// Écran allumé pendant le jeu : sans cela, le téléphone se met en veille dès qu'on ne touche plus l'écran
// (lecture de l'histoire, pause, combat observé).
//
// Fonction « Screen Wake Lock » du navigateur (Chrome et Edge sur Android, Safari à partir d'iOS 16.4). Elle n'existe que
// sur une adresse sûre (https ou localhost) : pas sur l'adresse Wi-Fi de `npm run dev:tel`, où le téléphone garde donc
// sa mise en veille habituelle (pour l'essayer sur le téléphone : `npm run dev:tel:https`). Le navigateur la retire tout seul quand la page n'est plus à l'écran : on la redemande
// au retour.

type Sentinel = { release(): Promise<void>; addEventListener(type: 'release', listener: () => void): void };
type WakeLockNavigator = Navigator & { wakeLock?: { request(type: 'screen'): Promise<Sentinel> } };

let sentinel: Sentinel | null = null;
let asking = false;
/** Dernier refus : on ne redemande pas à chaque toucher. */
let refusedAt = -Infinity;

async function acquire() {
  const lock = (navigator as WakeLockNavigator).wakeLock;
  if (!lock || sentinel || asking || document.visibilityState !== 'visible' || performance.now() - refusedAt < 10_000) return;
  asking = true;
  try {
    const s = await lock.request('screen');
    sentinel = s;
    s.addEventListener('release', () => { if (sentinel === s) sentinel = null; });
  } catch { refusedAt = performance.now(); /* refusé (économie d'énergie, page en arrière-plan) : on redemandera plus tard */ }
  finally { asking = false; }
}

/** À appeler une fois au lancement : l'écran reste allumé tant que le jeu est affiché. */
export function keepScreenAwake() {
  if (!(navigator as WakeLockNavigator).wakeLock) return;
  void acquire();
  document.addEventListener('visibilitychange', () => void acquire());
  // Certains navigateurs ne l'accordent qu'après un geste, ou la retirent au passage en plein écran.
  window.addEventListener('pointerdown', () => void acquire(), { passive: true });
  document.addEventListener('fullscreenchange', () => void acquire());
}
