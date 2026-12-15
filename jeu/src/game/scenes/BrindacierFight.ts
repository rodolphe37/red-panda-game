// Brindacier, gardien du village perché (guide § 7, § 8.2 : « rétablir les engrenages ») : on ne le bat pas, on l'apaise.
// Il annonce chaque geste (ailes de toile déployées), frappe, puis s'effondre pour reprendre son souffle : c'est le
// moment de relancer un rouage avec la lanterne. Trois rouages relancés, et son cœur-lanterne se rallume.
//
// Gestes : piqué (il s'envole au-dessus du panda, l'endroit visé est marqué, puis il plonge : on s'écarte ; les corniches
// ne protègent pas) ; rafale (un grand coup d'ailes qui repousse le panda : accroupi au sol, elle passe au-dessus) ;
// lancer d'engrenage (un rouage de laiton roule au sol jusqu'au mur : on saute par-dessus).
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS, type Manifest } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import { LOW_H, type Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : 340 px debout sur les planches, soit environ 145 unités à l'écran. */
const SCALE = 0.85;
const FOOT = 452 / 460;
/** Vol et piqué gardent la case d'origine : la hauteur des serres dans la case. */
const FLY_FOOT = 0.86;
const DIVE_FOOT = 0.95;
/** Hauteur du vol entre deux gestes : assez haut pour qu'on voie qu'il vole (à 30 unités, il semblait flotter
 *  au-dessus du plancher), assez bas pour qu'un panda debout passe dessous sans le toucher. */
const HOP = 72;
const COG_SCALE = 0.6;
const GEAR_SCALE = 0.46;
const GEAR_R = 22;

type State = 'intro' | 'approach' | 'land' | 'warn' | 'attack' | 'takeoff' | 'hover' | 'dive' | 'return'
  | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Attack = 'dive' | 'gust' | 'throw';
type Cog = { def: EntityDef; sprite: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; lit: boolean; spin: number };
type Gear = { x: number; prevX: number; dir: number; speed: number; angle: number; sprite: Phaser.GameObjects.Image };
type Zone = { x: number; y: number; w: number; h: number };
type Streak = { x: number; y: number; len: number; speed: number };

/** Enchaînements par phase quand le panda est au sol. */
const PATTERNS: Attack[][] = [
  ['throw', 'dive'],
  ['gust', 'throw', 'dive'],
  ['dive', 'gust', 'throw', 'dive'],
];

/** Lissage du départ et de l'arrivée d'un vol. */
const ease = (t: number) => { const k = Phaser.Math.Clamp(t, 0, 1); return k * k * (3 - 2 * k); };

export class BrindacierFight {
  x: number;
  /** Hauteur des serres (sol, ou en vol). */
  y: number;
  private prevX: number;
  private prevY: number;
  private facing = -1;
  private state: State = 'intro';
  private timer = 0;
  /** Rouages relancés : 0 à 3. */
  phase = 0;
  private attack: Attack = 'throw';
  private step_ = 0;
  private attacksLeft = 0;
  private hitDone = false;
  private zone: Zone | null = null;
  /** Vol : départ et arrivée du trajet en cours. */
  private from = { x: 0, y: 0 };
  private to = { x: 0, y: 0 };
  /** Piqué : point visé (le sol ou la corniche sous le panda). */
  private aim = { x: 0, y: 0 };
  private aimLocked = false;
  private diveDir = 1;
  private gears: Gear[] = [];
  private cogs: Cog[] = [];
  private streaks: Streak[] = [];

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  private boss: NonNullable<LevelData['boss']>;
  private width: number;
  private sprite: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;
  private wind: Phaser.GameObjects.Graphics;
  private ropes: Phaser.GameObjects.Graphics;
  private manifest: Manifest;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.manifest = scene.registry.get('manifest') as Manifest;
    this.x = this.prevX = this.boss.x;
    this.y = this.prevY = this.boss.groundY;
    this.marker = scene.add.graphics().setDepth(7);
    this.wind = scene.add.graphics().setDepth(11);
    // Cordes et rouages sur le même plan, devant le gardien (2,5) : il passe derrière les deux, jamais entre eux.
    this.ropes = scene.add.graphics().setDepth(4.4);
    // Le gardien passe derrière les plateformes (profondeur 3) : le panda qui s'y tient reste devant lui.
    this.sprite = scene.add.sprite(this.x * RS, this.y * RS, 'brind_idle', 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('brind_idle');
    // Rouages arrêtés, suspendus au-dessus des corniches par une corde.
    for (const def of level.entities) {
      if (def.type !== 'cog') continue;
      const glow = scene.add.image(def.x * RS, def.y * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
        .setTint(0xffc45a).setDepth(4).setAlpha(0).setScale(1.1);
      const sprite = scene.add.image(def.x * RS, def.y * RS, 'vg_gear', 0).setOrigin(0.5, 0.53).setScale(COG_SCALE)
        .setDepth(4.5).setTint(0x9c8f7c);
      // La corde descend jusque dans l'anneau du rouage (haut de l'anneau à 37 unités au-dessus de son centre).
      this.ropes.lineStyle(5, 0x8a6a3e, 1).lineBetween(def.x * RS, 0, def.x * RS, (def.y - 31) * RS);
      this.cogs.push({ def, sprite, glow, lit: false, spin: 0 });
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.cogs.length);
  }

  /** Consigne affichée pendant que le gardien reprend son souffle, ou avant la rafale. */
  get hint(): string | null {
    if (this.state === 'recover') return 'Relance un rouage avec la lanterne';
    if (this.attack === 'gust' && (this.state === 'warn' || this.state === 'attack')) return 'Accroupis-toi au sol : la rafale passe au-dessus';
    return null;
  }

  private get ground() { return this.boss.groundY; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': s.play('brind_idle', true); break;
      case 'approach': case 'land': case 'takeoff': case 'hover': case 'return': case 'rise': s.play('brind_fly', true); break;
      case 'warn': s.play('brind_warn'); sfx('creak', { rate: 1.3 }); break;
      case 'attack':
        if (this.attack === 'gust') { s.play('brind_gust'); sfx('swipe', { rate: 0.6 }); }
        else { s.play('brind_throw'); sfx('swipe', { rate: 1.1, vol: 0.7 }); }
        break;
      case 'dive': s.anims.stop(); s.setTexture('brind_dive', 0); sfx('swipe', { rate: 0.75 }); break;
      case 'recover': s.play('brind_recover'); sfx('creak', { rate: 0.55, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture('brind_recover', 0); break;
      case 'appease': s.play('brind_appease'); sfx('appease', { rate: 1.05 }); break;
      case 'calm': break;
    }
  }

  /** Geste suivant : perché, le panda attire le piqué, pour qu'aucune corniche ne soit un abri. */
  private chooseAttack(): Attack {
    const p = this.player;
    if (this.ground - p.bottom > 40) return 'dive';
    const pattern = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    const next = pattern[this.step_++ % pattern.length];
    // Trop près, l'engrenage partirait sur le panda sans lui laisser le temps de sauter : il plonge à la place.
    return next === 'throw' && Math.abs(p.centerX - this.x) < 150 ? 'dive' : next;
  }

  private clampX(x: number) { return Phaser.Math.Clamp(x, 60, this.width - 60); }

  /** Commence un trajet en vol. */
  private flyTo(state: State, x: number, y: number) {
    this.from = { x: this.x, y: this.y };
    this.to = { x, y };
    this.go(state);
  }

  private flyStep(duration: number): boolean {
    const t = ease(this.timer / duration);
    this.x = Phaser.Math.Linear(this.from.x, this.to.x, t);
    this.y = Phaser.Math.Linear(this.from.y, this.to.y, t);
    return this.timer >= duration;
  }

  /** Le piqué vise le sol ou la corniche où se tient le panda. */
  private updateAim() {
    const p = this.player;
    this.aim = { x: this.clampX(p.centerX), y: p.onGround ? p.bottom : this.aim.y || this.ground };
    this.diveDir = this.aim.x >= this.x ? 1 : -1;
    // Zone balayée au bas du piqué : de l'impact jusqu'à la glissade en avant.
    const x0 = this.aim.x - this.diveDir * 56, x1 = this.aim.x + this.diveDir * 112;
    this.zone = { x: Math.min(x0, x1), y: this.aim.y - 64, w: Math.abs(x1 - x0), h: 64 };
  }

  private makeZone(): Zone | null {
    const f = this.facing, g = this.ground;
    if (this.attack === 'gust') {
      // Souffle devant lui, à hauteur d'un panda debout et au-dessus : accroupi au sol, on passe dessous.
      const x0 = this.x + f * 50, x1 = f > 0 ? this.width : 0;
      return { x: Math.min(x0, x1), y: g - 230, w: Math.abs(x1 - x0), h: 230 - LOW_H - 4 };
    }
    if (this.attack === 'throw') {
      const x0 = this.x + f * 60, x1 = f > 0 ? this.width - 10 : 10;
      return { x: Math.min(x0, x1), y: g - 30, w: Math.abs(x1 - x0), h: 30 };
    }
    return null;
  }

  private endAttack() {
    this.zone = null;
    this.streaks = [];
    this.attacksLeft--;
    if (this.attacksLeft <= 0) this.go('recover'); else this.go('approach');
  }

  private throwGear() {
    const f = this.facing;
    const sprite = this.scene.add.image(0, 0, 'vg_gear', 0).setOrigin(0.5, 0.53).setScale(GEAR_SCALE).setDepth(8);
    const x = this.x + f * 70;
    this.gears.push({ x, prevX: x, dir: f, speed: 250 + 35 * this.phase, angle: 0, sprite });
    sfx('thud', { rate: 1.4, vol: 0.6 });
  }

  private clearGears() {
    for (const g of this.gears) g.sprite.destroy();
    this.gears = [];
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x; this.prevY = this.y;
    this.timer += dt;
    const dx = p.centerX - this.x;
    const face = () => { if (Math.abs(dx) > 6) this.facing = dx > 0 ? 1 : -1; };
    const assisted = tuning.assisted ? 1.3 : 1;

    switch (this.state) {
      case 'intro':
        face();
        if (this.timer > 1.5) this.flyTo('approach', this.x, g - HOP);
        break;
      case 'approach': {
        // Vol bas : il s'élève un peu, puis rejoint le panda sans sortir de son domaine.
        face();
        this.y = Phaser.Math.Linear(this.y, g - HOP - 8 * Math.sin(this.timer * 5), Math.min(1, dt * 6));
        const before = this.x;
        if (Math.abs(dx) > 150) {
          const nx = this.x + this.facing * (80 + 12 * this.phase) * dt;
          this.x = nx < this.boss.minX ? Math.max(nx, this.x) : nx > this.boss.maxX ? Math.min(nx, this.x) : nx;
        }
        const stuck = Math.abs(dx) > 150 && this.x === before;
        if (this.timer > 0.6 && (Math.abs(dx) < 190 || stuck || this.timer > 5)) {
          this.attack = this.chooseAttack();
          this.flyTo('land', this.x, g);
        }
        break;
      }
      case 'land':
        if (this.flyStep(0.35)) {
          face();
          this.host.puff(this.x, g, 5);
          if (this.attack !== 'dive') this.zone = this.makeZone();
          this.go('warn');
        }
        break;
      case 'warn':
        face();
        if (this.attack !== 'dive') this.zone = this.makeZone();
        if (this.timer >= (this.phase >= 2 ? 0.7 : 0.85) * assisted) {
          this.hitDone = false;
          if (this.attack === 'dive') {
            // Il s'envole au-dessus du panda, un peu en retrait, avant de plonger.
            this.aimLocked = false;
            this.aim.y = 0;
            this.updateAim();
            this.flyTo('takeoff', this.clampX(this.aim.x - this.diveDir * 170), Math.max(130, this.aim.y - 200));
          } else this.go('attack');
        }
        break;
      case 'attack':
        if (this.attack === 'gust') {
          // Le souffle part à la quatrième image du geste.
          const live = this.timer >= 0.4 && this.timer <= 0.95;
          if (live && this.zone) {
            const z = this.zone;
            if (overlaps(p.x, p.y, p.w, p.h, z.x, z.y, z.w, z.h)) p.carry(this.facing * (330 + 40 * this.phase) * dt, 0);
            if (Math.random() < dt * 40) {
              this.streaks.push({ x: this.x + this.facing * 60, y: z.y + 20 + Math.random() * (z.h - 30), len: 40 + Math.random() * 60, speed: 700 + Math.random() * 300 });
            }
          }
          for (const s of this.streaks) s.x += this.facing * s.speed * dt;
          this.streaks = this.streaks.filter(s => s.x > -100 && s.x < this.width + 100);
          if (this.timer >= 1.05) this.endAttack();
        } else {
          if (this.timer >= 0.4 && !this.hitDone) { this.hitDone = true; this.throwGear(); }
          if (this.timer >= 0.8) this.endAttack();
        }
        break;
      case 'takeoff':
        if (this.flyStep(0.7)) { this.from = { x: this.x, y: this.y }; this.go('hover'); }
        break;
      case 'hover': {
        // Il plane, la tête vers le sol ; l'endroit visé suit le panda, puis se fige.
        const hold = 0.8 * assisted;
        if (!this.aimLocked) this.updateAim();
        if (this.timer >= hold * 0.55) this.aimLocked = true;
        this.facing = this.diveDir;
        this.y = this.from.y - 6 * Math.sin(this.timer * 6);
        if (this.timer >= hold) {
          this.from = { x: this.x, y: this.y };
          this.go('dive');
        }
        break;
      }
      case 'dive': {
        // Plongée jusqu'au point visé, glissade serres en avant, puis ressource.
        const t = this.timer, a = this.aim, d = this.diveDir;
        const frame = t < 0.1 ? 0 : t < 0.25 ? 1 : t < 0.42 ? 2 : t < 0.54 ? 3 : 4;
        if (this.sprite.frame.name !== String(frame)) this.sprite.setFrame(frame);
        if (t < 0.25) {
          const k = (t / 0.25) ** 1.6;
          this.x = Phaser.Math.Linear(this.from.x, a.x, k);
          this.y = Phaser.Math.Linear(this.from.y, a.y, k);
        } else if (t < 0.42) {
          this.x = a.x + d * 56 * ((t - 0.25) / 0.17);
          this.y = a.y;
          if (!this.hitDone) {
            this.hitDone = true;
            this.scene.cameras.main.shake(160, 0.004);
            this.host.puff(this.x, a.y, 8);
            sfx('land_heavy', { rate: 0.9 });
          }
        } else {
          const k = ease((t - 0.42) / 0.2);
          this.x = this.clampX(a.x + d * (56 + 120 * k));
          this.y = a.y - 150 * k;
        }
        if (t >= 0.08 && t <= 0.45 && this.zone) {
          const z = this.zone;
          if (overlaps(p.x, p.y, p.w, p.h, z.x, z.y, z.w, z.h) && overlaps(p.x, p.y, p.w, p.h, this.x - 60, this.y - 80, 120, 80)) p.hurt(this.x);
        }
        if (t >= 0.62) {
          this.zone = null;
          // Il se repose à l'écart du panda, du côté où il y a de la place, jamais sur lui.
          const side = this.x >= p.centerX ? 1 : -1;
          const spot = (k: number) => Phaser.Math.Clamp(p.centerX + k * 220, this.boss.minX, this.boss.maxX);
          let rx = spot(side);
          if (Math.abs(rx - p.centerX) < 160) rx = spot(-side);
          this.flyTo('return', rx, g);
        }
        break;
      }
      case 'return':
        if (this.flyStep(0.75)) { face(); this.host.puff(this.x, g, 5); this.endAttack(); }
        break;
      case 'recover':
        if (this.timer > (tuning.assisted ? 6.5 : 4.6)) this.flyTo('rise', this.x, g - HOP);
        break;
      case 'hit':
        if (this.timer > 1.1) {
          if (this.phase >= this.cogs.length) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, g - 70, 1.7);
          } else this.flyTo('rise', this.x, g - HOP);
        }
        break;
      case 'rise':
        if (this.flyStep(0.45)) {
          this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
          this.go('approach');
        }
        break;
      case 'appease':
        if (this.timer > 2.6) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Engrenages lancés : ils roulent jusqu'au mur.
    for (const gear of this.gears) {
      gear.prevX = gear.x;
      gear.x += gear.dir * gear.speed * dt;
      gear.angle += gear.dir * gear.speed / GEAR_R * dt;
      if (overlaps(p.x, p.y, p.w, p.h, gear.x - GEAR_R + 4, g - 2 * GEAR_R + 2, 2 * GEAR_R - 8, 2 * GEAR_R - 2)) p.hurt(gear.x);
    }
    for (const gear of this.gears.filter(k => k.x < 20 || k.x > this.width - 20)) {
      this.host.sparks(gear.x, g - GEAR_R, 10);
      sfx('crack', { rate: 1.5, vol: 0.5 });
      gear.sprite.destroy();
    }
    this.gears = this.gears.filter(k => k.x >= 20 && k.x <= this.width - 20);

    // Le toucher fait mal tant qu'il est posé ou en vol bas ; effondré ou haut dans les airs, il est inoffensif.
    if (this.state === 'warn' || this.state === 'attack') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - 34, this.y - 124, 68, 124)) p.hurt(this.x);
    } else if (this.state === 'approach' || this.state === 'land') {
      // En vol, seul le corps touche : les ailes de toile passent sans blesser.
      if (overlaps(p.x, p.y, p.w, p.h, this.x - 26, this.y - 104, 52, 84)) p.hurt(this.x);
    }

    for (const c of this.cogs) if (c.lit) c.spin += dt * 5;
  }

  /** Impulsion de lanterne : relance un rouage à portée, seulement pendant que le gardien récupère. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    const cog = this.cogs.find(k => !k.lit && Math.hypot(k.def.x - cx, k.def.y - cy) <= r + 30);
    if (!cog) return;
    // Difficile : deux ondes pour chacun ; la première le laisse à demi éveillé (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(cog);
    if (!half) cog.lit = true;
    if (!half) cog.sprite.clearTint();
    sfx('lumi', { rate: 0.8 + 0.12 * this.phase });
    sfx('lever', { vol: 0.7 });
    if (!half) this.phase++;
    this.host.sparks(cog.def.x, cog.def.y, 22);
    this.host.fx('fx_calm', this.x, this.ground - 70, 1.3);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.cogs.length);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : le gardien reprend sa place, les rouages relancés le restent. */
  onRespawn() {
    this.clearGears();
    this.zone = null;
    this.streaks = [];
    this.x = this.prevX = this.boss.x;
    this.y = this.prevY = this.ground;
    this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite;
    const key = s.texture.key;
    const flying = key === 'brind_fly' || key === 'brind_dive';
    const oy = key === 'brind_dive' ? DIVE_FOOT : flying ? FLY_FOOT : FOOT;
    const ox = flying ? 0.5 : this.manifest.sprites[key]?.ox ?? 0.5;
    s.setFlipX(this.facing < 0).setOrigin(this.facing > 0 ? ox : 1 - ox, oy);
    s.setPosition(Phaser.Math.Linear(this.prevX, this.x, alpha) * RS, Phaser.Math.Linear(this.prevY, this.y, alpha) * RS);
    s.setScale(SCALE);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xffe2a8 : 0xffffff); else s.clearTint();

    const m = this.marker;
    m.clear();
    const showZone = this.state === 'warn' || this.state === 'hover'
      || (this.state === 'dive' && this.timer < 0.45)
      || (this.state === 'attack' && this.attack === 'gust' && this.timer < 0.95)
      || (this.state === 'attack' && this.attack === 'throw' && this.timer < 0.4);
    if (this.zone && showZone) {
      const z = this.zone;
      const live = (this.state === 'dive' && this.timer >= 0.08) || (this.state === 'attack' && this.attack === 'gust' && this.timer >= 0.4);
      const gust = this.attack === 'gust';
      // Rafale : un voile léger (elle ne blesse pas) ; piqué et engrenage : la zone de danger violette, plus soutenue
      // et cernée de violet foncé, pour ressortir sur le bois miel et le ciel clair de l'atelier.
      m.fillStyle(gust ? 0xfff4dc : 0xb67cf2, gust ? (live ? 0.24 : 0.12 + 0.06 * Math.sin(time * 10)) : live ? 0.68 : 0.44 + 0.16 * Math.sin(time * 14));
      m.fillRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
      m.lineStyle(gust ? 3 : 5, gust ? 0xfff4dc : 0x6d3aa8, gust ? 0.7 : 0.95).strokeRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
    }

    const w = this.wind;
    w.clear();
    for (const st of this.streaks) {
      w.lineStyle(4, 0xfff6e4, 0.7).lineBetween(st.x * RS, st.y * RS, (st.x - this.facing * st.len) * RS, st.y * RS);
    }

    for (const gear of this.gears) {
      gear.sprite.setPosition(Phaser.Math.Linear(gear.prevX, gear.x, alpha) * RS, (this.ground - GEAR_R) * RS).setRotation(gear.angle);
    }

    const open = this.state === 'recover';
    for (const c of this.cogs) {
      // Relancé, il tourne sur son anneau : ses quatre images font tourner la roue, l'anneau reste accroché en haut.
      c.sprite.setFrame(Math.floor(c.spin) % 4);
      c.glow.setAlpha(c.lit ? 0.7 : open ? 0.3 + 0.3 * Math.sin(time * 6) : 0).setScale(c.lit ? 1.1 + 0.08 * Math.sin(time * 4 + c.def.x) : 0.85);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - 34) * RS, (this.y - 124) * RS, 68 * RS, 124 * RS);
    if (this.zone) g.lineStyle(2, 0xb07cff, 1).strokeRect(this.zone.x * RS, this.zone.y * RS, this.zone.w * RS, this.zone.h * RS);
    for (const k of this.gears) g.strokeRect((k.x - GEAR_R + 4) * RS, (this.ground - 2 * GEAR_R + 2) * RS, (2 * GEAR_R - 8) * RS, (2 * GEAR_R - 2) * RS);
  }
}
