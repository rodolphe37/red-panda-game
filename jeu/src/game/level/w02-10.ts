// W02-10 « Le cœur de Prismal » : arène d'un seul écran (guide § 7 : apaiser le gardien, jamais le vaincre).
// Trois prismes à faire résonner pendant que Prismal reprend son souffle : un sur chaque corniche, un tout en haut,
// atteint par deux marches. Les corniches et les marches sont plus hautes que sa boule : on peut l'y attendre.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0210() {
  const b = new LevelBuilder('w02-10', 'Le cœur de Prismal', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w02', art: 'caves', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  // Corniches latérales, deux marches, puis la corniche du haut.
  b.plank(0, 2.4, ground - 72);
  b.plank(17.6, 2.4, ground - 72);
  b.plank(5.4, 2.2, ground - 76);
  b.plank(12.4, 2.2, ground - 76);
  b.plank(8.6, 2.8, ground - 150);

  b.add('prism', 1.2 * TILE, ground - 72);
  b.add('prism', 10 * TILE, ground - 150);
  b.add('prism', 18.8 * TILE, ground - 72);

  b.boss = { x: 14.5 * TILE, minX: 3 * TILE, maxX: 17 * TILE, groundY: ground, kind: 'prismal' };
  return b.build();
}
