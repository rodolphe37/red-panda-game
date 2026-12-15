// Le bouquetin de glace, mini-gardien du chapitre 2 des cimes de givre (guide § 7 et § 8.4) : on ne le bat pas, on
// l'apaise. Jeune bouquetin aux cornes de glace, plus fougueux que méchant : il baisse la tête et racle la neige
// (avertissement : son couloir s'allume jusqu'au mur), puis charge d'un mur de l'arène à l'autre. On l'esquive sur les
// corniches hautes, où il ne monte pas. Au bout de sa série, il s'essouffle contre le mur, tête basse : c'est le moment de
// s'approcher et de le calmer avec la lanterne. Deux fois, et il se couche, apaisé.
// L'Écho des bois (MG28), mini-gardien du chapitre 2 du sanctuaire, se bat de même (`IbexLook`) : jeune cerf de feutre
// aux bois en volutes, souvenir de la forêt, il gratte le sol puis traverse l'arène d'un bond à l'autre.
import * as Phaser from 'phaser';
import { sfx, type SfxId } from '../audio';
import { RS } from '../assets';
import type { LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 115 unités de haut (cornes ou bois compris, sous les corniches à 128 u) et 100 de long,
 *  comme le scarabée roule-dune : deux fois et demie la taille du panda. */
const SCALE = 0.5;
const FOOT = 512 / 520;
/** Boîte qui blesse, debout : hauteur (sans le haut des cornes ou des bois, plus bas que les corniches de l'arène, à
 *  128 u du sol) ; en charge, tête basse, un peu plus longue. */
const TALL = 84, BALL_HALF = 54, BALL_TALL = 82;

/**
 * Ce qui change d'un mini-gardien à l'autre : préfixe de ses planches (`_idle`, `_warn`, `_charge`, `_tired`,
 * `_appease`), milieu du dessin (px de la case, le corps sans la tête), demi-largeur de la boîte qui blesse debout (u),
 * consigne de la charge, teintes de l'avertissement et du calme, couleur du couloir de charge au sol, sons de
 * l'avertissement.
 */
export type IbexLook = {
  key: string; mid: number; half: number; warnHint: string; warnTint: number; hitTint: number; lane: number;
  warnSfx: [SfxId, number][];
};
/** Le bouquetin de glace (MG19) : couloir rouge corail, la neige étant blanche et bleue. */
export const IBEX: IbexLook = {
  key: 'mg19', mid: -10, half: 46, warnHint: 'Le bouquetin va charger d\'un mur à l\'autre : monte sur une corniche haute',
  warnTint: 0xc8e4ff, hitTint: 0xb8fff0, lane: 0xff5a3c, warnSfx: [['twigs', 0.8], ['creak', 1.3]],
};
/** L'Écho des bois (MG28) : plus étroit de corps, bien droit dans sa case ; couloir pourpre (le danger du sanctuaire,
 *  sur la pierre ivoire). */
export const WOOD_ECHO: IbexLook = {
  key: 'mg28', mid: 0, half: 40, warnHint: 'L\'Écho des bois va bondir d\'un mur à l\'autre : monte sur une corniche haute',
  warnTint: 0xfff0c8, hitTint: 0xfff4d0, lane: 0x9a3cc8, warnSfx: [['twigs', 1.1], ['creak', 1.5]],
};
/** Charge : vitesse (u/s) à la première phase, en plus à chaque apaisement. */
const ROLL_SPEED = 290, ROLL_MORE = 50;

type State = 'intro' | 'pause' | 'warn' | 'roll' | 'crash' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';

/** Charges par phase : une seule d'abord, puis un aller et retour. Il ne s'essouffle qu'après la dernière. */
const PATTERNS = [1, 2];

export class IbexFight {
  x: number;
  private prevX: number;
  private facing = -1;
  private state: State = 'intro';
  private timer = 0;
  /** Apaisements : 0 à 2. */
  phase = 0;
  private rollsLeft = 0;
  /** Charges esquivées : la consigne des corniches reste écrite les deux premières fois. */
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
  private look: IbexLook;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost, look: IbexLook = IBEX) {
    this.scene = scene; this.player = player; this.host = host; this.look = look;
    this.boss = level.boss!;
    this.x = this.prevX = this.boss.x;
    this.marker = scene.add.graphics().setDepth(2.3);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, `${look.key}_idle`, 0).setOrigin(0.5 + look.mid / 600, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play(`${look.key}_idle`);
    this.rollsLeft = PATTERNS[0];
    host.onProgress(0, this.total);
  }

  /** Consigne : monter sur une corniche quand il va charger ; le calmer quand il s'essouffle. */
  get hint(): string | null {
    if (this.state === 'recover') return 'Essoufflé, il ne fait plus mal : approche-toi et calme-le avec la lanterne';
    if ((this.state === 'warn' || this.state === 'roll') && this.dodged < 2) return this.look.warnHint;
    return null;
  }

  private get ground() { return this.boss.groundY; }
  private get speed() { return (ROLL_SPEED + ROLL_MORE * this.phase) / (tuning.assisted ? 1.25 : 1); }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite, k = this.look.key;
    switch (state) {
      case 'intro': case 'pause': case 'rise': s.play(`${k}_idle`, true); break;
      case 'warn': {
        s.play(`${k}_warn`);
        const [[a, ra], [b, rb]] = this.look.warnSfx;
        sfx(a, { rate: ra }); sfx(b, { rate: rb, vol: 0.6 });
        break;
      }
      case 'roll': s.play(`${k}_charge`); sfx('swipe', { rate: 0.6 }); this.hurtThisRoll = false; this.passed = false; break;
      case 'crash': s.anims.stop(); s.setTexture(`${k}_warn`, 3); break;
      case 'recover': s.play(`${k}_tired`); sfx('creak', { rate: 0.6, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture(`${k}_appease`, 1); break;
      case 'appease': s.play(`${k}_appease`); sfx('appease', { rate: 0.85 }); break;
      case 'calm': break;
    }
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x;
    this.timer += dt;
    const dx = p.centerX - this.x;
    // Tourné vers le panda ; collé à lui, vers le mur le plus loin (il charge toujours à travers l'arène).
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

    // Debout ou en charge, ses cornes et ses sabots blessent ; essoufflé, touché ou apaisé, il est inoffensif.
    const ball = this.state === 'roll';
    if (this.state === 'intro' || this.state === 'pause' || this.state === 'warn' || ball) {
      const half = ball ? BALL_HALF : this.look.half, tall = ball ? BALL_TALL : TALL;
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

  /** Le panda revient à l'entrée de l'arène : le bouquetin reprend sa place, ses apaisements restent acquis. */
  onRespawn() {
    this.x = this.prevX = this.boss.x;
    this.rollsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite, g = this.ground;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha);
    // Dessiné tourné vers la droite.
    const mid = this.look.mid;
    s.setFlipX(this.facing < 0).setOrigin(0.5 + (this.facing < 0 ? -mid : mid) / 600, FOOT).setPosition(x * RS, g * RS);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? this.look.hitTint : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : this.look.warnTint);
    else s.clearTint();
    if (this.state === 'warn' || this.state === 'crash') s.x += Math.sin(time * 60) * 3;

    // Pendant l'avertissement, son couloir jusqu'au mur s'allume au sol (`lane`).
    const m = this.marker;
    m.clear();
    if (this.state === 'warn') {
      const pulse = 0.28 + 0.14 * Math.sin(time * 14);
      const x0 = this.x + this.facing * this.look.half, x1 = this.facing > 0 ? this.boss.maxX + BALL_HALF : this.boss.minX - BALL_HALF;
      const zx = Math.min(x0, x1), zw = Math.abs(x1 - x0), h = BALL_TALL * 0.5;
      m.fillStyle(this.look.lane, pulse).fillRoundedRect(zx * RS, (g - h) * RS, zw * RS, h * RS, 14);
      m.lineStyle(5, 0xfff4e8, 0.9).strokeRoundedRect(zx * RS, (g - h) * RS, zw * RS, h * RS, 14);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    const ball = this.state === 'roll', half = ball ? BALL_HALF : this.look.half, tall = ball ? BALL_TALL : TALL;
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - half) * RS, (this.ground - tall) * RS, half * 2 * RS, tall * RS);
  }
}
