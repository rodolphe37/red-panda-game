// Le crabe-géode royal, mini-gardien du chapitre 2 des grottes (guide § 7 et § 8.4) : on ne le bat pas, on l'apaise.
// Il ne marche pas : il frappe le sol de ses pinces, et une vague de cristaux court vers le panda (on saute
// par-dessus) ; ou il bondit et retombe à l'endroit marqué (on s'en écarte), en lançant une vague de chaque côté.
// Chaque geste est annoncé. Après sa série il s'essouffle : c'est le moment de faire résonner un prisme avec la
// lanterne. Deux prismes rallumés, et il retrouve son calme.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : 250 px de haut sur les planches, soit environ 100 unités à l'écran. */
const SCALE = 0.8;
const FOOT = 292 / 300;
const PRISM_SCALE = 0.62;
/** Corps : demi-largeur et hauteur de la boîte qui blesse (un peu plus petite que le dessin). */
const HALF = 40, TALL = 84;
/** Vague de cristaux : vitesse, hauteur et demi-largeur de ce qui blesse, espacement des pointes dessinées. */
const WAVE_SPEED = 270, WAVE_H = 24, WAVE_HALF = 13, SPIKE_GAP = 22;
/** Bond : durée et hauteur (le panda passe dessous en courant). */
const LEAP_TIME = 0.75, LEAP_HEIGHT = 150;
/**
 * Seconde vague de la frappe double : elle part DOUBLE_GAP s après la première, le temps de retomber du premier saut
 * (0,72 s en l'air) et de ressauter. Vagues de la retombée : elles attendent LAND_GAP s avant de partir.
 */
const DOUBLE_GAP = 0.95, LAND_GAP = 0.45;

type State = 'intro' | 'pause' | 'warn' | 'attack' | 'jump' | 'land' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Attack = 'slam' | 'double' | 'leap';
type Prism = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; lit: boolean };
/** `delay` : temps avant le départ (la pointe grossit sur place, pour qu'on la voie venir) ; `wait` : ce délai au départ. */
type Wave = { x: number; prevX: number; dir: number; delay: number; wait: number; passed: boolean };

/** Enchaînements par phase : d'abord la vague seule, puis le bond et la vague double. */
const PATTERNS: Attack[][] = [
  ['slam', 'slam'],
  ['slam', 'leap', 'double'],
];

export class RoyalCrabFight {
  x: number;
  private prevX: number;
  /** Hauteur au-dessus du sol pendant le bond. */
  private lift = 0;
  private prevLift = 0;
  private facing = -1;
  private state: State = 'intro';
  private timer = 0;
  /** Prismes rallumés : 0 à 2. */
  phase = 0;
  private attack: Attack = 'slam';
  private step_ = 0;
  private attacksLeft = 0;
  private struck = 0;
  private leapFrom = 0;
  private leapTo = 0;
  private waves: Wave[] = [];
  private prisms: Prism[] = [];
  /** Vagues sautées et bonds esquivés : leurs consignes restent écrites les deux premières fois. */
  private dodgedWaves = 0;
  private dodgedLeaps = 0;

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  private boss: NonNullable<LevelData['boss']>;
  private width: number;
  private sprite: Phaser.GameObjects.Sprite;
  private shadow: Phaser.GameObjects.Ellipse;
  private marker: Phaser.GameObjects.Graphics;
  private spikes: Phaser.GameObjects.Image[] = [];

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.x = this.prevX = this.boss.x;
    this.marker = scene.add.graphics().setDepth(7);
    this.shadow = scene.add.ellipse(this.x * RS, (this.boss.groundY - 2) * RS, 150, 22, 0x1a1030, 0.4).setDepth(2.4).setVisible(false);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'mg04_idle', 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('mg04_idle');
    for (const def of level.entities) {
      if (def.type !== 'prism') continue;
      const glow = scene.add.image(def.x * RS, (def.y - 44) * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
        .setTint(0x7fe9ff).setDepth(4).setAlpha(0).setScale(1.1);
      const sprite = scene.add.sprite(def.x * RS, (def.y + 1) * RS, 'prism', 0).setOrigin(0.5, 256 / 260).setScale(PRISM_SCALE).setDepth(2);
      this.prisms.push({ def, sprite, glow, lit: false });
    }
    // Pointes de la vague : une rangée sur toute l'arène, couchées dans le sol ; chacune se dresse au passage du front.
    for (let x = SPIKE_GAP / 2, i = 0; x < this.width; x += SPIKE_GAP, i++) {
      this.spikes.push(scene.add.image(x * RS, (this.boss.groundY + 3) * RS, 'cv_spike_up', i % 3).setOrigin(0.5, 180 / 184)
        .setScale(0.3).setFlipX(i % 2 === 0).setDepth(6).setVisible(false));
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.prisms.length);
  }

  /** Consigne : faire résonner un prisme pendant qu'il s'essouffle ; et le nom de chaque geste, les deux premières fois. */
  get hint(): string | null {
    if (this.state === 'recover') {
      // Le prisme qui reste est derrière lui : on dit qu'essoufflé, il se laisse dépasser.
      const side = this.player.centerX - this.x;
      const near = this.prisms.some(k => !k.lit && (k.def.x - this.x) * side > 0);
      return near ? 'Fais résonner un prisme avec la lanterne' : 'Essoufflé, il ne fait plus mal : passe devant lui et fais résonner le prisme';
    }
    if (this.state === 'warn' || this.state === 'attack' || this.state === 'jump') {
      if (this.attack === 'leap') return this.dodgedLeaps < 2 ? 'Le crabe royal bondit : écarte-toi de la marque, puis saute les vagues' : null;
      return this.dodgedWaves < 2 ? 'Saute par-dessus la vague de cristaux' : null;
    }
    return null;
  }

  private get ground() { return this.boss.groundY; }
  private get pattern() { return PATTERNS[Math.min(this.phase, PATTERNS.length - 1)]; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': case 'pause': case 'rise': s.play('mg04_idle', true); break;
      case 'warn': s.play('mg04_warn'); sfx('creak', { rate: 1.35 }); break;
      case 'attack': s.play('mg04_strike'); sfx('swipe', { rate: 0.75 }); break;
      case 'jump': s.anims.stop(); s.setTexture('mg04_strike', 1); sfx('jump', { rate: 0.6, vol: 0.5 }); break;
      case 'land': s.play('mg04_strike'); break;
      case 'recover': s.play('mg04_tired'); sfx('creak', { rate: 0.6, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture('mg04_appease', 2); break;
      case 'appease': s.play('mg04_appease'); sfx('appease', { rate: 0.95 }); break;
      case 'calm': break;
    }
  }

  private spawnWave(from: number, dir: number, delay = 0) {
    this.waves.push({ x: from, prevX: from, dir, delay, wait: delay, passed: false });
  }

  /** Les pinces touchent le sol : la grotte tremble, la vague part du côté du panda. */
  private strike(delay = 0) {
    this.spawnWave(this.x + this.facing * 58, this.facing, delay);
    this.scene.cameras.main.shake(180, 0.004);
    this.host.puff(this.x + this.facing * 58, this.ground, 8);
    sfx('thud', { rate: 0.8 });
  }

  private endAttack() {
    this.attacksLeft--;
    this.go(this.attacksLeft <= 0 ? 'recover' : 'pause');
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
        if (this.timer > (this.phase >= 1 ? 0.55 : 0.8)) {
          this.attack = this.pattern[this.step_++ % this.pattern.length];
          if (this.attack === 'leap') {
            // Il retombe là où le panda se tient au moment de l'avertissement : la marque ne bouge plus ensuite.
            this.leapFrom = this.x;
            this.leapTo = Phaser.Math.Clamp(p.centerX, this.boss.minX, this.boss.maxX);
          }
          this.struck = 0;
          this.go('warn');
        }
        break;
      case 'warn':
        if (this.attack !== 'leap') face();
        if (this.timer >= 0.9 * assisted) this.go(this.attack === 'leap' ? 'jump' : 'attack');
        break;
      case 'attack':
        // Les pinces touchent le sol à la troisième image du geste ; la vague double en lance une seconde.
        if (this.struck === 0 && this.timer >= 0.27) { this.struck = 1; this.strike(); }
        if (this.attack === 'double' && this.struck === 1 && this.timer >= 0.27) { this.struck = 2; this.spawnWave(this.x + this.facing * 58, this.facing, DOUBLE_GAP * assisted); }
        if (this.timer >= (this.attack === 'double' ? 0.6 + DOUBLE_GAP * assisted : 0.75)) this.endAttack();
        break;
      case 'jump': {
        const t = Math.min(1, this.timer / LEAP_TIME);
        this.x = Phaser.Math.Linear(this.leapFrom, this.leapTo, t);
        this.lift = Math.sin(Math.PI * t) * LEAP_HEIGHT;
        if (t >= 1) {
          this.lift = 0;
          face();
          this.scene.cameras.main.shake(240, 0.006);
          this.host.puff(this.x - 40, g, 8); this.host.puff(this.x + 40, g, 8);
          sfx('land_heavy', { rate: 0.7 });
          this.spawnWave(this.x + 58, 1, LAND_GAP * assisted); this.spawnWave(this.x - 58, -1, LAND_GAP * assisted);
          if (Math.abs(p.centerX - this.leapTo) > HALF + p.w) this.dodgedLeaps++;
          this.go('land');
        }
        break;
      }
      case 'land':
        if (this.timer >= 0.7) this.endAttack();
        break;
      case 'recover':
        if (this.timer > (tuning.assisted ? 7 : 5)) this.go('rise');
        break;
      case 'hit':
        if (this.timer > 1.1) {
          if (this.phase >= this.prisms.length) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, g - 60, 1.5);
          } else this.go('rise');
        }
        break;
      case 'rise':
        if (this.timer > 0.5) {
          this.attacksLeft = this.pattern.length;
          this.step_ = 0;
          this.go('pause');
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Vagues de cristaux : elles courent jusqu'au mur. Apaisé ou touché, le crabe n'en a plus : elles retombent.
    const speed = (WAVE_SPEED + 20 * this.phase) / assisted;
    for (const w of this.waves) {
      w.prevX = w.x;
      if (w.delay > 0) {
        w.delay -= dt;
        if (w.delay <= 0) { this.host.puff(w.x, g, 6); sfx('thud', { rate: 0.9, vol: 0.7 }); }
        continue;
      }
      w.x += w.dir * speed * dt;
      if (overlaps(p.x, p.y, p.w, p.h, w.x - WAVE_HALF, g - WAVE_H, WAVE_HALF * 2, WAVE_H)) { if (p.hurt(w.x)) w.passed = true; }
      else if (!w.passed && (w.x - p.centerX) * w.dir > WAVE_HALF + p.w) { w.passed = true; if (!p.invulnerable) this.dodgedWaves++; }
    }
    this.waves = this.waves.filter(w => w.x > 8 && w.x < this.width - 8);

    // Le toucher fait mal tant qu'il est debout ou en l'air ; essoufflé, touché ou apaisé, il est inoffensif.
    if (this.state === 'intro' || this.state === 'pause' || this.state === 'warn' || this.state === 'attack' || this.state === 'jump' || this.state === 'land') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - HALF, g - this.lift - TALL, HALF * 2, TALL)) p.hurt(this.x);
    }
  }

  /** Impulsion de lanterne : fait résonner un prisme à portée, seulement pendant que le crabe royal s'essouffle. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    const prism = this.prisms.find(k => !k.lit && Math.hypot(k.def.x - cx, k.def.y - 40 - cy) <= r + 30);
    if (!prism) return;
    // Difficile : deux ondes pour chacun ; la première le laisse à demi éveillé (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(prism);
    if (!half) prism.lit = true;
    sfx('lumi', { rate: 0.8 + 0.12 * this.phase });
    sfx('appease', { vol: 0.7 });
    if (!half) prism.sprite.play('prism_wake');
    if (!half) this.phase++;
    this.waves = [];
    this.host.sparks(prism.def.x, prism.def.y - 40, 22);
    this.host.fx('fx_calm', this.x, this.ground - 60, 1.2);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.prisms.length);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : le crabe royal reprend sa place, les prismes rallumés le restent. */
  onRespawn() {
    this.waves = [];
    this.x = this.prevX = this.boss.x;
    this.lift = this.prevLift = 0;
    this.attacksLeft = this.pattern.length;
    this.step_ = 0;
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite, g = this.ground;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha), lift = Phaser.Math.Linear(this.prevLift, this.lift, alpha);
    // Dessiné tourné vers la droite.
    s.setFlipX(this.facing < 0).setPosition(x * RS, (g - lift) * RS);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xb8f6ff : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xffb8f0);
    else s.clearTint();
    if (this.state === 'warn') s.x += Math.sin(time * 60) * 3;
    this.shadow.setVisible(this.state === 'jump').setPosition(x * RS, (g - 2) * RS).setScale(1 - 0.45 * (lift / LEAP_HEIGHT));

    const m = this.marker;
    m.clear();
    // Le sol des grottes est violet lui aussi : la zone de danger est plus claire et cernée de blanc lilas.
    const pulse = 0.32 + 0.14 * Math.sin(time * 14);
    if (this.state === 'warn' && this.attack !== 'leap') {
      // Couloir de la vague, du crabe jusqu'au mur du côté du panda.
      const x0 = this.x + this.facing * 58, x1 = this.facing > 0 ? this.width - 6 : 6;
      const zx = Math.min(x0, x1), zw = Math.abs(x1 - x0);
      m.fillStyle(0xc08cff, pulse).fillRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
      m.lineStyle(5, 0xf3e6ff, 0.95).strokeRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
    } else if ((this.state === 'warn' || this.state === 'jump') && this.attack === 'leap') {
      // Marque de la retombée.
      m.fillStyle(0xc08cff, this.state === 'jump' ? 0.62 : pulse).fillEllipse(this.leapTo * RS, (g - 3) * RS, (HALF * 2 + 30) * RS, 26);
      m.lineStyle(5, 0xf3e6ff, 0.95).strokeEllipse(this.leapTo * RS, (g - 3) * RS, (HALF * 2 + 30) * RS, 26);
    }

    // Chaque pointe se dresse quand un front de vague passe sur elle, puis se recouche.
    for (const sp of this.spikes) {
      let up = 0;
      for (const w of this.waves) {
        if (w.delay > 0) {
          // Vague qui attend : sa première pointe grossit sur place.
          if (Math.abs(sp.x / RS - w.x) <= SPIKE_GAP / 2) up = Math.max(up, 0.25 + 0.55 * (1 - w.delay / w.wait));
          continue;
        }
        const wx = Phaser.Math.Linear(w.prevX, w.x, alpha);
        // Devant le front la pointe jaillit d'un coup ; derrière, elle retombe plus lentement.
        const d = (sp.x / RS - wx) * w.dir;
        up = Math.max(up, d > 0 ? 1 - d / 14 : 1 + d / 46);
      }
      if (up <= 0.04) { sp.setVisible(false); continue; }
      sp.setVisible(true).setScale(0.3, 0.3 * Math.min(1, up));
    }

    const open = this.state === 'recover';
    for (const k of this.prisms) {
      k.glow.setAlpha(k.lit ? 0.75 : open ? 0.35 + 0.3 * Math.sin(time * 6) : 0).setScale(k.lit ? 1.1 + 0.08 * Math.sin(time * 4 + k.def.x) : 0.85);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - HALF) * RS, (this.ground - this.lift - TALL) * RS, HALF * 2 * RS, TALL * RS);
    g.lineStyle(2, 0xb07cff, 1);
    for (const w of this.waves) if (w.delay <= 0) g.strokeRect((w.x - WAVE_HALF) * RS, (this.ground - WAVE_H) * RS, WAVE_HALF * 2 * RS, WAVE_H * RS);
  }
}
