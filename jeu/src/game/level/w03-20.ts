// W03-20 « L'atelier du Grand Poupon-poulie » : arène du mini-gardien du chapitre 2 du village (guide § 7 et § 8.4 : on
// l'apaise, on ne le bat pas). Pendu à ses poulies sous le rail de l'atelier, il roule jusqu'au-dessus du panda et se
// laisse tomber sur sa marque, puis lance ses bras : on s'écarte de la marque, on se baisse s'il est à portée de bras.
// Ses cordes emmêlées au bout de sa série, il se calme à la lanterne : deux fois. Le plancher est dégagé d'un bout à
// l'autre (rien sur quoi grimper : il suit le panda partout).
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0320() {
  const b = new LevelBuilder('w03-20', 'L\'atelier du Grand Poupon-poulie', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.mood = 'dusk';
  b.arena = { bg: 'bg_arena_w03', art: 'village', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };
  b.boss = { x: 13 * TILE, minX: 2.2 * TILE, maxX: 17.8 * TILE, groundY: ground, kind: 'poupon' };
  return b.build();
}
