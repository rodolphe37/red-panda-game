// Pastille du mode sur l'accueil (0.99.0) : ouvre les réglages sur l'onglet Jeu, défilé jusqu'à la section Difficulté.
import { hud } from '../../game/store';

/** Demande en attente, lue une fois par la fenêtre des réglages. */
export const modeRequest = { tab: false, scroll: false };

export function openMode() {
  modeRequest.tab = true;
  modeRequest.scroll = true;
  hud.set({ settings: true });
}
