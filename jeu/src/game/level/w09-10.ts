// W09-10 « Le repos de Braséole » : arène d'un seul écran (guide § 7 et § 8.2 : rallumer trois forges, apaiser la
// gardienne). Sol plat, aucune corniche : la pierre de braise qu'elle crache se saute, la marque de son boulet de lave et
// celles de ses jets de vapeur s'esquivent. Trois forges éteintes (O30), aux deux bouts et au milieu, à rallumer une à
// une avec le cœur de braise de la lanterne pendant qu'elle se repose ; la troisième rallumée, elle s'apaise.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0910() {
  const b = new LevelBuilder('w09-10', 'Le repos de Braséole', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w09', art: 'forge', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  for (const col of [1.4, 10, 18.6]) b.add('relay', col * TILE, ground);

  // Plus longue que Corallène (104 u) : elle s'arrête un peu plus loin des bords, pour rester entière à l'écran.
  b.boss = { x: 14 * TILE, minX: 3.8 * TILE, maxX: 16.2 * TILE, groundY: ground, kind: 'braseole' };
  return b.build();
}
