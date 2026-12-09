import { useEffect, useRef, type ReactNode } from 'react';
import { Card } from './Card';
import { createPortal } from 'react-dom';

/**
 * Petits éléments des réglages et de l'accueil, sur le modèle de Gemmora Blast, habillés parchemin :
 * interrupteur, encadré d'information, fenêtre par-dessus les réglages, message bref.
 */

/** Une ligne « réglage » : intitulé, explication, interrupteur à droite. */
export function Toggle({ label, hint, on, disabled, onChange, icon }: {
  label: ReactNode; hint?: ReactNode; on: boolean; disabled?: boolean; onChange: (on: boolean) => void; icon?: ReactNode;
}) {
  return (
    <label className={`toggle${disabled ? ' off' : ''}`}>
      {icon}
      <span className="toggle-text">
        <span className="toggle-label">{label}</span>
        {hint && <small>{hint}</small>}
      </span>
      <input type="checkbox" role="switch" checked={on} disabled={disabled} onChange={e => onChange(e.target.checked)} />
      <span className="switch" aria-hidden="true" />
    </label>
  );
}

/** Encadré : `tip` conseil, `warn` mise en garde, sinon information. */
export function Notice({ kind, children }: { kind?: 'tip' | 'warn'; children: ReactNode }) {
  return <p className={`notice${kind ? ' ' + kind : ''}`}>{children}</p>;
}

/** Titre de rubrique dans un onglet. */
export const Section = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <section className="set-section">
    <h2>{title}</h2>
    {children}
  </section>
);

/**
 * Fenêtre posée par-dessus les réglages (ou l'accueil) : confirmation, code de récupération, conflit de sauvegardes.
 * Échap la ferme (`onClose`) sans fermer ce qui est dessous.
 */
export function Dialog({ title, onClose, children, art }: { title: ReactNode; onClose?: () => void; children: ReactNode; art?: string }) {
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; }, [onClose]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Escape') return;
      e.stopImmediatePropagation();
      close.current?.();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);
  // Croix « Fermer » dans le coin, comme la fenêtre des réglages : une fenêtre se ferme toujours sans rien valider.
  const corner = onClose && (
    <button type="button" className="card-close" aria-label="Fermer" title="Fermer" data-sfx="back" onClick={onClose}>×</button>
  );
  // Posée sur la scène entière (.stage), et non dans la fenêtre qui l'ouvre : ouverte depuis les réglages, elle n'assombrissait
  // que leur cadre (son fond se calait sur lui), et leur contenu, qui ne défile pas, coupait le bas de la sienne.
  return createPortal(
    <div className="overlay dialog" role="dialog" aria-modal="true" onPointerDown={e => { if (e.target === e.currentTarget) onClose?.(); }}>
      {art ? (
        <div className="card-wrap">
          <img className="card-art small" src={art} alt="" />
          <Card title={title} corner={corner}>{children}</Card>
        </div>
      ) : <Card title={title} corner={corner}>{children}</Card>}
    </div>,
    document.querySelector('.stage') ?? document.body,
  );
}
