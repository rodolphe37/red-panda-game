import type { Mode } from '../game/difficulty';

/**
 * Pastille du mode de difficulté (0.99.0, demandée par le joueur) : vert feuille (Facile), ambre (Normal), braise
 * (Difficile). Sur l'accueil, elle dit le mode en cours ; sur les boutons de Réglages → Jeu, elle en donne la légende.
 */
export function ModeDot({ m }: { m: Mode }) {
  return <span className={`mode-dot ${m}`} aria-hidden="true" />;
}
