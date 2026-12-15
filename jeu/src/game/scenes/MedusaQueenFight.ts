// La grande méduse de nuage, mini-gardienne du chapitre 2 des îles-nuages (guide § 7 et § 8.4) : on ne la bat pas, on
// l'apaise. Perdue et inquiète, elle flotte au-dessus de l'arène et suit le panda ; elle s'arrête au-dessus de lui, son
// regard se trouble (avertissement : la marque de sa pluie s'allume au sol), puis elle presse son chapeau et une averse
// tombe de ses tentacules sur la marque : on s'en écarte. À la fin de chaque série, épuisée, elle descend au ras du sol
// et ferme à demi les yeux : c'est le moment de la calmer avec la lanterne. Deux fois, et elle sourit, apaisée.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : chapeau et tentacules, environ 150 unités de haut (trois fois le panda). */
const SCALE = 0.85;
/** Centre de masse du dessin dans sa case (400 × 430, marge de 30 px en bas) : le point que suit le combat. */
const BODY = 200 / 430;
/** Au repos, le centre de son corps est FLOAT u au-dessus du sol : hors de portée d'un saut. */
const FLOAT = 215;
/** Épuisée, elle descend : centre du corps à TIRED u au-dessus du sol, à portée de lanterne. */
const TIRED = 92;
/** Averse : demi-largeur de la marque (u), puis de la seconde manche. */
const RAIN = 62, RAIN_MORE = 14;
/** Vitesses (u/s) : quand elle suit le panda, quand elle descend ou remonte. */
const TRACK = 120, TRACK_MORE = 30, SINK = 150;

type State = 'intro' | 'track' | 'warn' | 'rain' | 'sink' | 'tired' | 'hit' | 'rise' | 'appease' | 'calm';
type Drop = { x: number; y: number; vy: number; len: number };

/** Averses par série : deux d'abord, puis trois. Elle s'épuise à la dernière. */
const PATTERNS = [2, 3];

export class MedusaQueenFight {
  /** Centre du corps (u). */
  x: number;
  y: number;
  private prevX: number;
  private prevY: number;
  private facing = -1;
  state: State = 'intro';
  timer = 0;
  /** Apaisements : 0 à 2. */
  phase = 0;
  private rainsLeft = 0;
  /** Averses esquivées : la consigne reste écrite les deux premières fois. */
  private dodged = 0;
  private hurtThisRain = false;
  /** Milieu de la marque de l'averse, fixé à la fin du suivi. */
  mark = 0;
  private drops: Drop[] = [];
  private readonly total = 2;

  private player: Player;
  private host: FightHost;
  boss: NonNullable<LevelData['boss']>;
  private sprite: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;
  private rain: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.player = player; this.host = host;
    this.boss = level.boss!;
    this.x = this.prevX = this.mark = this.boss.x;
    this.y = this.prevY = this.boss.groundY - FLOAT;
    this.marker = scene.add.graphics().setDepth(2.3);
    this.rain = scene.add.graphics().setDepth(2.6);
    this.sprite = scene.add.sprite(this.x * RS, this.y * RS, 'mg10_idle', 0).setOrigin(0.5, BODY).setScale(SCALE).setDepth(2.5);
    this.sprite.play('mg10_idle');
    this.rainsLeft = PATTERNS[0];
    host.onProgress(0, this.total);
  }

  get hint(): string | null {
    if (this.state === 'tired') return 'Épuisée, elle descend : approche-toi et calme-la avec la lanterne';
    if (this.dodged >= 2) return null;
    if (this.state === 'track' || this.state === 'warn' || this.state === 'rain') return 'La grande méduse va faire pleuvoir là où tu es : écarte-toi de la marque';
    return null;
  }

  private get ground() { return this.boss.groundY; }
  private get slow() { return tuning.assisted ? 1.3 : 1; }
  private get half() { return RAIN + RAIN_MORE * this.phase; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': case 'track': case 'rise': s.play('mg10_idle', true); break;
      case 'warn': s.play('mg10_warn'); sfx('creak', { rate: 1.6, vol: 0.5 }); break;
      case 'rain': s.play('mg10_rain'); sfx('splash', { rate: 1.3, vol: 0.6 }); this.hurtThisRain = false; break;
      case 'sink': case 'tired': s.play('mg10_tired', true); if (state === 'tired') sfx('creak', { rate: 0.6, vol: 0.6 }); break;
      case 'hit': s.anims.stop(); s.setTexture('mg10_appease', 1); break;
      case 'appease': s.play('mg10_appease'); sfx('appease', { rate: 1.2 }); break;
      case 'calm': break;
    }
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x; this.prevY = this.y;
    this.timer += dt;
    const float = g - FLOAT;
    const target = Phaser.Math.Clamp(p.centerX, this.boss.minX, this.boss.maxX);
    const toward = (to: number, speed: number) => {
      const d = to - this.x;
      if (Math.abs(d) > 2) this.facing = d > 0 ? 1 : -1;
      this.x += Math.sign(d) * Math.min(Math.abs(d), speed * dt);
    };
    const bob = (base: number, amp: number) => { this.y = base + amp * Math.sin(this.timer * 2.6); };

    switch (this.state) {
      case 'intro':
        bob(float, 6);
        if (this.timer > 1.4) this.go('track');
        break;
      case 'track':
        // Elle glisse dans l'air jusqu'au-dessus du panda ; au bout d'un moment, elle s'arrête là où elle est.
        toward(target, (TRACK + TRACK_MORE * this.phase) / this.slow);
        bob(float, 6);
        if (this.timer > (this.phase ? 1.1 : 1.5) && (Math.abs(target - this.x) < 26 || this.timer > 2.6)) { this.mark = this.x; this.go('warn'); }
        break;
      case 'warn':
        this.y = Phaser.Math.Linear(this.y, float, Math.min(1, dt * 6));
        if (Math.abs(p.centerX - this.x) > 20) this.facing = p.centerX > this.x ? 1 : -1;
        if (this.timer >= 0.95 * this.slow) this.go('rain');
        break;
      case 'rain': {
        // L'averse tombe de ses tentacules sur toute la marque, puis s'arrête.
        const live = this.timer >= 0.15 && this.timer <= 1.25;
        if (live) {
          for (let k = 0; k < 3; k++) {
            if (Math.random() > dt * 70) continue;
            this.drops.push({ x: this.mark + (Math.random() * 2 - 1) * (this.half - 6), y: this.y + 50, vy: 480 + Math.random() * 120, len: 14 + Math.random() * 10 });
          }
          if (overlaps(p.x, p.y, p.w, p.h, this.mark - this.half, this.y + 40, this.half * 2, g - this.y - 40) && p.hurt(this.mark)) this.hurtThisRain = true;
        }
        if (this.timer > 1.55) {
          if (!this.hurtThisRain && !p.invulnerable) this.dodged++;
          this.rainsLeft--;
          if (this.rainsLeft <= 0) this.go('sink'); else this.go('track');
        }
        break;
      }
      case 'sink':
        // Épuisée, elle descend doucement au ras du sol.
        this.y = Math.min(g - TIRED, this.y + SINK * dt);
        if (this.y >= g - TIRED) this.go('tired');
        break;
      case 'tired':
        this.y = g - TIRED + 4 * Math.sin(this.timer * 1.8);
        // Reposée, elle remonte et recommence.
        if (this.timer > (tuning.assisted ? 7 : 5)) { this.rainsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)]; this.go('rise'); }
        break;
      case 'hit':
        if (this.timer > 1.1) {
          if (this.phase >= this.total) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, this.y, 1.5);
          } else {
            this.rainsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
            this.go('rise');
          }
        }
        break;
      case 'rise':
        this.y = Math.max(float, this.y - SINK * dt);
        if (this.y <= float) this.go('track');
        break;
      case 'appease':
        // Apaisée, elle remonte un peu et sourit.
        this.y = Phaser.Math.Linear(this.y, g - FLOAT + 30, Math.min(1, dt * 1.5));
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm':
        this.y = g - FLOAT + 30 + 5 * Math.sin(this.timer * 2);
        break;
    }

    // Gouttes de l'averse : elles tombent et éclatent au sol.
    for (const d of this.drops) { d.y += d.vy * dt; }
    for (const d of this.drops) if (d.y >= g) this.host.puff(d.x, g, 1);
    this.drops = this.drops.filter(d => d.y < g);
  }

  /** Impulsion de lanterne : la calme si elle est épuisée et à portée. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'tired') return;
    if (Math.hypot(this.x - cx, this.y - cy) > r + 60) return;
    // Difficile : deux apaisements par phase (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(this.phase);
    if (!half) this.phase++;
    sfx('appease', { vol: 0.7, rate: 1.1 });
    this.host.sparks(this.x, this.y, 22);
    this.host.fx('fx_calm', this.x, this.y, 1.2);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.total);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : elle remonte à sa place, ses apaisements restent acquis. */
  onRespawn() {
    this.drops = [];
    this.x = this.prevX = this.boss.x;
    this.y = this.prevY = this.ground - FLOAT;
    this.rainsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite, g = this.ground;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha), y = Phaser.Math.Linear(this.prevY, this.y, alpha);
    // Dessinée tournée vers la droite.
    s.setFlipX(this.facing < 0).setPosition(x * RS, y * RS);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xdff0ff : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xbfd8ff);
    else s.clearTint();
    if (this.state === 'warn') s.x += Math.sin(time * 50) * 2;

    // La marque de l'averse au sol : pâle pendant le suivi, vive pendant l'avertissement et l'averse.
    const m = this.marker;
    m.clear();
    const strong = this.state === 'warn' || (this.state === 'rain' && this.timer <= 1.25);
    if (strong || (this.state === 'track' && this.timer > 0.6)) {
      const mx = this.state === 'track' ? x : this.mark, h = this.half;
      const pulse = (strong ? 0.32 : 0.12) + 0.12 * Math.sin(time * 14);
      m.fillStyle(0x8fc8ff, pulse).fillRoundedRect((mx - h) * RS, (g - 22) * RS, h * 2 * RS, 22 * RS, 12);
      if (strong) m.lineStyle(5, 0xe6f4ff, 0.9).strokeRoundedRect((mx - h) * RS, (g - 22) * RS, h * 2 * RS, 22 * RS, 12);
    }

    // L'averse : des traits bleu pâle qui tombent.
    const r = this.rain;
    r.clear();
    for (const d of this.drops) {
      r.lineStyle(4, 0xcfe8ff, 0.85).lineBetween(d.x * RS, (d.y - d.len) * RS, d.x * RS, d.y * RS);
    }
  }

  debug(gr: Phaser.GameObjects.Graphics) {
    if (this.state === 'rain') gr.lineStyle(2, 0xff4466, 1).strokeRect((this.mark - this.half) * RS, (this.y + 40) * RS, this.half * 2 * RS, (this.ground - this.y - 40) * RS);
  }
}
