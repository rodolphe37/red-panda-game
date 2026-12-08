import type { ReactNode } from 'react';

/**
 * Fenêtre de jeu : cadre parchemin (UI03), titre sur un bandeau vert (UI04).
 * Le contenu défile à l'intérieur du cadre si l'écran est trop petit ; `corner` est un bouton posé dans le coin haut droit.
 */
export function Card({ title, corner, children }: { title: ReactNode; corner?: ReactNode; children?: ReactNode }) {
  return (
    <div className="card">
      <h1 className="card-title">{title}</h1>
      {corner}
      {children != null && <div className="card-body">{children}</div>}
    </div>
  );
}
