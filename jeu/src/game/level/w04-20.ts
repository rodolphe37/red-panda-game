// W04-20 « Le nid de la grande méduse » : arène de la mini-gardienne du chapitre 2 des îles-nuages (guide § 7 et § 8.4 :
// on l'apaise, on ne la bat pas). Perdue et inquiète, elle flotte au-dessus de l'arène et suit le panda, s'arrête
// au-dessus de lui et fait pleuvoir sur sa marque : on s'en écarte. Épuisée au bout de sa série, elle descend au ras du
// sol : on la calme à la lanterne, deux fois. Le sol est dégagé d'un bout à l'autre (elle suit le panda partout).
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0420() {
  const b = new LevelBuilder('w04-20', 'Le nid de la grande méduse', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.mood = 'dusk';
  b.arena = { bg: 'bg_arena_w04', art: 'clouds', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };
  b.boss = { x: 13 * TILE, minX: 2.4 * TILE, maxX: 17.6 * TILE, groundY: ground, kind: 'medusaqueen' };
  return b.build();
}
