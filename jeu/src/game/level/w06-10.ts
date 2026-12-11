// W06-10 « Le réveil de Dunaroc » : arène d'un seul écran (guide § 7 et § 8.2 : rendre l'eau à trois puits, apaiser le
// gardien). Sol plat, aucune corniche : les ondes de sable se sautent, la marque du rocher et celles du souffle
// s'esquivent. Trois puits taris au sol (O27), aux deux bouts et au milieu, à remplir un à un avec l'écho des dunes
// pendant qu'il se repose ; le troisième plein, son oasis reverdit.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0610() {
  const b = new LevelBuilder('w06-10', 'Le réveil de Dunaroc', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w06', art: 'dunes', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  for (const col of [1.4, 10, 18.6]) b.add('relay', col * TILE, ground);

  b.boss = { x: 14 * TILE, minX: 3.5 * TILE, maxX: 16.5 * TILE, groundY: ground, kind: 'dunaroc' };
  return b.build();
}
