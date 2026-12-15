// Sylvandre, gardien de la forêt (guide § 7) : on ne le bat pas, on l'apaise.
// Il annonce chaque geste, frappe, puis reprend son souffle : c'est le moment de rallumer un relais avec la lanterne.
// Trois relais rallumés, et il retrouve son calme.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS, type Manifest } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';

/** Échelle d'affichage : 380 px de haut sur les planches, soit environ 160 unités à l'écran. */
const SCALE = 0.85;
const FOOT = 452 / 460;
const RELAY_SCALE = 0.66;

type State = 'intro' | 'approach' | 'pause' | 'warn' | 'attack' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Attack = 'strike' | 'sweep' | 'shake';
type Relay = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; lit: boolean };
type Leaf = {
  x: number; y: number; prevY: number; delay: number; landed: boolean;
  sprite: Phaser.GameObjects.Image; mark: Phaser.GameObjects.Ellipse;
};
type Zone = { x: number; y: number; w: number; h: number };

export type FightHost = {
  fx(key: string, x: number, y: number, scale?: number): void;
  sparks(x: number, y: number, n: number): void;
  puff(x: number, y: number, n: number): void;
  onProgress(lit: number, total: number): void;
  onAppeased(): void;
  /** Difficile (`difficulty.ts`) : vrai à la première onde sur `key` (objet de l'arène ou numéro de phase), qui ne compte
   *  que pour moitié ; faux sinon, et toujours dans les autres modes. */
  halfSoothe(key: unknown): boolean;
};

/** Enchaînements par phase quand le panda est au sol. */
const PATTERNS: Attack[][] = [
  ['strike', 'strike'],
  ['strike', 'sweep', 'strike'],
  ['sweep', 'shake', 'strike'],
];

export class SylvandreFight {
  x: number;
  private prevX: number;
  private facing = -1;
  private state: State = 'intro';
  private timer = 0;
  /** Relais rallumés : 0 à 3. */
  phase = 0;
  private attack: Attack = 'strike';
  private step_ = 0;
  private attacksLeft = 0;
  private hitDone = false;
  private zone: Zone | null = null;
  private leaves: Leaf[] = [];
  private relays: Relay[] = [];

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
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'sylv_walk', 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    for (const def of level.entities) {
      if (def.type !== 'relay') continue;
      const glow = scene.add.image(def.x * RS, (def.y - 40) * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(4).setAlpha(0);
      const sprite = scene.add.sprite(def.x * RS, def.y * RS, 'relay', 0).setOrigin(0.5, 236 / 240).setScale(RELAY_SCALE).setDepth(5);
      this.relays.push({ def, sprite, glow, lit: false });
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.relays.length);
  }

  /** Consigne affichée pendant que le gardien reprend son souffle. */
  get hint(): string | null {
    return this.state === 'recover' ? 'Rallume un relais avec la lanterne' : null;
  }

  private get ground() { return this.boss.groundY; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'approach': s.play('sylv_walk'); break;
      case 'warn': s.play('sylv_warn'); sfx('creak'); break;
      case 'attack': s.play('sylv_' + this.attack); sfx(this.attack === 'sweep' ? 'swipe' : 'thud', { rate: this.attack === 'shake' ? 1.2 : 0.85 }); break;
      case 'recover': s.play('sylv_recover'); sfx('creak', { rate: 0.7, vol: 0.7 }); break;
      case 'appease': s.play('sylv_appease'); sfx('appease', { rate: 0.8 }); break;
      case 'rise': s.play('sylv_rise'); break;
      case 'pause': case 'intro': s.anims.stop(); s.setTexture('sylv_walk', 0); break;
      case 'hit': s.anims.stop(); s.setTexture('sylv_recover', 2); break;
      case 'calm': break;
    }
  }

  /** Geste suivant : la hauteur du panda décide d'abord, pour qu'aucune corniche ne soit un abri. */
  private chooseAttack(): Attack {
    const height = this.ground - this.player.bottom;
    if (height > 100) return 'shake';
    if (height > 40) return 'sweep';
    const pattern = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    return pattern[this.step_++ % pattern.length];
  }

  private makeZone(): Zone | null {
    const f = this.facing, g = this.ground;
    if (this.attack === 'strike') {
      // Racine au ras du sol : on saute par-dessus, ou on recule.
      const x0 = this.x + f * 34, x1 = this.x + f * 204;
      return { x: Math.min(x0, x1), y: g - 30, w: 170, h: 30 };
    }
    if (this.attack === 'sweep') {
      // Bras à hauteur de poitrine : il passe au-dessus d'un panda resté au sol.
      const x0 = this.x + f * 34, x1 = this.x + f * 188;
      return { x: Math.min(x0, x1), y: g - 122, w: 154, h: 62 };
    }
    return null;
  }

  private spawnLeaves() {
    const p = this.player;
    const cols = [p.centerX, p.centerX - 104, p.centerX + 104, this.x + this.facing * 150];
    cols.forEach((cx, i) => {
      const x = Phaser.Math.Clamp(cx, 26, this.width - 26);
      const mark = this.scene.add.ellipse(x * RS, (this.ground - 2) * RS, 116, 28, 0x9b5cff, 0.6).setDepth(6);
      const sprite = this.scene.add.image(x * RS, -200, 'fx_confetti', i % 2).setScale(1.25).setTint(0xcaa4ff).setDepth(11).setVisible(false);
      this.leaves.push({ x, y: this.ground - 520, prevY: this.ground - 520, delay: 0.25 + i * 0.16, landed: false, sprite, mark });
    });
  }

  private clearLeaves() {
    for (const l of this.leaves) { l.sprite.destroy(); l.mark.destroy(); }
    this.leaves = [];
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x;
    this.timer += dt;
    const dx = p.centerX - this.x;
    const face = () => { if (Math.abs(dx) > 6) this.facing = dx > 0 ? 1 : -1; };

    switch (this.state) {
      case 'intro':
        face();
        if (this.timer > 1.5) this.go('approach');
        break;
      case 'approach': {
        face();
        const before = this.x;
        if (Math.abs(dx) > 118) {
          this.x = Phaser.Math.Clamp(this.x + this.facing * (62 + 10 * this.phase) * dt, this.boss.minX, this.boss.maxX);
        }
        // Il frappe quand le panda est à portée, ou quand il ne peut pas s'approcher davantage.
        const stuck = Math.abs(dx) > 118 && this.x === before;
        if (this.timer > 0.5 && (Math.abs(dx) < 150 || stuck || this.timer > 6)) {
          this.attack = this.chooseAttack();
          this.zone = this.makeZone();
          if (this.attack === 'shake') this.spawnLeaves();
          this.go('warn');
        }
        break;
      }
      case 'warn':
        if (this.timer >= (this.phase >= 2 ? 0.75 : 0.9) * (tuning.assisted ? 1.3 : 1)) { this.hitDone = false; this.go('attack'); }
        break;
      case 'attack':
        // Le coup porte entre la troisième et la cinquième image du geste.
        if (this.zone && this.timer >= 0.25 && this.timer <= 0.62 && !this.hitDone) {
          const z = this.zone;
          if (overlaps(p.x, p.y, p.w, p.h, z.x, z.y, z.w, z.h) && p.hurt(this.x)) this.hitDone = true;
        }
        if (this.timer >= 0.85 && this.leaves.every(l => l.landed)) {
          this.zone = null;
          this.clearLeaves();
          this.attacksLeft--;
          this.go(this.attacksLeft <= 0 ? 'recover' : 'pause');
        }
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
          if (this.phase >= this.relays.length) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, g - 70, 1.7);
          } else this.go('rise');
        }
        break;
      case 'rise':
        if (this.timer > 0.5) {
          this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
          this.go('approach');
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Feuilles et glands du « secoue-bois » : annoncés au sol, puis ils tombent.
    if (this.state === 'attack') {
      for (const l of this.leaves) {
        if (l.landed) continue;
        l.prevY = l.y;
        if (l.delay > 0) { l.delay -= dt; continue; }
        l.y += 400 * dt;
        if (overlaps(p.x, p.y, p.w, p.h, l.x - 12, l.y - 12, 24, 24)) p.hurt(l.x);
        if (l.y >= g - 6) { l.landed = true; l.sprite.setVisible(false); l.mark.setVisible(false); this.host.puff(l.x, g, 4); }
      }
    }

    // Toucher le gardien debout fait mal ; à genoux, il est inoffensif.
    if (this.state === 'approach' || this.state === 'pause' || this.state === 'warn' || this.state === 'attack') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - 40, g - 132, 80, 132)) p.hurt(this.x);
    }
  }

  /** Impulsion de lanterne : rallume un relais à portée, seulement pendant que le gardien récupère. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    const relay = this.relays.find(k => !k.lit && Math.hypot(k.def.x - cx, k.def.y - 40 - cy) <= r + 30);
    if (!relay) return;
    // Difficile : deux ondes pour chacun ; la première le laisse à demi éveillé (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(relay);
    if (!half) relay.lit = true;
    sfx('appease');
    relay.sprite.setFrame(half ? 1 : 2);
    if (!half) this.phase++;
    this.host.sparks(relay.def.x, relay.def.y - 32, 22);
    this.host.fx('fx_calm', this.x, this.ground - 90, 1.3);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.relays.length);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : le gardien reprend sa place, les relais rallumés le restent. */
  onRespawn() {
    this.clearLeaves();
    this.zone = null;
    this.x = this.prevX = this.boss.x;
    this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite;
    const ox = this.manifest.sprites[s.texture.key]?.ox ?? 0.5;
    s.setFlipX(this.facing < 0).setOrigin(this.facing > 0 ? ox : 1 - ox, FOOT);
    s.setPosition(Phaser.Math.Linear(this.prevX, this.x, alpha) * RS, this.ground * RS);
    // Respiration à l'arrêt ; éclat d'ambre quand un relais se rallume.
    const still = this.state === 'intro' || this.state === 'pause' || this.state === 'calm';
    s.setScale(SCALE, SCALE * (still ? 1 + 0.012 * Math.sin(time * 2.4) : 1));
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xffe2a0 : 0xffffff); else s.clearTint();

    const m = this.marker;
    m.clear();
    if (this.zone && (this.state === 'warn' || (this.state === 'attack' && this.timer < 0.62))) {
      const z = this.zone, live = this.state === 'attack' && this.timer >= 0.25;
      m.fillStyle(0x9b5cff, live ? 0.42 : 0.16 + 0.1 * Math.sin(time * 14));
      m.fillRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
      m.lineStyle(4, 0xc9a2ff, 0.8).strokeRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
    }
    for (const l of this.leaves) {
      if (l.landed) continue;
      l.mark.setAlpha(0.5 + 0.3 * Math.sin(time * 14));
      if (l.delay <= 0 && this.state === 'attack') {
        l.sprite.setVisible(true).setPosition(l.x * RS, Phaser.Math.Linear(l.prevY, l.y, alpha) * RS).setRotation(time * 5 + l.x);
      }
    }
    const open = this.state === 'recover';
    for (const k of this.relays) {
      if (!k.lit) k.sprite.setFrame(open ? 1 : 0);
      k.glow.setAlpha(k.lit ? 0.7 : open ? 0.4 + 0.3 * Math.sin(time * 6) : 0).setScale(k.lit ? 1 : 0.8);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - 40) * RS, (this.ground - 132) * RS, 80 * RS, 132 * RS);
    if (this.zone) g.lineStyle(2, 0xb07cff, 1).strokeRect(this.zone.x * RS, this.zone.y * RS, this.zone.w * RS, this.zone.h * RS);
    for (const l of this.leaves) if (!l.landed) g.strokeRect((l.x - 12) * RS, (l.y - 12) * RS, 24 * RS, 24 * RS);
  }
}
