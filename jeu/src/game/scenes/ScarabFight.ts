// Le scarabée roule-dune, mini-gardien du chapitre 2 des dunes chantantes (guide § 7 et § 8.4) : on ne le bat pas, on
// l'apaise. Vieux bousier inquiet qui ne lâche jamais sa boule de sable, il gratte le sol (avertissement : son couloir
// s'allume jusqu'au mur), puis pousse sa boule d'un mur de l'arène à l'autre. On l'esquive sur les corniches hautes, où il
// ne monte pas. Au bout de sa série, il s'essouffle contre le mur, les yeux mi-clos : c'est le moment de s'approcher et de
// le calmer avec la lanterne. Deux fois, et il sourit, apaisé.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 105 unités de haut (antennes comprises) et 110 de long, boule comprise. */
const SCALE = 0.56;
const FOOT = 452 / 460;
/** Le milieu du dessin (carapace et boule) est 10 px à droite du milieu de la case. */
const MID = 10;
/** Boîte qui blesse : le scarabée et sa boule, sans les antennes (plus basse que les corniches de l'arène, à 128 u du sol). */
const HALF = 50, TALL = 86, BALL_HALF = 50, BALL_TALL = 86;
/** Poussée : vitesse (u/s) à la première phase, en plus à chaque apaisement. */
const ROLL_SPEED = 280, ROLL_MORE = 50;

type State = 'intro' | 'pause' | 'warn' | 'roll' | 'crash' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';

/** Poussées par phase : une seule d'abord, puis un aller et retour. Il ne s'essouffle qu'après la dernière. */
const PATTERNS = [1, 2];

export class ScarabFight {
  x: number;
  private prevX: number;
  private facing = -1;
  private state: State = 'intro';
  private timer = 0;
  /** Apaisements : 0 à 2. */
  phase = 0;
  private rollsLeft = 0;
  /** Poussées esquivées : la consigne des corniches reste écrite les deux premières fois. */
  private dodged = 0;
  private hurtThisRoll = false;
  private passed = false;
  private readonly total = 2;

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  private boss: NonNullable<LevelData['boss']>;
  private sprite: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.x = this.prevX = this.boss.x;
    this.marker = scene.add.graphics().setDepth(2.3);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'mg16_idle', 0).setOrigin(0.5 + MID / 560, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('mg16_idle');
    this.rollsLeft = PATTERNS[0];
    host.onProgress(0, this.total);
  }

  /** Consigne : monter sur une corniche quand il va pousser ; le calmer quand il s'essouffle. */
  get hint(): string | null {
    if (this.state === 'recover') return 'Essoufflé, il ne fait plus mal : approche-toi et calme-le avec la lanterne';
    if ((this.state === 'warn' || this.state === 'roll') && this.dodged < 2) return 'Le scarabée va pousser sa boule d\'un mur à l\'autre : monte sur une corniche haute';
    return null;
  }

  private get ground() { return this.boss.groundY; }
  private get speed() { return (ROLL_SPEED + ROLL_MORE * this.phase) / (tuning.assisted ? 1.25 : 1); }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': case 'pause': case 'rise': s.play('mg16_idle', true); break;
      case 'warn': s.play('mg16_warn'); sfx('twigs', { rate: 0.6 }); sfx('creak', { rate: 1.1, vol: 0.7 }); break;
      case 'roll': s.play('mg16_push'); sfx('swipe', { rate: 0.55 }); this.hurtThisRoll = false; this.passed = false; break;
      case 'crash': s.anims.stop(); s.setTexture('mg16_warn', 3); break;
      case 'recover': s.play('mg16_tired'); sfx('creak', { rate: 0.6, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture('mg16_appease', 1); break;
      case 'appease': s.play('mg16_appease'); sfx('appease', { rate: 0.85 }); break;
      case 'calm': break;
    }
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x;
    this.timer += dt;
    const dx = p.centerX - this.x;
    // Tourné vers le panda ; collé à lui, vers le mur le plus loin (il pousse toujours à travers l'arène).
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
        if (this.timer >= 0.9 * assisted) this.go('roll');
        break;
      case 'roll': {
        this.x += this.facing * this.speed * dt;
        // Esquivé : il est passé sous le panda (ou derrière lui) sans le toucher.
        if (!this.passed && (this.x - p.centerX) * this.facing > BALL_HALF + p.w) {
          this.passed = true;
          if (!this.hurtThisRoll && !p.invulnerable) this.dodged++;
        }
        const end = this.facing > 0 ? this.boss.maxX : this.boss.minX;
        if ((this.x - end) * this.facing >= 0) {
          this.x = end;
          this.rollsLeft--;
          this.scene.cameras.main.shake(this.rollsLeft <= 0 ? 260 : 160, this.rollsLeft <= 0 ? 0.007 : 0.004);
          this.host.puff(this.x + this.facing * 40, g, 10);
          this.host.fx('fx_boom', this.x + this.facing * 44, g - 50, 0.6);
          sfx('land_heavy', { rate: 0.8 });
          if (this.rollsLeft <= 0) this.go('crash');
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
          this.rollsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
          this.go('pause');
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Debout ou en poussant, sa boule et ses pattes blessent ; essoufflé, touché ou apaisé, il est inoffensif.
    const ball = this.state === 'roll';
    if (this.state === 'intro' || this.state === 'pause' || this.state === 'warn' || ball) {
      const half = ball ? BALL_HALF : HALF, tall = ball ? BALL_TALL : TALL;
      if (overlaps(p.x, p.y, p.w, p.h, this.x - half, g - tall, half * 2, tall) && p.hurt(this.x)) this.hurtThisRoll = true;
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

  /** Le panda revient à l'entrée de l'arène : le scarabée reprend sa place, ses apaisements restent acquis. */
  onRespawn() {
    this.x = this.prevX = this.boss.x;
    this.rollsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite, g = this.ground;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha);
    // Dessiné tourné vers la droite, la boule devant lui.
    s.setFlipX(this.facing < 0).setOrigin(0.5 + (this.facing < 0 ? -MID : MID) / 560, FOOT).setPosition(x * RS, g * RS);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xb8fff0 : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xffc890);
    else s.clearTint();
    if (this.state === 'warn' || this.state === 'crash') s.x += Math.sin(time * 60) * 3;

    // Pendant l'avertissement, son couloir jusqu'au mur s'allume au sol (rouge corail : le sable est doré).
    const m = this.marker;
    m.clear();
    if (this.state === 'warn') {
      const pulse = 0.28 + 0.14 * Math.sin(time * 14);
      const x0 = this.x + this.facing * HALF, x1 = this.facing > 0 ? this.boss.maxX + BALL_HALF : this.boss.minX - BALL_HALF;
      const zx = Math.min(x0, x1), zw = Math.abs(x1 - x0), h = BALL_TALL * 0.5;
      m.fillStyle(0xff5a3c, pulse).fillRoundedRect(zx * RS, (g - h) * RS, zw * RS, h * RS, 14);
      m.lineStyle(5, 0xfff4e8, 0.9).strokeRoundedRect(zx * RS, (g - h) * RS, zw * RS, h * RS, 14);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    const ball = this.state === 'roll', half = ball ? BALL_HALF : HALF, tall = ball ? BALL_TALL : TALL;
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - half) * RS, (this.ground - tall) * RS, half * 2 * RS, tall * RS);
  }
}
