// Météo de décor (FX36 forêt, FX37 grottes, FX38 village) : quelques particules qui tombent devant et derrière le panda,
// autour de ce que montre la caméra. Pur décor : rien ne touche le panda, et la simulation (le robot, `stepSim`) n'en
// dépend pas ; elle avance au temps réel de l'affichage. Le violet étant réservé aux dangers, les éclats de cristal
// lilas de FX37 ne sont pas pris (ils ressembleraient aux stalactites qui tombent).
import type * as Phaser from 'phaser';

export type WeatherId = 'leaves' | 'rain' | 'gust' | 'drips' | 'petals' | 'shavings' | 'village-rain';

type Preset = {
  sheet: 'wx_forest' | 'wx_caves' | 'wx_village';
  frames: number[];
  /** Particules à l'écran (le tiers devant le panda, le reste derrière). */
  count: number;
  /** Vitesse de chute (u/s), au hasard entre les deux. */
  fall: [number, number];
  /** Vent (u/s, négatif vers la gauche). */
  wind: number;
  /** Balancement latéral (u) et vitesse de rotation (tours/s) : les feuilles et les pétales tournoient. */
  sway: number;
  spin: number;
  scale: [number, number];
  alpha: number;
  /** Gouttes de pluie : étirées en hauteur (un trait plutôt qu'une goutte posée). */
  stretch?: number;
};

const range = (a: number, n: number) => Array.from({ length: n }, (_, i) => a + i);

export const WEATHER: Record<WeatherId, Preset> = {
  leaves: { sheet: 'wx_forest', frames: range(0, 6), count: 18, fall: [32, 58], wind: -22, sway: 26, spin: 0.35, scale: [0.85, 1.15], alpha: 0.95 },
  rain: { sheet: 'wx_forest', frames: range(6, 6), count: 64, fall: [440, 540], wind: -60, sway: 0, spin: 0, scale: [0.45, 0.6], alpha: 0.75, stretch: 1.9 },
  gust: { sheet: 'wx_forest', frames: [...range(0, 6), ...range(18, 6)], count: 16, fall: [40, 70], wind: -150, sway: 18, spin: 0.6, scale: [0.8, 1.1], alpha: 0.95 },
  drips: { sheet: 'wx_caves', frames: [0, 1, 2, 4, 5], count: 16, fall: [280, 340], wind: 0, sway: 0, spin: 0, scale: [0.6, 0.75], alpha: 0.8, stretch: 1.3 },
  petals: { sheet: 'wx_village', frames: [...range(0, 6), ...range(6, 6)], count: 18, fall: [28, 52], wind: 28, sway: 24, spin: 0.3, scale: [0.75, 1], alpha: 0.95 },
  shavings: { sheet: 'wx_village', frames: [...range(12, 6), ...range(0, 6)], count: 18, fall: [36, 60], wind: 40, sway: 20, spin: 0.5, scale: [0.75, 1], alpha: 0.95 },
  'village-rain': { sheet: 'wx_village', frames: range(18, 6), count: 60, fall: [440, 540], wind: 50, sway: 0, spin: 0, scale: [0.45, 0.6], alpha: 0.75, stretch: 1.9 },
};

type Flake = { img: Phaser.GameObjects.Image; x: number; y: number; vy: number; phase: number; spin: number; front: boolean };

/** Les particules d'un niveau ; `update` les fait tomber dans la vue de la caméra, en pixels du monde. */
export class Weather {
  private flakes: Flake[] = [];
  private t = 0;

  private scene: Phaser.Scene;
  private p: Preset;
  /** Pixels par unité de jeu. */
  private rs: number;

  constructor(scene: Phaser.Scene, p: Preset, depthBack: number, depthFront: number, rs: number) {
    this.scene = scene; this.p = p; this.rs = rs;
    const view = scene.cameras.main.worldView;
    for (let i = 0; i < p.count; i++) {
      const front = i % 3 === 0;
      const frame = p.frames[i % p.frames.length];
      const s = p.scale[0] + Math.random() * (p.scale[1] - p.scale[0]);
      const img = scene.add.image(0, 0, p.sheet, frame).setDepth(front ? depthFront : depthBack)
        .setAlpha(front ? p.alpha : p.alpha * 0.8);
      const k = front ? s * 1.15 : s * 0.85;
      img.setScale(k, k * (p.stretch ?? 1));
      const f: Flake = { img, x: 0, y: 0, vy: 0, phase: Math.random() * Math.PI * 2, spin: (Math.random() < 0.5 ? -1 : 1) * p.spin, front };
      this.spawn(f, view, true);
      this.flakes.push(f);
    }
  }

  private spawn(f: Flake, view: Phaser.Geom.Rectangle, anywhere: boolean) {
    const m = 40;
    f.vy = (this.p.fall[0] + Math.random() * (this.p.fall[1] - this.p.fall[0])) * this.rs * (f.front ? 1.1 : 0.85);
    f.x = view.x - m + Math.random() * (view.width + 2 * m);
    f.y = anywhere ? view.y + Math.random() * view.height : view.y - m - Math.random() * 60;
    // Vent fort : une partie entre par le côté d'où il souffle.
    if (!anywhere && Math.abs(this.p.wind) > 80 && Math.random() < 0.5) {
      f.x = this.p.wind < 0 ? view.right + m : view.x - m;
      f.y = view.y + Math.random() * view.height * 0.8;
    }
  }

  update(dt: number) {
    const view = this.scene.cameras.main.worldView;
    this.t += dt;
    const wind = this.p.wind * this.rs;
    for (const f of this.flakes) {
      f.y += f.vy * dt;
      f.x += wind * (f.front ? 1.1 : 0.85) * dt;
      const sway = this.p.sway ? Math.sin(this.t * 1.6 + f.phase) * this.p.sway * this.rs : 0;
      const m = 60;
      if (f.y > view.bottom + m || f.x < view.x - 2 * m || f.x > view.right + 2 * m) this.spawn(f, view, false);
      f.img.setPosition(f.x + sway, f.y);
      if (this.p.spin) f.img.rotation += f.spin * Math.PI * 2 * dt;
      // Pluie et gouttes : penchées dans le sens du vent.
      else f.img.rotation = Math.atan2(-wind, f.vy) * 0.8;
    }
  }

  /** Cachée pendant la visite d'une pièce secrète (elle tombe dans la vue, pas dans le monde). */
  setVisible(visible: boolean) {
    for (const f of this.flakes) f.img.setVisible(visible);
  }

  destroy() {
    for (const f of this.flakes) f.img.destroy();
    this.flakes = [];
  }
}
