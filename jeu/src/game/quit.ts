import { exitFullscreen } from './fullscreen';
import { launchedInstalled } from './platform';

/**
 * « Quitter le jeu » (0.57.0). Le jeu installé s'ouvre en plein écran : pour le fermer, il fallait faire apparaître la
 * barre du téléphone, qu'Android recache au bout d'une à trois secondes (mesuré sur un Galaxy A55, appli installée).
 *
 * Une page ne peut se fermer elle-même que si son historique ne compte qu'une page (règle des navigateurs) : c'est le cas
 * du jeu installé, qui ne change jamais d'adresse. Le bouton n'est donc proposé que là. Si le navigateur refuse quand
 * même (iPhone), le joueur voit comment fermer le jeu avec son téléphone. Tout est déjà sauvegardé à chaque étape.
 *
 * En développement, `?quitter` montre le bouton dans un simple onglet (contrôle des écrans).
 */
const forced = import.meta.env.DEV && new URLSearchParams(window.location.search).has('quitter');

export const canQuit = () => launchedInstalled || forced;

/** Ferme le jeu. Résout `false` si la page est toujours là après la demande (fermeture refusée par le navigateur). */
export async function quitGame(): Promise<boolean> {
  await exitFullscreen();
  window.close();
  await new Promise(done => window.setTimeout(done, 500));
  return document.visibilityState === 'hidden';
}
