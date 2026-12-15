// La grenouille de nacre géante, mini-gardienne du chapitre 2 du marais lunaire (guide § 7 et § 8.4) : on ne la bat pas,
// on l'apaise. Vieille et inquiète, elle bondit vers le panda : elle gonfle ses joues en se ramassant (avertissement : la
// marque de sa retombée s'allume au sol, là où se tient le panda), bondit, et retombe sur la marque en lançant une onde de
// chaque côté (on s'écarte, puis on saute les ondes). Au bout de chaque série, essoufflée, elle s'assied, les yeux mi-clos :
// c'est le moment de la calmer avec la lanterne. Deux fois, et elle sourit, apaisée.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 150 unités de haut et de long (trois fois le panda). */
const SCALE = 0.75;
const FOOT = 452 / 460;
/** Corps : demi-largeur et hauteur de la boîte qui blesse (un peu plus petite que le dessin). */
const HALF = 64, TALL = 120;
/** Ondes de la retombée : vitesse, hauteur et demi-largeur de ce qui blesse ; elles partent LAND_GAP s après. */
const WAVE_SPEED = 250, WAVE_H = 22, WAVE_HALF = 15, LAND_GAP = 0.4;
/** Bond : durée et hauteur (le panda passe dessous en courant). */
const LEAP_TIME = 0.85, LEAP_HEIGHT = 210;
/** Avertissement (joues qui gonflent) et repos (assise, essoufflée). */
const WARN = 0.9, TIRED = 5;

type State = 'intro' | 'pause' | 'warn' | 'jump' | 'land' | 'tired' | 'hit' | 'rise' | 'appease' | 'calm';
type Wave = { x: number; prevX: number; dir: number; speed: number; delay: number; wait: number; passed: boolean };

/** Bonds par série : deux d'abord, puis trois. Elle s'essouffle au dernier. */
const PATTERNS = [2, 3];

export class GiantFrogFight {
  x: number;
  private prevX: number;
  private lift = 0;
  private prevLift = 0;
  facing = -1;
  state: State = 'intro';
  timer = 0;
  /** Apaisements : 0 à 2. */
  phase = 0;
  /** Comme pour Sélunacre, pour la conduite du robot : son seul geste est le bond. */
  readonly attack = 'leap' as const;
  private leapsLeft = 0;
  private leapFrom = 0;
  leapTo = 0;
  waves: Wave[] = [];
  /** Bonds esquivés : la consigne reste écrite les deux premières fois. */
  private dodged = 0;
  private readonly total = 2;

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  boss: NonNullable<LevelData['boss']>;
  private width: number;
  private sprite: Phaser.GameObjects.Sprite;
  private shadow: Phaser.GameObjects.Ellipse;
  private marker: Phaser.GameObjects.Graphics;
  private fxg: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.x = this.prevX = this.boss.x;
    this.marker = scene.add.graphics().setDepth(7);
    this.fxg = scene.add.graphics().setDepth(6);
    this.shadow = scene.add.ellipse(this.x * RS, (this.boss.groundY - 2) * RS, 270, 32, 0x0a1428, 0.45).setDepth(2.4).setVisible(false);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'mg13_idle', 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('mg13_idle');
    this.leapsLeft = PATTERNS[0];
    host.onProgress(0, this.total);
  }

  get hint(): string | null {
    if (this.state === 'tired') return 'Essoufflée, elle ne fait plus mal : approche et calme-la avec la lanterne';
    if ((this.state === 'warn' || this.state === 'jump') && this.dodged < 2) return 'Elle gonfle ses joues : écarte-toi de la marque, puis saute les ondes';
    return null;
  }

  private get ground() { return this.boss.groundY; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': case 'pause': case 'rise': s.play('mg13_idle', true); break;
      case 'warn': s.play('mg13_warn'); sfx('creak', { rate: 0.9 }); break;
      case 'jump': s.anims.stop(); s.setTexture('mg13_jump', 2); sfx('jump', { rate: 0.55, vol: 0.7 }); break;
      case 'land': s.anims.stop(); s.setTexture('mg13_jump', 4); break;
      case 'tired': s.play('mg13_tired'); sfx('creak', { rate: 0.6, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture('mg13_appease', 1); break;
      case 'appease': s.play('mg13_appease'); sfx('appease', { rate: 0.85 }); break;
      case 'calm': break;
    }
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x;
    this.prevLift = this.lift;
    this.timer += dt;
    const dx = p.centerX - this.x;
    const face = () => { if (Math.abs(dx) > 6) this.facing = dx > 0 ? 1 : -1; };
    const assisted = tuning.assisted ? 1.3 : 1;

    switch (this.state) {
      case 'intro':
        face();
        if (this.timer > 1.5) this.go('pause');
        break;
      case 'pause':
        face();
        if (this.timer > (this.phase >= 1 ? 0.6 : 0.8)) {
          // Elle retombera là où le panda se tient maintenant : la marque ne bouge plus ensuite.
          this.leapFrom = this.x;
          this.leapTo = Phaser.Math.Clamp(p.centerX, this.boss.minX, this.boss.maxX);
          this.go('warn');
        }
        break;
      case 'warn':
        if (this.timer >= WARN * assisted) this.go('jump');
        break;
      case 'jump': {
        const t = Math.min(1, this.timer / LEAP_TIME);
        this.x = Phaser.Math.Linear(this.leapFrom, this.leapTo, t);
        this.lift = Math.sin(Math.PI * t) * LEAP_HEIGHT;
        if (Math.abs(this.leapTo - this.leapFrom) > 4) this.facing = this.leapTo > this.leapFrom ? 1 : -1;
        this.sprite.setFrame(t < 0.45 ? 2 : 3);
        if (t >= 1) {
          this.lift = 0;
          this.scene.cameras.main.shake(240, 0.006);
          this.host.puff(this.x - 64, g, 8); this.host.puff(this.x + 64, g, 8);
          sfx('land_heavy', { rate: 0.7 });
          const speed = (WAVE_SPEED + 30 * this.phase) / assisted;
          for (const dir of [1, -1]) {
            const from = this.x + dir * HALF;
            this.waves.push({ x: from, prevX: from, dir, speed, delay: LAND_GAP * assisted, wait: LAND_GAP * assisted, passed: false });
          }
          if (Math.abs(p.centerX - this.leapTo) > HALF + p.w) this.dodged++;
          this.go('land');
        }
        break;
      }
      case 'land':
        if (this.timer >= 0.25) this.sprite.setFrame(5);
        if (this.timer >= 0.7) {
          face();
          this.leapsLeft--;
          this.go(this.leapsLeft <= 0 ? 'tired' : 'pause');
        }
        break;
      case 'tired':
        if (this.timer > TIRED * assisted) this.go('rise');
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
          this.leapsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
          this.go('pause');
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Ondes : elles courent jusqu'au bord de l'arène.
    for (const w of this.waves) {
      w.prevX = w.x;
      if (w.delay > 0) {
        w.delay -= dt;
        if (w.delay <= 0) { this.host.puff(w.x, g, 5); sfx('thud', { rate: 0.9, vol: 0.6 }); }
        continue;
      }
      w.x += w.dir * w.speed * dt;
      if (overlaps(p.x, p.y, p.w, p.h, w.x - WAVE_HALF, g - WAVE_H, WAVE_HALF * 2, WAVE_H)) { if (p.hurt(w.x)) w.passed = true; }
      else if (!w.passed && (w.x - p.centerX) * w.dir > WAVE_HALF + p.w) w.passed = true;
    }
    this.waves = this.waves.filter(w => w.x > 8 && w.x < this.width - 8);

    // Le toucher fait mal tant qu'elle est debout ou en l'air ; essoufflée, touchée ou apaisée, elle est inoffensive.
    if (this.state === 'intro' || this.state === 'pause' || this.state === 'warn' || this.state === 'jump' || this.state === 'land') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - HALF, g - this.lift - TALL, HALF * 2, TALL)) p.hurt(this.x);
    }
  }

  /** Impulsion de lanterne : la calme si elle est à portée et essoufflée. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'tired') return;
    if (Math.hypot(this.x - cx, this.ground - 50 - cy) > r + HALF) return;
    // Difficile : deux apaisements par phase (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(this.phase);
    if (!half) this.phase++;
    this.waves = [];
    sfx('appease', { vol: 0.7 });
    this.host.sparks(this.x, this.ground - 60, 22);
    this.host.fx('fx_calm', this.x, this.ground - 60, 1.3);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.total);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : elle reprend sa place, ses apaisements restent acquis. */
  onRespawn() {
    this.waves = [];
    this.x = this.prevX = this.boss.x;
    this.lift = this.prevLift = 0;
    this.leapsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite, g = this.ground;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha), lift = Phaser.Math.Linear(this.prevLift, this.lift, alpha);
    // Dessinée tournée vers la droite.
    s.setFlipX(this.facing < 0).setPosition(x * RS, (g - lift) * RS);
    const still = this.state === 'intro' || this.state === 'pause' || this.state === 'calm';
    s.setScale(SCALE, SCALE * (still ? 1 + 0.012 * Math.sin(time * 2.4) : 1));
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xd4e8ff : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xb8d8ff);
    else s.clearTint();
    if (this.state === 'warn') s.x += Math.sin(time * 60) * 3;
    this.shadow.setVisible(this.state === 'jump').setPosition(x * RS, (g - 2) * RS).setScale(1 - 0.45 * (lift / LEAP_HEIGHT));

    // Marque de la retombée : bleu lunaire clair, cernée de blanc.
    const m = this.marker;
    m.clear();
    if (this.state === 'warn' || this.state === 'jump') {
      const a = this.state === 'jump' ? 0.6 : 0.3 + 0.14 * Math.sin(time * 14);
      m.fillStyle(0x9cc4ff, a).fillEllipse(this.leapTo * RS, (g - 3) * RS, (HALF * 2 + 30) * RS, 26);
      m.lineStyle(5, 0xeef6ff, 0.95).strokeEllipse(this.leapTo * RS, (g - 3) * RS, (HALF * 2 + 30) * RS, 26);
    }

    // Ondes de la retombée : arcs de nacre.
    const f = this.fxg;
    f.clear();
    for (const w of this.waves) {
      const wx = Phaser.Math.Linear(w.prevX, w.x, alpha) * RS, gy = g * RS;
      const grow = w.delay > 0 ? 0.3 + 0.7 * (1 - w.delay / w.wait) : 1;
      f.lineStyle(7, 0xeef6ff, 0.9 * grow).beginPath();
      f.arc(wx - w.dir * 8, gy, WAVE_H * 2 * grow, w.dir > 0 ? -Math.PI / 2 : Math.PI, w.dir > 0 ? 0 : -Math.PI / 2);
      f.strokePath();
      f.lineStyle(4, 0x9cc4ff, 0.7 * grow).beginPath();
      f.arc(wx - w.dir * 26, gy, WAVE_H * 1.4 * grow, w.dir > 0 ? -Math.PI / 2 : Math.PI, w.dir > 0 ? 0 : -Math.PI / 2);
      f.strokePath();
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - HALF) * RS, (this.ground - this.lift - TALL) * RS, HALF * 2 * RS, TALL * RS);
    g.lineStyle(2, 0xb07cff, 1);
    for (const w of this.waves) if (w.delay <= 0) g.strokeRect((w.x - WAVE_HALF) * RS, (this.ground - WAVE_H) * RS, WAVE_HALF * 2 * RS, WAVE_H * RS);
  }
}
