// Le Grand Poupon-poulie, mini-gardien du chapitre 2 du village perché (guide § 7 et § 8.4) : on ne le bat pas, on
// l'apaise. Pantin de bois géant suspendu à deux poulies, il roule le long du rail de l'atelier jusqu'au-dessus du
// panda, ramène ses bras en arrière (avertissement : sa marque s'allume au sol), se laisse tomber au bout de ses cordes,
// puis lance ses bras de part et d'autre : on s'écarte de la marque, et l'on se baisse (ou l'on saute) si l'on est à
// portée de bras. À la fin de chaque série, ses cordes s'emmêlent et il reste au sol : c'est le moment de le calmer avec
// la lanterne. Deux fois, et il ferme les yeux, apaisé.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : poulies comprises, 150 unités de haut (le pantin seul, trois fois le panda). */
const SCALE = 0.84;
/** Hauteur de l'image (u) : du haut des poulies au bas de la jupe ; le haut des poulies est à 4 px du haut de la case. */
const FIG = (357 * SCALE) / RS;
const TOP = 4 / 372;
/** Rail de l'atelier (u) : le haut du niveau, d'où partent les cordes. */
const RAIL = 56;
/** Au repos, le bas de sa jupe est REST u au-dessus du sol : hors de portée d'un saut. */
const REST = 190;
/** Corps qui blesse à la retombée : demi-largeur, hauteur. */
const HALF = 30, TALL = 104;
/** Bras lancés : portée de chaque côté (u) et bande qui blesse, au-dessus du sol (le panda baissé passe dessous). */
const ARM = 118, ARM_LOW = 30, ARM_HIGH = 66;
/** Vitesses (u/s) : sur le rail, à la chute, à la remontée. */
const TRACK = 130, TRACK_MORE = 30, DROP = 760, LIFT = 260;

type State = 'intro' | 'track' | 'warn' | 'drop' | 'swing' | 'lift' | 'tangled' | 'hit' | 'appease' | 'calm';

/** Chutes par série : deux d'abord, puis trois. Ses cordes s'emmêlent à la dernière. */
const PATTERNS = [2, 3];

export class PouponFight {
  x: number;
  /** Bas de la jupe (u). */
  y: number;
  private prevX: number;
  private prevY: number;
  private facing = -1;
  state: State = 'intro';
  timer = 0;
  /** Apaisements : 0 à 2. */
  phase = 0;
  private dropsLeft = 0;
  /** Chutes esquivées : la consigne reste écrite les deux premières fois. */
  private dodged = 0;
  private hurtThisDrop = false;
  /** Endroit de la retombée, fixé à la fin du suivi. */
  mark = 0;
  private readonly total = 2;

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  boss: NonNullable<LevelData['boss']>;
  private sprite: Phaser.GameObjects.Sprite;
  private ropes: Phaser.GameObjects.Graphics;
  private marker: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.x = this.prevX = this.mark = this.boss.x;
    this.y = this.prevY = this.boss.groundY - REST;
    this.marker = scene.add.graphics().setDepth(2.3);
    this.ropes = scene.add.graphics().setDepth(2.45);
    this.sprite = scene.add.sprite(this.x * RS, (this.y - FIG) * RS, 'mg07_idle', 0).setOrigin(0.5, TOP).setScale(SCALE).setDepth(2.5);
    this.sprite.play('mg07_idle');
    this.dropsLeft = PATTERNS[0];
    host.onProgress(0, this.total);
  }

  get hint(): string | null {
    if (this.state === 'tangled') return 'Ses cordes sont emmêlées : approche-toi et calme-le avec la lanterne';
    if (this.dodged >= 2) return null;
    if (this.state === 'swing') return 'Il lance ses bras : baisse-toi, ou saute par-dessus';
    if (this.state === 'track' || this.state === 'warn' || this.state === 'drop') return 'Le Poupon-poulie va se laisser tomber là où tu es : écarte-toi de la marque';
    return null;
  }

  private get ground() { return this.boss.groundY; }
  private get slow() { return tuning.assisted ? 1.3 : 1; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': case 'track': case 'lift': s.play('mg07_idle', true); break;
      case 'warn': s.play('mg07_warn'); sfx('creak', { rate: 0.8, vol: 0.8 }); break;
      case 'drop': s.anims.stop(); s.setTexture('mg07_swing', 0); sfx('swipe', { rate: 0.5 }); this.hurtThisDrop = false; break;
      case 'swing': s.play('mg07_swing'); sfx('swipe', { rate: 0.8 }); break;
      case 'tangled': s.play('mg07_tired'); sfx('creak', { rate: 0.5, vol: 0.8 }); break;
      case 'hit': s.anims.stop(); s.setTexture('mg07_appease', 1); break;
      case 'appease': s.play('mg07_appease'); sfx('appease', { rate: 0.9 }); break;
      case 'calm': break;
    }
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x; this.prevY = this.y;
    this.timer += dt;
    const rest = g - REST;
    const toward = (to: number, speed: number) => {
      const d = to - this.x;
      if (Math.abs(d) > 2) this.facing = d > 0 ? 1 : -1;
      this.x += Math.sign(d) * Math.min(Math.abs(d), speed * dt);
    };
    const target = Phaser.Math.Clamp(p.centerX, this.boss.minX, this.boss.maxX);

    switch (this.state) {
      case 'intro':
        if (this.timer > 1.4) this.go('track');
        break;
      case 'track':
        // Il roule sur son rail jusqu'au-dessus du panda ; au bout d'un moment, il se décide là où il est.
        toward(target, (TRACK + TRACK_MORE * this.phase) / this.slow);
        if (this.timer > (this.phase ? 1.1 : 1.5) && (Math.abs(target - this.x) < 30 || this.timer > 2.4)) { this.mark = this.x; this.go('warn'); }
        break;
      case 'warn':
        if (Math.abs(p.centerX - this.x) > 20) this.facing = p.centerX > this.x ? 1 : -1;
        if (this.timer >= 0.95 * this.slow) this.go('drop');
        break;
      case 'drop':
        this.y = Math.min(g, this.y + DROP * dt);
        if (this.y >= g) {
          this.y = g;
          this.scene.cameras.main.shake(180, 0.005);
          this.host.puff(this.x, g, 10);
          sfx('land_heavy', { rate: 0.9 });
          this.dropsLeft--;
          this.go('swing');
        }
        break;
      case 'swing':
        if (this.timer > 0.75) {
          if (!this.hurtThisDrop && !p.invulnerable) this.dodged++;
          if (this.dropsLeft <= 0) this.go('tangled'); else this.go('lift');
        }
        break;
      case 'lift':
        this.y = Math.max(rest, this.y - LIFT * dt);
        if (this.y <= rest) this.go('track');
        break;
      case 'tangled':
        // Emmêlé : il tire sur ses cordes et finit par se dégager.
        if (this.timer > (tuning.assisted ? 7 : 5)) { this.dropsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)]; this.go('lift'); }
        break;
      case 'hit':
        if (this.timer > 1.1) {
          if (this.phase >= this.total) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, g - 70, 1.5);
          } else {
            this.dropsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
            this.go('lift');
          }
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Il blesse en tombant et au sol (le corps), et pendant le lancer de bras (la bande des bras, de part et d'autre).
    if (this.state === 'drop' || this.state === 'swing') {
      const body = overlaps(p.x, p.y, p.w, p.h, this.x - HALF, this.y - TALL, HALF * 2, TALL);
      const k = this.timer / 0.75;
      const arms = this.state === 'swing' && k > 0.2 && k < 0.8
        && overlaps(p.x, p.y, p.w, p.h, this.x - ARM, g - ARM_HIGH, ARM * 2, ARM_HIGH - ARM_LOW);
      if ((body || arms) && p.hurt(this.x)) this.hurtThisDrop = true;
    }
  }

  /** Impulsion de lanterne : le calme s'il est emmêlé et à portée. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'tangled') return;
    if (Math.hypot(this.x - cx, this.ground - 50 - cy) > r + 50) return;
    // Difficile : deux apaisements par phase (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(this.phase);
    if (!half) this.phase++;
    sfx('appease', { vol: 0.7 });
    this.host.sparks(this.x, this.ground - 60, 22);
    this.host.fx('fx_calm', this.x, this.ground - 70, 1.2);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.total);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : le pantin remonte à sa place, ses apaisements restent acquis. */
  onRespawn() {
    this.x = this.prevX = this.boss.x;
    this.y = this.prevY = this.ground - REST;
    this.dropsLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite, g = this.ground;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha), y = Phaser.Math.Linear(this.prevY, this.y, alpha);
    // Dessiné tourné vers la droite. Il se balance sous son rail, penche dans le sens où il roule.
    s.setFlipX(this.facing < 0).setPosition(x * RS, (y - FIG) * RS);
    const swing = this.state === 'track' ? -this.facing * 0.07 + Math.sin(time * 5) * 0.025
      : this.state === 'intro' || this.state === 'lift' ? Math.sin(time * 2.4) * 0.04 : 0;
    s.setRotation(swing);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xfff0b8 : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xffc890);
    else s.clearTint();
    if (this.state === 'warn' || this.state === 'tangled') s.x += Math.sin(time * (this.state === 'warn' ? 60 : 9)) * 3;

    // Le rail et les deux cordes qui descendent jusqu'aux poulies.
    const r = this.ropes.clear();
    r.lineStyle(10, 0x7a4e2c, 1).lineBetween(this.boss.minX * RS - 160, RAIL * RS, this.boss.maxX * RS + 160, RAIL * RS);
    r.lineStyle(5, 0xc39a5c, 1);
    const top = (y - FIG) * RS + 6;
    for (const dx of [-24, 24]) r.lineBetween(s.x + dx * SCALE, RAIL * RS, s.x + dx * SCALE, top);

    // Pendant l'avertissement : sa marque au sol, le corps au milieu, la portée de ses bras de part et d'autre.
    const m = this.marker;
    m.clear();
    if (this.state === 'warn' || (this.state === 'track' && this.timer > 0.6)) {
      const strong = this.state === 'warn';
      const pulse = (strong ? 0.3 : 0.12) + 0.12 * Math.sin(time * 14);
      const mx = (this.state === 'warn' ? this.mark : x);
      m.fillStyle(0xffb85a, pulse * 0.55).fillRoundedRect((mx - ARM) * RS, (g - 18) * RS, ARM * 2 * RS, 18 * RS, 10);
      m.fillStyle(0xffb85a, pulse).fillRoundedRect((mx - HALF - 8) * RS, (g - 30) * RS, (HALF + 8) * 2 * RS, 30 * RS, 12);
      if (strong) m.lineStyle(5, 0xfff0c8, 0.9).strokeRoundedRect((mx - HALF - 8) * RS, (g - 30) * RS, (HALF + 8) * 2 * RS, 30 * RS, 12);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - HALF) * RS, (this.y - TALL) * RS, HALF * 2 * RS, TALL * RS);
    if (this.state === 'swing') g.strokeRect((this.x - ARM) * RS, (this.ground - ARM_HIGH) * RS, ARM * 2 * RS, (ARM_HIGH - ARM_LOW) * RS);
  }
}
