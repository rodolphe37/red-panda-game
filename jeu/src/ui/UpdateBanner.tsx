import { useEffect, useState } from 'react';
import { MIN_INSTALL_MS, RESTART_MS, applyUpdate, setReloadSafe, updatePhase, useAppUpdate, useFoundVersion, useUpdateStartedAt, type UpdatePhase } from '../game/appUpdate';

/** Pendant un niveau, le bandeau « prête » s'efface de lui-même pour ne pas gêner le jeu. */
const WAITING_SHOWN_MS = 6000;

function title(phase: UpdatePhase, version: string | null): string {
  if (phase === 'installing') return version ? `Nouvelle version ${version} trouvée` : 'Nouvelle version trouvée';
  if (phase === 'restarting') return version ? `Version ${version} installée` : 'Mise à jour installée';
  return version ? `Nouvelle version ${version} prête` : 'Nouvelle version prête';
}

function Icon({ phase }: { phase: UpdatePhase }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <span className="update-icon" aria-hidden="true">
      {phase === 'installing' ? (
        <svg viewBox="0 0 24 24" width="22" height="22" className="update-spin">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M12 3a9 9 0 0 1 9 9" {...line} strokeWidth="3" />
        </svg>
      ) : phase === 'restarting' ? (
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="m5 12.5 4.5 4.5L19 7.5" {...line} strokeWidth="3" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3v11m0 0-4-4m4 4 4-4M5 20h14" {...line} strokeWidth="2.6" /></svg>
      )}
    </span>
  );
}

/**
 * Déroulé d'une mise à jour, comme dans Gemmora Blast : « Nouvelle version trouvée » pendant l'installation, puis « Version
 * installée, redémarrage… » et la page se recharge. `safe` est faux pendant un niveau : la page n'est alors pas rechargée,
 * la mise à jour attend le retour sur la carte.
 */
export function UpdateBanner({ safe }: { safe: boolean }) {
  const update = useAppUpdate();
  const version = useFoundVersion();
  const startedAt = useUpdateStartedAt();
  const [now, setNow] = useState(() => Date.now());
  const [quiet, setQuiet] = useState(false);

  // Le premier temps reste affiché au moins MIN_INSTALL_MS, même si tout était déjà prêt.
  useEffect(() => {
    if (startedAt === null) return;
    const timer = setTimeout(() => setNow(Date.now()), Math.max(0, MIN_INSTALL_MS - (Date.now() - startedAt)) + 20);
    return () => clearTimeout(timer);
  }, [startedAt]);

  // Le filet des installations bloquées (appUpdate) suit la même règle : pas de rechargement pendant un niveau.
  useEffect(() => setReloadSafe(safe), [safe]);

  const phase = updatePhase(update, safe, startedAt === null ? 0 : now - startedAt);

  useEffect(() => {
    if (phase !== 'restarting') return;
    const timer = setTimeout(applyUpdate, RESTART_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  // Chaque changement de temps réaffiche le bandeau ; remis à zéro pendant le rendu (un effet ferait un second rendu).
  const [phaseBefore, setPhaseBefore] = useState(phase);
  if (phase !== phaseBefore) {
    setPhaseBefore(phase);
    setQuiet(false);
  }

  useEffect(() => {
    if (phase !== 'waiting') return;
    const timer = setTimeout(() => setQuiet(true), WAITING_SHOWN_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  if (!phase || quiet) return null;

  return (
    <div className="update" role="status" aria-live="polite">
      <div className={`update-card ${phase}`}>
        <Icon phase={phase} />
        <div className="update-text">
          <strong>{title(phase, version)}</strong>
          <span>
            {phase === 'installing'
              ? safe ? 'Installation en cours, le jeu redémarrera tout seul.' : 'Installation en cours. Elle s’appliquera à la fin de ton niveau.'
              : phase === 'restarting' ? 'Redémarrage…' : 'Elle s’installera à la fin de ton niveau, pour ne rien interrompre.'}
          </span>
        </div>
        {phase === 'installing' && <span className="update-bar" aria-hidden="true" />}
      </div>
    </div>
  );
}
