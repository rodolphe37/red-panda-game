// W02-20 « La salle du crabe royal » : arène du mini-gardien du chapitre 2 des grottes (guide § 7 et § 8.4 : on
// l'apaise, on ne le bat pas). Sol plat, aucune corniche : la vague de cristaux se saute, le bond s'esquive en
// s'écartant de la marque. Deux prismes au sol, un de chaque côté, à faire résonner pendant qu'il s'essouffle.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0220() {
  const b = new LevelBuilder('w02-20', 'La salle du crabe royal', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.mood = 'dusk';
  b.arena = { bg: 'bg_arena_w02', art: 'caves', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  b.add('prism', 4 * TILE, ground);
  b.add('prism', 16 * TILE, ground);

  b.boss = { x: 13.5 * TILE, minX: 4.5 * TILE, maxX: 15.5 * TILE, groundY: ground, kind: 'royalcrab' };
  return b.build();
}
