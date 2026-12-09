import * as Phaser from 'phaser';
import { loadManifest, RS, VIEW_H, VIEW_W } from './assets';
import { BootScene } from './scenes/BootScene';
import { LevelScene } from './scenes/LevelScene';
import { commands, hud } from './store';
import { isTraining } from './level';
import { furthestLevelId } from './save';

export async function createGame(parent: HTMLElement): Promise<Phaser.Game> {
  const manifest = await loadManifest();
  const game = new Phaser.Game({
    type: Phaser.WEBGL,
    parent,
    width: VIEW_W * RS,
    height: VIEW_H * RS,
    backgroundColor: '#1d2a24',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    // antialiasGL : le lissage des bords du contexte WebGL (4 passes par pixel) coûtait l'essentiel du dessin : 15 images/s
    // sur un Galaxy A55 et 22 sur un Mac à puce Intel, 60 sans lui. Il ne lisse que les bords des formes vectorielles
    // (pointillés, anneaux), sans différence visible ; les images restent lissées par `antialias` (filtrage des textures).
    render: { antialias: true, antialiasGL: false, roundPixels: false },
    input: { keyboard: false },
    audio: { noAudio: true }, // les sons passent par src/game/audio.ts, pas par Phaser
    callbacks: { preBoot: g => g.registry.set('manifest', manifest) },
    scene: [BootScene, LevelScene],
  });

  // Passage entre la carte et les niveaux. Les autres commandes sont écoutées par la scène de niveau.
  const off = commands.on(c => {
    if (c === 'next') {
      const next = hud.get().results?.next;
      if (!next) return;
      hud.set({ levelId: next });
    }
    if (c === 'start' || c === 'next') {
      hud.set({ screen: 'game', results: null, paused: false, prompt: null, tutoKey: null, boss: null });
      game.scene.start('level', { id: hud.get().levelId });
    } else if (c === 'map') {
      game.scene.stop('level');
      // Retour de l'entraînement : la carte s'ouvre sur le niveau le plus avancé, comme au lancement.
      const levelId = isTraining(hud.get().levelId) ? furthestLevelId() : hud.get().levelId;
      hud.set({ screen: 'map', levelId, results: null, paused: false, prompt: null, tutoKey: null, boss: null, packLoading: false, wide: false });
    }
  });
  game.events.once(Phaser.Core.Events.DESTROY, off);
  return game;
}
