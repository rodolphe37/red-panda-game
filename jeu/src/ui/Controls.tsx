import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Card } from './Card';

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
  return (
    <div className="overlay dialog" role="dialog" aria-modal="true" onPointerDown={e => { if (e.target === e.currentTarget) onClose?.(); }}>
      {art ? (
        <div className="card-wrap">
          <img className="card-art small" src={art} alt="" />
          <Card title={title}>{children}</Card>
        </div>
      ) : <Card title={title}>{children}</Card>}
    </div>
  );
}

/** Message bref en bas de l'écran (3,5 s). */
export function useToast(): [ReactNode, (text: string) => void] {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const toast = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(''), 3500);
  }, []);
  return [message ? <div className="toast" role="status">{message}</div> : null, toast];
}
