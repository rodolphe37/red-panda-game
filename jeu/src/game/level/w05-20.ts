// W05-20 « L'étang de la grenouille géante » : arène de la mini-gardienne du chapitre 2 du marais lunaire (guide § 7 et
// § 8.4 : on l'apaise, on ne la bat pas). Elle bondit vers le panda et retombe sur la marque en lançant une onde de chaque
// côté ; essoufflée au bout de sa série, elle s'assied : on la calme à la lanterne, deux fois. Le sol est dégagé d'un bout
// à l'autre (elle suit le panda partout). Fond : l'arène de Sélunacre (W05-15) au crépuscule.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0520() {
  const b = new LevelBuilder('w05-20', 'L\'étang de la grenouille géante', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.mood = 'dusk';
  b.arena = { bg: 'bg_arena_w05', art: 'marsh', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };
  // Elle ne vise jamais plus près que 3,2 cases d'un bord : contre le mur, il reste au panda plus de 30 u entre lui et
  // son corps quand elle retombe (à 2,4 cases, il n'en restait rien).
  b.boss = { x: 13 * TILE, minX: 3.2 * TILE, maxX: 16.8 * TILE, groundY: ground, kind: 'giantfrog' };
  return b.build();
}
