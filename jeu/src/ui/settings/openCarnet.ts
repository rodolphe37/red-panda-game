// Bouton du carnet (carte) : ouvre les réglages sur l'onglet Aventure, défilé jusqu'au carnet des rencontres.
import { hud } from '../../game/store';

/** Demande en attente, lue une fois par la fenêtre des réglages. */
export const carnetRequest = { tab: false, scroll: false };

export function openCarnet() {
  carnetRequest.tab = true;
  carnetRequest.scroll = true;
  hud.set({ settings: true });
}
