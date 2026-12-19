import * as Phaser from 'phaser';
import { loadManifest, RS, VIEW_H, VIEW_W } from './assets';
import { BootScene } from './scenes/BootScene';
import { LevelScene } from './scenes/LevelScene';
import { commands, hud } from './store';
import { entryTexts } from './loadingText';
import { isTraining, levelInfo } from './level';
import { furthestLevelId, markLevelOpened } from './save';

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
      // Première ouverture d'un niveau : sa carte d'entrée tout de suite, avant que la scène ne charge et ne construise
      // le niveau (voir LevelScene.init). Les fois suivantes, le niveau part directement (la carte de chargement des
      // images d'un lieu reste, elle, pour un premier passage sur cet appareil).
      const info = levelInfo(hud.get().levelId);
      const first = !isTraining(info.id) && markLevelOpened(info.id);
      const entryAt = first ? performance.now() : 0;
      hud.set({ screen: 'game', results: null, paused: false, prompt: null, tutoKey: null, boss: null,
        levelName: info.name, packLoading: first, packProgress: 0, packFetch: false, entryAt,
        entrySteps: [entryTexts(info.id).build, entryTexts(info.id).music] });
      game.scene.start('level', first ? { id: info.id, entry: entryAt } : { id: info.id });
    } else if (c === 'map') {
      game.scene.stop('level');
      // Retour de l'entraînement : la carte s'ouvre sur le niveau le plus avancé, comme au lancement. Depuis la fenêtre
      // « Niveau terminé », elle s'ouvre sur le niveau suivant (celui du bouton « Niveau suivant »), pas sur celui
      // qu'on vient de finir ; depuis la pause, sur le niveau en cours.
      const { levelId: current, results } = hud.get();
      const levelId = isTraining(current) ? furthestLevelId() : results?.next ?? current;
      hud.set({ screen: 'map', levelId, results: null, paused: false, prompt: null, tutoKey: null, boss: null, packLoading: false, packFetch: false, entryAt: 0, wide: false });
    } else if (c === 'finale') {
      // Scène de fin (`ui/finale`) : depuis l'écran de fin du dernier niveau, ou Réglages → Revoir. Elle ramène à la carte.
      game.scene.stop('level');
      hud.set({ screen: 'finale', settings: false, results: null, paused: false, prompt: null, tutoKey: null, boss: null, packLoading: false, packFetch: false, entryAt: 0, wide: false });
    }
  });
  game.events.once(Phaser.Core.Events.DESTROY, off);
  return game;
}
