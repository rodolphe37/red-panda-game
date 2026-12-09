// Entraînement (comme le plateau d'entraînement de Gemmora Blast) : un petit parcours en forêt qui montre les gestes un à
// un, chacun avec sa consigne écrite (`lesson`). Proposé à la fin de l'accueil des nouveaux joueurs et dans Réglages → Jeu.
// Il ne compte pas dans la progression : rien n'est enregistré, sauf « entraînement fait » (game/save.ts).
// Déroulé : marcher → sauter un trou → saut tenu vers une planche (fragment 1), redescendre à travers → balise → planer
// au-dessus d'un vide de cinq tuiles → glisser → saut du bord d'une marche et roulade dans la terre fissurée → lanterne sur
// le mur fissuré → balise →
// fleur, rebond appuyé (fragment 2) → levier et porte → coffre (fragment 3) → Roncebulle → portail.
// Repères (W01-01, W01-06) : un saut monte de 97 u ; cinq tuiles de vide se franchissent en planant ; une fleur renvoie
// d'environ quatre tuiles, six avec le rebond appuyé.
import { LevelBuilder } from './builder';
import { BREAKABLE, SECRET, TILE } from './types';

export const TRAINING_ID = 'entrainement';

export function buildTraining() {
  const b = new LevelBuilder(TRAINING_ID, 'L’entraînement', 120, 14);
  const top = (row: number) => row * TILE;
  const G = top(11);
  const mid = (col: number) => (col + 0.5) * TILE;

  // A. Marcher.
  b.ground(0, 14, 11);
  b.spawn = { x: 2.5 * TILE, y: G };
  b.add('sign', 5 * TILE, G, { frame: 0 });
  b.fireflies(6, 12, G - 30);
  b.lesson(0, 10, 'Avance vers la droite et ramasse les lucioles', { key: 'right', at: { x: 9 * TILE, y: G - 30 } });

  // B. Sauter un trou de deux tuiles.
  b.arc(14, 17, G - 40, 50);
  b.ground(17, 31, 11);
  b.lesson(11, 17, 'Saut : franchis le trou', { key: 'jump', at: { x: 15.5 * TILE, y: G + 10 } });

  // C. Saut tenu vers une planche (fragment 1), puis redescendre à travers.
  b.plank(21, 4, G - 72);
  b.fireflies(21, 24, G - 72 - 30);
  b.add('fragment', mid(23), G - 72 - 40, { index: 0 });
  b.lesson(18, 22, 'Saut tenu : le panda saute plus haut. Monte sur la planche !', { key: 'jump', at: { x: 22 * TILE, y: G - 72 } });
  b.lesson(23, 26, 'Bas + Saut sur la planche : le panda passe à travers', { key: 'down', at: { x: 24.5 * TILE, y: G - 60 } });

  // D. Balise, puis un vide de cinq tuiles : on plane.
  b.add('checkpoint', 28 * TILE, G);
  b.lesson(27, 29, 'La balise : si tu tombes, tu repars d’ici', { at: { x: 28 * TILE, y: G - 50 } });
  b.arc(31, 37, G - 40, 70);
  b.lesson(30, 37, 'Saute, puis garde Saut appuyé en l’air : le panda plane au-dessus du vide', { key: 'jump', at: { x: 34 * TILE, y: G - 20 } });

  // E. Glisser.
  b.ground(37, 42, 11);
  b.fireflies(38, 41, G - 30);
  b.lesson(38, 41, 'En courant, Bas : le panda glisse', { key: 'down' });

  // F. Roulade. Le chemin descend d'une marche dans un creux ; la terre fissurée ferme le tunnel, deux tuiles plus loin
  // que le plus long saut depuis le bord : le panda retombe toujours en boule AVANT elle, avec l'élan qu'il faut pour la
  // briser (un saut tout près d'un mur le cognait en l'air, contre la roche, trop lentement pour casser).
  const P = top(12);
  b.ground(43, 54, 12);
  b.block(48, 51, 0, 9);
  b.block(48, 48, 10, 11, BREAKABLE);
  b.shade(48, 51, 10, 11);
  b.fireflies(44, 46, P - 30);
  b.fireflies(49, 51, P - 30);
  b.lesson(42, 48, 'Saute, appuie sur Bas en l’air, puis tape Bas au sol pour lancer la boule : dorée, elle brise la terre fissurée', { key: 'down', at: { x: 48.5 * TILE, y: top(11) } });
  // Sortie du tunnel : deux tuiles à ciel ouvert avant la marche, sinon la tête cogne la roche au moment de sauter.
  b.fireflies(52, 53, P - 30);
  b.lesson(49, 54, 'Bravo ! Saute pour remonter la marche', { key: 'jump', at: { x: 55 * TILE, y: G } });

  // G. Lanterne : un mur fissuré qui s'effrite à son onde, puis une balise.
  b.ground(55, 70, 11);
  b.block(58, 61, 0, 8);
  b.block(58, 58, 9, 10, SECRET);
  b.shade(58, 61, 9, 10);
  b.fireflies(59, 61, G - 30, 'gold');
  b.lesson(55, 58, 'Lanterne : son onde fait s’effriter le mur fissuré', { key: 'lantern', at: { x: 58.5 * TILE, y: top(10) } });
  b.add('checkpoint', 64 * TILE, G);

  // H. Fleur : son rebond appuyé monte bien plus haut (fragment 2), puis le plateau.
  b.add('flower', 69.5 * TILE, G);
  for (let i = 1; i <= 5; i++) b.add('firefly', 69.5 * TILE, G - 40 - i * 44);
  b.add('fragment', 69.5 * TILE, G - 290, { index: 1 });
  // Le fragment est juste au-dessus de la fleur : il récompense un rebond droit, sans avancer ; on rejoint le plateau en
  // se dirigeant en l'air, à la descente. La fleur est à une tuile du plateau : sans planer, la descente suffit pour l'atteindre.
  b.lesson(65, 70, 'Arrête-toi sur la fleur en gardant Saut : le rebond monte tout droit, bien plus haut. En l’air, va vers le plateau', { key: 'jump', at: { x: 69.5 * TILE, y: G - 24 } });
  b.ground(71, 88, 8);

  // I. Levier et porte.
  const door = b.door(80, 8);
  b.block(79, 81, 0, 5);
  b.add('lever', 75 * TILE, top(8), { target: door.id });
  b.fireflies(72, 74, top(8) - 30);
  b.lesson(71, 79, 'Approche du levier et actionne-le : il ouvre la porte', { key: 'interact', at: { x: 75 * TILE, y: top(8) - 40 } });

  // J. Coffre (fragment 3).
  b.add('chest', 85 * TILE, top(8), { reward: 'fragment', index: 2 });
  b.lesson(82, 88, 'Ouvre le coffre : il cache un fragment de lanterne', { key: 'interact', at: { x: 85 * TILE, y: top(8) - 40 } });

  // K. Roncebulle, puis le portail.
  b.ground(89, 119, 11);
  b.add('roncebulle', 98 * TILE, G, { minX: 94 * TILE, maxX: 102 * TILE });
  b.arc(96, 100, G - 60, 40);
  b.lesson(89, 103, 'Une Roncebulle ! Saute par-dessus, sans la toucher', { key: 'jump' });
  b.fireflies(105, 108, G - 30);
  b.add('exit', 112 * TILE, G);
  b.lesson(104, 119, 'Entre dans le portail : l’entraînement est fini', { key: 'right', at: { x: 112 * TILE, y: G - 70 } });

  b.decor('ruin', 1, 33.5, G, { layer: 'far', scale: 1.4 });
  b.decor('ruin', 0, 114.5, G, { scale: 1 });
  b.add('animal', 9 * TILE, G - 60, { sheet: 'env_butterfly' });
  b.add('animal', 40 * TILE, G - 260, { sheet: 'env_bird' });
  b.add('animal', 92 * TILE, G, { sheet: 'env_squirrel' });
  b.dress(37);

  return b.build();
}
