// Gardiens de passage (guide § 8.4) : six mini-gardiens dessinés pour les chapitres mis en réserve (§ 12.14 à § 12.19),
// repris dans les niveaux du chapitre 2. Chacun garde une clairière fermée par un voile lumineux (le voile FX30 du
// portail, étiré en rideau). On ne le bat pas, on l'apaise : il annonce chaque attaque (sa marque s'allume), frappe,
// et au bout de trois attaques il se pose, fatigué. C'est le moment de le calmer avec la lanterne : il ferme les yeux,
// et le voile se dissipe. Trois façons d'attaquer :
// - le piqué (hulotte, phalène, chauve-souris, cerf-volant) : il plane au-dessus du panda, marque le sol, pique dessus :
//   on s'écarte de la marque ;
// - la charge (grande luciole d'ombre) : elle se met au bord de la clairière, à hauteur de tête, et la traverse d'un
//   trait : on se baisse (ou l'on roule) ;
// - le bond (araignée tisseuse) : elle marque le sol là où est le panda et y bondit : on s'écarte de la marque.
import * as Phaser from 'phaser';
import { sfx } from '../audio';
import { RS } from '../assets';
import { TILE, type EntityDef, type WardenSpecies } from '../level/types';
import { overlaps } from '../physics';
import type { Player } from '../player';
import { tuning } from '../tuning';

type Attack = 'dive' | 'charge' | 'leap';

type Spec = {
  name: string;
  /** Il ou elle : pour les consignes. */
  she: boolean;
  attack: Attack;
  /** Échelle d'affichage, repère de l'image (le bas des pattes, ou le bouton du haut pour le cerf-volant). */
  scale: number; ox: number; oy: number;
  /** Cerf-volant : le bouton du haut est `top` u au-dessus du bas du losange (le point qui suit le sol). */
  top?: number;
  /** Hauteur de vol au repos (bas du corps au-dessus du sol, u). */
  perch: number;
  /** Posé (fin de piqué, fatigué) : bas du corps au-dessus du sol (u). Le cerf-volant y garde sa queue au-dessus du sol. */
  low?: number;
  /** Corps qui blesse : demi-largeur, hauteur au-dessus du bas du corps (u). */
  half: number; tall: number;
  /** Dessiné tourné vers la droite (le cerf-volant est vu de face). */
  side: boolean;
  /** Teinte du voile de sa clairière. */
  veil: number;
};

export const WARDENS: Record<WardenSpecies, Spec> = {
  mg02: { name: 'La hulotte des averses', she: true, attack: 'dive', scale: 0.8, ox: 0.5, oy: 294 / 300, perch: 150, half: 28, tall: 84, side: true, veil: 0x9fe08a },
  mg03: { name: 'La phalène des fougères', she: true, attack: 'dive', scale: 0.8, ox: 0.5, oy: 274 / 280, perch: 140, half: 30, tall: 78, side: true, veil: 0xc8e89a },
  mg05: { name: 'La chauve-souris de quartz', she: true, attack: 'dive', scale: 0.8, ox: 0.5, oy: 250 / 256, perch: 160, half: 28, tall: 80, side: true, veil: 0x9ad8ff },
  mg06: { name: 'La grande luciole d\'ombre', she: true, attack: 'charge', scale: 0.62, ox: 0.5, oy: 264 / 270, perch: 130, half: 34, tall: 56, side: true, veil: 0xb79aff },
  mg08: { name: 'Le cerf-volant d\'orage', she: false, attack: 'dive', scale: 0.8, ox: 0.575, oy: 4 / 300, top: 84, perch: 160, low: 40, half: 30, tall: 72, side: false, veil: 0xffd27a },
  mg09: { name: 'L\'araignée tisseuse', she: true, attack: 'leap', scale: 0.62, ox: 0.5, oy: 274 / 280, perch: 0, half: 32, tall: 66, side: true, veil: 0xffb8a0 },
};

/** Le voile : quatre lignes au-dessus du sol, plus haut que le plus haut saut du panda (97 u). */
export const VEIL_ROWS = 4;
/** Attaques par série, avant de se poser, fatigué. */
const SERIES = 3;
/** Vitesses (u/s) : suivi en vol, piqué, remontée, charge. Bond : durée (s) et hauteur (u). */
const TRACK = 150, DIVE = 640, LIFT = 240, CHARGE = 470, LEAP_T = 0.75, LEAP_H = 130;
/** Charge : bas du corps au-dessus du sol (u). Le panda baissé (26 u) passe dessous, debout (46 u) il est touché. */
export const CHARGE_LIFT = 32;
/** Bord de la clairière que le gardien ne dépasse pas (u). */
const EDGE = 30;
/** Charge : elle part à RUN u du panda et va à RUN u de l'autre côté (le panda voit toute la charge). */
const RUN = 360;

export type WardenState = 'sleep' | 'wake' | 'track' | 'warn' | 'act' | 'land' | 'back' | 'tired' | 'hit' | 'appease' | 'calm';

export type WardenHost = {
  fx(key: string, x: number, y: number, scale?: number): void;
  sparks(x: number, y: number, n: number): void;
  puff(x: number, y: number, n: number): void;
  /** Le gardien est apaisé : le voile de la colonne `col` (lignes `r0` à `r1`) s'ouvre. */
  release(col: number, r0: number, r1: number): void;
  /** Apaisements pour le calmer : 1, ou 2 en Difficile (`game/difficulty.ts`). */
  soothes: number;
};

export class Warden {
  readonly def: EntityDef;
  readonly species: WardenSpecies;
  readonly spec: Spec;
  readonly attack: Attack;
  /** Bas du corps (u). */
  x: number; y: number;
  private prevX: number; private prevY: number;
  facing = -1;
  state: WardenState = 'sleep';
  timer = 0;
  /** Attaques qui restent dans la série. */
  left = SERIES;
  /** Endroit visé (piqué, bond) ; charge : bord d'arrivée. */
  mark = 0;
  /** Bond : départ. Charge : sens. */
  private from = 0;
  private dir = 1;
  /** Apaisements déjà reçus (Difficile : il en faut deux ; acquis même après un retour à la balise). */
  private soothed = 0;
  /** Attaques esquivées : la consigne reste écrite les deux premières fois. */
  private dodged = 0;
  private hurtThis = false;
  readonly minX: number; readonly maxX: number; readonly g: number;
  /** Voile : colonne, lignes. */
  readonly col: number; readonly r0: number; readonly r1: number;

  private scene: Phaser.Scene;
  /** Le panda : donné par la scène une fois créé (les objets du niveau sont posés avant lui). */
  player!: Player;
  private host: WardenHost;
  readonly sprite: Phaser.GameObjects.Sprite;
  private marker: Phaser.GameObjects.Graphics;
  private string: Phaser.GameObjects.Graphics | null;
  private veil: Phaser.GameObjects.Sprite;
  private veilGlow: Phaser.GameObjects.Image;

  constructor(scene: Phaser.Scene, def: EntityDef, host: WardenHost, depth: number) {
    this.scene = scene; this.def = def; this.host = host;
    this.species = def.species ?? 'mg02';
    this.spec = WARDENS[this.species];
    this.attack = this.spec.attack;
    this.g = def.y;
    this.minX = def.minX ?? def.x - 6 * TILE;
    this.maxX = def.maxX ?? def.x + 6 * TILE;
    this.x = this.prevX = def.x;
    this.y = this.prevY = this.g - this.spec.perch;
    this.col = Math.floor(this.maxX / TILE);
    this.r1 = Math.round(this.g / TILE) - 1;
    this.r0 = this.r1 - VEIL_ROWS + 1;
    const k = this.species, s = this.spec;
    this.marker = scene.add.graphics().setDepth(depth - 0.2);
    this.string = k === 'mg08' ? scene.add.graphics().setDepth(depth - 0.1) : null;
    this.sprite = scene.add.sprite(this.x * RS, this.y * RS, `${k}_idle`, 0).setOrigin(s.ox, s.oy).setScale(s.scale).setDepth(depth);
    this.sprite.play(`${k}_idle`);
    // Le voile : le FX30 du portail, étiré en rideau sur les quatre cases (le dôme de l'image fait 200 px sur 256).
    const vx = (this.col + 0.5) * TILE * RS, vy = (this.g + 4) * RS;
    this.veilGlow = scene.add.image(vx, vy - VEIL_ROWS * TILE * RS / 2, 'glow').setTint(s.veil).setBlendMode(Phaser.BlendModes.ADD)
      .setScale(0.5, 1.4).setAlpha(0.45).setDepth(depth - 0.3);
    this.veil = scene.add.sprite(vx, vy, 'fx_veil', 4).setOrigin(0.5, 227 / 256).setTint(s.veil).setBlendMode(Phaser.BlendModes.ADD)
      .setScale(0.62, (VEIL_ROWS * TILE * RS + 16) / 200).setAlpha(0.9).setDepth(depth - 0.3);
    this.veil.play('veil_idle');
  }

  /** En jeu : réveillé, pas encore apaisé. */
  get active() { return this.state !== 'sleep' && this.state !== 'calm'; }
  get calm() { return this.state === 'calm'; }
  /** Le panda est dans la clairière (ou à son seuil). */
  inside(px: number) { return px > this.minX - 2 * TILE && px < this.maxX + TILE; }

  get hint(): string | null {
    const s = this.spec, il = s.she ? 'elle' : 'il', Il = s.she ? 'Elle' : 'Il', le = s.she ? 'la' : 'le', e = s.she ? 'e' : '';
    if (this.state === 'tired') return `${s.name} se pose, fatigué${e} : approche-toi et calme-${le} avec la lanterne`;
    if (this.state === 'hit' || this.state === 'appease') return null;
    if (this.state === 'sleep') return null;
    if (this.dodged >= 2) return null;
    if (this.attack === 'charge') return `${Il} va traverser la clairière à hauteur de tête : baisse-toi, ou roule dessous`;
    if (this.attack === 'leap') return `${Il} va bondir là où tu es : écarte-toi de la marque`;
    return `${Il} va piquer là où tu es : écarte-toi de la marque, ${il} se fatiguera`;
  }

  private get slow() { return tuning.assisted ? 1.3 : 1; }
  private get rest() { return this.g - this.spec.perch; }
  /** Posé. */
  private get floor() { return this.g - (this.spec.low ?? 0); }
  private clampX(x: number) { return Phaser.Math.Clamp(x, this.minX + EDGE, this.maxX - EDGE); }

  private go(state: WardenState) {
    this.state = state;
    this.timer = 0;
    const s = this.sprite, k = this.species;
    switch (state) {
      case 'sleep': case 'wake': case 'track': case 'back': s.play(`${k}_idle`, true); break;
      case 'warn': s.play(`${k}_warn`); sfx('creak', { rate: 1.3, vol: 0.7 }); break;
      case 'act': s.play(`${k}_act`); sfx('swipe', { rate: this.attack === 'charge' ? 0.7 : 0.9 }); this.hurtThis = false; break;
      case 'land': break;
      case 'tired': s.play(`${k}_tired`); sfx('creak', { rate: 0.6, vol: 0.7 }); break;
      case 'hit': s.anims.stop(); s.setTexture(`${k}_appease`, 1); break;
      case 'appease': s.play(`${k}_appease`); sfx('appease', { rate: 1.1 }); break;
      case 'calm': break;
    }
  }

  step(dt: number) {
    const p = this.player, g = this.g;
    this.prevX = this.x; this.prevY = this.y;
    this.timer += dt;
    const toward = (tx: number, ty: number, speed: number) => {
      const dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy);
      if (Math.abs(dx) > 2 && this.attack !== 'charge') this.facing = dx > 0 ? 1 : -1;
      if (d <= speed * dt) { this.x = tx; this.y = ty; return true; }
      this.x += (dx / d) * speed * dt; this.y += (dy / d) * speed * dt;
      return false;
    };
    const face = () => { if (Math.abs(p.centerX - this.x) > 16) this.facing = p.centerX > this.x ? 1 : -1; };

    switch (this.state) {
      case 'sleep':
        // Il attend sur sa place que le panda entre dans la clairière.
        if (p.centerX > this.minX + 24 && p.centerX < this.maxX && Math.abs(p.bottom - g) < 120) { face(); this.go('wake'); }
        break;
      case 'wake':
        face();
        if (this.timer > 0.9) this.go('track');
        break;
      case 'track': {
        const tx = this.clampX(p.centerX);
        if (this.attack === 'dive') {
          // Au-dessus du panda ; au bout d'un moment, il se décide là où il est.
          toward(this.x + Phaser.Math.Clamp(tx - this.x, -TRACK * dt / this.slow, TRACK * dt / this.slow), this.rest, LIFT);
          if (this.timer > 1.1 && (Math.abs(tx - this.x) < 24 || this.timer > 2.2)) { this.mark = this.x; face(); this.go('warn'); }
        } else if (this.attack === 'charge') {
          // À RUN u du panda (toujours à l'écran), du côté où elle est s'il y a la place : elle y vole à sa hauteur de
          // repos, au-dessus de lui, puis descend à hauteur de tête.
          let side = this.x >= p.centerX ? 1 : -1;
          if (Math.abs(this.clampX(p.centerX + side * RUN) - p.centerX) < 200) side = -side;
          if (this.timer < 0.05 || Math.abs(this.from - p.centerX) > 120) this.from = this.clampX(p.centerX + side * RUN);
          const far = this.from;
          if (Math.abs(far - this.x) > 6) toward(far, Math.min(this.y, this.rest), 230 / this.slow);
          else toward(far, g - CHARGE_LIFT, 160 / this.slow);
          this.facing = p.centerX > this.x ? 1 : -1;
          const there = Math.abs(far - this.x) <= 6 && this.y >= g - CHARGE_LIFT - 1;
          if ((there && this.timer > 0.8) || this.timer > 3.5) {
            this.dir = p.centerX >= this.x ? 1 : -1;
            this.facing = this.dir;
            this.mark = this.clampX(p.centerX + this.dir * RUN);
            if ((this.mark - this.x) * this.dir < 60) this.mark = this.dir > 0 ? this.maxX - EDGE : this.minX + EDGE;
            this.go('warn');
          }
        } else {
          face();
          if (this.timer > 0.7) { this.mark = tx; this.from = this.x; this.go('warn'); }
        }
        break;
      }
      case 'warn':
        if (this.attack !== 'charge') face();
        if (this.timer >= (this.attack === 'charge' ? 0.95 : 0.8) * this.slow) {
          if (this.attack === 'leap') { this.from = this.x; this.facing = this.mark >= this.x ? 1 : -1; }
          this.go('act');
        }
        break;
      case 'act':
        if (this.attack === 'dive') {
          if (toward(this.mark, this.floor, DIVE)) this.landed();
        } else if (this.attack === 'charge') {
          this.x += this.dir * CHARGE * dt / this.slow;
          if ((this.x - this.mark) * this.dir >= 0) { this.x = this.mark; this.endAttack(); }
        } else {
          const k = Math.min(1, this.timer / (LEAP_T * this.slow));
          this.x = Phaser.Math.Linear(this.from, this.mark, k);
          this.y = g - 4 * LEAP_H * k * (1 - k);
          if (k >= 1) { this.y = g; this.landed(); }
        }
        break;
      case 'land':
        if (this.timer > 0.4) this.endAttack();
        break;
      case 'back':
        if (this.attack === 'leap') { if (this.timer > 0.5) this.go('track'); break; }
        if (toward(this.attack === 'charge' ? this.x : this.x, this.rest, LIFT)) this.go('track');
        break;
      case 'tired':
        // Posé, il reprend son souffle ; puis il repart pour une série.
        toward(this.x, this.floor, 160);
        if (this.timer > (tuning.assisted ? 7 : 5)) { this.left = SERIES; this.go('back'); }
        break;
      case 'hit':
        if (this.timer > 1) { this.go('appease'); this.host.fx('fx_restore', this.x, g - 50, 1.1); }
        break;
      case 'appease':
        if (this.timer > 2.2) { this.go('calm'); this.open(); }
        break;
      case 'calm': break;
    }

    // Il blesse pendant l'attaque, et à l'arrivée d'un piqué ou d'un bond.
    if (this.state === 'act' || (this.state === 'land' && this.timer < 0.15)) {
      const s = this.spec;
      if (overlaps(p.x, p.y, p.w, p.h, this.x - s.half, this.y - s.tall, s.half * 2, s.tall) && p.hurt(this.x)) this.hurtThis = true;
    }
  }

  private landed() {
    this.scene.cameras.main.shake(120, 0.003);
    this.host.puff(this.x, this.g, 8);
    sfx('land_heavy', { rate: 1.3, vol: 0.7 });
    this.go('land');
  }

  private endAttack() {
    const p = this.player;
    if (!this.hurtThis && !p.invulnerable) this.dodged++;
    this.left--;
    if (this.left <= 0) this.go('tired'); else this.go('back');
  }

  /** Impulsion de lanterne : le calme s'il est posé, fatigué, et à portée. */
  onPulse(cx: number, cy: number, r: number) {
    if (this.state !== 'tired') return;
    if (Math.hypot(this.x - cx, this.g - 40 - cy) > r + 50) return;
    sfx('appease', { vol: 0.7 });
    this.host.sparks(this.x, this.g - 50, 18);
    this.host.fx('fx_calm', this.x, this.g - 60, 1);
    // Difficile : à demi apaisé, il se relève pour une nouvelle série d'attaques.
    if (++this.soothed < this.host.soothes) { this.left = SERIES; this.go('back'); return; }
    this.go('hit');
  }

  /** Le panda revient à une balise : le gardien reprend sa place (apaisé, il le reste). */
  onRespawn() {
    if (this.state === 'calm' || this.state === 'appease' || this.state === 'hit') return;
    this.x = this.prevX = this.def.x;
    this.y = this.prevY = this.rest;
    this.left = SERIES;
    this.go('sleep');
  }

  private open() {
    this.host.release(this.col, this.r0, this.r1);
    this.host.sparks((this.col + 0.5) * TILE, this.g - 90, 26);
    sfx('secret');
    this.scene.tweens.add({ targets: [this.veil, this.veilGlow], alpha: 0, scaleX: 0.2, duration: 700, ease: 'Cubic.easeIn',
      onComplete: () => { this.veil.setVisible(false); this.veilGlow.setVisible(false); } });
  }

  render(alpha: number, time: number) {
    const s = this.sprite, sp = this.spec, g = this.g;
    const x = Phaser.Math.Linear(this.prevX, this.x, alpha);
    let y = Phaser.Math.Linear(this.prevY, this.y, alpha);
    // En vol, il flotte un peu.
    const flying = this.attack !== 'leap' && (this.state === 'sleep' || this.state === 'wake' || this.state === 'track' || this.state === 'warn' || this.state === 'back');
    if (flying) y += Math.sin(time * 3.1 + this.def.x) * 5;
    s.setPosition(x * RS, (y - (sp.top ?? 0)) * RS);
    if (sp.side) s.setFlipX(this.facing < 0);
    else s.setRotation(this.state === 'act' ? -this.facing * 0.25 : Math.sin(time * 2.2) * 0.06);
    if (this.state === 'hit') s.setTint(Math.floor(time * 12) % 2 ? 0xfff0b8 : 0xffffff);
    else if (this.state === 'warn') s.setTint(Math.sin(time * 24) > 0 ? 0xffffff : 0xffc890);
    else s.clearTint();
    if (this.state === 'tired') s.x += Math.sin(time * 9) * 1.5;

    // Le fil du cerf-volant, jusqu'en haut de l'écran.
    if (this.string) {
      const top = (y - (sp.top ?? 0)) * RS + 4;
      this.string.clear().lineStyle(3, 0xf2e2c0, this.state === 'calm' ? 0.5 : 0.9).lineBetween(s.x, top, s.x - 60, top - 900);
    }

    // La marque : au sol pour le piqué et le bond, en travers de la clairière à hauteur de tête pour la charge.
    const m = this.marker.clear();
    const marking = this.state === 'warn' || (this.state === 'act' && this.attack !== 'charge') || (this.state === 'track' && this.timer > 0.6 && this.attack === 'dive');
    if (!marking) return;
    const strong = this.state !== 'track';
    const pulse = (strong ? 0.32 : 0.12) + 0.12 * Math.sin(time * 14);
    if (this.attack === 'charge') {
      const a = Math.min(this.x, this.mark) - sp.half, b = Math.max(this.x, this.mark) + sp.half;
      const top = g - CHARGE_LIFT - sp.tall;
      m.fillStyle(0xd8c8ff, pulse * 0.9).fillRoundedRect(a * RS, top * RS, (b - a) * RS, sp.tall * RS, 18);
      if (strong) m.lineStyle(4, 0xe6dcff, 0.8).strokeRoundedRect(a * RS, top * RS, (b - a) * RS, sp.tall * RS, 18);
      return;
    }
    const mx = strong ? this.mark : x, w = sp.half + 10;
    m.fillStyle(0xffb85a, pulse).fillRoundedRect((mx - w) * RS, (g - 22) * RS, w * 2 * RS, 22 * RS, 12);
    if (strong) m.lineStyle(4, 0xfff0c8, 0.9).strokeRoundedRect((mx - w) * RS, (g - 22) * RS, w * 2 * RS, 22 * RS, 12);
  }

  debug(gr: Phaser.GameObjects.Graphics) {
    const s = this.spec;
    gr.lineStyle(2, 0xff4466, 1).strokeRect((this.x - s.half) * RS, (this.y - s.tall) * RS, s.half * 2 * RS, s.tall * RS);
  }
}
