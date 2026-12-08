// Simulation du panda : machine d'états et physique (guide § 4, § 5, § 10.5).
// Aucune dépendance au rendu : l'animation suit l'état, jamais l'inverse.
import { input } from './input';
import { BREAKABLE } from './level/types';
import type { Platform } from './level/types';
import { moveBody, type Body, type World } from './physics';
import { eff, tuning } from './tuning';

export const STAND_W = 30;
export const STAND_H = 46;
export const LOW_H = 26;

export type PlayerState = 'normal' | 'crouch' | 'slide' | 'roll' | 'hurt' | 'respawn' | 'victory' | 'busy';

export type PlayerEvent =
  | { type: 'jump' }
  | { type: 'land'; speed: number }
  | { type: 'pulse' }
  | { type: 'hurt' }
  | { type: 'fell' }
  | { type: 'break'; col: number; row: number }
  | { type: 'slide' }
  | { type: 'roll' };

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

  lanternCooldown = 0;
  invulnerable = 0;
  /** Temps restants d'animations ponctuelles, lus par le rendu. */
  landTime = 0;
  pulseTime = 0;
  /** Progression 0 → 1 de la glissade, pour choisir la pose. */
  slideProgress = 0;
  /** Angle de la boule, en radians. */
  rollAngle = 0;

  events: PlayerEvent[] = [];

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
    this.setLow(false);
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
    this.vy = -speed;
    this.onGround = false;
    this.jumping = false;
    this.gliding = false;
    this.coyote = 0;
    this.glideLeft = eff.glideDuration();
    if (this.state === 'crouch' || this.state === 'slide') { if (this.setLow(false)) this.setState('normal'); }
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
    this.dropTime = Math.max(0, this.dropTime - dt);
    this.landTime = Math.max(0, this.landTime - dt);
    this.pulseTime = Math.max(0, this.pulseTime - dt);
    this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);

    const left = input.held('left'), right = input.held('right');
    const down = input.held('down');
    const jumpHeld = input.held('jump');
    const downPressed = down && !this.downWasHeld;
    this.downWasHeld = down;
    const dir = (right ? 1 : 0) - (left ? 1 : 0);
    if (input.consume('jump')) { this.jumpBuffer = eff.jumpBuffer(); if (!this.onGround) this.glideArmed = true; }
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

    const wasOnGround = this.onGround;

    // Transitions d'état.
    if (this.onGround) {
      this.coyote = eff.coyote();
      this.glideLeft = eff.glideDuration();
      this.gliding = false;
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
        if (!down || Math.abs(this.vx) < t.rollMinSpeed) this.endLowState(down, 0);
      }
    } else {
      this.coyote = Math.max(0, this.coyote - dt);
      if (this.state === 'normal' && down && this.rollCooldown <= 0 && this.dropTime <= 0 && this.coyote <= 0) {
        // Bas en l'air : le panda se met en boule.
        this.setLow(true); this.setState('roll'); this.gliding = false;
        this.events.push({ type: 'roll' });
      } else if (this.state === 'roll' && !down) {
        if (this.setLow(false)) { this.setState('normal'); this.rollCooldown = t.rollCooldown; }
      } else if (this.state === 'crouch' || this.state === 'slide') {
        // A quitté un rebord en position basse.
        if (this.setLow(false)) this.setState('normal');
      }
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
        if (dir) {
          const turning = this.vx !== 0 && Math.sign(this.vx) !== dir;
          this.vx += dir * (turning ? t.groundDecel : t.groundAccel) * dt;
          this.vx = clamp(this.vx, -t.maxSpeed, t.maxSpeed);
        } else this.vx = approach(this.vx, 0, t.groundDecel * dt);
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
      this.vx = clamp(this.vx, -t.rollMaxSpeed, t.rollMaxSpeed);
      if (this.vx) this.facing = Math.sign(this.vx);
      this.rollAngle += (this.vx / (LOW_H * 1.1)) * dt;
    }

    // Saut : au sol, pendant le coyote time, ou appui mémorisé juste avant l'atterrissage.
    if (this.jumpBuffer > 0 && (this.onGround || this.coyote > 0)) {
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
        this.doJump(t.jumpSpeed);
      }
    }

    // Plané : maintenir saut en descente. En nombre limité, il faut un nouvel appui en l'air, et la charge n'est
    // dépensée qu'après 0,2 s de plané : un appui donné juste avant d'atterrir ne coûte rien.
    this.gliding = false;
    if (!jumpHeld || this.onGround) { this.glideArmed = false; this.glidePaid = false; this.glideRun = 0; }
    const limited = Number.isFinite(this.glideCharges);
    const allowed = !limited || (this.glideArmed && (this.glidePaid || this.glideCharges > 0));
    if (allowed && this.state === 'normal' && !this.onGround && this.vy > 0 && jumpHeld && t.glideUnlocked && this.glideLeft > 0 && this.dropTime <= 0) {
      this.gliding = true;
      this.glideLeft -= dt;
      if (limited && !this.glidePaid) {
        this.glideRun += dt;
        if (this.glideRun >= 0.2) { this.glidePaid = true; this.glideCharges--; }
      }
    }

    this.applyGravity(dt, jumpHeld);
    if (this.gliding && this.vy > t.glideFallSpeed) this.vy = approach(this.vy, t.glideFallSpeed, 2600 * dt);

    const fallSpeed = this.vy;
    this.move(dt);

    if (this.vy >= 0) this.jumping = false;
    if (this.onGround && !wasOnGround) {
      this.landTime = 0.14;
      this.events.push({ type: 'land', speed: fallSpeed });
      if (this.state === 'roll' && (!down || Math.abs(this.vx) < t.rollMinSpeed)) this.endLowState(down, 0);
    }
    if (this.state === 'roll' && this.onGround && this.hitWall) this.endLowState(false, 0);

    this.checkFall();
  }

  private startSlide() {
    this.setLow(true);
    this.setState('slide');
    this.slideTime = tuning.slideDuration;
    this.slideProgress = 0;
    this.events.push({ type: 'slide' });
  }

  /** Sortie de glissade ou de roulade : debout si possible, sinon accroupi. */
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
