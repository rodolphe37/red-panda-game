// W03-10 « Le nid de Brindacier » : arène d'un seul écran (guide § 7 et § 8.2 : rétablir les engrenages, apaiser le gardien).
// Trois rouages arrêtés pendent au-dessus des corniches : on les relance avec la lanterne pendant que Brindacier reprend
// son souffle. Les corniches n'abritent pas du piqué : il vise l'endroit où se tient le panda.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0310() {
  const b = new LevelBuilder('w03-10', 'Le nid de Brindacier', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w03', art: 'village', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  // Corniches latérales, deux marches, puis la corniche du haut, comme dans l'arène de Prismal.
  b.plank(0, 2.4, ground - 72);
  b.plank(17.6, 2.4, ground - 72);
  b.plank(5.4, 2.2, ground - 76);
  b.plank(12.4, 2.2, ground - 76);
  b.plank(8.6, 2.8, ground - 150);

  // Rouages : leur centre, à 70 unités au-dessus de la corniche.
  b.add('cog', 1.2 * TILE, ground - 142);
  b.add('cog', 10 * TILE, ground - 220);
  b.add('cog', 18.8 * TILE, ground - 142);

  b.boss = { x: 14.5 * TILE, minX: 3 * TILE, maxX: 17 * TILE, groundY: ground, kind: 'brindacier' };
  return b.build();
}
