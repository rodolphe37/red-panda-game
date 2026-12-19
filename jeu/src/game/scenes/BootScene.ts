import * as Phaser from 'phaser';
import type { Manifest } from '../assets';
import { TRAINING_ID, LEVELS, isBonus } from '../level';
import { followCurrentLevel, resumeLevelId } from '../save';
import { commands, hud } from '../store';
import { ensureAnims } from './anims';

/** Charge le tronc commun des images, crée les animations, puis laisse la main à l'écran d'accueil. */
export class BootScene extends Phaser.Scene {
  constructor() { super('boot'); }

  preload() {
    const manifest = this.registry.get('manifest') as Manifest;
    const base = import.meta.env.BASE_URL;
    // Les lots « boss » et « dom » ne sont pas chargés ici : arène à la demande, interface par le navigateur.
    for (const [key, s] of Object.entries(manifest.sprites)) {
      if (!s.pack) this.load.spritesheet(key, base + s.file, { frameWidth: s.frameWidth, frameHeight: s.frameHeight });
    }
    for (const [key, im] of Object.entries(manifest.images)) if (!im.pack) this.load.image(key, base + im.file);
    this.load.on('progress', (p: number) => hud.set({ loading: p }));
  }

  create() {
    ensureAnims(this);

    // Textures dessinées : halo de lumière et grain de poussière.
    if (!this.textures.exists('glow')) {
      const c = this.textures.createCanvas('glow', 256, 256)!;
      const g = c.context.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, 'rgba(255,214,120,1)');
      g.addColorStop(0.35, 'rgba(255,190,80,0.45)');
      g.addColorStop(1, 'rgba(255,170,60,0)');
      c.context.fillStyle = g;
      c.context.fillRect(0, 0, 256, 256);
      c.refresh();
      const d = this.textures.createCanvas('dust', 32, 32)!;
      const dg = d.context.createRadialGradient(16, 16, 0, 16, 16, 16);
      dg.addColorStop(0, 'rgba(236,222,196,0.9)');
      dg.addColorStop(1, 'rgba(236,222,196,0)');
      d.context.fillStyle = dg;
      d.context.fillRect(0, 0, 32, 32);
      d.refresh();
      // Bouffée de vapeur blanche (geysers et grilles des forges) : le halo est doré, la vapeur doit rester blanche.
      const v = this.textures.createCanvas('steam', 128, 128)!;
      const vg = v.context.createRadialGradient(64, 64, 0, 64, 64, 64);
      vg.addColorStop(0, 'rgba(255,255,255,0.95)');
      vg.addColorStop(0.45, 'rgba(250,248,250,0.6)');
      vg.addColorStop(1, 'rgba(245,242,246,0)');
      v.context.fillStyle = vg;
      v.context.fillRect(0, 0, 128, 128);
      v.refresh();
    }

    // L'accueil d'abord ; la carte s'ouvrira sur le niveau en cours (le plus avancé si l'appareil n'en garde pas).
    hud.set({ loading: 1, ready: true, screen: 'home', levelId: resumeLevelId() });
    followCurrentLevel();

    // En développement : « ?niveau=w01-02 » ouvre directement un niveau.
    if (import.meta.env.DEV) {
      const id = new URLSearchParams(location.search).get('niveau');
      if (id && (LEVELS.some(l => l.id === id) || isBonus(id) || id === TRAINING_ID)) { hud.set({ levelId: id }); commands.send('start'); }
    }
  }
}
