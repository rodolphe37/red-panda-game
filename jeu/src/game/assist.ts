// Coup de pouce : un joueur qui perd beaucoup de lotus sur un même niveau se voit proposer le mode assisté pour ce
// niveau seulement ; le niveau fini, le jeu repasse en mode normal et le dit (guide § 6.3).
import { tuning, setTempAssist } from './tuning';

/** Lotus perdus sur un même niveau avant de proposer le mode assisté (10 : deux niveaux entiers recommencés). */
export const ASSIST_OFFER = 10;

const KEY = 'panda-aventurier.stuck.v1';

function read(): Record<string, number> {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  } catch { return {}; }
}
function write(v: Record<string, number>) {
  try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* stockage refusé : le compte repart de zéro */ }
}

/** Un lotus perdu sur ce niveau ; rend le total (gardé d'une partie à l'autre). */
export function lotusLost(levelId: string): number {
  const v = read();
  v[levelId] = (v[levelId] ?? 0) + 1;
  write(v);
  return v[levelId];
}

export function lotusLostOn(levelId: string): number { return read()[levelId] ?? 0; }

/** Niveau fini, ou coup de pouce refusé : le compte repart de zéro. */
export function clearStuck(levelId: string) {
  const v = read();
  if (!(levelId in v)) return;
  delete v[levelId];
  write(v);
}

/** Niveau pour lequel le mode assisté a été accepté ; `null` : aucun. Pas gardé si l'on ferme le jeu. */
let tempLevel: string | null = null;

/** À proposer : le joueur bloque, il n'est pas déjà en mode assisté. */
export function shouldOfferAssist(levelId: string): boolean {
  return !tuning.assisted && lotusLostOn(levelId) >= ASSIST_OFFER;
}

/** Le joueur accepte : mode assisté pour ce niveau seulement. */
export function acceptAssist(levelId: string) {
  tempLevel = levelId;
  setTempAssist(true);
  clearStuck(levelId);
}

/** Le joueur refuse : on ne redemande qu'après autant de lotus perdus. */
export function declineAssist(levelId: string) { clearStuck(levelId); }

/** Le niveau du coup de pouce est terminé, ou l'on en lance un autre : retour au mode normal. Rend vrai s'il l'était. */
export function endTempAssist(): boolean {
  if (tempLevel === null) return false;
  tempLevel = null;
  setTempAssist(false);
  return true;
}

export function tempAssistLevel(): string | null { return tempLevel; }

/** Le joueur règle lui-même le mode assisté (Réglages) : son choix remplace le coup de pouce. */
export function forgetTempAssist() { tempLevel = null; setTempAssist(null); }
