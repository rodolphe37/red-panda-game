// W08-10 « Le repos de Corallène » : arène d'un seul écran (guide § 7 et § 8.2 : rallumer trois coraux, apaiser la
// gardienne). Sol plat, aucune corniche : la vague de sa marée se saute, la marque de son jet de bulles et celles de ses
// tourbillons de courant s'esquivent. Trois coraux éteints (O29), aux deux bouts et au milieu, à rallumer un à un avec
// la lanterne pendant qu'elle se repose ; le troisième rallumé, elle s'apaise.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0810() {
  const b = new LevelBuilder('w08-10', 'Le repos de Corallène', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w08', art: 'lagoon', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  for (const col of [1.4, 10, 18.6]) b.add('relay', col * TILE, ground);

  b.boss = { x: 14 * TILE, minX: 3.5 * TILE, maxX: 16.5 * TILE, groundY: ground, kind: 'coralene' };
  return b.build();
}
