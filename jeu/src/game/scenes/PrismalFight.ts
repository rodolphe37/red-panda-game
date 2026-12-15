// Prismal, gardien des grottes de cristal (guide § 7) : on ne le bat pas, on l'apaise.
// Il annonce chaque geste (il se dresse, cristaux hérissés), frappe, puis s'effondre pour reprendre son souffle :
// c'est le moment de faire résonner un prisme avec la lanterne. Trois prismes rallumés, et son cœur se rallume.
//
// Gestes : coup de queue au ras du sol (il se retourne, la queue balaie vers le panda : on saute par-dessus) ;
// frappe du sol (des stalactites tombent aux endroits marqués, corniches comprises) ; roulade (il se met en boule
// et traverse l'arène : on saute par-dessus, ou on l'attend sur une corniche).
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS, type Manifest } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : 350 px debout sur les planches, soit environ 150 unités à l'écran. */
const SCALE = 0.85;
const FOOT = 452 / 460;
/** En boule, il se ramasse : la boule fait environ 76 unités (touche sur 56, bords arrondis), assez basse pour qu'on
 *  saute par-dessus en partant d'environ trois tuiles. */
const BALL = 0.6;
const PRISM_SCALE = 0.62;

type State = 'intro' | 'approach' | 'pause' | 'warn' | 'attack' | 'curl' | 'roll' | 'uncurl' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Attack = 'tail' | 'slam' | 'roll';
type Prism = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; lit: boolean };
type Shard = {
  x: number; y: number; prevY: number; delay: number; landed: boolean;
  sprite: Phaser.GameObjects.Image; mark: Phaser.GameObjects.Ellipse;
};
type Zone = { x: number; y: number; w: number; h: number };

/** Enchaînements par phase quand le panda est au sol. */
const PATTERNS: Attack[][] = [
  ['tail', 'slam'],
  ['tail', 'roll', 'tail'],
  ['roll', 'slam', 'tail'],
];

export class PrismalFight {
  x: number;
  private prevX: number;
  /** Côté du panda. */
  private facing = -1;
  /** Côté vers lequel il regarde : le dos tourné pendant le coup de queue. */
  private look = -1;
  private state: State = 'intro';
  private timer = 0;
  /** Prismes rallumés : 0 à 3. */
  phase = 0;
  private attack: Attack = 'tail';
  private step_ = 0;
  private attacksLeft = 0;
  private hitDone = false;
  private zone: Zone | null = null;
  private rollDir = 1;
  private shards: Shard[] = [];
  private prisms: Prism[] = [];

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  private boss: NonNullable<LevelData['boss']>;
  private width: number;
  private sprite: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;
  private manifest: Manifest;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.manifest = scene.registry.get('manifest') as Manifest;
    this.x = this.prevX = this.boss.x;
    // Le gardien passe derrière les plateformes (profondeur 3) : le panda qui s'y tient reste devant lui, comme elles.
    this.marker = scene.add.graphics().setDepth(7);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'prism_idle', 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('prism_idle');
    for (const def of level.entities) {
      if (def.type !== 'prism') continue;
      const glow = scene.add.image(def.x * RS, (def.y - 44) * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
        .setTint(0x7fe9ff).setDepth(4).setAlpha(0).setScale(1.1);
      const sprite = scene.add.sprite(def.x * RS, (def.y + 1) * RS, 'prism', 0).setOrigin(0.5, 256 / 260).setScale(PRISM_SCALE).setDepth(5);
      this.prisms.push({ def, sprite, glow, lit: false });
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.prisms.length);
  }

  /** Consigne affichée pendant que le gardien reprend son souffle. */
  get hint(): string | null {
    return this.state === 'recover' ? 'Fais résonner un prisme avec la lanterne' : null;
  }

  private get ground() { return this.boss.groundY; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': case 'pause': s.play('prism_idle', true); break;
      case 'approach': s.play('prism_walk', true); break;
      case 'warn': s.play('prism_warn'); sfx('creak', { rate: 1.2 }); break;
      case 'attack':
        if (this.attack === 'tail') { s.play('prism_tail'); sfx('swipe', { rate: 0.8 }); }
        else { s.play('prism_slam'); sfx('thud', { rate: 0.7 }); }
        break;
      case 'curl': s.play('prism_curl'); sfx('roll', { rate: 0.7 }); break;
      case 'roll': s.play('prism_roll'); break;
      case 'uncurl': s.play('prism_uncurl'); sfx('land_heavy', { rate: 0.8 }); break;
      case 'recover': s.play('prism_recover'); sfx('creak', { rate: 0.6, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture('prism_recover', 0); break;
      case 'rise': s.play('prism_rise'); break;
      case 'appease': s.play('prism_appease'); sfx('appease', { rate: 0.9 }); break;
      case 'calm': break;
    }
  }

  /** Geste suivant : la hauteur du panda décide d'abord, pour qu'aucune corniche ne soit un abri. */
  private chooseAttack(): Attack {
    const height = this.ground - this.player.bottom;
    if (height > 40) return 'slam';
    const pattern = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    return pattern[this.step_++ % pattern.length];
  }

  private makeZone(): Zone | null {
    const f = this.facing, g = this.ground;
    if (this.attack === 'tail') {
      // Queue de cristaux au ras du sol, du côté du panda : on saute par-dessus, ou on recule.
      const x0 = this.x + f * 18, x1 = this.x + f * 150;
      return { x: Math.min(x0, x1), y: g - 32, w: 132, h: 32 };
    }
    if (this.attack === 'roll') {
      // Couloir de la roulade, jusqu'au mur de l'arène.
      const end = this.rollEnd(f) + f * 26;
      return { x: Math.min(this.x, end), y: g - 26, w: Math.abs(end - this.x), h: 26 };
    }
    return null;
  }

  /** La boule roule jusqu'au mur : un panda qui l'a sautée ne retombe pas dessus. */
  private rollEnd(dir: number) { return dir > 0 ? this.width - 50 : 50; }

  /** Frappe du sol : la grotte tremble, des stalactites tombent aux endroits marqués. */
  private spawnShards() {
    const p = this.player;
    const cols = [p.centerX, p.centerX - 110, p.centerX + 110, this.x + this.facing * 140];
    cols.forEach((cx, i) => {
      const x = Phaser.Math.Clamp(cx, 26, this.width - 26);
      const mark = this.scene.add.ellipse(x * RS, (this.ground - 2) * RS, 108, 26, 0xc08cff, 0.75).setStrokeStyle(4, 0xf3e6ff, 0.95).setDepth(6);
      const sprite = this.scene.add.image(x * RS, -200, 'cv_spike_down', i % 3).setOrigin(0.5, 0.75).setScale(0.5).setDepth(11).setVisible(false);
      this.shards.push({ x, y: this.ground - 540, prevY: this.ground - 540, delay: 0.3 + i * 0.15, landed: false, sprite, mark });
    });
  }

  private clearShards() {
    for (const s of this.shards) { s.sprite.destroy(); s.mark.destroy(); }
    this.shards = [];
  }

  private endAttack() {
    this.zone = null;
    this.clearShards();
    this.attacksLeft--;
    this.look = this.facing;
    this.go(this.attacksLeft <= 0 ? 'recover' : 'pause');
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x;
    this.timer += dt;
    const dx = p.centerX - this.x;
    const face = () => { if (Math.abs(dx) > 6) this.facing = this.look = dx > 0 ? 1 : -1; };
    const assisted = tuning.assisted ? 1.3 : 1;

    switch (this.state) {
      case 'intro':
        face();
        if (this.timer > 1.5) this.go('approach');
        break;
      case 'approach': {
        face();
        const before = this.x;
        if (Math.abs(dx) > 112) {
          // Après une roulade il peut se trouver hors de son domaine : il y revient, sans jamais en sortir à pied.
          const nx = this.x + this.facing * (58 + 10 * this.phase) * dt;
          this.x = nx < this.boss.minX ? Math.max(nx, this.x) : nx > this.boss.maxX ? Math.min(nx, this.x) : nx;
        }
        // Il frappe quand le panda est à portée, ou quand il ne peut pas s'approcher davantage.
        const stuck = Math.abs(dx) > 112 && this.x === before;
        if (this.timer > 0.5 && (Math.abs(dx) < 150 || stuck || this.timer > 6)) {
          this.attack = this.chooseAttack();
          this.zone = this.makeZone();
          if (this.attack === 'slam') this.spawnShards();
          this.go('warn');
        }
        break;
      }
      case 'warn':
        if (this.timer >= (this.phase >= 2 ? 0.75 : 0.9) * assisted) {
          this.hitDone = false;
          if (this.attack === 'roll') { this.rollDir = this.facing; this.go('curl'); break; }
          // Coup de queue : il tourne le dos au panda.
          if (this.attack === 'tail') this.look = -this.facing;
          this.go('attack');
        }
        break;
      case 'attack':
        if (this.attack === 'tail') {
          // La queue touche le sol entre la troisième et la cinquième image du geste.
          if (this.zone && this.timer >= 0.28 && this.timer <= 0.62 && !this.hitDone) {
            const z = this.zone;
            if (overlaps(p.x, p.y, p.w, p.h, z.x, z.y, z.w, z.h) && p.hurt(this.x)) this.hitDone = true;
          }
          if (this.timer >= 0.8) this.endAttack();
        } else {
          if (this.timer >= 0.3 && !this.hitDone) {
            this.hitDone = true;
            this.scene.cameras.main.shake(220, 0.005);
            this.host.puff(this.x + this.facing * 40, g, 8);
          }
          if (this.timer >= 0.7 && this.shards.every(s => s.landed)) this.endAttack();
        }
        break;
      case 'curl':
        if (this.timer >= 0.22) this.go('roll');
        break;
      case 'roll': {
        const end = this.rollEnd(this.rollDir);
        this.x += this.rollDir * (300 + 30 * this.phase) * dt;
        if ((this.rollDir > 0 && this.x >= end) || (this.rollDir < 0 && this.x <= end)) {
          this.x = end;
          this.scene.cameras.main.shake(140, 0.003);
          this.go('uncurl');
        }
        break;
      }
      case 'uncurl':
        if (this.timer >= 0.3) this.endAttack();
        break;
      case 'pause':
        face();
        if (this.timer > 0.45) this.go('approach');
        break;
      case 'recover':
        if (this.timer > (tuning.assisted ? 6.5 : 4.6)) this.go('rise');
        break;
      case 'hit':
        if (this.timer > 1.1) {
          if (this.phase >= this.prisms.length) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, g - 70, 1.7);
          } else this.go('rise');
        }
        break;
      case 'rise':
        if (this.timer > 0.4) {
          this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
          this.go('approach');
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Stalactites de la frappe : annoncées au sol, puis elles tombent.
    if (this.state === 'attack' && this.attack === 'slam') {
      for (const s of this.shards) {
        if (s.landed) continue;
        s.prevY = s.y;
        if (s.delay > 0) { s.delay -= dt; continue; }
        s.y += 430 * dt;
        if (overlaps(p.x, p.y, p.w, p.h, s.x - 12, s.y - 30, 24, 30)) p.hurt(s.x);
        if (s.y >= g - 4) {
          s.landed = true; s.sprite.setVisible(false); s.mark.setVisible(false);
          this.host.sparks(s.x, g - 10, 10); this.host.puff(s.x, g, 4);
          sfx('crack', { rate: 1.3, vol: 0.6 });
        }
      }
    }

    // Le toucher fait mal tant qu'il est debout ou en boule ; effondré, il est inoffensif.
    if (this.state === 'roll' || this.state === 'curl' || this.state === 'uncurl') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - 26, g - 56, 52, 56)) p.hurt(this.x);
    } else if (this.state === 'approach' || this.state === 'pause' || this.state === 'warn' || this.state === 'attack') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - 36, g - 124, 72, 124)) p.hurt(this.x);
    }
  }

  /** Impulsion de lanterne : fait résonner un prisme à portée, seulement pendant que le gardien récupère. */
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
    this.host.sparks(prism.def.x, prism.def.y - 40, 22);
    this.host.fx('fx_calm', this.x, this.ground - 70, 1.3);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.prisms.length);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : le gardien reprend sa place, les prismes rallumés le restent. */
  onRespawn() {
    this.clearShards();
    this.zone = null;
    this.x = this.prevX = this.boss.x;
    this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite;
    const ox = this.manifest.sprites[s.texture.key]?.ox ?? 0.5;
    s.setFlipX(this.look < 0).setOrigin(this.look > 0 ? ox : 1 - ox, FOOT);
    s.setPosition(Phaser.Math.Linear(this.prevX, this.x, alpha) * RS, this.ground * RS);
    const ball = this.state === 'roll';
    s.setScale(SCALE * (ball ? BALL : 1));
    // La boule tourne dans le sens de la roulade : sa planche est dessinée pour une roulade vers la droite.
    if (ball) s.setFlipX(this.rollDir < 0);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xb8f6ff : 0xffffff); else s.clearTint();

    const m = this.marker;
    m.clear();
    const showZone = this.state === 'warn' || this.state === 'curl' || (this.state === 'attack' && this.timer < 0.62);
    if (this.zone && showZone) {
      const z = this.zone, live = this.state === 'attack' && this.timer >= 0.28;
      // Le sol des grottes est violet lui aussi : la zone de danger est plus claire et cernée de blanc lilas.
      m.fillStyle(0xc08cff, live ? 0.62 : 0.32 + 0.14 * Math.sin(time * 14));
      m.fillRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
      m.lineStyle(5, 0xf3e6ff, 0.95).strokeRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
    }
    for (const sh of this.shards) {
      if (sh.landed) continue;
      sh.mark.setAlpha(0.7 + 0.3 * Math.sin(time * 14));
      if (sh.delay <= 0 && this.state === 'attack') {
        sh.sprite.setVisible(true).setPosition(sh.x * RS, Phaser.Math.Linear(sh.prevY, sh.y, alpha) * RS);
      }
    }
    const open = this.state === 'recover';
    for (const k of this.prisms) {
      k.glow.setAlpha(k.lit ? 0.75 : open ? 0.35 + 0.3 * Math.sin(time * 6) : 0).setScale(k.lit ? 1.1 + 0.08 * Math.sin(time * 4 + k.def.x) : 0.85);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    if (this.state === 'roll' || this.state === 'curl' || this.state === 'uncurl') g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - 26) * RS, (this.ground - 56) * RS, 52 * RS, 56 * RS);
    else g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - 36) * RS, (this.ground - 124) * RS, 72 * RS, 124 * RS);
    if (this.zone) g.lineStyle(2, 0xb07cff, 1).strokeRect(this.zone.x * RS, this.zone.y * RS, this.zone.w * RS, this.zone.h * RS);
    for (const s of this.shards) if (!s.landed) g.strokeRect((s.x - 12) * RS, (s.y - 30) * RS, 24 * RS, 30 * RS);
  }
}
