// Lancer l'entraînement (level/training.ts) : depuis l'accueil des nouveaux joueurs ou Réglages → Jeu.
import { fullscreenForPlay } from './fullscreen';
import { TRAINING_ID } from './level';
import { commands, hud } from './store';

export function startTraining() {
  fullscreenForPlay();
  hud.set({ settings: false, levelId: TRAINING_ID });
  commands.send('start');
}
