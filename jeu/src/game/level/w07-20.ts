// W07-20 « Le col du bouquetin » : arène du mini-gardien du chapitre 2 des cimes (guide § 7 et § 8.4 : on l'apaise, on ne
// le bat pas). Il charge d'un mur à l'autre : trois corniches hautes, à 128 u du sol, au-dessus de son passage, chacune
// avec sa marche à 64 u (un saut monte de l'une à l'autre). Essoufflé contre le mur au bout de sa série, il se calme à la
// lanterne : deux fois.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0720() {
  const b = new LevelBuilder('w07-20', 'Le col du bouquetin', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.mood = 'dusk';
  b.arena = { bg: 'bg_arena_w07', art: 'peaks', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  b.plank(0.6, 3, ground - 128);
  b.plank(4.1, 1.6, ground - 64);
  b.plank(8.5, 3, ground - 128);
  b.plank(6.4, 1.6, ground - 64);
  b.plank(16.4, 3, ground - 128);
  b.plank(14.3, 1.6, ground - 64);

  b.boss = { x: 15 * TILE, minX: 1.4 * TILE, maxX: 18.6 * TILE, groundY: ground, kind: 'ibex' };
  return b.build();
}
