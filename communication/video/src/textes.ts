// Tous les textes de la bande-annonce, par langue.
export type Lang = 'fr' | 'en';

export const TEXTES = {
  fr: {
    bientot: 'Prochainement disponible',
    genre: 'Un jeu de plateforme en 2D',
    histoireTitre: 'L’histoire',
    histoire: [
      'Autrefois, de grandes lanternes veillaient sur la forêt des lucioles.',
      'Une nuit, elles se sont éteintes une à une. Les lucioles ont fui, et la forêt s’est assombrie.',
      'Au creux d’une racine, un petit panda roux a trouvé une lanterne encore allumée.',
      'Sa lumière à la sacoche, il part rallumer les lanternes perdues.',
    ],
    enRoute: 'En route !',
    rubans: { l1: 'Niveau 1 · Sentier des lucioles', l2: 'Niveau 2 · Les racines dorées', gardien: 'Le gardien · Sylvandre' },
    notes: {
      lanterne: 'Un éclat de lanterne, et l’ennemi se calme',
      fleur: 'Fleurs élastiques, coffres, passages secrets…',
      lumiere: 'La lumière révèle le chemin',
      gardien: 'Apaise le gardien, sans jamais le combattre',
    },
    atouts: ['Jeu de plateforme en 2D', 'Sur téléphone et ordinateur'],
    chantier: 'Jeu en cours de développement',
  },
  en: {
    bientot: 'Coming soon',
    genre: 'A 2D platformer',
    histoireTitre: 'The story',
    histoire: [
      'Long ago, great lanterns watched over the Firefly Forest.',
      'One night, they went out one by one. The fireflies fled, and the forest grew dark.',
      'In the hollow of a root, a little red panda found a lantern that still glowed.',
      'With its light in his satchel, he sets out to relight the lost lanterns.',
    ],
    enRoute: 'Let’s go!',
    rubans: { l1: 'Level 1 · Firefly Trail', l2: 'Level 2 · The Golden Roots', gardien: 'The guardian · Sylvandre' },
    notes: {
      lanterne: 'One flash of the lantern calms your foes',
      fleur: 'Bouncy flowers, chests, secret paths…',
      lumiere: 'Light reveals the way',
      gardien: 'Soothe the guardian, never fight him',
    },
    atouts: ['A 2D platformer', 'On phone and computer'],
    chantier: 'Game in development',
  },
} as const;

export type Textes = (typeof TEXTES)[Lang];
