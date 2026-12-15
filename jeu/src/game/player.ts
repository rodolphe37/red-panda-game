// Simulation du panda : machine d'états et physique (guide § 4, § 5, § 10.5).
// Aucune dépendance au rendu : l'animation suit l'état, jamais l'inverse.
import { input } from './input';
import { BREAKABLE } from './level/types';
import type { Platform } from './level/types';
import { moveBody, type Body, type World } from './physics';
import { eff, tuning } from './tuning';
import { FEATHER_FALL, FEATHER_TIME, GOGGLES_PUMP, GOGGLES_ROLL, MITTENS_BRAKE, MITTENS_GRIP, SCARF_JUMP, SPRING_BOOST, type Perks } from './powers';

export const STAND_W = 30;
export const STAND_H = 46;
export const LOW_H = 26;

export type PlayerState = 'normal' | 'crouch' | 'slide' | 'roll' | 'hurt' | 'respawn' | 'victory' | 'busy' | 'climb';

/** Liane grimpable : axe vertical (u), haut et bas de la partie où l'on peut s'agripper. */
/** Liane, corde ou échelle. `exit` (échelle) : dessus du plancher où elle mène ; arrivé en haut, le panda y pose les pieds. */
export type Vine = { x: number; top: number; bottom: number; exit?: number };
/** Courant ascendant : une colonne d'air (u). */
/**
 * Courant ascendant : boîte (u). `carry` : courant éveillé par le souffle des aurores (monde 4), qui porte le panda sans
 * qu'il plane ; `off` : courant endormi, qui ne porte rien.
 */
export type Wind = { x0: number; x1: number; top: number; bottom: number; carry?: boolean; off?: boolean };
/**
 * Courant ascendant : vitesse de montée en plané (u/s), et sa force ; poussée qui freine la chute sans plané (u/s²) ;
 * hauteur sous le haut de la colonne où la montée s'amortit jusqu'au surplace.
 */
const WIND_RISE = 250, WIND_PULL = 2200, WIND_SOFT = 900, WIND_EASE = 90;
/** Grimpe : vitesse de montée et de descente (u/s), demi-largeur de prise autour de l'axe (u). */
const CLIMB_SPEED = 120, CLIMB_REACH = 30;
/** Fleur : délai pour appuyer sur Saut après l'avoir touchée et partir quand même en rebond appuyé (s). */
const SPRING_LATE = 0.2;
/** Confiture (carte bonus) : part de la vitesse de course et de l'élan du saut qui reste quand on a les pattes dedans. */
const JAM_SPEED = 0.5, JAM_JUMP = 0.8;
/** Retombée en boule : part de la vitesse de chute rendue vers l'avant. */
const ROLL_LAND_GAIN = 0.35;
/**
 * Pompe : en boule au sol, chaque nouvel appui sur Bas relance la boule vers l'avant (u/s), pas plus d'une fois tous
 * les ROLL_PUMP_COOL s. Bas lâché, la boule roule encore ROLL_GRACE s : le temps de rappuyer. Au doigt, tenir Bas sans
 * jamais le lâcher de l'air jusqu'au mur était presque impossible ; des appuis répétés le sont beaucoup moins.
 */
const ROLL_PUMP = 110, ROLL_PUMP_COOL = 0.12, ROLL_GRACE = 0.4;

export type PlayerEvent =
  | { type: 'jump' }
  | { type: 'airjump' }
  | { type: 'shield' }
  | { type: 'spring' }
  | { type: 'land'; speed: number }
  /** Rebond grandi par le ressort de laiton. */
  | { type: 'boost' }
  | { type: 'pulse' }
  /** Deux appuis rapprochés sur la lanterne (`DOUBLE_PRESS`) : la bulle d'air de la lagune. */
  | { type: 'double' }
  | { type: 'hurt' }
  | { type: 'fell' }
  | { type: 'break'; col: number; row: number }
  | { type: 'slide' }
  | { type: 'roll' }
  | { type: 'pump' };

/** Deux appuis sur la lanterne à moins de DOUBLE_PRESS s l'un de l'autre comptent comme un double appui. */
export const DOUBLE_PRESS = 0.45;

export class Player implements Body {
  x = 0; y = 0; w = STAND_W; h = STAND_H;
  vx = 0; vy = 0;
  onGround = false; hitWall = 0; hitCeiling = false; onPlatform = false;
  platform: Platform | null = null;
  /** Geste en cours pendant l'état « busy » : ouvrir un coffre, actionner un levier. */
  busyKind: 'chest' | 'interact' = 'interact';
  private busyTime = 0;

  state: PlayerState = 'normal';
  facing = 1;
  gliding = false;
  /** Vrai pendant la montée d'un saut volontaire : relâcher le bouton écourte le saut. */
  private jumping = false;

  private coyote = 0;
  private jumpBuffer = 0;
  private glideLeft = 0;
  /**
   * Planés qui restent dans ce niveau. Infinity : illimité, il suffit de garder saut appuyé.
   * Nombre fini (premiers niveaux) : il faut rappuyer sur saut en l'air, et chaque plané en dépense un.
   */
  glideCharges = Infinity;
  /** Un appui frais a été donné en l'air et le bouton n'a pas été relâché depuis. */
  private glideArmed = false;
  /** Ce plané a déjà coûté sa charge ; durée du plané en cours avant paiement. */
  private glidePaid = false;
  private glideRun = 0;
  private slideTime = 0;
  private slideCooldown = 0;
  private rollCooldown = 0;
  private dropTime = 0;
  private stateTime = 0;
  private downWasHeld = false;
  /** En boule au sol : temps depuis que Bas est lâché ; attente avant la pompe suivante. */
  private rollLoose = 0;
  private pumpCool = 0;
  /** Pompes données depuis le début du niveau (essais). */
  pumps = 0;

  lanternCooldown = 0;
  invulnerable = 0;
  /** Temps restants d'animations ponctuelles, lus par le rendu. */
  landTime = 0;
  pulseTime = 0;
  /** Temps depuis le dernier appui sur la lanterne (deux appuis rapprochés : `double`). */
  sinceLantern = Infinity;
  /** Progression 0 → 1 de la glissade, pour choisir la pose. */
  slideProgress = 0;
  /** Angle de la boule, en radians. */
  rollAngle = 0;

  events: PlayerEvent[] = [];
  /** Pouvoirs allumés (objets trouvés, `powers.ts`), recopiés par la scène. */
  perks: Perks = { feather: false, goggles: false, scarf: false, spring: false, mittens: false };
  /** Voile de la lanterne-lotus prêt : le prochain choc est absorbé (la scène le rallume aux balises). */
  shield = false;
  /** Second saut du foulard des nuées encore disponible pour ce saut (rendu au sol, sur une liane, sur une fleur). */
  private airJump = false;
  /** Lianes du niveau, données par la scène. */
  vines: Vine[] = [];
  winds: Wind[] = [];
  /** Fleurs élastiques (milieu de la base). Debout sur l'une d'elles, Saut ne fait pas sauter : il garde l'appui pour
   * le rebond appuyé, que la scène donne juste après. */
  pads: { x: number; y: number; w?: number }[] = [];
  /** Plaques de glace glissante des cimes (P24) : bords et ligne de marche. Le niveau les remplit. */
  ices: { x0: number; x1: number; y: number }[] = [];
  /** Le panda se tient sur une plaque de glace : il prend son élan et s'arrête plus lentement. */
  slipping = false;
  /** Flaques de confiture de la cuisine des géants (carte bonus) : bords et ligne de marche. Le niveau les remplit. */
  jams: { x0: number; x1: number; y: number }[] = [];
  /** Le panda a les pattes dans la confiture : il avance deux fois moins vite et saute moins haut. */
  sticky = false;
  /** Courant où se trouve le panda en l'air ; `windRide` : temps passé à y monter en plané (s). */
  wind: Wind | null = null;
  windRide = 0;
  /** Porté par un courant éveillé (souffle des aurores) : il monte sans planer. */
  carried = false;
  /** Liane tenue, et la dernière lâchée (on ne la rattrape pas aussitôt). */
  vine: Vine | null = null;
  private lastVine: Vine | null = null;
  private regrab = 0;
  /** Montée (−1), descente (1) ou arrêt (0) sur la liane, lu par le rendu. */
  climbDir = 0;
  /** Sauts faits depuis une liane : la scène cesse d'expliquer la liane après le premier. */
  vineJumps = 0;
  /** Rebonds appuyés réussis sur une fleur ; temps restant pour appuyer sur Saut juste après en avoir touché une. */
  springs = 0;
  private springLate = 0;

  private world: World;

  constructor(world: World) { this.world = world; }

  get low() { return this.h === LOW_H; }
  get centerX() { return this.x + this.w / 2; }
  get bottom() { return this.y + this.h; }
  get timeInState() { return this.stateTime; }

  placeAt(feetX: number, feetY: number) {
    this.h = STAND_H;
    this.x = feetX - this.w / 2;
    this.y = feetY - this.h;
    this.vx = 0; this.vy = 0;
    this.onGround = true;
    this.gliding = false; this.jumping = false;
    this.vine = null; this.lastVine = null;
    if (this.state === 'climb') this.setState('normal');
  }

  private setState(s: PlayerState) {
    if (this.state !== s) { this.state = s; this.stateTime = 0; }
  }

  private canStand(): boolean {
    return !this.world.rectHitsSolid(this.x, this.bottom - STAND_H, this.w, STAND_H);
  }

  /** Change la hauteur de la hitbox en gardant les pieds au même endroit. */
  private setLow(low: boolean): boolean {
    if (low === this.low) return true;
    if (!low && !this.canStand()) return false;
    const bottom = this.bottom;
    this.h = low ? LOW_H : STAND_H;
    this.y = bottom - this.h;
    return true;
  }

  hurt(fromX: number): boolean {
    if (this.invulnerable > 0 || this.state === 'respawn' || this.state === 'victory') return false;
    if (this.shield) {
      // Voile de la lanterne-lotus : il éclate à la place du pétale ; petit recul, même temps d'invulnérabilité.
      this.shield = false;
      this.invulnerable = eff.invulnerability();
      if (this.state === 'normal' || this.state === 'roll') this.vx = (this.centerX >= fromX ? 1 : -1) * tuning.hurtKnockX * 0.6;
      this.events.push({ type: 'shield' });
      return true;
    }
    this.setLow(false);
    this.vine = null;
    this.setState('hurt');
    this.vx = (this.centerX >= fromX ? 1 : -1) * tuning.hurtKnockX;
    this.vy = -tuning.hurtKnockY;
    this.onGround = false;
    this.gliding = false; this.jumping = false;
    this.invulnerable = eff.invulnerability();
    this.events.push({ type: 'hurt' });
    return true;
  }

  bounce(speed: number) {
    this.vy = -speed * (this.perks.spring ? SPRING_BOOST : 1);
    if (this.perks.spring) this.events.push({ type: 'boost' });
    this.onGround = false;
    this.jumping = false;
    this.gliding = false;
    this.coyote = 0;
    this.glideLeft = this.glideTime();
    this.airJump = true;
    if (this.state === 'crouch' || this.state === 'slide') { if (this.setLow(false)) this.setState('normal'); }
  }

  /**
   * Rebond sur une fleur. Saut tenu ou appuyé juste avant de la toucher : rebond appuyé, plus haut. Sinon, un appui
   * dans les 0,2 s qui suivent le donne encore. Rend vrai pour un rebond appuyé.
   */
  springBounce(): boolean {
    const high = input.held('jump') || this.jumpBuffer > 0;
    this.bounce(high ? tuning.flowerBounceHigh : tuning.flowerBounce);
    this.jumpBuffer = 0;
    this.springLate = high ? 0 : SPRING_LATE;
    if (high) { this.springs++; this.events.push({ type: 'spring' }); }
    return high;
  }

  respawnAt(feetX: number, feetY: number) {
    this.placeAt(feetX, feetY);
    this.setState('respawn');
    this.invulnerable = eff.invulnerability() + 0.7;
    this.facing = 1;
  }

  /** Geste sur place, sans commandes, pendant `duration` secondes. Refusé en l'air ou pendant une autre action. */
  act(kind: 'chest' | 'interact', duration: number, faceX: number): boolean {
    if (!this.onGround || (this.state !== 'normal' && this.state !== 'crouch')) return false;
    if (!this.setLow(false)) return false;
    this.setState('busy');
    this.busyKind = kind; this.busyTime = duration;
    this.facing = faceX >= this.centerX ? 1 : -1;
    this.gliding = false; this.jumping = false;
    return true;
  }

  /** Emporté par une plateforme mobile : déplacement direct, arrêté par les murs. */
  carry(dx: number, dy: number) {
    if (dx && !this.world.rectHitsSolid(this.x + dx, this.y, this.w, this.h)) this.x += dx;
    if (dy && (dy > 0 || !this.world.rectHitsSolid(this.x, this.y + dy, this.w, this.h))) this.y += dy;
  }

  win() {
    this.setLow(false);
    this.setState('victory');
    this.gliding = false;
  }

  step(dt: number) {
    const t = tuning;
    this.stateTime += dt;
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.lanternCooldown = Math.max(0, this.lanternCooldown - dt);
    this.slideCooldown = Math.max(0, this.slideCooldown - dt);
    this.rollCooldown = Math.max(0, this.rollCooldown - dt);
    this.pumpCool = Math.max(0, this.pumpCool - dt);
    this.dropTime = Math.max(0, this.dropTime - dt);
    this.landTime = Math.max(0, this.landTime - dt);
    this.pulseTime = Math.max(0, this.pulseTime - dt);
    this.sinceLantern += dt;
    this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);

    const left = input.held('left'), right = input.held('right');
    const down = input.held('down');
    const jumpHeld = input.held('jump');
    const downPressed = down && !this.downWasHeld;
    this.downWasHeld = down;
    const dir = (right ? 1 : 0) - (left ? 1 : 0);
    const jumpPressed = input.consume('jump');
    if (jumpPressed) { this.jumpBuffer = eff.jumpBuffer(); if (!this.onGround) this.glideArmed = true; }
    // Saut appuyé juste après avoir touché une fleur : le rebond part plus haut.
    this.springLate = Math.max(0, this.springLate - dt);
    if (this.springLate > 0 && this.jumpBuffer > 0 && this.vy < 0) {
      this.vy -= tuning.flowerBounceHigh - tuning.flowerBounce;
      this.springLate = 0; this.jumpBuffer = 0; this.springs++;
      this.events.push({ type: 'spring' });
    }
    const wantsPulse = input.consume('lantern');

    // États sans commandes.
    if (this.state === 'respawn') {
      this.vx = 0;
      if (this.stateTime > 0.6) this.setState('normal');
      this.applyGravity(dt, false);
      this.move(dt);
      return;
    }
    if (this.state === 'busy') {
      this.vx = approach(this.vx, 0, t.groundDecel * dt);
      this.applyGravity(dt, false);
      this.move(dt);
      if (this.stateTime >= this.busyTime) this.setState('normal');
      this.checkFall();
      return;
    }
    if (this.state === 'victory') {
      this.vx = approach(this.vx, 0, t.groundDecel * dt);
      this.applyGravity(dt, false);
      this.move(dt);
      return;
    }
    if (this.state === 'hurt') {
      this.applyGravity(dt, false);
      this.move(dt);
      if (this.stateTime > 0.35 && (this.onGround || this.stateTime > 0.6)) this.setState('normal');
      this.checkFall();
      return;
    }

    // Liane : en l'air, le panda l'attrape en la touchant (sauf s'il tient Bas) ; au sol, en appuyant sur Haut.
    this.regrab = Math.max(0, this.regrab - dt);
    if (this.state === 'normal' || this.state === 'roll') {
      const up = input.held('up');
      const v = this.vines.find(v => Math.abs(this.centerX - v.x) < CLIMB_REACH && this.y + 8 < v.bottom && this.bottom > v.top + 24
        && !(v === this.lastVine && this.regrab > 0));
      // Échelle : debout à son sommet, Bas fait redescendre.
      const ladderTop = !!v && v.exit !== undefined && this.onGround && down && Math.abs(this.bottom - v.exit) < 4;
      if (v && ((!this.onGround && !down) || up || ladderTop) && this.setLow(false)) {
        this.vine = v; this.setState('climb'); this.airJump = true;
        this.vx = 0; this.vy = 0; this.gliding = false; this.jumping = false; this.onGround = false;
        this.x = v.x - this.w / 2;
        if (ladderTop) this.y += 28;
      }
    }
    if (this.state === 'climb' && this.vine) {
      this.stepClimb(dt, dir, down, jumpHeld);
      return;
    }

    const wasOnGround = this.onGround;

    // Transitions d'état.
    if (this.onGround) {
      this.coyote = eff.coyote();
      this.glideLeft = this.glideTime();
      this.gliding = false;
      this.airJump = true;
      if (this.state === 'normal') {
        if (down) {
          const fast = Math.abs(this.vx) > t.maxSpeed * 0.6;
          if (fast && downPressed && this.slideCooldown <= 0) this.startSlide();
          else if (!fast) { this.setLow(true); this.setState('crouch'); }
        }
      } else if (this.state === 'crouch') {
        if (!down && this.setLow(false)) this.setState('normal');
      } else if (this.state === 'slide') {
        this.slideTime -= dt;
        this.slideProgress = 1 - Math.max(0, this.slideTime) / t.slideDuration;
        if (this.slideTime <= 0) this.endLowState(down, t.slideCooldown);
      } else if (this.state === 'roll') {
        this.rollLoose = down ? 0 : this.rollLoose + dt;
        if (downPressed && this.pumpCool <= 0) this.pump();
        if (this.rollLoose > ROLL_GRACE || Math.abs(this.vx) < t.rollMinSpeed) this.endLowState(down, 0);
      }
    } else {
      this.coyote = Math.max(0, this.coyote - dt);
      if (this.state === 'normal' && down && this.rollCooldown <= 0 && this.dropTime <= 0 && this.coyote <= 0) {
        // Bas en l'air : le panda se met en boule.
        this.setLow(true); this.setState('roll'); this.gliding = false;
        this.events.push({ type: 'roll' });
      } else if (this.state === 'roll' && jumpPressed) {
        // En l'air, la boule tient jusqu'au sol, Bas lâché ou non ; Saut la défait (pour planer).
        if (this.setLow(false)) { this.setState('normal'); this.rollCooldown = t.rollCooldown; }
      } else if (this.state === 'crouch' || this.state === 'slide') {
        // A quitté un rebord en position basse.
        if (this.setLow(false)) this.setState('normal');
      }
    }

    // Lanterne : deux appuis rapprochés (même pendant la recharge) font la bulle d'air de la lagune (0.90.0, demandé par le
    // joueur : à chaque onde, la bulle sortait même quand la lanterne servait à autre chose).
    if (wantsPulse && (this.state === 'normal' || this.state === 'crouch')) {
      if (this.sinceLantern < DOUBLE_PRESS) { this.events.push({ type: 'double' }); this.sinceLantern = Infinity; }
      else this.sinceLantern = 0;
    }
    // Lanterne : impulsion de proximité.
    if (wantsPulse && this.lanternCooldown <= 0 && (this.state === 'normal' || this.state === 'crouch')) {
      this.lanternCooldown = t.lanternCooldown;
      this.pulseTime = 0.45;
      this.events.push({ type: 'pulse' });
    }

    // Vitesse horizontale.
    if (this.state === 'normal') {
      if (dir) this.facing = dir;
      if (this.onGround) {
        // Glace glissante : l'élan se prend moitié moins vite, et le panda glisse cinq fois plus loin avant de s'arrêter.
        const cx = this.x + this.w / 2, foot = this.y + this.h;
        this.slipping = this.ices.some(i => cx > i.x0 && cx < i.x1 && Math.abs(foot - i.y) < 2);
        this.sticky = this.jams.some(i => cx > i.x0 && cx < i.x1 && Math.abs(foot - i.y) < 2);
        const grip = this.slipping ? (this.perks.mittens ? MITTENS_GRIP : 0.45) : 1, brake = this.slipping ? (this.perks.mittens ? MITTENS_BRAKE : 0.2) : 1;
        if (dir) {
          const turning = this.vx !== 0 && Math.sign(this.vx) !== dir;
          this.vx += dir * (turning ? t.groundDecel * grip : t.groundAccel * grip) * dt;
          const top = this.sticky ? t.maxSpeed * JAM_SPEED : t.maxSpeed;
          this.vx = clamp(this.vx, -top, top);
        } else this.vx = approach(this.vx, 0, t.groundDecel * brake * dt);
      } else if (dir) {
        this.vx = approach(this.vx, dir * Math.max(t.maxSpeed, Math.abs(this.vx)), t.airAccel * dt);
        if (Math.sign(this.vx) === dir && Math.abs(this.vx) > t.maxSpeed) this.vx = approach(this.vx, dir * t.maxSpeed, t.airAccel * 0.25 * dt);
      } else this.vx = approach(this.vx, 0, t.airAccel * 0.5 * dt);
    } else if (this.state === 'crouch') {
      if (dir) this.facing = dir;
      this.vx = approach(this.vx, 0, t.groundDecel * dt);
    } else if (this.state === 'slide') {
      // Passage bas court qui freine.
      this.vx = this.facing * t.slideSpeed * (1 - 0.35 * this.slideProgress);
    } else if (this.state === 'roll') {
      const s = Math.sign(this.vx);
      if (this.onGround) {
        this.vx = approach(this.vx, 0, t.rollFlatFriction * dt);
        if (dir && s && dir !== s) this.vx = approach(this.vx, 0, t.rollBrake * dt);
      } else if (dir) this.vx = approach(this.vx, dir * Math.max(t.maxSpeed, Math.abs(this.vx)), t.airAccel * 0.4 * dt);
      this.vx = clamp(this.vx, -this.rollMax(), this.rollMax());
      if (this.vx) this.facing = Math.sign(this.vx);
      this.rollAngle += (this.vx / (LOW_H * 1.1)) * dt;
    }

    // Saut : au sol, pendant le coyote time, ou appui mémorisé juste avant l'atterrissage.
    const onPad = this.pads.some(f => this.x < f.x + (f.w ?? 40) / 2 && this.x + this.w > f.x - (f.w ?? 40) / 2 && this.bottom > f.y - 36 && this.bottom <= f.y + 1);
    if (this.jumpBuffer > 0 && (this.onGround || this.coyote > 0) && !onPad) {
      // Seulement sur une vraie planche : sur une plateforme fragile, lumineuse ou mobile, « bas » ne doit jamais
      // transformer le saut en chute (un pouce qui déborde sur le bouton Bas faisait tomber le panda).
      if (down && this.onPlatform && this.platform?.style !== 'none' && this.state !== 'roll') {
        // Bas + saut sur une plateforme fine : traverser.
        this.dropTime = 0.22;
        this.jumpBuffer = 0; this.coyote = 0;
        this.onGround = false;
      } else if (this.state === 'slide' && this.stateTime < 0.1) {
        // La glissade bloque le saut 0,1 s.
      } else if (this.state === 'roll') {
        this.doJump(t.rollJumpSpeed);
      } else if (this.setLow(false)) {
        this.setState('normal');
        this.doJump(t.jumpSpeed * (this.sticky && this.onGround ? JAM_JUMP : 1));
      }
    } else if (this.perks.scarf && this.airJump && jumpPressed && !this.onGround && this.coyote <= 0 && this.state === 'normal'
      && this.springLate <= 0 && this.dropTime <= 0 && this.vy > -SCARF_JUMP) {
      // Foulard des nuées : un second saut en l'air, une fois par saut. Jamais pendant une montée plus rapide que lui (il
      // raccourcirait le saut) : l'appui reste alors une demande de plané, et le second saut est gardé pour plus tard.
      // L'appui arme aussi le plané : en le maintenant, le panda plane à la redescente, comme sans le foulard.
      this.airJump = false;
      this.gliding = false;
      this.doJump(SCARF_JUMP);
      this.glideArmed = true;
      this.events[this.events.length - 1] = { type: 'airjump' };
    }

    // Plané : maintenir saut en descente. En nombre limité, il faut un nouvel appui en l'air, et la charge n'est
    // dépensée qu'après 0,2 s de plané : un appui donné juste avant d'atterrir ne coûte rien.
    this.gliding = false;
    if (!jumpHeld || this.onGround) { this.glideArmed = false; this.glidePaid = false; this.glideRun = 0; }
    const limited = Number.isFinite(this.glideCharges);
    const allowed = !limited || (this.glideArmed && (this.glidePaid || this.glideCharges > 0));
    // Dans un courant ascendant, on plane aussi en montant : c'est lui qui porte.
    this.wind = this.state === 'normal' && !this.onGround
      ? this.winds.find(w => !w.off && this.centerX > w.x0 && this.centerX < w.x1 && this.bottom > w.top && this.y < w.bottom) ?? null : null;
    this.carried = !!this.wind?.carry;
    if (allowed && this.state === 'normal' && !this.onGround && (this.vy > 0 || this.wind) && jumpHeld && t.glideUnlocked && this.glideLeft > 0 && this.dropTime <= 0) {
      this.gliding = true;
      this.glideLeft -= dt;
      if (limited && !this.glidePaid) {
        this.glideRun += dt;
        if (this.glideRun >= 0.2) { this.glidePaid = true; this.glideCharges--; }
      }
    }

    this.applyGravity(dt, jumpHeld);
    const glideFall = t.glideFallSpeed * (this.perks.feather ? FEATHER_FALL : 1);
    if (this.gliding && this.vy > glideFall) this.vy = approach(this.vy, glideFall, 2600 * dt);
    if (this.wind) {
      const w = this.wind;
      if (this.gliding || w.carry) {
        // Le courant emporte vers le haut, puis tient le panda en surplace en haut de la colonne ; le plané ne s'épuise pas.
        const rise = WIND_RISE * Math.min(1, Math.max(0, (this.y - w.top) / WIND_EASE));
        this.vy = approach(this.vy, -rise, WIND_PULL * dt);
        this.glideLeft = Math.max(this.glideLeft, this.glideTime());
        this.windRide += dt;
      } else if (this.vy > 0) this.vy = Math.max(0, this.vy - WIND_SOFT * dt);
    }

    const fallSpeed = this.vy;
    this.move(dt);

    if (this.vy >= 0) this.jumping = false;
    if (this.onGround && !wasOnGround) {
      this.landTime = 0.14;
      this.events.push({ type: 'land', speed: fallSpeed });
      // Retombée en boule : une part de la vitesse de chute part vers l'avant. Un saut sur le plat suffit à dépasser le
      // seuil de casse de la terre fissurée (220 + 0,35 × 540 ≈ 380 u/s).
      if (this.state === 'roll' && fallSpeed > 150) {
        const s = Math.sign(this.vx || dir || this.facing);
        this.vx = s * Math.min(this.rollMax(), Math.abs(this.vx) + fallSpeed * ROLL_LAND_GAIN);
      }
      if (this.state === 'roll') { this.rollLoose = 0; if (Math.abs(this.vx) < t.rollMinSpeed) this.endLowState(down, 0); }
    }
    if (this.state === 'roll' && this.onGround && this.hitWall) this.endLowState(false, 0);

    this.checkFall();
  }

  /**
   * Sur la liane : Haut ou Saut tenu pour monter, Bas pour descendre ; une direction avec Saut fait sauter de côté.
   * Sur écran tactile, il n'y a pas de bouton Haut : c'est le bouton de saut qui fait monter.
   */
  private stepClimb(dt: number, dir: number, down: boolean, jumpHeld: boolean) {
    const v = this.vine!;
    const up = input.held('up') || (jumpHeld && !dir);
    if (dir) this.facing = dir;
    // Saut de côté : un appui sur Saut avec une direction.
    if (this.jumpBuffer > 0 && dir) {
      this.leaveVine(0.35);
      this.vineJumps++;
      this.vx = dir * tuning.maxSpeed;
      this.glideLeft = this.glideTime();
      this.doJump(tuning.jumpSpeed * 0.82);
      this.move(dt);
      return;
    }
    if (!dir) this.jumpBuffer = 0;
    this.climbDir = up && !down ? -1 : down && !up ? 1 : 0;
    this.vx = 0;
    this.vy = this.climbDir * CLIMB_SPEED;
    this.x = v.x - this.w / 2;
    // Les mains ne dépassent pas le haut de la liane.
    if (this.y + this.vy * dt < v.top - 6) {
      this.y = v.top - 6; this.vy = 0; this.climbDir = 0;
      // Haut d'une échelle : le panda prend pied sur le plancher.
      if (v.exit !== undefined && up) { this.y = v.exit - this.h - 0.5; this.leaveVine(0.5); return; }
    }
    this.move(dt);
    // En bas : pieds au sol, ou bout de la liane dépassé, on la lâche.
    if (this.onGround) { this.leaveVine(0.25); this.setState('normal'); return; }
    if (this.y + 10 > v.bottom) { this.leaveVine(0.35); return; }
    this.checkFall();
  }

  private leaveVine(regrab: number) {
    this.lastVine = this.vine; this.regrab = regrab;
    this.vine = null; this.climbDir = 0;
    this.setState('normal');
  }

  private startSlide() {
    this.setLow(true);
    this.setState('slide');
    this.slideTime = tuning.slideDuration;
    this.slideProgress = 0;
    this.events.push({ type: 'slide' });
  }

  /** Sortie de glissade ou de roulade : debout si possible, sinon accroupi. */
  /** Pompe : relance la boule dans le sens où elle roule. */
  private pump() {
    const s = Math.sign(this.vx || this.facing);
    this.vx = s * Math.min(this.rollMax(), Math.abs(this.vx) + ROLL_PUMP + (this.perks.goggles ? GOGGLES_PUMP : 0));
    this.pumpCool = ROLL_PUMP_COOL; this.rollLoose = 0; this.pumps++;
    this.events.push({ type: 'pump' });
  }

  private endLowState(down: boolean, slideCooldown: number) {
    const wasRoll = this.state === 'roll';
    if (slideCooldown) this.slideCooldown = slideCooldown;
    if (wasRoll) this.rollCooldown = tuning.rollCooldown;
    if (!down && this.setLow(false)) this.setState('normal');
    else if (wasRoll && down && Math.abs(this.vx) >= tuning.rollMinSpeed) return;
    else this.setState('crouch');
  }

  private doJump(speed: number) {
    this.vy = -speed;
    this.onGround = false;
    this.jumping = true;
    this.jumpBuffer = 0;
    this.coyote = 0;
    this.glideArmed = false; // l'appui qui lance le saut n'est pas une demande de plané
    this.events.push({ type: 'jump' });
  }

  /** Durée d'un plané : mode assisté et plume des brises. */
  private glideTime() { return eff.glideDuration() * (this.perks.feather ? FEATHER_TIME : 1); }

  /** Vitesse max de la boule : plus haute avec les lunettes ailées. */
  private rollMax() { return tuning.rollMaxSpeed + (this.perks.goggles ? GOGGLES_ROLL : 0); }

  private applyGravity(dt: number, jumpHeld: boolean) {
    let g = tuning.gravity;
    if (this.vy < 0 && this.jumping && !jumpHeld) g *= tuning.releaseGravityMul;
    this.vy = Math.min(this.vy + g * dt, tuning.terminalSpeed);
  }

  private move(dt: number) {
    const breakSpeed = eff.breakSpeed();
    moveBody(this.world, this, dt, {
      dropThrough: this.dropTime > 0,
      onTile: (code, col, row, axis) => {
        if (code !== BREAKABLE || axis !== 'x') return false;
        if (this.state !== 'roll' || Math.abs(this.vx) < breakSpeed) return false;
        this.world.setCode(col, row, 0);
        this.events.push({ type: 'break', col, row });
        return true;
      },
    });
  }

  private checkFall() {
    if (this.y > this.world.height + 120) this.events.push({ type: 'fell' });
  }
}

function approach(v: number, target: number, delta: number) {
  return v < target ? Math.min(v + delta, target) : Math.max(v - delta, target);
}

function clamp(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v;
}
