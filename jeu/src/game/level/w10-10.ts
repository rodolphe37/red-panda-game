// W10-10 « La rencontre de Lumaëlle » : arène d'un seul écran (guide § 7 et § 8.2 : lui rendre trois lueurs, apaiser la
// gardienne). Sol plat, aucune corniche : son ruban de lumière se saute, la marque de la lanterne qui tombe et celles de
// ses colonnes de lumière s'esquivent. Trois lanternes ancestrales éteintes (O31), aux deux bouts et au milieu, à
// rallumer une à une avec la lanterne pendant qu'elle se pose ; la troisième rallumée, elle s'apaise.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW1010() {
  const b = new LevelBuilder('w10-10', 'La rencontre de Lumaëlle', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w10', art: 'sanctuary', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  for (const col of [1.4, 10, 18.6]) b.add('relay', col * TILE, ground);

  // Comme Braséole, elle s'arrête un peu loin des bords, pour rester entière à l'écran.
  b.boss = { x: 14 * TILE, minX: 3.8 * TILE, maxX: 16.2 * TILE, groundY: ground, kind: 'lumaelle' };
  return b.build();
}
