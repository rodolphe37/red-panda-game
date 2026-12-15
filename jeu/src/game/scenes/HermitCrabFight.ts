// Le crabe-ermite géant, mini-gardien du chapitre 2 de la lagune des coraux (guide § 7 et § 8.4) : on ne le bat pas, on
// l'apaise. Gros bernard-l'ermite perdu qui porte une petite épave en guise de coquille, plus inquiet que méchant : il lève
// ses pinces (avertissement : son couloir s'allume jusqu'au mur), les abat sur le sable, ce qui lance une vague au ras du
// sol, puis traverse l'arène d'un mur à l'autre. On l'esquive sur les corniches hautes, où ni la vague ni lui ne montent
// (resté au sol, on saute la vague, mais pas le crabe). Au bout de sa série, il s'essouffle contre le mur, les yeux
// mi-clos : c'est le moment de s'approcher et de le calmer avec la lanterne. Deux fois, et il sourit, apaisé.
// Le golem de lave froide (MG25), mini-gardien du chapitre 2 des forges, fait de même (`GOLEM`) : il lève les poings,
// frappe le sol (une onde de roche court au ras du sol), puis traverse l'arène de son pas lourd.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 115 unités de haut (mât compris, sous les corniches à 128 u) et 120 de long, comme le
 *  bouquetin de glace : deux fois et demie la taille du panda. Case des planches : 600 × 520, pieds à 512. */
const SCALE = 0.5;
const FOOT = 512 / 520;
/** Traversée : vitesse (u/s) à la première phase, en plus à chaque apaisement. Il marche : moins vite que la charge du
 *  bouquetin. */
const WALK_SPEED = 210, WALK_MORE = 40;
/** Vague de sable lancée par la frappe : vitesse, hauteur et demi-largeur de ce qui blesse (comme celle de Corallène). */
const WAVE_SPEED = 300, WAVE_H = 24, WAVE_HALF = 15;
/** Frappe : les pinces touchent le sable SLAM_HIT s après le début du geste ; il se met en marche SLAM_TIME s après. */
const SLAM_HIT = 0.22, SLAM_TIME = 0.6;

/** Ce qui change d'un mini-gardien à l'autre : ses images, sa boîte, ses consignes, la couleur de sa vague. */
export type CrossLook = {
  /** Animations : attente, avertissement, frappe, marche, essoufflé, apaisement ; image du choc contre le mur et du coup
   *  de lanterne ([planche, image]). */
  idle: string; warn: string; slam: string; walk: string; tired: string; appease: string;
  crash: [string, number]; hit: [string, number];
  half: number; tall: number;
  /** Consignes : la frappe et la traversée, la vague. */
  hintWalk: string; hintWave: string;
  /** Teinte de l'avertissement, couleurs de la vague (dessous, corps, contour, crête, embruns). */
  warnTint: number; wave: [number, number, number, number, number];
  /** Son de la vague au moment de la frappe. */
  waveSound: 'splash' | 'crack';
};

/** Crabe-ermite géant (MG22) : boîte du corps, des pinces et de la coque, sans le mât. */
const HERMIT: CrossLook = {
  idle: 'mg22_idle', warn: 'mg22_warn', slam: 'mg22_slam', walk: 'mg22_walk', tired: 'mg22_tired', appease: 'mg22_appease',
  crash: ['mg22_act', 1], hit: ['mg22_appease', 1], half: 50, tall: 84,
  hintWalk: 'Le crabe-ermite va frapper le sable, puis traverser : monte sur une corniche haute',
  hintWave: 'Saute par-dessus la vague de sable',
  warnTint: 0xc8fff4, wave: [0xa8743e, 0xe8c48c, 0x8a5a2c, 0x4fd0c8, 0xffffff], waveSound: 'splash',
};

/** Golem de lave froide (MG25) : ~115 u de haut (sous les corniches à 128 u), boîte de son corps de basalte ; sa vague est
 *  une onde de roche aux fissures de braise. */
export const GOLEM: CrossLook = {
  idle: 'mg25_idle', warn: 'mg25_warn', slam: 'mg25_slam', walk: 'mg25_walk', tired: 'mg25_tired', appease: 'mg25_appease',
  crash: ['mg25_slam', 2], hit: ['mg25_appease', 1], half: 40, tall: 100,
  hintWalk: 'Le golem va frapper le sol, puis traverser : monte sur une corniche haute',
  hintWave: 'Saute par-dessus l\'onde de roche',
  warnTint: 0xffd2a8, wave: [0x3a2c28, 0x6a524a, 0x261a18, 0xff7a32, 0xffd890], waveSound: 'crack',
};

type State = 'intro' | 'pause' | 'warn' | 'slam' | 'walk' | 'crash' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Wave = { x: number; prevX: number; dir: number; passed: boolean };

/** Traversées par phase : une seule d'abord, puis un aller et retour. Il ne s'essouffle qu'après la dernière. */
const PATTERNS = [1, 2];

export class HermitCrabFight {
  x: number;
  private prevX: number;
  private facing = -1;
  state: State = 'intro';
  private timer = 0;
  /** Apaisements : 0 à 2. */
  phase = 0;
  private walksLeft = 0;
  private struck = false;
  /** Traversées et vagues esquivées : leurs consignes restent écrites les deux premières fois. */
  private dodged = 0;
  private dodgedWaves = 0;
  private hurtThisWalk = false;
  private passed = false;
  private readonly total = 2;
  private waves: Wave[] = [];
  private width: number;

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  boss: NonNullable<LevelData['boss']>;
  private sprite: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;
  private fxg: Phaser.GameObjects.Graphics;
  private look: CrossLook;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost, look: CrossLook = HERMIT) {
    this.scene = scene; this.player = player; this.host = host; this.look = look;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.x = this.prevX = this.boss.x;
    this.marker = scene.add.graphics().setDepth(2.3);
    this.fxg = scene.add.graphics().setDepth(2.6);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, look.idle, 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play(look.idle);
    this.walksLeft = PATTERNS[0];
    host.onProgress(0, this.total);
  }

  /** Consigne : monter sur une corniche quand il lève ses pinces ; sauter la vague si l'on est resté au sol ; le calmer
   *  quand il s'essouffle. */
  get hint(): string | null {
    if (this.state === 'recover') return 'Essoufflé, il ne fait plus mal : approche-toi et calme-le avec la lanterne';
    if ((this.state === 'warn' || this.state === 'slam' || this.state === 'walk') && this.dodged < 2) {
      return this.look.hintWalk;
    }
    if (this.waves.length && this.dodgedWaves < 2) return this.look.hintWave;
    return null;
  }

  private get ground() { return this.boss.groundY; }
  private get speed() { return (WALK_SPEED + WALK_MORE * this.phase) / (tuning.assisted ? 1.25 : 1); }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite, lk = this.look;
    switch (state) {
      case 'intro': case 'pause': case 'rise': s.play(lk.idle, true); break;
      case 'warn': s.play(lk.warn); sfx('creak', { rate: 0.7, vol: 0.7 }); sfx(lk.waveSound, { rate: 0.7, vol: 0.35 }); break;
      case 'slam': s.play(lk.slam); this.struck = false; break;
      case 'walk': s.play(lk.walk); sfx('swipe', { rate: 0.5 }); this.hurtThisWalk = false; this.passed = false; break;
      case 'crash': s.anims.stop(); s.setTexture(lk.crash[0], lk.crash[1]); break;
      case 'recover': s.play(lk.tired); sfx('creak', { rate: 0.55, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture(lk.hit[0], lk.hit[1]); break;
      case 'appease': s.play(lk.appease); sfx('appease', { rate: 0.85 }); break;
      case 'calm': break;
    }
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x;
    this.timer += dt;
    const dx = p.centerX - this.x;
    // Tourné vers le panda ; collé à lui, vers le mur le plus loin (il traverse toujours l'arène).
    const face = () => {
      if (Math.abs(dx) > 30) this.facing = dx > 0 ? 1 : -1;
      else this.facing = this.x - this.boss.minX > this.boss.maxX - this.x ? -1 : 1;
    };
    const assisted = tuning.assisted ? 1.3 : 1;

    switch (this.state) {
      case 'intro':
        face();
        if (this.timer > 1.5) this.go('pause');
        break;
      case 'pause':
        face();
        if (this.timer > (this.phase >= 1 ? 0.5 : 0.8)) this.go('warn');
        break;
      case 'warn':
        if (this.timer >= 0.9 * assisted) this.go('slam');
        break;
      case 'slam':
        if (!this.struck && this.timer >= SLAM_HIT) {
          // Les pinces s'abattent : le sable tremble, une vague part devant lui vers le mur.
          this.struck = true;
          this.scene.cameras.main.shake(180, 0.005);
          this.host.puff(this.x + this.facing * (this.look.half + 10), g, 10);
          sfx('land_heavy', { rate: 0.75 });
          sfx(this.look.waveSound, { rate: 0.8, vol: 0.5 });
          const from = this.x + this.facing * (this.look.half + 10);
          this.waves.push({ x: from, prevX: from, dir: this.facing, passed: false });
        }
        if (this.timer >= SLAM_TIME * assisted) this.go('walk');
        break;
      case 'walk': {
        this.x += this.facing * this.speed * dt;
        // Esquivé : il est passé sous le panda (ou derrière lui) sans le toucher.
        if (!this.passed && (this.x - p.centerX) * this.facing > this.look.half + p.w) {
          this.passed = true;
          if (!this.hurtThisWalk && !p.invulnerable) this.dodged++;
        }
        const end = this.facing > 0 ? this.boss.maxX : this.boss.minX;
        if ((this.x - end) * this.facing >= 0) {
          this.x = end;
          this.walksLeft--;
          this.scene.cameras.main.shake(this.walksLeft <= 0 ? 240 : 140, this.walksLeft <= 0 ? 0.006 : 0.004);
          this.host.puff(this.x + this.facing * 44, g, 10);
          sfx('land_heavy', { rate: 0.7 });
          if (this.walksLeft <= 0) this.go('crash');
          else { this.facing = -this.facing; this.go('pause'); }
        }
        break;
      }
      case 'crash':
        if (this.timer > 0.45) this.go('recover');
        break;
      case 'recover':
        if (this.timer > (tuning.assisted ? 7 : 5)) this.go('rise');
        break;
      case 'hit':
        if (this.timer > 1.1) {
          if (this.phase >= this.total) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, g - 60, 1.5);
          } else this.go('rise');
        }
        break;
      case 'rise':
        if (this.timer > 0.5) {
          this.walksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
          this.go('pause');
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Vagues de sable : elles courent jusqu'au mur, au ras du sol.
    const speed = (WAVE_SPEED + 20 * this.phase) / assisted;
    for (const w of this.waves) {
      w.prevX = w.x;
      w.x += w.dir * speed * dt;
      if (overlaps(p.x, p.y, p.w, p.h, w.x - WAVE_HALF, g - WAVE_H, WAVE_HALF * 2, WAVE_H)) { if (p.hurt(w.x)) w.passed = true; }
      else if (!w.passed && (w.x - p.centerX) * w.dir > WAVE_HALF + p.w) { w.passed = true; if (!p.invulnerable) this.dodgedWaves++; }
    }
    this.waves = this.waves.filter(w => w.x > 8 && w.x < this.width - 8);

    // Debout, en frappe ou en marche, ses pinces et ses pattes blessent ; essoufflé, touché ou apaisé, il est inoffensif.
    if (this.state === 'intro' || this.state === 'pause' || this.state === 'warn' || this.state === 'slam' || this.state === 'walk') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - this.look.half, g - this.look.tall, this.look.half * 2, this.look.tall) && p.hurt(this.x)) this.hurtThisWalk = true;
    }
  }

  /** Impulsion de lanterne : le calme s'il est essoufflé et à portée. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    if (Math.hypot(this.x - cx, this.ground - 40 - cy) > r + 40) return;
    // Difficile : deux apaisements par phase (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(this.phase);
    if (!half) this.phase++;
    sfx('appease', { vol: 0.7 });
    this.host.sparks(this.x, this.ground - 50, 22);
    this.host.fx('fx_calm', this.x, this.ground - 60, 1.2);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.total);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : le crabe reprend sa place, ses apaisements restent acquis. */
  onRespawn() {
    this.x = this.prevX = this.boss.x;
    this.waves = [];
    this.walksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite, g = this.ground;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha);
    // Dessiné tourné vers la droite.
    s.setFlipX(this.facing < 0).setPosition(x * RS, g * RS);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xffe2c8 : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : this.look.warnTint);
    else s.clearTint();
    if (this.state === 'warn' || this.state === 'crash') s.x += Math.sin(time * 60) * 3;

    // Pendant l'avertissement, son couloir jusqu'au mur s'allume au sol. Le sable est rose et l'eau turquoise : la zone de
    // danger est d'un rouge vif, cernée de blanc (comme chez Corallène).
    const m = this.marker;
    m.clear();
    if (this.state === 'warn') {
      // Plus opaque que chez Corallène : ici la zone passe devant l'eau turquoise du fond, où un rouge léger vire au gris.
      const pulse = 0.46 + 0.14 * Math.sin(time * 14);
      const x0 = this.x + this.facing * this.look.half, x1 = this.facing > 0 ? this.boss.maxX + this.look.half : this.boss.minX - this.look.half;
      const zx = Math.min(x0, x1), zw = Math.abs(x1 - x0), h = this.look.tall * 0.5;
      m.fillStyle(0xe8203c, pulse).fillRoundedRect(zx * RS, (g - h) * RS, zw * RS, h * RS, 14);
      m.lineStyle(5, 0xfff8f0, 0.95).strokeRoundedRect(zx * RS, (g - h) * RS, zw * RS, h * RS, 14);
    }

    // Vague de sable, à la taille de ce qui blesse (24 u de haut) : sable sombre soulevé, crête claire, écume turquoise et
    // embruns devant. Le sol est du même sable : le dessous plus foncé et la crête cernée la détachent.
    const f = this.fxg, k = RS, [under, body, rim, crest, spray] = this.look.wave;
    f.clear();
    for (const w of this.waves) {
      const wx = Phaser.Math.Linear(w.prevX, w.x, alpha) * RS, gy = g * RS, d = w.dir;
      const wob = Math.sin(time * 18 + w.x * 0.05) * 2 * k;
      f.fillStyle(under, 0.95).fillEllipse(wx - d * 4 * k, gy - 4 * k, 66 * k, 18 * k);
      f.fillStyle(body, 1).fillEllipse(wx + d * 4 * k, gy - 11 * k, 42 * k, 22 * k + wob);
      f.lineStyle(2 * k, rim, 0.9).strokeEllipse(wx + d * 4 * k, gy - 11 * k, 42 * k, 22 * k + wob);
      f.fillStyle(crest, 0.95).fillEllipse(wx + d * 10 * k, gy - 21 * k, 24 * k, 9 * k);
      f.fillStyle(spray, 0.95).fillCircle(wx + d * 18 * k, gy - 25 * k, 3 * k).fillCircle(wx + d * 24 * k, gy - 18 * k, 2.2 * k)
        .fillCircle(wx + d * 12 * k, gy - 27 * k, 1.8 * k);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - this.look.half) * RS, (this.ground - this.look.tall) * RS, this.look.half * 2 * RS, this.look.tall * RS);
    for (const w of this.waves) g.strokeRect((w.x - WAVE_HALF) * RS, (this.ground - WAVE_H) * RS, WAVE_HALF * 2 * RS, WAVE_H * RS);
  }
}
