/**
 * Panneau « Tourne ton téléphone » ou « Agrandis la fenêtre » : il couvre la partie quand l'écran est trop petit pour jouer
 * (voir ui/rotate.ts). La partie attend dessous, en pause, et rien n'est perdu.
 */
import { useEffect, useRef, useState } from 'react';
import { canForceLandscape, forceLandscape } from '../game/fullscreen';
import { inAppBrowser, isIOS } from '../game/platform';
import type { ScreenProblem } from './rotate';
import { uiUrl } from './util';

export function RotateHint({ problem }: { problem: Exclude<ScreenProblem, null> }) {
  const rotate = problem === 'rotate';
  // L'écran ne tourne pas toujours quand on couche le téléphone (rotation automatique coupée, jeu ouvert dans un onglet
  // plutôt qu'installé) : sur Android, le jeu peut alors coucher l'écran lui-même. Dans le navigateur de Facebook ou
  // d'Instagram, rien de tel : il faut ouvrir le jeu dans le vrai navigateur.
  const app = rotate ? inAppBrowser() : null;
  const canForce = rotate && !app && canForceLandscape();
  // Le panneau disparaît dès que l'écran est couché : s'il est toujours là un instant après le toucher, c'est raté (le
  // navigateur peut refuser sans le dire, ou ne jamais répondre), et le panneau dit alors comment faire à la main.
  const [refused, setRefused] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const force = () => {
    void forceLandscape();
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRefused(true), 1500);
  };
  return (
    <div
      className={rotate ? 'rotate-hint' : 'rotate-hint enlarge'}
      role="status"
      // Téléphone debout : l'illustration de l'accueil en portrait (A05, clé `loading_9x16`), assombrie, derrière le message.
      // Fenêtre trop petite : la même illustration, en largeur ou en hauteur selon la fenêtre (classe `enlarge`, index.css).
      style={rotate ? { backgroundImage: `linear-gradient(rgb(12 26 19 / .7), rgb(12 26 19 / .88)), url(${uiUrl('loading_9x16')})` } : undefined}
    >
      {rotate ? (
        <svg className="rotate-hint-icon phone" viewBox="0 0 120 120" aria-hidden="true">
          <rect x="38" y="14" width="44" height="92" rx="9" fill="#1f3b2c" stroke="#ffcf70" strokeWidth="4" />
          <rect x="44" y="24" width="32" height="66" rx="3" fill="#7fc46a" />
          <path d="M44 74 q8 -10 16 -4 t16 -6 v26 h-32 z" fill="#9c5a2c" />
          <circle cx="60" cy="98" r="3" fill="#ffcf70" />
        </svg>
      ) : (
        <svg className="rotate-hint-icon window" viewBox="0 0 120 120" aria-hidden="true">
          <rect x="30" y="24" width="60" height="72" rx="7" fill="#1f3b2c" stroke="#ffcf70" strokeWidth="4" />
          <rect x="30" y="24" width="60" height="14" rx="7" fill="#c98a3c" />
          <rect x="37" y="46" width="46" height="42" rx="3" fill="#7fc46a" />
          <path d="M37 76 q11 -10 23 -4 t23 -6 v22 h-46 z" fill="#9c5a2c" />
          <path d="M12 60 h12 m-6 -6 l-6 6 l6 6 M108 60 h-12 m6 -6 l6 6 l-6 6" fill="none" stroke="#ffcf70" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <strong>{rotate ? 'Tourne ton téléphone' : 'Agrandis la fenêtre'}</strong>
      <p>
        {rotate
          ? 'Le jeu se joue téléphone couché. Ta partie t’attend, rien n’est perdu.'
          : 'Le jeu a besoin d’une fenêtre plus grande. Ta partie t’attend, rien n’est perdu.'}
      </p>
      {app && (
        <p className="rotate-hint-app">
          Tu es dans le navigateur de {app}, qui ne sait pas tourner l’écran. Touche le menu en haut à droite
          (<b>⋮</b> ou <b>…</b>), puis « Ouvrir dans le navigateur externe » (ou « Ouvrir dans Chrome ») : là, le jeu se
          couche et peut s’installer.
        </p>
      )}
      {canForce && (
        <button type="button" className="install-cta" onClick={force}>
          Mettre en paysage
        </button>
      )}
      {rotate && !app && (refused || !canForce) && (
        <p className="rotate-hint-help">
          {isIOS()
            ? 'L’écran ne tourne pas ? Ouvre le centre de contrôle et coupe le verrou de rotation.'
            : 'L’écran ne tourne pas ? Active la rotation automatique dans le volet du haut.'}
        </p>
      )}
    </div>
  );
}
