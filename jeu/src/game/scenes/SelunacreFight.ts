// Sélunacre, gardien du marais lunaire (guide § 7 et § 8.2 : « restaurer la source ») : on ne le bat pas, on l'apaise.
// Grand crapaud de lune à la carapace de nacre, perdu et triste plutôt que méchant : il annonce chaque geste (il se dresse
// en tremblant), puis, épuisé, il se tasse pour reprendre son souffle : c'est le moment de rallumer, avec la lanterne,
// l'une des cinq lanternes de pierre de l'arène. Cinq lanternes allumées, son croissant se rallume et la source revit.
//
// Gestes : ombre qui rampe (une flaque d'ombre court au ras du sol vers le panda : on saute par-dessus) ; plongeon (il
// bondit et retombe à l'endroit marqué, en lançant une onde de chaque côté : on s'écarte, puis on saute les ondes) ;
// brume (il gonfle sa gorge et souffle trois colonnes de brume froide aux endroits marqués : on se place entre elles).
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 110 unités de haut et 175 de long, carapace comprise. */
const SCALE = 0.95;
const FOOT = 412 / 420;
/** Corps : demi-largeur et hauteur de la boîte qui blesse (un peu plus petite que le dessin). */
const HALF = 66, TALL = 96;
const LANTERN_SCALE = 0.6;
/** Ombre et ondes : vitesse (comme la vague du crabe royal), hauteur et demi-largeur de ce qui blesse. */
const WAVE_SPEED = 270, WAVE_H = 24, WAVE_HALF = 15;
/** Ombre qui rampe : elle se forme devant lui pendant CREEP_GAP s avant de partir. Ondes du plongeon : LAND_GAP s. */
const CREEP_GAP = 0.35, LAND_GAP = 0.45;
/** Plongeon : durée et hauteur du bond (le panda passe dessous en courant). */
const LEAP_TIME = 0.85, LEAP_HEIGHT = 170;
/** Brume : trois colonnes, MIST_STEP u l'une de l'autre, MIST_HALF de demi-largeur, MIST_H de haut ; elles se lèvent
 *  MIST_DELAY s après l'avertissement et durent MIST_TIME s. Entre deux colonnes, 74 u : la place d'un panda. */
const MIST_STEP = 170, MIST_HALF = 48, MIST_H = 150, MIST_DELAY = 1.0, MIST_TIME = 0.7;
/** En deçà de cette distance du panda, pas de brume (voir `step`) : au-delà, son corps (66 u) laisse toujours libre l'espace entre deux colonnes. */
const MIST_NEAR = 200;

type State = 'intro' | 'pause' | 'warn' | 'attack' | 'jump' | 'land' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Attack = 'creep' | 'leap' | 'mist';
type Lantern = { def: EntityDef; sprite: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; lit: boolean };
/** `kind` : l'ombre qui rampe ou l'onde du plongeon ; `delay` : temps avant le départ ; `wait` : ce délai au départ. */
type Wave = { kind: 'shadow' | 'ripple'; x: number; prevX: number; dir: number; speed: number; delay: number; wait: number; passed: boolean };

/** Enchaînements par phase (une lanterne allumée de plus à chaque fois) : l'ombre seule, puis le plongeon, puis la brume. */
const PATTERNS: Attack[][] = [
  ['creep', 'creep'],
  ['creep', 'leap'],
  ['leap', 'mist', 'creep'],
  ['mist', 'leap', 'creep'],
  ['leap', 'mist', 'creep', 'leap'],
];

export class SelunacreFight {
  x: number;
  private prevX: number;
  /** Hauteur au-dessus du sol pendant le plongeon. */
  private lift = 0;
  private prevLift = 0;
  facing = -1;
  state: State = 'intro';
  timer = 0;
  /** Lanternes allumées : 0 à 5. */
  phase = 0;
  attack: Attack = 'creep';
  private step_ = 0;
  private attacksLeft = 0;
  private struck = false;
  private leapFrom = 0;
  leapTo = 0;
  waves: Wave[] = [];
  /** Colonnes de brume : leur milieu (u). */
  mists: number[] = [];
  lanterns: Lantern[] = [];
  /** Ombres sautées, plongeons et brumes esquivés : leurs consignes restent écrites les deux premières fois. */
  private dodgedWaves = 0;
  private dodgedLeaps = 0;
  private dodgedMists = 0;
  private mistHit = false;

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
    this.shadow = scene.add.ellipse(this.x * RS, (this.boss.groundY - 2) * RS, 260, 30, 0x0a1428, 0.45).setDepth(2.4).setVisible(false);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'selu_idle', 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('selu_idle');
    // Les cinq lanternes de pierre : des relais du niveau, dessinés par le combat (LevelScene ne les pose pas en arène).
    for (const def of level.entities) {
      if (def.type !== 'relay') continue;
      const glow = scene.add.image(def.x * RS, (def.y - 50) * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
        .setTint(0xd4e8ff).setDepth(4).setAlpha(0).setScale(0.9);
      const sprite = scene.add.image(def.x * RS, (def.y + 2) * RS, 'mr_socle', 1).setOrigin(0.5, 212 / 215).setScale(LANTERN_SCALE).setDepth(2);
      this.lanterns.push({ def, sprite, glow, lit: false });
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.lanterns.length);
  }

  /** Consigne : allumer une lanterne pendant qu'il se repose ; et le nom de chaque geste, les deux premières fois. */
  get hint(): string | null {
    if (this.state === 'recover') {
      const side = this.player.centerX - this.x;
      const near = this.lanterns.some(k => !k.lit && (k.def.x - this.x) * side > 0);
      return near ? 'Allume une lanterne de pierre avec la lanterne' : 'Épuisé, il ne fait plus mal : passe devant lui et allume une lanterne';
    }
    if (this.state === 'warn' || this.state === 'attack' || this.state === 'jump') {
      if (this.attack === 'leap') return this.dodgedLeaps < 2 ? 'Sélunacre plonge : écarte-toi de la marque, puis saute les ondes' : null;
      if (this.attack === 'mist') return this.dodgedMists < 2 ? 'La brume va se lever sur les marques : place-toi entre elles' : null;
      return this.dodgedWaves < 2 ? 'Saute par-dessus l\'ombre qui rampe' : null;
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
      case 'intro': case 'pause': case 'rise': s.play('selu_idle', true); break;
      case 'warn': s.play('selu_warn'); sfx('creak', { rate: 0.8 }); break;
      case 'attack':
        if (this.attack === 'mist') { s.play('selu_mist'); sfx('swipe', { rate: 0.55, vol: 0.7 }); }
        else { s.play('selu_creep'); sfx('swipe', { rate: 0.7 }); }
        break;
      case 'jump': s.play('selu_dive'); sfx('jump', { rate: 0.5, vol: 0.6 }); break;
      case 'land': break;
      case 'recover': s.play('selu_recover'); sfx('creak', { rate: 0.55, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture('selu_recover', 2); break;
      case 'appease': s.play('selu_appease'); sfx('appease', { rate: 0.8 }); break;
      case 'calm': break;
    }
  }

  private spawnWave(kind: Wave['kind'], from: number, dir: number, delay: number) {
    const speed = (WAVE_SPEED + 20 * this.phase) / (tuning.assisted ? 1.3 : 1);
    this.waves.push({ kind, x: from, prevX: from, dir, speed, delay, wait: delay, passed: false });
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
        if (this.timer > (this.phase >= 2 ? 0.55 : 0.8)) {
          this.attack = this.pattern[this.step_++ % this.pattern.length];
          // Tout près de lui, la brume ne laisserait aucune place sûre entre son corps et les colonnes : il fait ramper
          // l'ombre à la place.
          if (this.attack === 'mist' && Math.abs(dx) < MIST_NEAR) this.attack = 'creep';
          if (this.attack === 'leap') {
            // Il retombe là où le panda se tient au moment de l'avertissement : la marque ne bouge plus ensuite.
            this.leapFrom = this.x;
            this.leapTo = Phaser.Math.Clamp(p.centerX, this.boss.minX, this.boss.maxX);
          } else if (this.attack === 'mist') {
            // Trois colonnes : sur le panda et de part et d'autre ; aucune hors de l'arène.
            const c = Phaser.Math.Clamp(p.centerX, MIST_STEP + MIST_HALF, this.width - MIST_STEP - MIST_HALF);
            this.mists = [c - MIST_STEP, c, c + MIST_STEP];
            this.mistHit = false;
          }
          this.struck = false;
          this.go('warn');
        }
        break;
      case 'warn':
        if (this.attack === 'creep') face();
        if (this.timer >= 0.9 * assisted) this.go(this.attack === 'leap' ? 'jump' : 'attack');
        break;
      case 'attack':
        if (this.attack === 'creep') {
          // L'ombre se détache de lui à la deuxième image du geste et rampe vers le côté du panda.
          if (!this.struck && this.timer >= 0.2) {
            this.struck = true;
            this.spawnWave('shadow', this.x + this.facing * (HALF + 10), this.facing, CREEP_GAP * assisted);
            this.host.puff(this.x + this.facing * (HALF + 10), g, 6);
          }
          if (this.timer >= 0.6 + CREEP_GAP * assisted) this.endAttack();
        } else {
          // Brume : les colonnes se lèvent MIST_DELAY s après l'avertissement (0,9 s), et durent MIST_TIME s.
          const t0 = MIST_DELAY * assisted - 0.9 * assisted;
          if (!this.struck && this.timer >= t0) {
            this.struck = true;
            for (const m of this.mists) this.host.puff(m, g - 30, 8);
            sfx('swipe', { rate: 0.45, vol: 0.6 });
          }
          if (this.struck && this.timer < t0 + MIST_TIME) {
            for (const m of this.mists) {
              if (overlaps(p.x, p.y, p.w, p.h, m - MIST_HALF, g - MIST_H, MIST_HALF * 2, MIST_H) && p.hurt(m)) this.mistHit = true;
            }
          }
          if (this.timer >= t0 + MIST_TIME + 0.3) {
            if (!this.mistHit) this.dodgedMists++;
            this.mists = [];
            this.endAttack();
          }
        }
        break;
      case 'jump': {
        const t = Math.min(1, this.timer / LEAP_TIME);
        this.x = Phaser.Math.Linear(this.leapFrom, this.leapTo, t);
        this.lift = Math.sin(Math.PI * t) * LEAP_HEIGHT;
        if (t >= 1) {
          this.lift = 0;
          face();
          this.scene.cameras.main.shake(260, 0.007);
          this.host.puff(this.x - 60, g, 8); this.host.puff(this.x + 60, g, 8);
          sfx('land_heavy', { rate: 0.6 });
          this.spawnWave('ripple', this.x + HALF, 1, LAND_GAP * assisted);
          this.spawnWave('ripple', this.x - HALF, -1, LAND_GAP * assisted);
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
          if (this.phase >= this.lanterns.length) {
            this.go('appease');
            this.host.fx('fx_restore', this.x, g - 70, 1.7);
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
        if (this.timer > 2.8) { this.go('calm'); this.host.onAppeased(); }
        break;
      case 'calm': break;
    }

    // Ombres et ondes : elles courent jusqu'au bord de l'arène.
    for (const w of this.waves) {
      w.prevX = w.x;
      if (w.delay > 0) {
        w.delay -= dt;
        if (w.delay <= 0) { this.host.puff(w.x, g, 5); sfx('thud', { rate: w.kind === 'shadow' ? 0.6 : 0.9, vol: 0.6 }); }
        continue;
      }
      w.x += w.dir * w.speed * dt;
      if (overlaps(p.x, p.y, p.w, p.h, w.x - WAVE_HALF, g - WAVE_H, WAVE_HALF * 2, WAVE_H)) { if (p.hurt(w.x)) w.passed = true; }
      else if (!w.passed && (w.x - p.centerX) * w.dir > WAVE_HALF + p.w) { w.passed = true; if (!p.invulnerable) this.dodgedWaves++; }
    }
    this.waves = this.waves.filter(w => w.x > 8 && w.x < this.width - 8);

    // Le toucher fait mal tant qu'il est debout ou en l'air ; épuisé, touché ou apaisé, il est inoffensif.
    if (this.state === 'intro' || this.state === 'pause' || this.state === 'warn' || this.state === 'attack' || this.state === 'jump' || this.state === 'land') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - HALF, g - this.lift - TALL, HALF * 2, TALL)) p.hurt(this.x);
    }
  }

  /** Impulsion de lanterne : allume une lanterne de pierre à portée, seulement pendant que Sélunacre se repose. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    const lantern = this.lanterns.find(k => !k.lit && Math.hypot(k.def.x - cx, k.def.y - 40 - cy) <= r + 30);
    if (!lantern) return;
    // Difficile : deux ondes pour chacun ; la première le laisse à demi éveillé (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(lantern);
    if (!half) lantern.lit = true;
    lantern.sprite.setFrame(half ? 1 : 2);
    sfx('lumi', { rate: 0.8 + 0.1 * this.phase });
    sfx('appease', { vol: 0.7 });
    if (!half) this.phase++;
    this.waves = [];
    this.mists = [];
    this.host.sparks(lantern.def.x, lantern.def.y - 50, 22);
    this.host.fx('fx_calm', this.x, this.ground - 70, 1.3);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.lanterns.length);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : Sélunacre reprend sa place, les lanternes allumées le restent. */
  onRespawn() {
    this.waves = [];
    this.mists = [];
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
    const still = this.state === 'intro' || this.state === 'pause' || this.state === 'calm';
    s.setScale(SCALE, SCALE * (still ? 1 + 0.01 * Math.sin(time * 2.2) : 1));
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xd4e8ff : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xb8d8ff);
    else s.clearTint();
    if (this.state === 'warn') s.x += Math.sin(time * 60) * 3;
    this.shadow.setVisible(this.state === 'jump').setPosition(x * RS, (g - 2) * RS).setScale(1 - 0.45 * (lift / LEAP_HEIGHT));

    const m = this.marker;
    m.clear();
    // La berge du marais est vert sombre : la zone de danger est d'un bleu lunaire clair, cernée de blanc.
    const pulse = 0.3 + 0.14 * Math.sin(time * 14);
    if (this.state === 'warn' && this.attack === 'creep') {
      // Couloir de l'ombre, de lui jusqu'au bord du côté du panda.
      const x0 = this.x + this.facing * (HALF + 10), x1 = this.facing > 0 ? this.width - 6 : 6;
      const zx = Math.min(x0, x1), zw = Math.abs(x1 - x0);
      m.fillStyle(0x9cc4ff, pulse).fillRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
      m.lineStyle(5, 0xeef6ff, 0.95).strokeRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
    } else if ((this.state === 'warn' || this.state === 'jump') && this.attack === 'leap') {
      // Marque de la retombée.
      m.fillStyle(0x9cc4ff, this.state === 'jump' ? 0.6 : pulse).fillEllipse(this.leapTo * RS, (g - 3) * RS, (HALF * 2 + 30) * RS, 26);
      m.lineStyle(5, 0xeef6ff, 0.95).strokeEllipse(this.leapTo * RS, (g - 3) * RS, (HALF * 2 + 30) * RS, 26);
    } else if (this.attack === 'mist' && this.mists.length && (this.state === 'warn' || (this.state === 'attack' && !this.struck))) {
      for (const c of this.mists) {
        m.fillStyle(0x9cc4ff, pulse).fillEllipse(c * RS, (g - 3) * RS, MIST_HALF * 2 * RS, 24);
        m.lineStyle(5, 0xeef6ff, 0.95).strokeEllipse(c * RS, (g - 3) * RS, MIST_HALF * 2 * RS, 24);
      }
    }

    // Ombres (flaques d'encre qui ondulent) et ondes (arcs de nacre).
    const f = this.fxg;
    f.clear();
    for (const w of this.waves) {
      const wx = Phaser.Math.Linear(w.prevX, w.x, alpha) * RS, gy = g * RS;
      const grow = w.delay > 0 ? 0.3 + 0.7 * (1 - w.delay / w.wait) : 1;
      if (w.kind === 'shadow') {
        const wob = Math.sin(time * 18 + w.x * 0.05) * 4;
        f.fillStyle(0x10183a, 0.82).fillEllipse(wx, gy - 6, 70 * grow, (22 + wob) * grow);
        f.fillStyle(0x2c3a78, 0.6).fillEllipse(wx + w.dir * 14, gy - 14 * grow, 34 * grow, (26 + wob) * grow);
        f.fillStyle(0x6a7ccc, 0.5).fillCircle(wx + w.dir * 20, gy - 24 * grow, 5 * grow);
      } else {
        f.lineStyle(7, 0xeef6ff, 0.9 * grow).beginPath();
        f.arc(wx - w.dir * 8, gy, WAVE_H * 2 * grow, w.dir > 0 ? -Math.PI / 2 : Math.PI, w.dir > 0 ? 0 : -Math.PI / 2);
        f.strokePath();
        f.lineStyle(4, 0x9cc4ff, 0.7 * grow).beginPath();
        f.arc(wx - w.dir * 26, gy, WAVE_H * 1.4 * grow, w.dir > 0 ? -Math.PI / 2 : Math.PI, w.dir > 0 ? 0 : -Math.PI / 2);
        f.strokePath();
      }
    }
    if (this.attack === 'mist' && this.struck && this.state === 'attack') {
      // Colonnes de brume froide : elles montent, puis se dissipent.
      const t0 = (MIST_DELAY - 0.9) * (tuning.assisted ? 1.3 : 1);
      const k = Phaser.Math.Clamp((this.timer - t0) / MIST_TIME, 0, 1), a = k < 0.8 ? 0.2 : 0.2 * (1 - (k - 0.8) / 0.2);
      // Une colonne : une vingtaine de volutes qui se chevauchent, de plus en plus fines vers le haut, qui ondulent.
      for (const c of this.mists) {
        for (let i = 0; i < 18; i++) {
          const h = (i % 6) / 6 + 0.08, side = (i * 0.618) % 1 - 0.5;
          const yy = (g - h * MIST_H * Math.min(1, k * 3)) * RS;
          const xx = (c + side * MIST_HALF * 1.2 + Math.sin(time * 4 + i * 1.7 + c) * 10) * RS;
          const r = (MIST_HALF * (1.05 - h * 0.6)) * RS;
          f.fillStyle(i % 3 ? 0xdcecff : 0xb8d4ff, a).fillEllipse(xx, yy, r * 1.3, r * 0.9);
        }
      }
    }

    const open = this.state === 'recover';
    for (const k of this.lanterns) {
      k.glow.setAlpha(k.lit ? 0.75 : open ? 0.3 + 0.3 * Math.sin(time * 6) : 0).setScale(k.lit ? 1 + 0.08 * Math.sin(time * 4 + k.def.x) : 0.8);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - HALF) * RS, (this.ground - this.lift - TALL) * RS, HALF * 2 * RS, TALL * RS);
    g.lineStyle(2, 0xb07cff, 1);
    for (const w of this.waves) if (w.delay <= 0) g.strokeRect((w.x - WAVE_HALF) * RS, (this.ground - WAVE_H) * RS, WAVE_HALF * 2 * RS, WAVE_H * RS);
    for (const c of this.mists) g.strokeRect((c - MIST_HALF) * RS, (this.ground - MIST_H) * RS, MIST_HALF * 2 * RS, MIST_H * RS);
  }
}
