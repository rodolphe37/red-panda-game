import { useState } from 'react';
import { isIOS } from '../game/platform';
import { canQuit, quitGame } from '../game/quit';
import { Sprite } from './Sprite';

/** Bouton « Quitter le jeu » de l'accueil et de la pause (voir game/quit.ts). Rien hors du jeu installé. */
export function QuitButton() {
  const [refused, setRefused] = useState(false);
  if (!canQuit()) return null;
  return (
    <>
      <button type="button" className="with-ico quit-btn" onClick={() => void quitGame().then(closed => setRefused(!closed))}>
        <Sprite sheet="ui_nav" frames={7} frame={6} className="ico" />Quitter le jeu
      </button>
      {refused && (
        <p className="quit-help" role="status">
          {isIOS()
            ? 'Le téléphone garde le jeu ouvert : remonte depuis le bas de l’écran pour le fermer.'
            : 'Le téléphone garde le jeu ouvert : ferme-le avec le bouton ou le geste Accueil du téléphone.'}
        </p>
      )}
    </>
  );
}
