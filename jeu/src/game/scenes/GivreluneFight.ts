// Givrelune, gardienne des cimes de givre (guide § 7 et § 8.2 : « dégeler trois nids ») : on ne la bat pas, on l'apaise.
// Grande chouette des neiges inquiète pour ses nids pris dans la glace, fatiguée plutôt que méchante : elle annonce chaque
// geste (elle gonfle ses plumes en tremblant), puis, épuisée, elle se tasse pour reprendre son souffle : c'est le moment de
// dégeler, avec la chaleur de la lanterne, l'un des trois nids de l'arène. Trois nids libres, elle s'apaise.
//
// Gestes : rafale (un coup d'aile soulève une vague de neige qui court au ras du sol vers le panda : on saute par-dessus) ;
// blocs (elle plane et lâche un bloc de glace là où se tenait le panda, marqué au sol, qui lance une onde de chaque côté en
// se brisant : on s'écarte, puis on saute les ondes) ; bond (elle bondit et soulève trois tourbillons de neige aux endroits
// marqués : on se place entre eux). Les noms des gestes et des champs sont ceux de Dunaroc (`DunarocFight.ts`) : le robot
// joueur les lit de la même façon.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import type { EntityDef, LevelData } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';
import type { FightHost } from './SylvandreFight';

/** Échelle d'affichage : environ 100 unités de haut (aigrettes comprises) et 75 de large. */
const SCALE = 0.66;
const FOOT = 452 / 460;
/** Corps : demi-largeur et hauteur de la boîte qui blesse (sans les aigrettes ni le bout des ailes). */
const HALF = 34, TALL = 86;
/** Nids gelés (O28) : 0 pris dans la glace, 1 à demi dégelé, 2 libre. */
const NEST_SCALE = 0.5;
/** Bloc de glace qui tombe (blocs) : il part de ROCK_FROM u au-dessus du sol. */
const ROCK_FROM = 520;
/** Ombre et ondes : vitesse (comme la vague du crabe royal), hauteur et demi-largeur de ce qui blesse. */
const WAVE_SPEED = 270, WAVE_H = 24, WAVE_HALF = 15;
/** Ombre qui rampe : elle se forme devant lui pendant CREEP_GAP s avant de partir. Ondes du plongeon : LAND_GAP s. */
const CREEP_GAP = 0.35, LAND_GAP = 0.45;
/** Blocs : durée de la chute du bloc. */
const LEAP_TIME = 0.85;
/** Bloc de glace : demi-largeur de ce qui blesse. */
const ROCK_HALF = 40;
/** Bond : trois tourbillons, MIST_STEP u l'un de l'autre, MIST_HALF de demi-largeur, MIST_H de haut ; ils se lèvent
 *  MIST_DELAY s après l'avertissement et durent MIST_TIME s. Entre deux tourbillons, 74 u : la place d'un panda. */
const MIST_STEP = 170, MIST_HALF = 48, MIST_H = 150, MIST_DELAY = 1.0, MIST_TIME = 0.7;
/** En deçà de cette distance du panda, pas de bond (voir `step`) : au-delà, son corps laisse toujours libre l'espace entre deux tourbillons. */
const MIST_NEAR = 200;

type State = 'intro' | 'pause' | 'warn' | 'attack' | 'jump' | 'land' | 'recover' | 'hit' | 'rise' | 'appease' | 'calm';
type Attack = 'creep' | 'leap' | 'mist';
type Lantern = { def: EntityDef; sprite: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; lit: boolean };
/** `kind` : la vague de la rafale (`shadow`) ou l'onde du bloc (`ripple`) ; `delay` : temps avant le départ ; `wait` : ce délai au départ. */
type Wave = { kind: 'shadow' | 'ripple'; x: number; prevX: number; dir: number; speed: number; delay: number; wait: number; passed: boolean };

/** Enchaînements par phase (un nid dégelé de plus à chaque fois) : la rafale, puis les blocs, puis le bond. */
const PATTERNS: Attack[][] = [
  ['creep', 'creep', 'leap'],
  ['leap', 'mist', 'creep'],
  ['mist', 'leap', 'creep', 'leap'],
];

export class GivreluneFight {
  x: number;
  private prevX: number;
  /** Hauteur du bloc au-dessus du sol pendant sa chute. */
  private lift = 0;
  private prevLift = 0;
  facing = -1;
  state: State = 'intro';
  timer = 0;
  /** Nids dégelés : 0 à 3. */
  phase = 0;
  attack: Attack = 'creep';
  private step_ = 0;
  private attacksLeft = 0;
  private struck = false;
  leapTo = 0;
  waves: Wave[] = [];
  /** Tourbillons du bond : leur milieu (u). */
  mists: number[] = [];
  /** Les trois nids de l'arène (nommés comme les lanternes de Sélunacre : le robot joueur les lit de même). */
  lanterns: Lantern[] = [];
  /** Vagues sautées, blocs et tourbillons esquivés : leurs consignes restent écrites les deux premières fois. */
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
  private rock: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;
  private fxg: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, level: LevelData, player: Player, host: FightHost) {
    this.scene = scene; this.player = player; this.host = host;
    this.boss = level.boss!;
    this.width = level.cols * 48;
    this.x = this.prevX = this.boss.x;
    this.marker = scene.add.graphics().setDepth(7);
    this.fxg = scene.add.graphics().setDepth(6);
    this.shadow = scene.add.ellipse(this.x * RS, (this.boss.groundY - 2) * RS, 150, 26, 0x1c3a5a, 0.35).setDepth(2.4).setVisible(false);
    // Le bloc de glace des murs des cimes (FX32), 111 px de côté : ramené à 80 u.
    this.rock = scene.add.sprite(0, 0, 'pk_melt', 0).setOrigin(155 / 280, 137 / 240).setScale((ROCK_HALF * 2 * RS) / 111).setDepth(6.5).setVisible(false);
    this.sprite = scene.add.sprite(this.x * RS, this.boss.groundY * RS, 'givre_idle', 0).setOrigin(0.5, FOOT).setScale(SCALE).setDepth(2.5);
    this.sprite.play('givre_idle');
    // Les trois nids gelés : des relais du niveau, dessinés par le combat (LevelScene ne les pose pas en arène).
    for (const def of level.entities) {
      if (def.type !== 'relay') continue;
      const glow = scene.add.image(def.x * RS, (def.y - 40) * RS, 'glow').setBlendMode(Phaser.BlendModes.ADD)
        .setTint(0xffc070).setDepth(4).setAlpha(0).setScale(0.9);
      const sprite = scene.add.image(def.x * RS, (def.y - 5) * RS, 'pk_nest', 0).setOrigin(0.5, 253 / 260).setScale(NEST_SCALE).setDepth(2);
      this.lanterns.push({ def, sprite, glow, lit: false });
    }
    this.attacksLeft = PATTERNS[0].length;
    host.onProgress(0, this.lanterns.length);
  }

  /** Consigne : dégeler un nid pendant qu'elle se repose ; et le nom de chaque geste, les deux premières fois. */
  get hint(): string | null {
    if (this.state === 'recover') {
      const side = this.player.centerX - this.x;
      const near = this.lanterns.some(k => !k.lit && (k.def.x - this.x) * side > 0);
      return near ? 'Dégèle un nid avec la chaleur de la lanterne' : 'Épuisée, elle ne fait plus mal : passe devant elle et dégèle un nid';
    }
    if (this.state === 'warn' || this.state === 'attack' || this.state === 'jump') {
      if (this.attack === 'leap') return this.dodgedLeaps < 2 ? 'Givrelune lâche un bloc de glace : écarte-toi de la marque, puis saute les ondes' : null;
      if (this.attack === 'mist') return this.dodgedMists < 2 ? 'La neige va tourbillonner sur les marques : place-toi entre elles' : null;
      return this.dodgedWaves < 2 ? 'Saute par-dessus la vague de neige' : null;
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
      case 'intro': case 'pause': s.play('givre_idle', true); break;
      case 'rise': s.play('givre_rise'); break;
      case 'warn': s.play('givre_warn'); sfx('creak', { rate: 1.1 }); break;
      case 'attack':
        if (this.attack === 'mist') { s.play('givre_bound'); sfx('swipe', { rate: 0.6, vol: 0.7 }); }
        else { s.play('givre_gust'); sfx('swipe', { rate: 0.8 }); }
        break;
      case 'jump': s.play('givre_hover'); sfx('swipe', { rate: 0.4, vol: 0.6 }); break;
      case 'land': s.play('givre_idle', true); break;
      case 'recover': s.play('givre_recover'); sfx('creak', { rate: 0.8, vol: 0.6 }); break;
      case 'hit': s.anims.stop(); s.setTexture('givre_recover', 3); break;
      case 'appease': s.play('givre_appease'); sfx('appease', { rate: 0.95 }); break;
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
          // Tout près d'elle, le bond ne laisserait aucune place sûre entre son corps et les tourbillons : elle lance une
          // rafale à la place.
          if (this.attack === 'mist' && Math.abs(dx) < MIST_NEAR) this.attack = 'creep';
          if (this.attack === 'leap') {
            // Le bloc tombe là où le panda se tient au moment de l'avertissement : la marque ne bouge plus ensuite ; jamais
            // sur elle (son corps et la place d'un bloc).
            this.leapTo = Phaser.Math.Clamp(p.centerX, this.boss.minX, this.boss.maxX);
            if (Math.abs(this.leapTo - this.x) < HALF + 60) this.leapTo = this.x + (dx >= 0 ? 1 : -1) * (HALF + 60);
          } else if (this.attack === 'mist') {
            // Trois tourbillons : sur le panda et de part et d'autre ; aucun hors de l'arène.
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
          // La vague part de son aile, au coup d'aile (troisième image du geste), vers le côté du panda.
          if (!this.struck && this.timer >= 0.2) {
            this.struck = true;
            this.spawnWave('shadow', this.x + this.facing * (HALF + 10), this.facing, CREEP_GAP * assisted);
            this.host.puff(this.x + this.facing * (HALF + 10), g, 6);
          }
          if (this.timer >= 0.6 + CREEP_GAP * assisted) this.endAttack();
        } else {
          // Bond : les tourbillons se lèvent MIST_DELAY s après l'avertissement (0,9 s), et durent MIST_TIME s.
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
        // Le bloc tombe sur la marque, en tournant ; il blesse en tombant, puis se brise en lançant ses deux ondes.
        const t = Math.min(1, this.timer / LEAP_TIME);
        this.lift = (1 - t * t) * ROCK_FROM;
        if (overlaps(p.x, p.y, p.w, p.h, this.leapTo - ROCK_HALF, g - this.lift - ROCK_HALF * 2, ROCK_HALF * 2, ROCK_HALF * 2)) p.hurt(this.leapTo);
        if (t >= 1) {
          this.lift = 0;
          face();
          this.scene.cameras.main.shake(240, 0.006);
          this.host.puff(this.leapTo - 30, g, 8); this.host.puff(this.leapTo + 30, g, 8);
          this.host.fx('fx_boom', this.leapTo, g - 30, 0.9);
          sfx('land_heavy', { rate: 0.9 }); sfx('crack', { rate: 1.1, vol: 0.7 });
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

    // Vagues et ondes de neige : elles courent jusqu'au bord de l'arène.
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

  /** Impulsion de lanterne : dégèle un nid à portée, seulement pendant que Givrelune se repose. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'recover') return;
    const lantern = this.lanterns.find(k => !k.lit && Math.hypot(k.def.x - cx, k.def.y - 40 - cy) <= r + 30);
    if (!lantern) return;
    // Difficile : deux ondes pour chacun ; la première le laisse à demi éveillé (`halfSoothe`, `difficulty.ts`).
    const half = this.host.halfSoothe(lantern);
    if (!half) lantern.lit = true;
    lantern.sprite.setFrame(1);
    if (!half) this.scene.time.delayedCall(450, () => lantern.sprite.setFrame(2));
    this.host.fx('fx_heat', lantern.def.x, lantern.def.y - 40, 1.6);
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

  /** Le panda revient à l'entrée de l'arène : Givrelune reprend sa place, les nids dégelés le restent. */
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
    s.setFlipX(this.facing < 0).setPosition(x * RS, g * RS);
    // Le bloc qui tombe, et son ombre au sol qui grandit.
    const falling = this.state === 'jump';
    this.rock.setVisible(falling).setPosition(this.leapTo * RS, (g - lift - ROCK_HALF) * RS).setRotation(time * 5);
    const still = this.state === 'intro' || this.state === 'pause' || this.state === 'calm';
    s.setScale(SCALE, SCALE * (still ? 1 + 0.01 * Math.sin(time * 2.2) : 1));
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xb8fff0 : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xc8e4ff);
    else s.clearTint();
    if (this.state === 'warn') s.x += Math.sin(time * 60) * 3;
    this.shadow.setVisible(falling).setPosition(this.leapTo * RS, (g - 2) * RS).setScale(0.4 + 0.6 * (1 - lift / ROCK_FROM));

    const m = this.marker;
    m.clear();
    // La neige est blanche et bleue : la zone de danger est d'un rouge corail, cernée de blanc.
    const pulse = 0.3 + 0.14 * Math.sin(time * 14);
    const ZONE = 0xff5a3c, RIM = 0xfff4e8;
    if (this.state === 'warn' && this.attack === 'creep') {
      // Couloir de la vague, d'elle jusqu'au bord du côté du panda.
      const x0 = this.x + this.facing * (HALF + 10), x1 = this.facing > 0 ? this.width - 6 : 6;
      const zx = Math.min(x0, x1), zw = Math.abs(x1 - x0);
      m.fillStyle(ZONE, pulse).fillRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
      m.lineStyle(5, RIM, 0.95).strokeRoundedRect(zx * RS, (g - WAVE_H) * RS, zw * RS, WAVE_H * RS, 12);
    } else if ((this.state === 'warn' || this.state === 'jump') && this.attack === 'leap') {
      // Marque de la chute du bloc.
      m.fillStyle(ZONE, this.state === 'jump' ? 0.6 : pulse).fillEllipse(this.leapTo * RS, (g - 3) * RS, (ROCK_HALF * 2 + 30) * RS, 26);
      m.lineStyle(5, RIM, 0.95).strokeEllipse(this.leapTo * RS, (g - 3) * RS, (ROCK_HALF * 2 + 30) * RS, 26);
    } else if (this.attack === 'mist' && this.mists.length && (this.state === 'warn' || (this.state === 'attack' && !this.struck))) {
      for (const c of this.mists) {
        m.fillStyle(ZONE, pulse).fillEllipse(c * RS, (g - 3) * RS, MIST_HALF * 2 * RS, 24);
        m.lineStyle(5, RIM, 0.95).strokeEllipse(c * RS, (g - 3) * RS, MIST_HALF * 2 * RS, 24);
      }
    }

    // Vague de la rafale (neige qui roule) et ondes du bloc (arcs de neige soulevée).
    const f = this.fxg;
    f.clear();
    for (const w of this.waves) {
      const wx = Phaser.Math.Linear(w.prevX, w.x, alpha) * RS, gy = g * RS;
      const grow = w.delay > 0 ? 0.3 + 0.7 * (1 - w.delay / w.wait) : 1;
      if (w.kind === 'shadow') {
        const wob = Math.sin(time * 18 + w.x * 0.05) * 4;
        f.fillStyle(0x9cc4e4, 0.9).fillEllipse(wx, gy - 6, 74 * grow, (24 + wob) * grow);
        f.fillStyle(0xe4f2ff, 0.9).fillEllipse(wx + w.dir * 12, gy - 14 * grow, 40 * grow, (28 + wob) * grow);
        f.fillStyle(0xffffff, 0.8).fillCircle(wx + w.dir * 22, gy - 26 * grow, 6 * grow);
      } else {
        f.lineStyle(7, 0xf4faff, 0.9 * grow).beginPath();
        f.arc(wx - w.dir * 8, gy, WAVE_H * 2 * grow, w.dir > 0 ? -Math.PI / 2 : Math.PI, w.dir > 0 ? 0 : -Math.PI / 2);
        f.strokePath();
        f.lineStyle(4, 0x7fb0d8, 0.75 * grow).beginPath();
        f.arc(wx - w.dir * 26, gy, WAVE_H * 1.4 * grow, w.dir > 0 ? -Math.PI / 2 : Math.PI, w.dir > 0 ? 0 : -Math.PI / 2);
        f.strokePath();
      }
    }
    if (this.attack === 'mist' && this.struck && this.state === 'attack') {
      // Tourbillons de neige : ils montent en tournant, puis retombent.
      const t0 = (MIST_DELAY - 0.9) * (tuning.assisted ? 1.3 : 1);
      const k = Phaser.Math.Clamp((this.timer - t0) / MIST_TIME, 0, 1), a = k < 0.8 ? 0.34 : 0.34 * (1 - (k - 0.8) / 0.2);
      // Un tourbillon : une vingtaine de volutes qui se chevauchent, de plus en plus fines vers le haut, qui tournent.
      for (const c of this.mists) {
        for (let i = 0; i < 18; i++) {
          const h = (i % 6) / 6 + 0.08, side = (i * 0.618) % 1 - 0.5;
          const yy = (g - h * MIST_H * Math.min(1, k * 3)) * RS;
          const xx = (c + side * MIST_HALF * (1.25 - h * 0.5) + Math.sin(time * 9 + i * 1.7 + c) * 14) * RS;
          const r = (MIST_HALF * (1.05 - h * 0.6)) * RS;
          f.fillStyle(i % 3 ? 0xf4faff : 0x9cc4e4, a + 0.1).fillEllipse(xx, yy, r * 1.3, r * 0.7);
        }
      }
    }

    const open = this.state === 'recover';
    for (const k of this.lanterns) {
      k.glow.setAlpha(k.lit ? 0.45 : open ? 0.3 + 0.3 * Math.sin(time * 6) : 0).setScale(k.lit ? 1 + 0.08 * Math.sin(time * 4 + k.def.x) : 0.8);
    }
  }

  debug(g: Phaser.GameObjects.Graphics) {
    g.lineStyle(2, 0xff4466, 1).strokeRect((this.x - HALF) * RS, (this.ground - TALL) * RS, HALF * 2 * RS, TALL * RS);
    if (this.state === 'jump') g.strokeRect((this.leapTo - ROCK_HALF) * RS, (this.ground - this.lift - ROCK_HALF * 2) * RS, ROCK_HALF * 2 * RS, ROCK_HALF * 2 * RS);
    g.lineStyle(2, 0xb07cff, 1);
    for (const w of this.waves) if (w.delay <= 0) g.strokeRect((w.x - WAVE_HALF) * RS, (this.ground - WAVE_H) * RS, WAVE_HALF * 2 * RS, WAVE_H * RS);
    for (const c of this.mists) g.strokeRect((c - MIST_HALF) * RS, (this.ground - MIST_H) * RS, MIST_HALF * 2 * RS, MIST_H * RS);
  }
}
