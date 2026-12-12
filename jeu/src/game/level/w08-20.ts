// W08-20 « L'épave du crabe-ermite » : arène du mini-gardien du chapitre 2 de la lagune (guide § 7 et § 8.4 : on
// l'apaise, on ne le bat pas). Il frappe le sable de ses pinces (une vague court au ras du sol), puis traverse l'arène
// d'un mur à l'autre : trois corniches hautes, à 128 u du sol, au-dessus de son passage, chacune avec sa marche à 64 u
// (un saut monte de l'une à l'autre), comme l'arène du bouquetin de glace. Essoufflé contre le mur au bout de sa série,
// il se calme à la lanterne : deux fois.
import { LevelBuilder } from './builder';
import { TILE } from './types';

export function buildW0820() {
  const b = new LevelBuilder('w08-20', 'L\'épave du crabe-ermite', 20, 12);
  const ground = 10 * TILE;
  b.theme = 'arena';
  b.mood = 'dusk';
  b.arena = { bg: 'bg_arena_w08', art: 'lagoon', ground: true };
  b.ground(0, 19, 10);
  b.spawn = { x: 2.6 * TILE, y: ground };

  b.plank(0.6, 3, ground - 128);
  b.plank(4.1, 1.6, ground - 64);
  b.plank(8.5, 3, ground - 128);
  b.plank(6.4, 1.6, ground - 64);
  b.plank(16.4, 3, ground - 128);
  b.plank(14.3, 1.6, ground - 64);

  // Plus large que le bouquetin (120 u avec sa coque) : il s'arrête un peu plus loin des bords, pour rester entier à l'écran.
  b.boss = { x: 15 * TILE, minX: 2.2 * TILE, maxX: 17.8 * TILE, groundY: ground, kind: 'hermitcrab' };
  return b.build();
}
