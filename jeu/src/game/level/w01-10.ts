// W01-10 « Le sanctuaire de Sylvandre » : arène d'un seul écran (guide § 7 : apaiser le gardien, jamais le vaincre).
// Trois relais de lanterne à rallumer pendant que Sylvandre reprend son souffle : un à gauche, un à droite, un en hauteur.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0110() {
  const b = new LevelBuilder('w01-10', 'Le sanctuaire de Sylvandre', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  // Corniches latérales, puis deux marches vers le relais du milieu.
  b.plank(0, 2.2, ground - 72);
  b.plank(17.8, 2.2, ground - 72);
  b.plank(6, 2.2, ground - 72);
  b.plank(8.9, 2.6, ground - 140);

  b.add('relay', 1.1 * TILE, ground - 72);
  b.add('relay', 10.2 * TILE, ground - 140);
  b.add('relay', 18.9 * TILE, ground - 72);

  b.boss = { x: 14.5 * TILE, minX: 4 * TILE, maxX: 16 * TILE, groundY: ground };
  return b.build();
}
