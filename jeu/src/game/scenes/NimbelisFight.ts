// Nimbélis, gardienne des îles-nuages (guide § 7, § 8.2 : « calmer trois courants ») : on ne la bat pas, on l'apaise.
// Raie céleste perdue, elle plane au-dessus de l'arène et annonce chaque geste (elle replie ses nageoires et gonfle son
// ventre nacré), puis, épuisée, elle se laisse descendre pour reprendre son souffle : c'est le moment de calmer, avec la
// lanterne, l'un des trois courants sauvages qui tournent autour des mâts de l'arène. Trois courants calmés, ses
// aurores se rallument.
//
// Gestes : piqué (elle s'élève au-dessus du panda, l'endroit visé est marqué, puis elle plonge : on s'écarte ; les
// corniches ne protègent pas) ; boules de nuage (elle bat des nageoires et lâche trois boules qui roulent vers le panda :
// on saute par-dessus) ; tonneau (elle tourne sur elle-même, au ras du sol, et son courant aspire le panda vers elle :
// accroupi au sol, on lui résiste, comme aux rafales des îles).
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 200 unités de long, queue comprise, plus de quatre fois le panda. */
const SCALE = 1.15;
/** Hauteur de vol entre deux gestes (centre du corps, au-dessus du sol) : un panda qui saute passe dessous. */
const HOVER = 200;
/** Repos (récupération) : elle descend presque au sol, inoffensive. */
const REST = 92;
/** Tonneau : au ras du sol, assez bas pour toucher un panda debout. */
const SPIN = 64;
const BALL_R = 22;
const BALL_SCALE = 0.42;
/** Échelle de chaque planche (cases de tailles différentes) : celle de l'attente sert de référence. */
const SHEET_SCALE: Record<string, number> = {
  nimb_idle: 1, nimb_fly: 1, nimb_warn: 1, nimb_dive: 1, nimb_flap: 1, nimb_spin: 1, nimb_recover: 1, nimb_appease: 1, nimb_calm: 1,
};

type State = 'intro' | 'approach' | 'warn' | 'attack' | 'takeoff' | 'hover' | 'dive' | 'return' | 'recover' | 'hit' | 'rise'
  | 'appease' | 'calm';
type Attack = 'dive' | 'balls' | 'spin';
type Current = { def: EntityDef; puffs: Phaser.GameObjects.Image[]; calm: Phaser.GameObjects.Sprite; glow: Phaser.GameObjects.Image; still: boolean; fade: number };
type Ball = { x: number; y: number; prevX: number; prevY: number; vy: number; dir: number; speed: number; angle: number; sprite: Phaser.GameObjects.Image };
type Zone = { x: number; y: number; w: number; h: number };
type Streak = { x: number; y: number; len: number; speed: number; dir: number };

/** Enchaînements par phase. */
const PATTERNS: Attack[][] = [
  ['balls', 'dive'],
  ['spin', 'balls', 'dive'],
  ['dive', 'spin', 'balls', 'dive'],
];

const ease = (t: number) => { const k = Phaser.Math.Clamp(t, 0, 1); return k * k * (3 - 2 * k); };

export class NimbelisFight {
  /** Centre du corps. */
  x: number;
  y: number;
  private prevX: number;
  private prevY: number;
  private facing = -1;
  state: State = 'intro';
  timer = 0;
  /** Courants calmés : 0 à 3. */
  phase = 0;
  attack: Attack = 'balls';
  private step_ = 0;
  private attacksLeft = 0;
  private hitDone = false;
  private thrown = 0;
  zone: Zone | null = null;
  private from = { x: 0, y: 0 };
  private to = { x: 0, y: 0 };
  /** Piqué : point visé (le sol ou la corniche sous le panda). */
  aim = { x: 0, y: 0 };
  private aimLocked = false;
  diveDir = 1;
  balls: Ball[] = [];
  currents: Current[] = [];
  private streaks: Streak[] = [];

  private scene: Phaser.Scene;
  private player: Player;
  private host: FightHost;
  boss: NonNullable<LevelData['boss']>;
  private width: number;
  private sprite: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;
  private wind: Phaser.GameObjects.Graphics;
  private swirl: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.x = this.prevX = this.boss.x;
    this.y = this.prevY = this.boss.groundY - HOVER;
    this.marker = scene.add.graphics().setDepth(7);
    this.wind = scene.add.graphics().setDepth(11);
    // Elle passe derrière les corniches (profondeur 3) : le panda qui s'y tient reste devant elle.
    this.sprite = scene.add.sprite(this.x * RS, this.y * RS, 'nimb_idle', 0).setScale(SCALE).setDepth(2.5);
    this.sprite.play('nimb_idle');
    // Courants sauvages : un tourbillon de vent gris-bleu (arcs qui tournent vite, petits nuages en orbite) autour de
    // chaque mât ; calmé, il devient un souffle d'aurore qui monte doucement.
    this.swirl = scene.add.graphics().setDepth(4.5);
    for (const def of level.entities) {
      if (def.type !== 'current') continue;
      const glow = scene.add.image(def.x * RS, def.y * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
        .setTint(0xcfe8ff).setDepth(4).setAlpha(0).setScale(1.2);
      const puffs = [0, 1, 2, 3].map(() => scene.add.image(def.x * RS, def.y * RS, 'cl_breakable', 9).setScale(0.2).setDepth(4.6).setTint(0xc9cfe6));
      const calm = scene.add.sprite(def.x * RS, (def.y + 40) * RS, 'fx_aurora', 0).setOrigin(0.5, 0.75).setScale(0.75)
        .setDepth(4.4).setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
      this.currents.push({ def, puffs, calm, glow, still: false, fade: 1 });
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.currents.length);
  }

  /** Consigne affichée pendant qu'elle reprend son souffle, ou pendant le tonneau. */
  get hint(): string | null {
    if (this.state === 'recover') return 'Elle reprend son souffle : calme un courant sauvage avec la lanterne';
    if (this.attack === 'spin' && (this.state === 'warn' || this.state === 'attack')) return 'Son tourbillon t\'aspire : accroupis-toi au sol pour lui résister';
    if (this.attack === 'balls' && (this.state === 'warn' || this.state === 'attack')) return 'Des boules de nuage roulent vers toi : saute par-dessus';
    return null;
  }

  private get ground() { return this.boss.groundY; }

  private go(state: State) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite;
    switch (state) {
      case 'intro': s.play('nimb_idle', true); break;
      case 'approach': case 'takeoff': case 'return': case 'rise': s.play('nimb_fly', true); break;
      case 'hover': s.play('nimb_idle', true); break;
      case 'warn': s.play('nimb_warn'); sfx('creak', { rate: 1.5, vol: 0.6 }); break;
      case 'attack':
        if (this.attack === 'spin') { s.play('nimb_spin'); sfx('swipe', { rate: 0.6 }); }
        else { s.play('nimb_flap'); sfx('swipe', { rate: 1.2, vol: 0.7 }); }
        break;
      case 'dive': s.anims.stop(); s.setTexture('nimb_dive', 2); sfx('swipe', { rate: 0.75 }); break;
      case 'recover': s.play('nimb_recover'); sfx('creak', { rate: 0.55, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture('nimb_recover', 3); break;
      case 'appease': s.play('nimb_appease'); sfx('appease', { rate: 1.1 }); break;
      case 'calm': s.play('nimb_calm'); break;
    }
  }

  /** Geste suivant : perché, le panda attire le piqué, pour qu'aucune corniche ne soit un abri. */
  private chooseAttack(): Attack {
    const p = this.player;
    if (this.ground - p.bottom > 40) return 'dive';
    const pattern = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)];
    const next = pattern[this.step_++ % pattern.length];
    // Trop près, les boules partiraient sur le panda sans lui laisser le temps de sauter : elle plonge à la place.
    return next === 'balls' && Math.abs(p.centerX - this.x) < 170 ? 'dive' : next;
  }

  private clampX(x: number) { return Phaser.Math.Clamp(x, 70, this.width - 70); }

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
    const x0 = this.aim.x - this.diveDir * 60, x1 = this.aim.x + this.diveDir * 120;
    this.zone = { x: Math.min(x0, x1), y: this.aim.y - 64, w: Math.abs(x1 - x0), h: 64 };
  }

  /** Tonneau : tout l'air au-dessus d'un panda accroupi, des deux côtés d'elle. */
  private spinZone(): Zone {
    const g = this.ground;
    return { x: 0, y: g - 260, w: this.width, h: 260 - 30 };
  }

  private endAttack() {
    this.zone = null;
    this.streaks = [];
    this.attacksLeft--;
    if (this.attacksLeft <= 0) {
      this.flyTo('rise', this.x, this.ground - REST);
      this.attacksLeft = -1;
    } else this.go('approach');
  }

  private throwBall() {
    const f = this.facing;
    const sprite = this.scene.add.image(0, 0, 'cl_breakable', 9).setScale(BALL_SCALE).setDepth(8);
    const x = this.clampX(this.x + f * 60), y = this.y + 30;
    this.balls.push({ x, y, prevX: x, prevY: y, vy: 0, dir: f, speed: 220 + 30 * this.phase, angle: 0, sprite });
    sfx('thud', { rate: 1.6, vol: 0.4 });
  }

  private clearBalls() {
    for (const b of this.balls) b.sprite.destroy();
    this.balls = [];
  }

  step(dt: number) {
    const p = this.player, g = this.ground;
    this.prevX = this.x; this.prevY = this.y;
    this.timer += dt;
    const dx = p.centerX - this.x;
    const face = () => { if (Math.abs(dx) > 6) this.facing = dx > 0 ? 1 : -1; };
    const assisted = tuning.assisted ? 1.3 : 1;
    const hover = g - HOVER;

    switch (this.state) {
      case 'intro':
        face();
        this.y = hover - 6 * Math.sin(this.timer * 3);
        if (this.timer > 1.6) this.go('approach');
        break;
      case 'approach': {
        // Elle plane vers le panda, à bonne hauteur, sans sortir de son domaine.
        face();
        this.y = Phaser.Math.Linear(this.y, hover - 8 * Math.sin(this.timer * 4), Math.min(1, dt * 5));
        const before = this.x;
        if (Math.abs(dx) > 190) {
          const nx = this.x + this.facing * (90 + 14 * this.phase) * dt;
          this.x = Phaser.Math.Clamp(nx, this.boss.minX, this.boss.maxX);
        }
        const stuck = Math.abs(dx) > 190 && Math.abs(this.x - before) < 0.01;
        if (this.timer > 0.7 && (Math.abs(dx) < 230 || stuck || this.timer > 5)) {
          this.attack = this.chooseAttack();
          if (this.attack === 'spin') { this.flyTo('takeoff', this.clampX(this.x), g - SPIN); this.aimLocked = true; }
          else this.go('warn');
        }
        break;
      }
      case 'warn':
        face();
        if (this.attack === 'spin') this.zone = this.spinZone();
        if (this.timer >= (this.phase >= 2 ? 0.75 : 0.9) * assisted) {
          this.hitDone = false;
          this.thrown = 0;
          if (this.attack === 'dive') {
            // Elle s'élève au-dessus du panda, un peu en retrait, avant de plonger.
            this.aimLocked = false;
            this.aim.y = 0;
            this.updateAim();
            this.flyTo('takeoff', this.clampX(this.aim.x - this.diveDir * 180), Math.max(110, this.aim.y - 230));
          } else this.go('attack');
        }
        break;
      case 'attack':
        if (this.attack === 'spin') {
          // Le courant aspire le panda vers elle, sauf accroupi au sol ; son corps qui tourne fait mal.
          const live = this.timer >= 0.25 && this.timer <= 2.1;
          const z = this.zone;
          if (live && z && overlaps(p.x, p.y, p.w, p.h, z.x, z.y, z.w, z.h)) {
            const pull = Math.sign(this.x - p.centerX) * (150 + 35 * this.phase) * dt;
            if (Math.abs(this.x - p.centerX) > 8) p.carry(pull, 0);
          }
          if (live && Math.random() < dt * 34) {
            const dir = Math.random() < 0.5 ? 1 : -1;
            this.streaks.push({ x: this.x + dir * (260 + Math.random() * 200), y: g - 40 - Math.random() * 180, len: 40 + Math.random() * 60, speed: 520 + Math.random() * 200, dir: -dir });
          }
          for (const s of this.streaks) s.x += s.dir * s.speed * dt;
          this.streaks = this.streaks.filter(s => Math.abs(s.x - this.x) > 50);
          if (this.timer >= 2.3) { this.zone = null; this.flyTo('return', this.x, hover); }
        } else {
          // Trois boules lâchées l'une après l'autre.
          if (this.thrown < 3 && this.timer >= 0.3 + 0.42 * this.thrown) { this.thrown++; this.throwBall(); }
          if (this.timer >= 1.7) this.endAttack();
        }
        break;
      case 'takeoff':
        if (this.flyStep(this.attack === 'spin' ? 0.6 : 0.7)) {
          this.from = { x: this.x, y: this.y };
          if (this.attack === 'spin') { this.zone = this.spinZone(); this.go('warn'); }
          else this.go('hover');
        }
        break;
      case 'hover': {
        // Elle plane, la tête vers le sol ; l'endroit visé suit le panda, puis se fige.
        const hold = 0.85 * assisted;
        if (!this.aimLocked) this.updateAim();
        if (this.timer >= hold * 0.55) this.aimLocked = true;
        this.facing = this.diveDir;
        this.y = this.from.y - 6 * Math.sin(this.timer * 6);
        if (this.timer >= hold) { this.from = { x: this.x, y: this.y }; this.go('dive'); }
        break;
      }
      case 'dive': {
        // Plongée jusqu'au point visé, glissade en avant au ras du sol, puis elle remonte.
        const t = this.timer, a = this.aim, d = this.diveDir;
        const frame = t < 0.12 ? 2 : t < 0.42 ? 3 : t < 0.56 ? 4 : 5;
        if (this.sprite.frame.name !== String(frame)) this.sprite.setFrame(frame);
        const low = a.y - 38;
        if (t < 0.25) {
          const k = (t / 0.25) ** 1.6;
          this.x = Phaser.Math.Linear(this.from.x, a.x, k);
          this.y = Phaser.Math.Linear(this.from.y, low, k);
        } else if (t < 0.42) {
          this.x = this.clampX(a.x + d * 60 * ((t - 0.25) / 0.17));
          this.y = low;
          if (!this.hitDone) {
            this.hitDone = true;
            this.scene.cameras.main.shake(160, 0.004);
            this.host.puff(this.x, a.y, 10);
            sfx('land_heavy', { rate: 1.1, vol: 0.8 });
          }
        } else {
          const k = ease((t - 0.42) / 0.22);
          this.x = this.clampX(a.x + d * (60 + 120 * k));
          this.y = low - 140 * k;
        }
        if (t >= 0.08 && t <= 0.45 && this.zone) {
          const z = this.zone;
          if (overlaps(p.x, p.y, p.w, p.h, z.x, z.y, z.w, z.h) && overlaps(p.x, p.y, p.w, p.h, this.x - 70, this.y - 40, 140, 80)) p.hurt(this.x);
        }
        if (t >= 0.64) {
          this.zone = null;
          // Elle remonte à l'écart du panda, du côté où il y a de la place, jamais au-dessus de lui.
          const side = this.x >= p.centerX ? 1 : -1;
          const spot = (k: number) => Phaser.Math.Clamp(p.centerX + k * 240, this.boss.minX, this.boss.maxX);
          let rx = spot(side);
          if (Math.abs(rx - p.centerX) < 170) rx = spot(-side);
          this.flyTo('return', rx, hover);
        }
        break;
      }
      case 'return':
        if (this.flyStep(0.8)) { face(); this.endAttack(); }
        break;
      case 'rise':
        // Épuisée, elle descend se reposer ; puis, reposée, elle remonte.
        if (this.flyStep(0.6)) {
          if (this.attacksLeft < 0) this.go('recover');
          else { this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length; this.go('approach'); }
        }
        break;
      case 'recover':
        this.y = g - REST + 4 * Math.sin(this.timer * 2);
        if (this.timer > (tuning.assisted ? 6.5 : 4.8)) {
          this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
          this.flyTo('rise', this.x, hover);
        }
        break;
      case 'hit':
        if (this.timer > 1.1) {
          if (this.phase >= this.currents.length) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, this.y, 1.8);
          } else {
            this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
            this.flyTo('rise', this.x, hover);
          }
        }
        break;
      case 'appease':
        // Ses aurores se rallument ; elle s'élève paisiblement.
        this.y = Phaser.Math.Linear(this.y, hover - 20, Math.min(1, dt * 1.5));
        if (this.timer > 2.8) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm':
        this.y = hover - 20 - 6 * Math.sin(this.timer * 2);
        break;
    }

    // Boules de nuage : elles tombent, rebondissent une fois, puis roulent jusqu'au bord de l'arène.
    for (const b of this.balls) {
      b.prevX = b.x; b.prevY = b.y;
      const floor = g - BALL_R;
      if (b.y < floor) {
        b.vy += 1400 * dt;
        b.y = Math.min(floor, b.y + b.vy * dt);
        if (b.y >= floor && b.vy > 300) { b.vy = -b.vy * 0.3; b.y = floor - 0.1; this.host.puff(b.x, g, 3); }
        else if (b.y >= floor) b.vy = 0;
      }
      b.x += b.dir * b.speed * dt;
      b.angle += b.dir * b.speed / BALL_R * dt;
      if (overlaps(p.x, p.y, p.w, p.h, b.x - BALL_R + 5, b.y - BALL_R + 4, 2 * BALL_R - 10, 2 * BALL_R - 4)) p.hurt(b.x);
    }
    for (const b of this.balls.filter(k => k.x < 10 || k.x > this.width - 10)) {
      this.host.puff(b.x, g - BALL_R, 6);
      b.sprite.destroy();
    }
    this.balls = this.balls.filter(k => k.x >= 10 && k.x <= this.width - 10);

    // Son corps fait mal quand elle tourne au ras du sol ; le reste du temps, elle plane trop haut, ou elle est épuisée.
    if (this.state === 'attack' && this.attack === 'spin' && this.timer >= 0.2) {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - 70, this.y - 50, 140, 90)) p.hurt(this.x);
    }
  }

  /** Impulsion de lanterne : calme un courant à portée, seulement pendant qu'elle reprend son souffle. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    const cur = this.currents.find(k => !k.still && Math.hypot(k.def.x - cx, k.def.y - cy) <= r + 34);
    if (!cur) return;
    // Difficile : deux ondes pour chacun ; la première le laisse à demi éveillé (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(cur);
    if (!half) cur.still = true;
    if (!half) cur.calm.setVisible(true).play('fx_aurora');
    sfx('lumi', { rate: 0.8 + 0.12 * this.phase });
    sfx('appease', { rate: 1.4, vol: 0.5 });
    if (!half) this.phase++;
    this.host.sparks(cur.def.x, cur.def.y, 22);
    this.host.fx('fx_calm', this.x, this.y, 1.4);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.currents.length);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : elle reprend sa place, les courants calmés le restent. */
  onRespawn() {
    this.clearBalls();
    this.zone = null;
    this.streaks = [];
    this.x = this.prevX = this.boss.x;
    this.y = this.prevY = this.ground - HOVER;
    this.attacksLeft = PATTERNS[Math.min(this.phase, PATTERNS.length - 1)].length;
    this.go('intro');
  }

  render(alpha: number, time: number) {
    const s = this.sprite;
    s.setFlipX(this.facing < 0);
    s.setPosition(Phaser.Math.Linear(this.prevX, this.x, alpha) * RS, Phaser.Math.Linear(this.prevY, this.y, alpha) * RS);
    s.setScale(SCALE * (SHEET_SCALE[s.texture.key] ?? 1));
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xe8f0ff : 0xffffff); else s.clearTint();

    const m = this.marker;
    m.clear();
    const showZone = this.state === 'hover' || (this.state === 'dive' && this.timer < 0.45)
      || (this.attack === 'spin' && (this.state === 'warn' || (this.state === 'attack' && this.timer < 2.1)));
    if (this.zone && showZone) {
      const z = this.zone;
      if (this.attack === 'spin') {
        // Tonneau : un voile léger sur l'air qu'il aspire (il ne blesse pas : c'est son corps qui blesse).
        m.fillStyle(0xeef2ff, this.state === 'attack' ? 0.16 : 0.08 + 0.05 * Math.sin(time * 10));
        m.fillRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
      } else {
        const live = this.state === 'dive' && this.timer >= 0.08;
        m.fillStyle(0xb67cf2, live ? 0.68 : 0.44 + 0.16 * Math.sin(time * 14));
        m.fillRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
        m.lineStyle(5, 0x6d3aa8, 0.95).strokeRoundedRect(z.x * RS, z.y * RS, z.w * RS, z.h * RS, 14);
      }
    }

    const w = this.wind;
    w.clear();
    for (const st of this.streaks) {
      w.lineStyle(4, 0xf4f6ff, 0.7).lineBetween(st.x * RS, st.y * RS, (st.x - st.dir * st.len) * RS, st.y * RS);
    }

    for (const b of this.balls) {
      b.sprite.setPosition(Phaser.Math.Linear(b.prevX, b.x, alpha) * RS, Phaser.Math.Linear(b.prevY, b.y, alpha) * RS).setRotation(b.angle);
    }

    const open = this.state === 'recover';
    const sw = this.swirl;
    sw.clear();
    for (const c of this.currents) {
      // Courant sauvage : des arcs de vent qui tournent vite et des nuages pris dedans ; calmé, il s'efface en 0,6 s.
      if (c.still) c.fade = Math.max(0, c.fade - 1 / 36);
      const a = c.fade, cx = c.def.x * RS, cy = c.def.y * RS, spin = time * 7 + c.def.x;
      for (let i = 0; i < 3; i++) {
        const r = (26 + 9 * i) * RS * (0.6 + 0.4 * a), start = spin * (1 + 0.25 * i) + i * 2.1;
        sw.lineStyle((5 - i) * RS / 2, i === 1 ? 0xe9edff : 0xb9c0de, 0.85 * a);
        sw.beginPath();
        sw.arc(cx, cy, r, start, start + 2.4, false);
        sw.strokePath();
      }
      c.puffs.forEach((pf, i) => {
        const ang = -spin * 1.3 + i * Math.PI / 2, r = (30 + 8 * (i % 2)) * RS * (0.6 + 0.4 * a);
        pf.setPosition(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.55).setAlpha(a).setVisible(a > 0);
      });
      c.glow.setAlpha(c.still ? 0.45 + 0.1 * Math.sin(time * 3 + c.def.x) : open ? 0.35 + 0.3 * Math.sin(time * 6) : 0)
        .setScale(c.still ? 1.3 : 1);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - 70) * RS, (this.y - 50) * RS, 140 * RS, 90 * RS);
    if (this.zone) g.lineStyle(2, 0xb07cff, 1).strokeRect(this.zone.x * RS, this.zone.y * RS, this.zone.w * RS, this.zone.h * RS);
    for (const b of this.balls) g.strokeRect((b.x - BALL_R + 5) * RS, (b.y - BALL_R + 4) * RS, (2 * BALL_R - 10) * RS, (2 * BALL_R - 4) * RS);
  }
}
