import { fullscreenForPlay } from '../game/fullscreen';
import { chosenMode, MODES } from '../game/difficulty';
import { introSeen } from '../game/save';
import { hud, useHud } from '../game/store';
import { useWelcomeOpen } from '../game/welcome';
import { GameTitle } from './GameTitle';
import { InstallBanner } from './Install';
import { ModeDot } from './ModeDot';
import { openMode } from './settings/openMode';
import { Sprite } from './Sprite';
import { uiUrl } from './util';

/** Écran d'accueil : jouer, revoir l'histoire, régler le son, installer le jeu (le bouton « plein écran » est posé par App.tsx). Fond : l'illustration A05 (clé `loading_16x9`, son premier usage). */
export function HomeScreen() {
  // L'accueil des nouveaux joueurs a sa propre étape « Installer le jeu » : la fenêtre d'installation attend qu'il soit fini.
  const welcome = useWelcomeOpen();
  // Pastille du mode : relue à la fermeture des réglages, où il se change.
  useHud(s => s.settings);
  const m = chosenMode();
  const name = MODES.find(x => x.id === m)!.name;
  return (
    <div className="home" style={{ backgroundImage: `url(${uiUrl('loading_16x9')})` }}>
      <div className="home-panel">
        <GameTitle className="game-title" />
        <nav className="home-menu" aria-label="Menu principal">
          <button className="primary" autoFocus onClick={() => { fullscreenForPlay(); hud.set({ screen: introSeen() ? 'map' : 'intro' }); }}>Jouer</button>
          <button onClick={() => hud.set({ screen: 'intro' })}>Histoire</button>
          <button className="with-ico" onClick={() => hud.set({ settings: true })}>
            <Sprite sheet="ui_set" frames={2} frame={0} className="ico" />Réglages
          </button>
        </nav>
      </div>
      {/* La pastille ouvre Réglages → Jeu, sur la section Difficulté (demandé par le joueur). */}
      <button type="button" className="home-mode" onClick={openMode} title="Changer de mode (Réglages → Jeu)" aria-label={`Mode ${name}. Changer de mode`}>
        <ModeDot m={m} />{name}
      </button>
      {!welcome && <InstallBanner />}
      <span className="version">v{__APP_VERSION__}{__APP_FLAVOR__ && ` ${__APP_FLAVOR__}`}</span>
    </div>
  );
}
