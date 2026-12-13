// Pièce secrète en jeu (guide § 8.5 ; données et place de l'entrée : `level/secretRoom.ts`). La scène du niveau garde la
// main : ce module dessine la plaque gravée sur le bloc de l'entrée et le refuge (fond ST24, sol ST21, plateformes ST22, mobilier
// ST23), et mène les deux transitions. Le panda tombe dans le passage ouvert par la lanterne : des lucioles tourbillonnent
// autour de lui, l'écran s'assombrit, il réapparaît dans la pièce. Au passage du fond, de même dans l'autre sens : il
// revient à l'endroit du niveau d'où il était parti. L'objet pris, l'entrée se referme (le bloc redevient un mur).
//
// Tout avance au pas de la simulation (`step`) et non à l'horloge : le robot joue plus vite que le temps réel.
import Phaser from 'phaser';
import { RS, VIEW_H, VIEW_W } from '../assets';
import { sfx } from '../audio';
import { SOLID, TILE, type RoomInfo } from '../level/types';
import type { World } from '../physics';
import type { Player } from '../player';

/** Durées (s) : lucioles qui se resserrent et écran qui s'assombrit, puis écran qui s'éclaire et lucioles qui s'écartent. */
const GO = 0.6, COME = 0.6;
/** Lucioles du tourbillon. */
const SWIRL = 12;
/** Ligne du sol dans le fond ST24 (part de sa hauteur) : le sol de la pièce s'y pose. */
const BG_FLOOR = 0.838;
/** Pièce : la ligne de marche est à 8 u sous le haut des dalles du sol. */
const FLOOR_LIP = 8;
/**
 * Partie visible d'une image (px de son cadre) : colonnes de `left` à `right` qui ont au moins 3 px assez opaques
 * (alpha ≥ 128) ; `top`, son bord haut, médiane de la première ligne opaque de chaque colonne (sauf 20 % de chaque côté :
 * un brin d'herbe ou un coin arrondi ne compte pas). Sert à poser la plaque et le bloc ouvert de l'entrée au ras du sol
 * et à la largeur de la case, mesurés sur les images de chaque monde plutôt qu'écrits à la main.
 */
export function visibleBox(scene: Phaser.Scene, key: string, frame?: string | number): { left: number; right: number; top: number } {
  const f = scene.textures.getFrame(key, frame), w = f.cutWidth, h = f.cutHeight;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(f.source.image as CanvasImageSource, f.cutX, f.cutY, w, h, 0, 0, w, h);
  const a = ctx.getImageData(0, 0, w, h).data, opaque = (x: number, y: number) => a[(y * w + x) * 4 + 3] >= 128;
  let left = -1, right = -1;
  for (let x = 0; x < w; x++) {
    let n = 0;
    for (let y = 0; y < h && n < 3; y++) if (opaque(x, y)) n++;
    if (n >= 3) { if (left < 0) left = x; right = x; }
  }
  if (left < 0) return { left: 0, right: w - 1, top: 0 };
  const inset = Math.floor((right - left) * 0.2), tops: number[] = [];
  for (let x = left + inset; x <= right - inset; x++) {
    let y = 0;
    while (y < h && !opaque(x, y)) y++;
    tops.push(y);
  }
  tops.sort((p, q) => p - q);
  return { left, right, top: tops[tops.length >> 1] ?? 0 };
}

export type RoomHost = {
  scene: Phaser.Scene;
  world: World;
  player: Player;
  /** Profondeurs de la scène. */
  z: { shade: number; ground: number; grass: number; decor: number; plank: number; object: number; block: number; top: number };
  /** Bloc du passage secret du monde (trois images : normal, indice, ouvert) ; terre du monde et teinte de son ombre. */
  secret: string; fill: string; shadeTint: number;
  /** Ligne (px de la case) où commence le socle du bloc du monde, coupé sur le bloc ouvert (sanctuaire). */
  secretBase?: number;
  /** Bord haut visible du dessus du sol (bande d'herbe, de planches, de sable…) dans le monde (px de rendu, `y × RS`)
   *  pour une ligne de marche à 0 : négatif, il est au-dessus. */
  surfaceTop: number;
  /** Brume et météo du niveau (fixées à l'écran, pas dans le monde) : cachées pendant la visite. */
  levelLayers(visible: boolean): void;
  /** L'herbe cachée sous un bloc : jamais montrée ici (le bloc ouvre un passage, il n'est pas posé sur le sol). */
  dropGrass(col: number, row: number): void;
  /** Largeur vue (u). */
  viewW(): number;
  /** Caméra replacée d'un coup (après une transition). */
  snapCamera(): void;
  /** L'objet du piédestal a été pris (pendant cette partie ou avant). */
  taken(): boolean;
  notice(text: string): void;
};

type Phase = 'none' | 'go' | 'come';

export class SecretRoom {
  /** Le panda est dans la pièce (caméra et calques). */
  inside = false;
  private phase: Phase = 'none';
  private t = 0;
  /** Il entre (vers la pièce) ou il sort (vers le niveau). */
  private toRoom = true;
  /** Côté d'où il est arrivé sur le passage (-1 : par la gauche), pour le reposer de ce côté. */
  private side = -1;
  private closed = false;
  private plaque: Phaser.GameObjects.Image;
  /** Ombre du passage ouvert (la terre est dessinée dessous, continue) : retirée quand il se referme. */
  private hole: Phaser.GameObjects.GameObject[] = [];
  private bg: Phaser.GameObjects.Image;
  private veil: Phaser.GameObjects.Rectangle;
  private swirl: { dot: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; a: number; r: number }[] = [];
  /** Centre du tourbillon (u). */
  private cx = 0; private cy = 0;

  private host: RoomHost;
  private room: RoomInfo;

  constructor(host: RoomHost, room: RoomInfo) {
    this.host = host; this.room = room;
    const s = host.scene, z = host.z, T = TILE;
    host.dropGrass(room.col, room.row);
    // Plaque gravée du monde (ST03) : c'est la face du bloc de l'entrée, à sa largeur (le carnet dit « cherche la plaque
    // gravée d'une lanterne »). Son bord haut visible est au ras du bord haut visible du sol voisin, tous deux mesurés
    // sur les images (`flush`) : ni plus haut ni plus bas, dans chaque monde. Elle éclate avec le bloc sous la lanterne
    // (`openHole`) et ne revient pas quand il se referme.
    // (0.83.2 : avant, petite, plantée dans l'herbe à gauche du bloc, on ne la voyait pas.)
    this.plaque = this.flush(s.add.image(0, 0, 'room_plaque', room.world - 1)).setDepth(z.block + 0.1);

    // La pièce, à droite du niveau. Fond calé sur la ligne du sol, agrandi au besoin pour couvrir une vue plus large.
    const x0 = room.col0 * T, fy = room.floorY;
    this.bg = s.add.image((x0 + VIEW_W / 2) * RS, 0, 'room_bg').setOrigin(0.5, 0).setDepth(z.shade - 0.5);
    this.fitBackground();
    // Sol : bord gauche, trois morceaux du milieu, bord droit, bout à bout sur toute la largeur.
    const piece = (key: string, x: number, w: number) => {
      const img = s.add.image(x * RS, (fy - FLOOR_LIP) * RS, key).setOrigin(0, 0).setDepth(z.ground);
      img.setScale((w * RS) / img.width, ((118 * RS) / img.height));
      return img;
    };
    const wl = 201, wr = 206, mids = 3, wm = (VIEW_W - wl - wr) / mids;
    piece('room_floor_l', x0, wl);
    for (let i = 0; i < mids; i++) piece('room_floor_mid', x0 + wl + i * wm, wm);
    piece('room_floor_r', x0 + VIEW_W - wr, wr);
    // Plateformes de pierre (traversables par-dessous, comme les planches).
    for (const p of room.plats) {
      const img = s.add.image((p.x + p.w / 2) * RS, (p.y - 6) * RS, `room_plat_${p.size}`).setOrigin(0.5, 0).setDepth(z.plank);
      img.setScale(((p.w + 6) * RS) / img.width);
    }
    // Mobilier, derrière le panda : bas-relief sous la grande plateforme, gemmes, niche à bocaux, piédestal, passage du fond,
    // guirlande de fanions en haut.
    const prop = (key: string, x: number, w: number, depth = z.decor) => {
      const img = s.add.image(x * RS, (fy + 2) * RS, key).setOrigin(0.5, 1).setDepth(depth);
      img.setScale((w * RS) / img.width);
      return img;
    };
    prop('room_relief', x0 + 432, 100);
    prop('room_gems', x0 + 545, 80);
    prop('room_jars', x0 + 650, 120);
    prop('room_pedestal', room.pedestal, 56, z.object - 0.2);
    prop('room_arch', room.arch, 135);
    // Guirlande au-dessus du passage du fond et de la niche, sous les médaillons du fond.
    s.add.image((x0 + 720) * RS, (fy - 210) * RS, 'room_garland').setOrigin(0.5, 0).setScale(0.9).setDepth(z.decor);

    // Voile noir des transitions, fixé à l'écran, et lucioles du tourbillon.
    // Bien plus grand que l'écran : le rapprochement des téléphones agrandit autour du centre, même ce qui est fixé à l'écran.
    this.veil = s.add.rectangle(-VIEW_W * 2 * RS, -VIEW_H * 2 * RS, VIEW_W * 6 * RS, VIEW_H * 5 * RS, 0x07050a, 1).setOrigin(0).setScrollFactor(0).setDepth(z.top + 5).setAlpha(0);
    for (let i = 0; i < SWIRL; i++) {
      const glow = s.add.image(0, 0, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffd98a).setScale(0.16).setDepth(z.top + 6).setVisible(false);
      const dot = s.add.image(0, 0, 'firefly', i % 4).setScale(0.32).setDepth(z.top + 6).setVisible(false);
      this.swirl.push({ dot, glow, a: (i / SWIRL) * Math.PI * 2, r: 0 });
    }
  }

  /** Le bloc vient d'éclater : le bloc ouvert prend sa place. */
  private openHole() {
    // La plaque éclate avec le bloc (ses débris et son souffle viennent de LevelScene.revealSecret) et s'efface aussitôt.
    // À sa place, posé comme elle (`flush`), le bloc ouvert du monde (troisième image de sa planche W0x-18 : l'entrée d'un
    // tunnel) : on voit que c'est un passage, pas un trou où l'on perd un lotus (0.83.2 ; avant, un trou dans l'ombre).
    const s = this.host.scene, z = this.host.z;
    s.tweens.add({ targets: this.plaque, alpha: 0, duration: 160, ease: 'Quad.easeOut', onComplete: () => this.plaque.setVisible(false) });
    this.hole.push(this.block(2).setDepth(z.block));
    this.host.notice('Un passage secret s’est ouvert\u00a0: saute dedans\u00a0!');
  }

  /** Pose une image de l'entrée sur sa case : sa partie visible à la largeur de la case, son bord haut au ras du bord haut
   *  visible du sol voisin (`surfaceTop`). */
  private flush(img: Phaser.GameObjects.Image) {
    const b = visibleBox(this.host.scene, img.texture.key, img.frame.name), k = (TILE * RS) / (b.right - b.left + 1);
    return img.setOrigin(0).setScale(k)
      .setPosition(this.room.col * TILE * RS - b.left * k, this.room.row * TILE * RS + this.host.surfaceTop - b.top * k);
  }

  /** Une image du bloc du passage secret du monde sur la case de l'entrée (`flush`), sans son socle s'il en a un
   *  (sanctuaire : il ne se raccorde pas au sol). */
  private block(frame: number) {
    const img = this.flush(this.host.scene.add.image(0, 0, this.host.secret, frame));
    if (this.host.secretBase) img.setCrop(0, 0, img.width, this.host.secretBase);
    return img;
  }

  /** Une transition est en cours : la scène ne fait pas avancer le niveau. */
  get busy() { return this.phase !== 'none'; }

  /** Pas de simulation. Rend vrai tant qu'une transition fige le jeu. */
  step(dt: number): boolean {
    const p = this.host.player, room = this.room, T = TILE;
    if (this.phase === 'none') {
      if (!this.inside) {
        // Entrée : le passage est ouvert et le panda y est tombé.
        const open = !this.closed && this.host.world.code(room.col, room.row) === 0;
        if (open && !this.hole.length) this.openHole();
        if (open && p.centerX > room.col * T + 4 && p.centerX < (room.col + 1) * T - 4 && p.bottom > room.row * T + 28) {
          this.side = p.vx > 20 ? -1 : p.vx < -20 ? 1 : -p.facing;
          this.start(true);
        }
      } else if (p.onGround && Math.abs(p.centerX - room.arch) < 26) this.start(false);
      return this.busy;
    }
    this.t += dt;
    if (this.phase === 'go' && this.t >= GO) {
      this.cross();
      this.phase = 'come'; this.t = 0;
    } else if (this.phase === 'come' && this.t >= COME) {
      this.phase = 'none'; this.t = 0;
    }
    return true;
  }

  private start(toRoom: boolean) {
    const p = this.host.player;
    this.toRoom = toRoom; this.phase = 'go'; this.t = 0;
    p.vx = 0; p.vy = 0;
    this.cx = p.centerX; this.cy = p.bottom - 26;
    sfx('secret', { rate: toRoom ? 0.85 : 1.1 });
  }

  /** Au plus noir : le panda change de place. */
  private cross() {
    const p = this.host.player, room = this.room, T = TILE;
    if (this.toRoom) {
      p.placeAt(room.arrival, room.floorY);
      p.facing = 1;
      this.inside = true;
      this.host.levelLayers(false);
    } else {
      // L'objet pris, l'entrée se referme : le passage se remplit, le bloc revient, sans ses veines lumineuses.
      if (this.host.taken() && !this.closed) this.close();
      const holeX = (room.col + 0.5) * T;
      p.placeAt(this.closed ? holeX : holeX + this.side * (T / 2 + p.w / 2 + 6), room.row * T);
      p.facing = this.side > 0 ? -1 : 1;
      this.inside = false;
      this.host.levelLayers(true);
    }
    p.vx = 0; p.vy = 0;
    this.host.snapCamera();
    this.cx = p.centerX; this.cy = p.bottom - 26;
    sfx('firefly', { rate: 0.8 });
  }

  private close() {
    const w = this.host.world, room = this.room;
    this.closed = true;
    w.setCode(room.col, room.row, SOLID);
    w.setCode(room.col, room.row + 1, room.under[0]);
    w.setCode(room.col, room.row + 2, room.under[1]);
    // Le bloc redevenu mur (sans ses veines lumineuses), posé comme la plaque et le bloc ouvert, sans socle.
    this.block(0).setDepth(this.host.z.block);
    this.plaque.setVisible(false);
    for (const o of this.hole) o.destroy();
    this.hole = [];
    this.host.notice('Le passage s’est refermé derrière toi');
  }

  /** Bornes de la caméra (bord gauche de la vue, u) : la pièce pendant la visite, sinon le niveau sans la pièce. */
  camRange(viewW: number): [number, number] {
    if (!this.inside) return [0, this.room.cut * TILE - viewW];
    const x0 = this.room.col0 * TILE;
    if (viewW >= VIEW_W) return [x0 + (VIEW_W - viewW) / 2, x0 + (VIEW_W - viewW) / 2];
    return [x0, x0 + VIEW_W - viewW];
  }

  private fitBackground() {
    const k = Math.max(1, this.host.viewW() / VIEW_W);
    this.bg.setDisplaySize(VIEW_W * k * RS, VIEW_H * k * RS);
    this.bg.y = (this.room.floorY + 4 - BG_FLOOR * VIEW_H * k) * RS;
  }

  /** Dessin (à chaque image) : fond à la largeur de la vue, voile et tourbillon. */
  render(time: number) {
    if (this.inside) this.fitBackground();
    const going = this.phase === 'go', coming = this.phase === 'come';
    const k = going ? this.t / GO : coming ? 1 - this.t / COME : 0;
    // Voile : noir au milieu de la transition (au plus noir pendant le changement de place).
    this.veil.setAlpha(this.phase === 'none' ? 0 : Math.min(1, Math.pow(k, 1.4) * 1.15));
    for (let i = 0; i < this.swirl.length; i++) {
      const s = this.swirl[i];
      const on = this.phase !== 'none';
      s.dot.setVisible(on); s.glow.setVisible(on);
      if (!on) continue;
      // Les lucioles se resserrent autour du panda en tournant, puis s'écartent de l'autre côté.
      const r = 70 - 46 * k, a = s.a + time * 5 + k * 3;
      const x = this.cx + Math.cos(a) * r, y = this.cy + Math.sin(a) * r * 0.75;
      s.dot.setPosition(x * RS, y * RS).setAlpha(0.4 + 0.6 * Math.min(1, k * 2)).setFrame(Math.floor(time * 10 + i) % 4);
      s.glow.setPosition(x * RS, y * RS).setAlpha(0.5 * Math.min(1, k * 2));
    }
  }
}
