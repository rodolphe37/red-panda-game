// Lumaëlle, gardienne du sanctuaire des lanternes perdues (guide § 7 et § 8.2 : « lui rendre trois lueurs ») : on ne la
// bat pas, on l'apaise. Esprit-lanterne ancestral qui a perdu les lueurs des dix contrées, triste plutôt que méchante :
// elle annonce chaque geste (elle lève les bras, sa lanterne vacille), puis, lasse, elle se pose pour reprendre son
// souffle : c'est le moment de rallumer, avec la lanterne, l'une des trois lanternes ancestrales (O31) de l'arène, dont
// la lueur lui revient. Trois lanternes rallumées, elle s'apaise.
//
// Gestes : ruban (elle déroule un ruban de lumière qui file au ras du sol vers le panda : on saute par-dessus) ;
// lanternes (une lanterne tombe du haut du sanctuaire là où se tenait le panda, marquée au sol, et se brise en lançant une
// étincelle de chaque côté : on s'écarte, puis on saute les étincelles) ; tournoiement (elle tourne sur elle-même et trois
// colonnes de lumière jaillissent aux endroits marqués : on se place entre elles). Les noms des gestes et des champs sont
// ceux de Corallène, de Dunaroc et de Braséole (`CoraleneFight.ts`, `BraseoleFight.ts`) : le robot joueur les lit de la
// même façon.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 117 unités de haut (anneau de sa lanterne compris), 76 de large rubans compris. Case des
 *  planches : 440 × 500, pieds à 489. */
const SCALE = 0.75;
const FOOT = 489 / 500;
/** Le milieu de son corps est 26 px à gauche du milieu de la case (ses rubans flottent derrière elle). */
const MID = -26;
/** Corps : demi-largeur et hauteur de la boîte qui blesse (l'anneau du haut de sa lanterne et les rubans n'en sont pas). */
const HALF = 28, TALL = 100;
/** Lanternes ancestrales à rallumer (O31) : 0 éteinte, 1 à demi, 2 rallumée ; posées sur le sol par le bas de leur socle. */
const CORAL_SCALE = 0.42, CORAL_FOOT = 324 / 336;
/** Lanterne qui tombe (lanternes) : elle part de ROCK_FROM u au-dessus du sol. */
const ROCK_FROM = 520;
/** Ruban et étincelles qui filent : vitesse (comme la vague de Corallène), hauteur et demi-largeur de ce qui blesse. */
const WAVE_SPEED = 270, WAVE_H = 24, WAVE_HALF = 15;
/** Ruban : il s'allume devant elle pendant CREEP_GAP s avant de filer. Étincelles de la lanterne : LAND_GAP s. */
const CREEP_GAP = 0.35, LAND_GAP = 0.45;
/** Lanternes : durée de la chute. */
const LEAP_TIME = 0.85;
/** Lanterne qui tombe (`sa_item`, image 0, à l'échelle 1 : 59 u de large, 78 de haut) : ce qui blesse. */
const ROCK_HALF = 30, ROCK_TALL = 78;
/** Tournoiement : trois colonnes de lumière, MIST_STEP u l'une de l'autre, MIST_HALF de demi-largeur, MIST_H de haut ;
 *  elles jaillissent MIST_DELAY s après l'avertissement et durent MIST_TIME s. Entre deux, 74 u : la place d'un panda. */
const MIST_STEP = 170, MIST_HALF = 48, MIST_H = 150, MIST_DELAY = 1.0, MIST_TIME = 0.7;
/** En deçà de cette distance du panda, pas de colonnes (voir `step`) : au-delà, son corps laisse toujours libre l'espace
 *  entre deux. */
const MIST_NEAR = 220;

type State = 'intro' | 'pause' | 'warn' | 'attack' | 'jump' | 'land' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Attack = 'creep' | 'leap' | 'mist';
type Lantern = { def: EntityDef; sprite: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; lit: boolean };
/** `kind` : le ruban (`shadow`) ou une étincelle de la lanterne brisée (`ripple`) ; `delay` : temps avant le départ ; `wait` : ce délai au départ. */
type Wave = { kind: 'shadow' | 'ripple'; x: number; prevX: number; dir: number; speed: number; delay: number; wait: number; passed: boolean };

/** Enchaînements par phase (une lanterne rallumée de plus à chaque fois) : le ruban, puis les lanternes, puis le tournoiement. */
const PATTERNS: Attack[][] = [
  ['creep', 'creep', 'leap'],
  ['leap', 'mist', 'creep'],
  ['mist', 'leap', 'creep', 'leap'],
];

export class LumaelleFight {
  x: number;
  private prevX: number;
  /** Hauteur de la lanterne qui tombe au-dessus du sol. */
  private lift = 0;
  private prevLift = 0;
  facing = -1;
  state: State = 'intro';
  timer = 0;
  /** Lanternes ancestrales rallumées : 0 à 3. */
  phase = 0;
  attack: Attack = 'creep';
  private step_ = 0;
  private attacksLeft = 0;
  private struck = false;
  leapTo = 0;
  waves: Wave[] = [];
  /** Colonnes de lumière du tournoiement : leur milieu (u). */
  mists: number[] = [];
  /** Les trois lanternes ancestrales de l'arène (nommées comme les lanternes de Sélunacre : le robot les lit de même). */
  lanterns: Lantern[] = [];
  /** Rubans et étincelles sautés, lanternes et colonnes esquivées : leurs consignes restent écrites les deux premières fois. */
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
  private rock: Phaser.GameObjects.Image;
  private rockGlow: Phaser.GameObjects.Image;
  private marker: Phaser.GameObjects.Graphics;
  private fxg: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.x = this.prevX = this.boss.x;
    this.marker = scene.add.graphics().setDepth(7);
    this.fxg = scene.add.graphics().setDepth(6);
    this.shadow = scene.add.ellipse(this.x * RS, (this.boss.groundY - 2) * RS, 120, 22, 0x141c44, 0.35).setDepth(2.4).setVisible(false);
    // La lanterne qui tombe : une lanterne ronde du sanctuaire (W10-04), allumée ; sa lueur autour.
    this.rockGlow = scene.add.image(0, 0, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffd070).setScale(1.1).setDepth(6.4).setVisible(false);
    this.rock = scene.add.image(0, 0, 'sa_item', 0).setOrigin(0.5, 315 / 320).setDepth(6.5).setVisible(false);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'luma_idle', 0).setOrigin(0.5 + MID / 440, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('luma_idle');
    // Les trois lanternes ancestrales éteintes : des relais du niveau, dessinées par le combat (LevelScene ne les pose pas en
    // arène).
    for (const def of level.entities) {
      if (def.type !== 'relay') continue;
      const glow = scene.add.image(def.x * RS, (def.y - 100) * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
        .setTint(0xffd890).setDepth(4).setAlpha(0).setScale(0.9);
      const sprite = scene.add.image(def.x * RS, def.y * RS, 'sa_ancestral', 0).setOrigin(0.5, CORAL_FOOT).setScale(CORAL_SCALE).setDepth(2);
      this.lanterns.push({ def, sprite, glow, lit: false });
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.lanterns.length);
  }

  /** Consigne : rallumer une lanterne ancestrale pendant qu'elle se repose ; et le nom de chaque geste, les deux premières fois. */
  get hint(): string | null {
    if (this.state === 'recover') {
      const side = this.player.centerX - this.x;
      const near = this.lanterns.some(k => !k.lit && (k.def.x - this.x) * side > 0);
      return near ? 'Rallume une lanterne ancestrale avec ta lanterne' : 'Lasse, elle ne fait plus mal : passe devant elle et rallume une lanterne';
    }
    if (this.state === 'warn' || this.state === 'attack' || this.state === 'jump') {
      if (this.attack === 'leap') return this.dodgedLeaps < 2 ? 'Une lanterne va tomber sur la marque : écarte-toi, puis saute les étincelles' : null;
      if (this.attack === 'mist') return this.dodgedMists < 2 ? 'La lumière va jaillir sur les marques : place-toi entre elles' : null;
      return this.dodgedWaves < 2 ? 'Saute par-dessus le ruban de lumière qui file' : null;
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
      case 'intro': case 'pause': s.play('luma_idle', true); break;
      case 'rise': s.play('luma_rise'); break;
      case 'warn': s.play('luma_warn'); sfx('lumi', { rate: 1.3, vol: 0.5 }); break;
      case 'attack':
        if (this.attack === 'mist') { s.play('luma_spin'); sfx('swipe', { rate: 0.8, vol: 0.7 }); }
        else { s.play('luma_ribbon'); sfx('swipe', { rate: 1.3, vol: 0.6 }); }
        break;
      case 'jump': s.play('luma_lanterns'); sfx('lumi', { rate: 0.7, vol: 0.5 }); break;
      case 'land': s.play('luma_idle', true); break;
      case 'recover': s.play('luma_recover'); sfx('creak', { rate: 0.9, vol: 0.4 }); break;
      case 'hit': s.anims.stop(); s.setTexture('luma_recover', 0); break;
      case 'appease': s.play('luma_appease'); sfx('appease', { rate: 1.0 }); break;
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
          // Tout près d'elle, les colonnes ne laisseraient aucune place sûre entre son corps et la lumière : elle déroule
          // son ruban à la place.
          if (this.attack === 'mist' && Math.abs(dx) < MIST_NEAR) this.attack = 'creep';
          if (this.attack === 'leap') {
            // La lanterne tombe là où le panda se tient au moment de l'avertissement : la marque ne bouge plus ensuite ;
            // jamais sur elle (son corps et la place d'une lanterne).
            this.leapTo = Phaser.Math.Clamp(p.centerX, this.boss.minX, this.boss.maxX);
            if (Math.abs(this.leapTo - this.x) < HALF + 60) this.leapTo = this.x + (dx >= 0 ? 1 : -1) * (HALF + 60);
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
          // Le ruban part de sa main, quand elle le lance (troisième image du geste), vers le côté du panda.
          if (!this.struck && this.timer >= 0.25) {
            this.struck = true;
            this.spawnWave('shadow', this.x + this.facing * (HALF + 10), this.facing, CREEP_GAP * assisted);
            this.host.puff(this.x + this.facing * (HALF + 10), g, 6);
          }
          if (this.timer >= 0.6 + CREEP_GAP * assisted) this.endAttack();
        } else {
          // Tournoiement : les colonnes jaillissent MIST_DELAY s après l'avertissement (0,9 s), et durent MIST_TIME s.
          const t0 = MIST_DELAY * assisted - 0.9 * assisted;
          if (!this.struck && this.timer >= t0) {
            this.struck = true;
            for (const m of this.mists) this.host.puff(m, g - 30, 8);
            this.scene.cameras.main.shake(140, 0.004);
            sfx('lumi', { rate: 1.1, vol: 0.7 }); sfx('gust', { rate: 1.5, vol: 0.5 });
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
        // La lanterne tombe sur la marque en se balançant ; elle blesse en tombant, puis se brise en lançant deux étincelles.
        const t = Math.min(1, this.timer / LEAP_TIME);
        this.lift = (1 - t * t) * ROCK_FROM;
        if (overlaps(p.x, p.y, p.w, p.h, this.leapTo - ROCK_HALF, g - this.lift - ROCK_TALL, ROCK_HALF * 2, ROCK_TALL)) p.hurt(this.leapTo);
        if (t >= 1) {
          this.lift = 0;
          face();
          this.scene.cameras.main.shake(240, 0.006);
          this.host.puff(this.leapTo - 30, g, 8); this.host.puff(this.leapTo + 30, g, 8);
          this.host.fx('fx_memory', this.leapTo, g - 30, 1.2);
          this.host.sparks(this.leapTo, g - 20, 14);
          sfx('crack', { rate: 1.4, vol: 0.6 }); sfx('lumi', { rate: 1.4, vol: 0.5 });
          this.spawnWave('ripple', this.leapTo + ROCK_HALF, 1, LAND_GAP * assisted);
          this.spawnWave('ripple', this.leapTo - ROCK_HALF, -1, LAND_GAP * assisted);
          if (Math.abs(p.centerX - this.leapTo) > ROCK_HALF + p.w) this.dodgedLeaps++;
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

    // Ruban et étincelles : ils filent jusqu'au bord de l'arène.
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

    // La toucher fait mal tant qu'elle est debout ; épuisée, touchée ou apaisée, elle est inoffensive.
    if (this.state === 'intro' || this.state === 'pause' || this.state === 'warn' || this.state === 'attack' || this.state === 'jump' || this.state === 'land') {
      if (overlaps(p.x, p.y, p.w, p.h, this.x - HALF, g - TALL, HALF * 2, TALL)) p.hurt(this.x);
    }
  }

  /** Impulsion de lanterne : rallume une lanterne ancestrale à portée, seulement pendant que Lumaëlle se repose ; sa lueur
   *  lui revient. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    const lantern = this.lanterns.find(k => !k.lit && Math.hypot(k.def.x - cx, k.def.y - 60 - cy) <= r + 30);
    if (!lantern) return;
    // Difficile : deux ondes pour chacun ; la première le laisse à demi éveillé (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(lantern);
    if (!half) lantern.lit = true;
    lantern.sprite.setFrame(1);
    if (!half) this.scene.time.delayedCall(450, () => lantern.sprite.setFrame(2));
    this.host.fx('fx_restore', lantern.def.x, lantern.def.y - 100, 1.2);
    sfx('lumi', { rate: 0.8 + 0.1 * this.phase });
    sfx('appease', { vol: 0.7 });
    if (!half) this.phase++;
    this.waves = [];
    this.mists = [];
    this.host.sparks(lantern.def.x, lantern.def.y - 100, 22);
    this.host.sparks(this.x, this.ground - 90, 16);
    this.host.fx('fx_calm', this.x, this.ground - 70, 1.3);
    this.host.onProgress(this.phase + (half ? 0.5 : 0), this.lanterns.length);
    this.go('hit');
  }

  /** Le panda revient à l'entrée de l'arène : Lumaëlle reprend sa place, les lanternes rallumées le restent. */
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
    // Dessinée tournée vers la droite ; elle flotte un peu au-dessus du sol, sauf posée.
    const float = this.state === 'recover' || this.state === 'hit' || this.state === 'appease' || this.state === 'calm' ? 0 : 3 + 3 * Math.sin(time * 2.4);
    s.setFlipX(this.facing < 0).setOrigin(0.5 + (this.facing < 0 ? -MID : MID) / 440, FOOT).setPosition(x * RS, (g - float) * RS);
    // La lanterne qui tombe en se balançant, sa lueur, et son ombre au sol qui grandit.
    const falling = this.state === 'jump';
    this.rock.setVisible(falling).setPosition(this.leapTo * RS, (g - lift) * RS).setRotation(0.25 * Math.sin(time * 9));
    this.rockGlow.setVisible(falling).setPosition(this.leapTo * RS, (g - lift - ROCK_TALL / 2) * RS).setAlpha(0.45 + 0.2 * Math.sin(time * 20));
    const still = this.state === 'intro' || this.state === 'pause' || this.state === 'calm';
    s.setScale(SCALE, SCALE * (still ? 1 + 0.01 * Math.sin(time * 2.2) : 1));
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xfff4d0 : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xffe8b0);
    else s.clearTint();
    if (this.state === 'warn') s.x += Math.sin(time * 60) * 3;
    this.shadow.setVisible(falling).setPosition(this.leapTo * RS, (g - 2) * RS).setScale(0.4 + 0.6 * (1 - lift / ROCK_FROM));

    const m = this.marker;
    m.clear();
    // Le sol est d'ivoire et d'or : la zone de danger est pourpre (la couleur des dangers du sanctuaire), cernée de blanc.
    const pulse = 0.3 + 0.14 * Math.sin(time * 14);
    const ZONE = 0x9a3cc8, RIM = 0xfff8f0;
    if (this.state === 'warn' && this.attack === 'creep') {
      // Couloir du ruban, d'elle jusqu'au bord du côté du panda.
      const x0 = this.x + this.facing * (HALF + 10), x1 = this.facing > 0 ? this.width - 6 : 6;
      const zx = Math.min(x0, x1), zw = Math.abs(x1 - x0);
      m.fillStyle(ZONE, pulse).fillRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
      m.lineStyle(5, RIM, 0.95).strokeRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
    } else if ((this.state === 'warn' || this.state === 'jump') && this.attack === 'leap') {
      // Marque de la chute de la lanterne.
      m.fillStyle(ZONE, this.state === 'jump' ? 0.6 : pulse).fillEllipse(this.leapTo * RS, (g - 3) * RS, (ROCK_HALF * 2 + 30) * RS, 26);
      m.lineStyle(5, RIM, 0.95).strokeEllipse(this.leapTo * RS, (g - 3) * RS, (ROCK_HALF * 2 + 30) * RS, 26);
    } else if (this.attack === 'mist' && this.mists.length && (this.state === 'warn' || (this.state === 'attack' && !this.struck))) {
      for (const c of this.mists) {
        m.fillStyle(ZONE, pulse).fillEllipse(c * RS, (g - 3) * RS, MIST_HALF * 2 * RS, 24);
        m.lineStyle(5, RIM, 0.95).strokeEllipse(c * RS, (g - 3) * RS, MIST_HALF * 2 * RS, 24);
      }
    }

    // Ruban de lumière : une onde dorée qui ondule au ras du sol, sa pointe vers l'avant ; étincelle : une petite étoile de
    // lumière qui file en tournant. Les deux à la taille de ce qui blesse (24 u de haut) ; pendant leur délai, ils
    // s'allument et grandissent sur place.
    const f = this.fxg;
    f.clear();
    for (const w of this.waves) {
      const wx = Phaser.Math.Linear(w.prevX, w.x, alpha) * RS, gy = g * RS;
      const grow = w.delay > 0 ? 0.3 + 0.7 * (1 - w.delay / w.wait) : 1;
      if (w.kind === 'shadow') {
        const len = WAVE_HALF * 4 * RS * grow, h = WAVE_H * RS * grow;
        f.fillStyle(0xffd070, 0.3).fillEllipse(wx - w.dir * len * 0.35, gy - h / 2, len * 1.5, h * 1.3);
        f.lineStyle(10, 0xffe2a0, 0.95).beginPath();
        for (let i = 0; i <= 12; i++) {
          const k = i / 12, xx = wx - w.dir * len * (1 - k), yy = gy - h / 2 + Math.sin(k * 7 + time * 14) * h * 0.32 * (1 - k * 0.4);
          if (i) f.lineTo(xx, yy); else f.moveTo(xx, yy);
        }
        f.strokePath();
        f.lineStyle(4, 0xfffaf0, 1).beginPath();
        for (let i = 0; i <= 12; i++) {
          const k = i / 12, xx = wx - w.dir * len * (1 - k), yy = gy - h / 2 + Math.sin(k * 7 + time * 14) * h * 0.32 * (1 - k * 0.4);
          if (i) f.lineTo(xx, yy); else f.moveTo(xx, yy);
        }
        f.strokePath();
      } else {
        const r = (WAVE_H / 2) * RS * grow * 0.9, cy = gy - r, turn = (w.x / (WAVE_H / 2)) * w.dir;
        f.fillStyle(0xffd070, 0.35).fillCircle(wx, cy, r * 1.4);
        f.fillStyle(0xffe8a8, 1).beginPath();
        for (let i = 0; i < 10; i++) {
          const a0 = turn + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
          if (i) f.lineTo(wx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr); else f.moveTo(wx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr);
        }
        f.closePath().fillPath();
        f.fillStyle(0xffffff, 0.95).fillCircle(wx, cy, r * 0.25);
      }
    }
    if (this.attack === 'mist' && this.struck && this.state === 'attack') {
      // Colonnes de lumière : un faisceau doré qui jaillit du sol, plus clair au cœur, semé d'étincelles, puis s'éteint.
      const t0 = (MIST_DELAY - 0.9) * (tuning.assisted ? 1.3 : 1);
      const k = Phaser.Math.Clamp((this.timer - t0) / MIST_TIME, 0, 1), a = k < 0.8 ? 0.55 : 0.55 * (1 - (k - 0.8) / 0.2);
      const hh = MIST_H * Math.min(1, k * 3);
      for (const c of this.mists) {
        f.fillStyle(0xffd070, a * 0.5).fillRoundedRect((c - MIST_HALF) * RS, (g - hh) * RS, MIST_HALF * 2 * RS, hh * RS, 20);
        f.fillStyle(0xfff4d0, a).fillRoundedRect((c - MIST_HALF * 0.5) * RS, (g - hh) * RS, MIST_HALF * RS, hh * RS, 14);
        f.fillStyle(0xffd070, a * 0.8).fillEllipse(c * RS, (g - 4) * RS, MIST_HALF * 2 * RS, 14 * RS);
        for (let i = 0; i < 8; i++) {
          const yy = (g - ((i / 8 + time * 0.9 + c * 0.01) % 1) * hh) * RS;
          const xx = (c + Math.sin(time * 6 + i * 2.1 + c) * MIST_HALF * 0.7) * RS;
          f.fillStyle(0xffffff, a + 0.2).fillCircle(xx, yy, 5);
        }
      }
    }

    const open = this.state === 'recover';
    for (const k of this.lanterns) {
      k.glow.setAlpha(k.lit ? 0.5 : open ? 0.3 + 0.3 * Math.sin(time * 6) : 0).setScale(k.lit ? 1 + 0.08 * Math.sin(time * 4 + k.def.x) : 0.8);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - HALF) * RS, (this.ground - TALL) * RS, HALF * 2 * RS, TALL * RS);
    if (this.state === 'jump') g.strokeRect((this.leapTo - ROCK_HALF) * RS, (this.ground - this.lift - ROCK_TALL) * RS, ROCK_HALF * 2 * RS, ROCK_TALL * RS);
    g.lineStyle(2, 0xb07cff, 1);
    for (const w of this.waves) if (w.delay <= 0) g.strokeRect((w.x - WAVE_HALF) * RS, (this.ground - WAVE_H) * RS, WAVE_HALF * 2 * RS, WAVE_H * RS);
    for (const c of this.mists) g.strokeRect((c - MIST_HALF) * RS, (this.ground - MIST_H) * RS, MIST_HALF * 2 * RS, MIST_H * RS);
  }
}
