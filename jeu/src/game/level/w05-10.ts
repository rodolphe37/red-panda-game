// W05-10 « Le repos de Sélunacre » : arène d'un seul écran (guide § 7 et § 8.2 : restaurer la source, apaiser le
// gardien). Sol plat, aucune corniche : l'ombre qui rampe et les ondes du plongeon se sautent, la marque du plongeon et
// celles de la brume s'esquivent. Cinq lanternes de pierre au sol (W05-06), à allumer une à une pendant qu'il se repose ;
// la cinquième allumée, la source revit (fond W05-15 : les cinq socles et la source au milieu de l'eau).
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0510() {
  const b = new LevelBuilder('w05-10', 'Le repos de Sélunacre', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.arena = { bg: 'bg_arena_w05', art: 'marsh', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  for (const col of [1.4, 5.6, 10, 14.4, 18.6]) b.add('relay', col * TILE, ground);

  b.boss = { x: 14 * TILE, minX: 3.5 * TILE, maxX: 16.5 * TILE, groundY: ground, kind: 'selunacre' };
  return b.build();
}
