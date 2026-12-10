// W04-10 « Le vol de Nimbélis » : arène d'un seul écran (guide § 7 et § 8.2 : calmer trois courants, apaiser la gardienne).
// Trois courants sauvages tournent autour des trois mâts de l'arène (fond W04-15), au-dessus des corniches de nuage : on
// les calme avec la lanterne pendant que Nimbélis, épuisée, se repose au ras du sol. Les corniches n'abritent pas du
// piqué : il vise l'endroit où se tient le panda.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0410() {
  const b = new LevelBuilder('w04-10', 'Le vol de Nimbélis', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w04', art: 'clouds', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  // Corniches latérales, deux marches, puis la corniche du haut, comme dans les arènes de Prismal et de Brindacier.
  b.plank(0, 2.4, ground - 72);
  b.plank(17.6, 2.4, ground - 72);
  b.plank(5.4, 2.2, ground - 76);
  b.plank(12.4, 2.2, ground - 76);
  b.plank(8.6, 2.8, ground - 150);

  // Courants sauvages : autour des mâts du fond (gauche, milieu, droite), à 70 unités au-dessus de leur corniche.
  b.add('current', 1.8 * TILE, ground - 142);
  b.add('current', 10.1 * TILE, ground - 220);
  b.add('current', 18.3 * TILE, ground - 142);

  b.boss = { x: 14.5 * TILE, minX: 3 * TILE, maxX: 17 * TILE, groundY: ground, kind: 'nimbelis' };
  return b.build();
}
