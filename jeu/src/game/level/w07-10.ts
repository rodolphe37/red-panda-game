// W07-10 « Le repos de Givrelune » : arène d'un seul écran (guide § 7 et § 8.2 : dégeler trois nids, apaiser la
// gardienne). Sol plat, aucune corniche : les vagues de neige se sautent, la marque du bloc de glace et celles des
// tourbillons s'esquivent. Trois nids pris dans la glace (O28), aux deux bouts et au milieu, à dégeler un à un avec la
// chaleur de la lanterne pendant qu'elle se repose ; le troisième libre, elle s'apaise.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0710() {
  const b = new LevelBuilder('w07-10', 'Le repos de Givrelune', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w07', art: 'peaks', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  for (const col of [1.4, 10, 18.6]) b.add('relay', col * TILE, ground);

  b.boss = { x: 14 * TILE, minX: 3.5 * TILE, maxX: 16.5 * TILE, groundY: ground, kind: 'givrelune' };
  return b.build();
}
