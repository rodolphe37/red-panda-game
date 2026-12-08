// Registre des niveaux jouables. L'ordre est celui du déblocage.
import type { Pack } from '../assets';
import type { LevelData } from './types';
import { buildW0101 } from './w01-01';
import { buildW0102 } from './w01-02';
import { buildW0110 } from './w01-10';
import { buildW0201 } from './w02-01';
import { buildW0301 } from './w03-01';

export type LevelInfo = {
  id: string;
  name: string;
  /** Monde : 1 forêt, 2 grottes de cristal, 3 village perché. */
  world: number;
  /** Emplacement sur la carte de son monde : 1 à 10. */
  slot: number;
  build: () => LevelData;
  /** Images à charger en plus du tronc commun. */
  packs?: Pack[];
  guardian?: boolean;
  /** Planés disponibles dans le niveau (rendus à chaque réapparition). Absent : illimité, à partir de W01-06. */
  glides?: number;
};

export const LEVELS: LevelInfo[] = [
  { id: 'w01-01', name: 'Sentier des lucioles', world: 1, slot: 1, build: buildW0101, glides: 2 },
  { id: 'w01-02', name: 'Les racines dorées', world: 1, slot: 2, build: buildW0102, glides: 2 },
  { id: 'w01-10', name: 'Le sanctuaire de Sylvandre', world: 1, slot: 10, build: buildW0110, packs: ['boss'], guardian: true },
  { id: 'w02-01', name: 'La galerie des échos', world: 2, slot: 1, build: buildW0201 },
  { id: 'w03-01', name: 'Les passerelles du matin', world: 3, slot: 1, build: buildW0301 },
];

/** Les mondes, dans l'ordre. `map` : image de la carte (provisoire pour les mondes 2 et 3). */
export const WORLDS = [
  { n: 1, name: 'Forêt des lucioles', map: 'map_w01' },
  { n: 2, name: 'Grottes de cristal', map: 'map_w02' },
  { n: 3, name: 'Village perché', map: 'map_w03' },
] as const;

export function levelInfo(id: string): LevelInfo { return LEVELS.find(l => l.id === id) ?? LEVELS[0]; }

export function nextLevel(id: string): string | null {
  const i = LEVELS.findIndex(l => l.id === id);
  return i >= 0 && i + 1 < LEVELS.length ? LEVELS[i + 1].id : null;
}
