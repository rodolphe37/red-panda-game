// Cœur caché (jeu 0.92.0, demandé par le joueur le 15 décembre 2026) : dans chaque monde, un niveau cache un cœur (le cœur
// rouge cerclé d'or d'OBJ06, choisi par le joueur) en haut d'un escalier de trois planches, à l'écart du chemin. Un
// panneau fléché vers le haut, au pied de l'escalier, sert d'indice. Le cœur trouvé donne un lotus de plus dans tous les
// niveaux de son monde, et seulement là (`save.ts`, `lotusPerLevel`) : pas dans tout le jeu, sinon le joueur finirait
// avec trop de lotus (décidé par le joueur). Une fois pris, il ne revient plus.
//
// Ici, la partie données (lue aussi par `scripts/check-levels.mjs`) : la place de l'escalier, et le détour écrit dans le
// parcours du robot (facultatif, comme un fragment). L'escalier se pose en dernier, une fois le niveau complet (ennemis
// ajoutés compris), sur un sol plat et calme : rien d'autre que du décor ou des lucioles autour, sept cases libres
// au-dessus. En Difficile, le parcours doublé déplace les colonnes : on prend la place libre la plus proche.
import { EMPTY, SOLID, TILE, type EntityDef, type LevelData, type PlanStep } from './types';

/** Niveau qui cache le cœur de chaque monde, et colonne du pied de l'escalier (mode Normal). */
// Choisis le 15 décembre 2026 : dans chaque monde, le premier niveau du chapitre 2 (dans l'ordre 14, 15, 16, 13, 17…) où
// l'escalier trouve un sol calme entre 30 et 80 % du niveau ; au marais, seul W05-01 en a un (W05-02 a déjà la pièce).
export const HEART_SITES: Record<string, { world: number; col: number }> = {
  'w01-15': { world: 1, col: 318 },
  'w02-16': { world: 2, col: 187 },
  'w03-14': { world: 3, col: 143 },
  'w04-15': { world: 4, col: 302 },
  'w05-01': { world: 5, col: 144 },
  'w06-17': { world: 6, col: 285 },
  'w07-14': { world: 7, col: 309 },
  'w08-17': { world: 8, col: 337 },
  'w09-13': { world: 9, col: 137 },
  'w10-05': { world: 10, col: 202 },
};

/** Cases occupées par l'escalier, à partir de son pied `c` : planches à c+0,5, c+3,5 et c+6,5 (deux cases chacune). */
const SPAN: [number, number] = [-2, 10];
/** Écart (cases) entre l'escalier et un ennemi qui souffle, en Difficile (0.93.3, W04-15). */
const BLOW_CLEAR = 5;
/** Hauteur (u) des trois planches au-dessus du sol, et du cœur au-dessus de la dernière : assez bas pour que le cœur
 * ne passe pas sous les boutons du haut de l’écran (le saut monte à 97 u). */
const STEPS = [72, 140, 206], HEART_UP = 40;
/** Cases libres exigées au-dessus du sol (la dernière planche est à 5 cases, le cœur au-dessus). */
const HEADROOM = 7;
/** Ce qui peut rester autour de l'escalier : rien qui bouge, rien qui blesse, rien qu'on doive actionner. */
const CALM = new Set(['decor', 'animal', 'firefly', 'gold']);

/** Ligne du sol (dessus plein, au moins HEADROOM cases vides au-dessus) dans la colonne `col`, ou -1. */
function floorAt(lv: LevelData, col: number): number {
  if (col < 0 || col >= lv.cols) return -1;
  const at = (r: number) => lv.grid[r * lv.cols + col];
  let r = 0;
  while (r < lv.rows && at(r) === EMPTY) r++;
  return r < lv.rows && r >= HEADROOM && at(r) === SOLID ? r : -1;
}

/** Pourquoi l'escalier ne tient pas avec son pied à la colonne `c` (ou `null` s'il tient). */
export function heartMisfit(lv: LevelData, c: number, spareExtra = false): string | null {
  const row = floorAt(lv, c);
  if (row < 0) return 'pas de sol dégagé';
  // Le pied (deux cases de part et d'autre) est plat ; sous l'escalier et à l'arrivée, le sol peut descendre d'une ou
  // deux cases (jamais un trou, jamais plus haut : il cognerait les planches).
  for (let k = c + SPAN[0]; k <= c + SPAN[1]; k++) {
    const f = floorAt(lv, k);
    if (k <= c + 1 ? f !== row : f < row || f > row + 2) return `sol trop inégal (colonne ${k})`;
  }
  const x0 = (c + SPAN[0]) * TILE, x1 = (c + SPAN[1] + 1) * TILE, G = row * TILE;
  for (const p of lv.platforms) if (p.x < x1 && p.x + p.w > x0 && p.y < G) return 'une plateforme y passe';
  for (const e of lv.entities) {
    if (CALM.has(e.type)) continue;
    // Difficile : un ennemi ajouté (`foes.ts`, `extra-…`) peut céder la place à l'escalier (`addHeart` le retire).
    if (spareExtra && e.id.startsWith('extra-')) continue;
    // Eau sous le sol (bassin plus bas dans le niveau) : sans effet ici.
    if (e.type === 'water' && e.y >= G) continue;
    const a = Math.min(e.x, e.minX ?? e.x), b = Math.max(e.x + (e.type === 'water' ? e.w ?? 0 : 0), e.maxX ?? e.x);
    // Difficile : un ennemi qui souffle (plume, ballotin) repousse le panda dans l'escalier ; il reste à `BLOW_CLEAR` cases.
    const m = spareExtra && (e.type === 'plume' || e.type === 'windbag') ? BLOW_CLEAR * TILE : TILE;
    if (a < x1 + m && b > x0 - m) return `${e.id} (${e.type}) y est`;
  }
  if (lv.room && Math.abs(lv.room.col - c) < 16) return 'trop près de la pièce secrète';
  if (c * TILE < lv.spawn.x + 6 * TILE) return 'trop près du départ';
  return null;
}

/** Pose l'escalier, le panneau et le cœur, et le détour du robot, si le niveau cache le cœur de son monde. */
export function addHeart(lv: LevelData, mapCol = (c: number) => c, hard = false): LevelData {
  const site = HEART_SITES[lv.id];
  if (!site) return lv;
  // Difficile : le parcours doublé (`hard.ts`) a déplacé les colonnes (`mapCol`) et ajouté des ennemis ; un ennemi
  // ajouté peut céder la place. Si le sol a changé là, la place libre la plus proche.
  const want = mapCol(site.col);
  let col = heartMisfit(lv, want, hard) ? -1 : want;
  for (let d = 1; hard && d < lv.cols && col < 0; d++) for (const k of [want - d, want + d]) if (col < 0 && !heartMisfit(lv, k, true)) col = k;
  if (col < 0) throw new Error(`cœur caché : ${lv.id}, pas de place pour l'escalier (colonne ${want}${hard ? ', Difficile' : ''} : ${heartMisfit(lv, want, hard)})`);
  const G = floorAt(lv, col) * TILE;
  const X = (k: number) => (col + k) * TILE;
  const platforms = STEPS.map((up, i) => ({ x: X(0.5 + i * 3), y: G - up, w: 2 * TILE }));
  const items: EntityDef[] = [
    { id: 'heart-sign', type: 'sign', x: X(-0.9), y: G, frame: 2 },
    { id: 'heart-001', type: 'heart', x: X(7.5), y: G - STEPS[2] - HEART_UP },
  ];
  // Ennemis ajoutés du Difficile qui patrouillaient là : retirés (un ou deux sur tout le niveau).
  const x0 = X(SPAN[0] - 1), x1 = X(SPAN[1] + 2);
  const kept = lv.entities.filter(e => !(e.id.startsWith('extra-') && Math.min(e.x, e.minX ?? e.x) < x1 && Math.max(e.x, e.maxX ?? e.x) > x0));
  const out: LevelData = { ...lv, platforms: [...lv.platforms, ...platforms], entities: [...kept, ...items] };
  // Détour du robot, avant la première étape qui dépasse le pied de l'escalier : trois sauts de planche en planche, puis
  // descendre de l'autre côté. Facultatif (le style « fonceur » passe dessous).
  if (lv.plan) {
    const visit: PlanStep[] = [
      { do: 'go', x: X(-0.4), opt: true },
      { do: 'jump', x: X(0), to: X(1.5), opt: true },
      { do: 'jump', x: X(2.2), to: X(4.5), opt: true },
      { do: 'jump', x: X(5.2), to: X(7.5), opt: true },
      { do: 'go', x: X(9.6), opt: true },
    ];
    let i = lv.plan.findIndex(s => s.x > X(-1));
    if (i < 0) i = lv.plan.length;
    out.plan = [...lv.plan.slice(0, i), ...visit, ...lv.plan.slice(i)];
  }
  return out;
}
