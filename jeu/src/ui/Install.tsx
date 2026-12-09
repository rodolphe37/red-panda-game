import { toggleFullscreen, useFullscreen } from '../game/fullscreen';
import { usePwaInstall } from '../game/install';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Le pictogramme « Partager » de Safari, pour le reconnaître dans la barre du navigateur. */
function ShareIcon() {
  return (
    <svg className="install-glyph" viewBox="0 0 24 24" width="16" height="16" {...stroke} role="img" aria-label="Partager">
      <path d="M12 15V3" /><path d="m7 8 5-5 5 5" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...stroke} aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" />
    </svg>
  );
}

/**
 * Invitation à installer le jeu, comme dans Gemmora Blast et Lumélia Tile : une fenêtre posée en bas de l'accueil et de la
 * carte, qui reste jusqu'à ce que le joueur installe le jeu ou la ferme (retenu sur cet appareil ; les réglages gardent
 * une ligne « Installer le jeu »).
 *  - Chrome, Edge… : bouton « Installer », qui ouvre la fenêtre du navigateur ;
 *  - Safari sur iPhone et iPad : la consigne « Partager puis Sur l'écran d'accueil ».
 */
export function InstallBanner() {
  const { shouldInvite, nativeAvailable, promptInstall, dismiss } = usePwaInstall();
  if (!shouldInvite) return null;

  const install = async () => {
    // Refusée dans la fenêtre du navigateur : on n'insiste pas.
    if (!(await promptInstall())) dismiss();
  };

  return (
    <div className="install" role="region" aria-label="Installer le jeu">
      {/* Le cadre ombré à part de l'enveloppe qui entre en glissant : sur iPhone, filtre et animation sur un même élément
          peuvent l'effacer. */}
      <div className="install-panel">
        <img className="install-icon" src="/pwa-192.png" alt="" width={52} height={52} draggable={false} />
        <div className="install-body">
          <p className="install-title">Installe le jeu</p>
          {nativeAvailable
            ? <p className="install-text">Joue en plein écran depuis ton écran d’accueil, même sans réseau.</p>
            : <p className="install-text">Touche <ShareIcon /> puis <span className="nowrap">« Sur l’écran d’accueil »</span> pour jouer en plein écran.</p>}
        </div>
        {nativeAvailable && (
          <button type="button" className="install-cta" onClick={() => void install()}><DownloadIcon />Installer</button>
        )}
      </div>
      <button type="button" className="install-close" aria-label="Plus tard" title="Plus tard" data-sfx="back" onClick={dismiss}>×</button>
    </div>
  );
}

/** Réglages : la case « Plein écran », là où le navigateur le permet. */
export function FullscreenCheck() {
  const fs = useFullscreen();
  if (!fs.can) return null;
  return (
    <label className="check">
      <input type="checkbox" checked={fs.on} onChange={() => void toggleFullscreen()} />
      Plein écran
    </label>
  );
}

/** Réglages : installer le jeu plus tard, même après « Plus tard » sur la fenêtre de l'accueil. */
export function InstallButton() {
  const { nativeAvailable, promptInstall } = usePwaInstall();
  if (!nativeAvailable) return null;
  return <button type="button" className="with-ico" onClick={() => void promptInstall()}><DownloadIcon />Installer</button>;
}

/** Réglages, sur iPhone et iPad : rappeler les gestes à faire dans Safari. */
export function InstallIosHint() {
  const { nativeAvailable, iosManual } = usePwaInstall();
  if (nativeAvailable || !iosManual) return null;
  return (
    <p className="install-ios">Pour installer le jeu : touche <ShareIcon /> <b>Partager</b> dans Safari, puis <span className="nowrap">« Sur l’écran d’accueil »</span>.</p>
  );
}

/** Bouton rond « plein écran » de l'accueil. */
export function FullscreenButton() {
  const fs = useFullscreen();
  if (!fs.can) return null;
  const label = fs.on ? 'Quitter le plein écran' : 'Plein écran';
  return (
    <button type="button" className="fs-btn" aria-label={label} title={label} onClick={() => void toggleFullscreen()}>
      <svg viewBox="0 0 24 24" width="22" height="22" {...stroke} aria-hidden="true">
        {fs.on
          ? <><path d="M9 4v5H4" /><path d="M15 4v5h5" /><path d="M9 20v-5H4" /><path d="M15 20v-5h5" /></>
          : <><path d="M4 9V4h5" /><path d="M20 9V4h-5" /><path d="M4 15v5h5" /><path d="M20 15v5h-5" /></>}
      </svg>
    </button>
  );
}
