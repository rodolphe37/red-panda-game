/**
 * Panneau « Tourne ton téléphone » ou « Agrandis la fenêtre » : il couvre la partie quand l'écran est trop petit pour jouer
 * (voir ui/rotate.ts). La partie attend dessous, en pause, et rien n'est perdu.
 */
import type { ScreenProblem } from './rotate';
import { uiUrl } from './util';

export function RotateHint({ problem }: { problem: Exclude<ScreenProblem, null> }) {
  const rotate = problem === 'rotate';
  return (
    <div
      className="rotate-hint"
      role="status"
      // Téléphone debout : l'illustration de chargement en portrait, assombrie, derrière le message.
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
    </div>
  );
}
