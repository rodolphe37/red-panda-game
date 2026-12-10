import { fullscreenForPlay } from '../game/fullscreen';
import { introSeen } from '../game/save';
import { hud } from '../game/store';
import { useWelcomeOpen } from '../game/welcome';
import { InstallBanner } from './Install';
import { QuitButton } from './Quit';
import { Sprite } from './Sprite';
import { uiUrl } from './util';

/** Écran d'accueil : jouer, revoir l'histoire, régler le son, installer le jeu, le quitter (jeu installé) (le bouton « plein écran » est posé par App.tsx). Fond : l'illustration A05 (clé `loading_16x9`, son premier usage). */
export function HomeScreen() {
  // L'accueil des nouveaux joueurs a sa propre étape « Installer le jeu » : la fenêtre d'installation attend qu'il soit fini.
  const welcome = useWelcomeOpen();
  return (
    <div className="home" style={{ backgroundImage: `url(${uiUrl('loading_16x9')})` }}>
      <div className="home-panel">
        <h1 className="game-title">Nima <small>&amp; the Lost Lanterns</small></h1>
        <nav className="home-menu" aria-label="Menu principal">
          <button className="primary" autoFocus onClick={() => { fullscreenForPlay(); hud.set({ screen: introSeen() ? 'map' : 'intro' }); }}>Jouer</button>
          <button onClick={() => hud.set({ screen: 'intro' })}>Histoire</button>
          <button className="with-ico" onClick={() => hud.set({ settings: true })}>
            <Sprite sheet="ui_set" frames={2} frame={0} className="ico" />Réglages
          </button>
          <QuitButton />
        </nav>
      </div>
      {!welcome && <InstallBanner />}
      <span className="version">v{__APP_VERSION__}</span>
    </div>
  );
}
