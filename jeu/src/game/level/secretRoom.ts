// Pièce secrète (guide § 8.5, décidé par le joueur le 12 décembre 2026) : un niveau par monde cache, dans son sol, un bloc
// du passage secret marqué par la plaque gravée de son monde (ST03). La lanterne seule l'ouvre (comme tous les passages
// secrets) ; le panda tombe dans le passage, une transition l'emmène dans la pièce, le refuge des gardiens des lanternes,
// un seul décor pour tous les mondes (ST21 à ST24). Il y prend des lucioles et l'objet de pouvoir du monde (`powers.ts`),
// posé sur le piédestal, puis ressort par le passage du fond : une transition le ramène à l'endroit d'où il était parti,
// et il continue le niveau. Une fois l'objet pris, l'entrée se referme pour toujours.
//
// Ici, la partie données (lue aussi hors du navigateur par `scripts/check-levels.mjs`) : la place de l'entrée, la pièce
// ajoutée à droite du niveau (derrière une cloison, la caméra ne la montre que pendant la visite), et la visite écrite
// dans le parcours du robot. Le jeu : `scenes/SecretRoom.ts`.
//
// Niveaux tirés au sort une fois pour toutes (12 décembre 2026, parmi les niveaux 1 à 4 du chapitre 1 de chaque monde,
// choix du joueur ; graine 20261212) : W01-03, W02-03, W03-03, W04-01, W05-02, W06-04, W07-01, W08-01, W09-02 ; pour le
// monde 10, W10-02, choisi avec le monde (tout début, pour que l'objet serve encore). L'entrée est posée vers 40 % du
// niveau (35 % en W10-02, la seule place qui convienne), sur un sol plat et calme : ni ennemi qui y patrouille, ni balise,
// ni objet à côté.
import type { PowerId } from '../save';
import { EMPTY, SECRET, SOLID, TILE, type EntityDef, type LevelData, type PlanStep, type RoomInfo } from './types';

/** Entrée de chaque niveau qui en a une : monde, objet du piédestal, colonne du bloc secret dans le sol. */
export const ROOM_SITES: Record<string, { world: number; power: PowerId; col: number }> = {
  'w01-03': { world: 1, power: 'bell', col: 154 },
  'w02-03': { world: 2, power: 'pocketprism', col: 170 },
  'w03-03': { world: 3, power: 'spring', col: 157 },
  'w04-01': { world: 4, power: 'vane', col: 155 },
  'w05-02': { world: 5, power: 'pearl', col: 166 },
  'w06-04': { world: 6, power: 'hourglass', col: 155 },
  'w07-01': { world: 7, power: 'mittens', col: 130 },
  'w08-01': { world: 8, power: 'conch', col: 144 },
  'w09-02': { world: 9, power: 'hammer', col: 186 },
  'w10-02': { world: 10, power: 'star', col: 152 },
};

/** Largeur de la pièce (cases : 960 u, la largeur de la vue) et de la cloison pleine qui la sépare du niveau. */
export const ROOM_COLS = 20, ROOM_GAP = 4;

/**
 * Ligne du sol où le bloc est posé, dans la colonne de l'entrée : le dessus du sol sur lequel le panda marche, cherché depuis
 * le bas (au village, le plancher a du vide dessous, et les toits des cabanes sont pleins au-dessus).
 */
function floorRow(lv: LevelData, col: number): number {
  const at = (r: number) => lv.grid[r * lv.cols + col];
  let r = lv.rows - 1;
  while (r > 0 && at(r) !== SOLID) r--;
  while (r > 0 && at(r - 1) === SOLID) r--;
  return r > 0 && at(r - 1) === EMPTY ? r : -1;
}

/**
 * Ajoute la pièce au niveau : bloc secret dans le sol, passage d'une case en dessous (son fond est plein : au village, sous
 * le plancher, c'est un sol invisible que le panda n'atteint pas, la transition part avant) ; la pièce à droite du niveau ; la visite dans le parcours du robot (détour facultatif).
 */
export function addRoom(lv: LevelData, mapCol = (c: number) => c): LevelData {
  const site = ROOM_SITES[lv.id];
  if (!site) return lv;
  // Difficile : le parcours doublé (`level/hard.ts`) a déplacé la colonne écrite pour le niveau d'origine.
  const col = mapCol(site.col);
  const row = floorRow(lv, col);
  if (row < 0) throw new Error(`pièce secrète : pas de sol dans la colonne ${col}`);
  const cut = lv.cols, col0 = cut + ROOM_GAP, cols = col0 + ROOM_COLS, rows = lv.rows;
  const grid = new Uint8Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    grid.set(lv.grid.subarray(r * cut, (r + 1) * cut), r * cols);
    // Cloison, puis les murs et le sol de la pièce (deux lignes, comme le niveau sous ses pieds).
    for (let c = cut; c < cols; c++) {
      const k = c - col0;
      grid[r * cols + c] = c < col0 || k === 0 || k === ROOM_COLS - 1 || r >= rows - 2 ? SOLID : EMPTY;
    }
  }
  const at = (c: number, r: number) => r * cols + c;
  const under: [number, number] = [grid[at(col, row + 1)], grid[at(col, row + 2)]];
  grid[at(col, row)] = SECRET;
  grid[at(col, row + 1)] = EMPTY;
  grid[at(col, row + 2)] = SOLID;

  const x0 = col0 * TILE, floorY = (rows - 2) * TILE;
  const plats: RoomInfo['plats'] = [
    { x: x0 + 216, y: floorY - 80, w: 96, size: 'm' },
    { x: x0 + 360, y: floorY - 160, w: 192, size: 'l' },
    { x: x0 + 600, y: floorY - 80, w: 48, size: 's' },
  ];
  const room: RoomInfo = {
    world: site.world, power: site.power, col, row, under, cut, col0, floorY, plats,
    arrival: x0 + 120, pedestal: x0 + 720, arch: x0 + 852,
  };
  // Lucioles : au-dessus des trois plateformes, et une ligne sur le sol vers le piédestal ; trois dorées en haut.
  const items: EntityDef[] = [];
  const fly = (x: number, y: number, gold = false) => items.push({ id: `room-${items.length + 1}`, type: gold ? 'gold' : 'firefly', x, y });
  fly(x0 + 240, floorY - 118); fly(x0 + 288, floorY - 118);
  for (let i = 0; i < 5; i++) fly(x0 + 376 + i * 40, floorY - 198 - Math.sin((i / 4) * Math.PI) * 26, i === 1 || i === 2 || i === 3);
  fly(x0 + 624, floorY - 118);
  for (let i = 0; i < 6; i++) fly(x0 + 168 + i * 80 + (i > 2 ? 48 : 0), floorY - 30);
  items.push({ id: 'room-power', type: 'power', x: room.pedestal, y: floorY - 58, power: site.power });

  const out: LevelData = {
    ...lv, cols, grid, room,
    platforms: [...lv.platforms, ...plats.map(p => ({ x: p.x, y: p.y, w: p.w, style: 'none' as const }))],
    entities: [...lv.entities, ...items],
  };
  // Visite écrite pour le robot, avant la première étape qui dépasse l'entrée : allumer la lanterne près du bloc, tomber
  // dans le passage, aller au piédestal, puis au passage du fond. Détour facultatif (le style « fonceur » passe au-dessus).
  if (lv.plan) {
    const ex = (col + 0.5) * TILE;
    const visit: PlanStep[] = [
      { do: 'pulse', x: ex - 70, opt: true, room: true },
      { do: 'go', x: ex, opt: true, room: true },
      { do: 'go', x: room.pedestal, opt: true, room: true },
      { do: 'go', x: room.arch, opt: true, room: true },
    ];
    let i = lv.plan.findIndex(s => s.x > ex - 70);
    if (i < 0) i = lv.plan.length;
    out.plan = [...lv.plan.slice(0, i), ...visit, ...lv.plan.slice(i)];
  }
  return out;
}

/**
 * Objet déjà pris : l'entrée ne s'ouvre plus. Le sol redevient plein (sans bloc secret ni plaque), la visite sort du
 * parcours du robot, et les lucioles et l'objet de la pièce sortent du niveau (ils ne comptent plus dans son total).
 */
export function closeRoom(lv: LevelData): LevelData {
  const room = lv.room;
  if (!room || room.closed) return lv;
  const grid = Uint8Array.from(lv.grid);
  grid[room.row * lv.cols + room.col] = SOLID;
  grid[(room.row + 1) * lv.cols + room.col] = room.under[0];
  grid[(room.row + 2) * lv.cols + room.col] = room.under[1];
  const x0 = room.col0 * TILE;
  return {
    ...lv, grid, room: { ...room, closed: true },
    entities: lv.entities.filter(e => e.x < x0),
    platforms: lv.platforms.filter(p => p.x < x0),
    plan: lv.plan?.filter(s => !s.room),
  };
}
