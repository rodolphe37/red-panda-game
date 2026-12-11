/**
 * Espacement des balises (0.67.0). Tronçons et passages en posaient chacun une : une douzaine par niveau, une tous les 17 à
 * 20 cases, deux souvent visibles à la fois (l'écran en montre une vingtaine). Ici, une seule règle pour tous les niveaux :
 *  - au moins `MIN_GAP` cases (deux écrans) après l'entrée ou la balise gardée précédente ; dans un niveau-récapitulatif, qui
 *    promet une balise avant chaque épreuve (`everyChallenge`), `EACH_GAP` seulement : seuls les doublons à quelques pas partent ;
 *  - aucune à moins de `EXIT_GAP` cases du portail ;
 *  - la balise à l'entrée de la clairière d'un gardien de passage reste toujours, avant le combat.
 * Les autres sont retirées. Les niveaux faits main comme ceux tirés par `npm run niveaux` passent par là (`level/index.ts`).
 */
import { TILE, type LevelData } from './types';

export const MIN_GAP = 40;
export const EACH_GAP = 15;
export const EXIT_GAP = 20;
/** Balise d'une clairière de gardien : posée à 11,5 ou 12,5 cases avant lui (`clearing`, `chunks/kit.ts`). */
const WARDEN_REACH = 15;

export function spaceCheckpoints(lv: LevelData, minGap = MIN_GAP): LevelData {
  const cps = lv.entities.filter(e => e.type === 'checkpoint').sort((a, b) => a.x - b.x);
  if (!cps.length) return lv;
  const wardens = lv.entities.filter(e => e.type === 'warden').map(e => e.x);
  // Pour chaque gardien, la dernière balise avant lui, si elle est à l'entrée de sa clairière.
  const must = new Set(wardens.map(w => cps.filter(c => c.x < w && w - c.x <= WARDEN_REACH * TILE).pop()).filter(c => c !== undefined));
  const exit = lv.entities.find(e => e.type === 'exit')?.x ?? Infinity;
  const anchors = [...[...must].map(c => c.x), exit].sort((a, b) => a - b);
  const kept = new Set(must);
  let last = lv.spawn.x;
  for (const c of cps) {
    if (must.has(c)) { last = c.x; continue; }
    const next = anchors.find(a => a > c.x) ?? Infinity;
    const roomAfter = next === exit ? Math.min(EXIT_GAP, minGap) : minGap / 2;
    if (c.x - last >= minGap * TILE && next - c.x >= roomAfter * TILE) {
      kept.add(c);
      last = c.x;
    }
  }
  return { ...lv, entities: lv.entities.filter(e => e.type !== 'checkpoint' || kept.has(e)) };
}
