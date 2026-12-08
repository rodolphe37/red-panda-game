import * as Phaser from 'phaser';
import { RS, VIEW_H, VIEW_W, type Manifest } from '../assets';
import { input } from '../input';
import { levelInfo, nextLevel, type LevelInfo } from '../level';
import { sfx } from '../audio';
import { BREAKABLE, DOOR, EMPTY, SECRET, SOLID, TILE, type EntityDef, type LevelData, type Platform } from '../level/types';
import { overlaps, World } from '../physics';
import { LOW_H, Player } from '../player';
import { glideKnown, markGlideKnown, recordResult } from '../save';
import { commands, hud } from '../store';
import { tuning } from '../tuning';
import { readScreenProblem } from '../../ui/rotate';
import { ensureAnims } from './anims';
import { SylvandreFight } from './SylvandreFight';

const DT = 1 / 60;
const MAX_STEPS = 5;

/** Hauteur affichée du panda debout, en unités (guide § 10.7). */
const PANDA_SCALE = (72 * RS) / 196;
const PANDA_ORIGIN_Y = 236 / 256;

/** Ordre d'affichage, du fond vers l'avant. */
/** Écran le plus allongé que la scène remplit (au-delà, des bandes noires) et rapprochement maximal de la caméra. */
const MAX_ASPECT = 2.4;
const MAX_ZOOM = 1.6;
/** Hauteur d'écran (pixels CSS) en dessous de laquelle la caméra commence à se rapprocher sur un écran tactile. */
const ZOOM_REF_HEIGHT = 660;
/** Course de la herse quand elle se lève, en unités de jeu : le passage fait deux tuiles de haut. */
const GATE_LIFT = 84;
/** Éclatillon : échelle d'affichage, durée, portée et hauteur de son bond. */
const ECLAT_SCALE = 0.5, ECLAT_HOP_TIME = 0.72, ECLAT_HOP_SPEED = 165, ECLAT_HOP_HEIGHT = 62;
const Z = { far: -20, shade: -1, water: -0.5, ground: 0, decor: 0.5, grass: 1, plank: 3, object: 5, block: 6, item: 7, enemy: 8, glow: 9, panda: 10, fx: 11, top: 12, front: 13, mist: 14, debug: 50 };

/**
 * Habillage d'un monde : seules les images changent d'un monde à l'autre, jamais les règles.
 * Les planches de chaque monde sortent de la découpe aux mêmes tailles que celles de la forêt.
 */
type ThemeArt = {
  /** Plans du fond : image, vitesse de défilement, teinte. */
  layers: [string, number, number][];
  /** Bande du dessus du sol : image, hauteur, dépassement au-dessus de la ligne de marche (u). */
  top: string; topH: number; lift: number;
  fill: string;
  /** Extrémités de la bande, avec leur décalage par rapport au bord du sol (px). */
  /** Embouts de sol : image, décalage horizontal, décalage vertical (px du canevas). */
  capL?: [string, number, number?]; capR?: [string, number, number?];
  /** Largeur (u) du bout de planche qui dépasse du bloc et sur lequel on peut marcher : ce qu'on voit porte. */
  capStand?: number;
  /** Plateforme fine : milieu répété ; bords facultatifs [image, décalage x, décalage y] (px). */
  /** Finition du dessous des blocs à l'air libre : image répétée, hauteur, part posée dans le bloc (px du canevas). */
  under?: [string, number, number];
  plank: { mid: string; l?: [string, number, number]; r?: [string, number, number] };
  /** Contour sombre des parois, teinte des creux, teinte des décors lointains, teinte de la brume. */
  edge: string; shade: number; farTint: number; mist: number;
  /** Bloc fissuré : planche, image, taille du bloc dans la cellule (px), images des débris. */
  breakable: { sheet: string; frame: number; size: number; debris: [string, number[]] };
  water: { top: string; body: string; back: number };
  /** Portail de fin : null = portail animé de la forêt ; sinon cadre fixe et lueur (provisoire, sans animation). */
  portal: { frame: string; glow: number } | null;
};
type ThemeKey = Exclude<LevelData['theme'], 'arena'>;
const THEMES: Record<ThemeKey, ThemeArt> = {
  forest: {
    // Les plans du fond sont assombris et bleutés pour que l'action reste lisible devant (guide § 8.3).
    layers: [['bg_sky', 0.04, 0xffffff], ['bg_far', 0.15, 0xdfe8f2], ['bg_midfar', 0.35, 0xc3d2e0], ['bg_midnear', 0.65, 0xa9bccb]],
    top: 'ground_top', topH: 120, lift: 7, fill: 'ground_fill',
    capL: ['ground_cap_l', -58], capR: ['ground_cap_r', -80],
    plank: { mid: 'plank_mid', l: ['plank_l', -26, -32], r: ['plank_r', -76, -32] },
    edge: '58,26,12', shade: 0x64505c, farTint: 0xb9cbc4, mist: 0xffffff,
    breakable: { sheet: 'breakable', frame: 0, size: 150, debris: ['breakable', [6, 7, 8]] },
    water: { top: 'water_top', body: 'water_body', back: 0x0e5c68 },
    portal: null,
  },
  caves: {
    layers: [['cv_bg_sky', 0.04, 0xffffff], ['cv_bg_far', 0.15, 0xc9c6e6], ['cv_bg_midfar', 0.4, 0x8f8fc0]],
    top: 'cv_ground_top', topH: 120, lift: 8, fill: 'cv_ground_fill',
    capL: ['cv_ground_cap_l', -18], capR: ['cv_ground_cap_r', -52], under: ['cv_ground_under', 44, 4],
    plank: { mid: 'cv_plank_mid', l: ['cv_plank_l', -40, 0], r: ['cv_plank_r', -14, 0] },
    edge: '24,12,48', shade: 0x4a4470, farTint: 0x7f7aa8, mist: 0x8f7ae0,
    breakable: { sheet: 'cv_breakable', frame: 0, size: 184, debris: ['cv_rock', [3, 4, 5]] },
    water: { top: 'cv_water_top', body: 'cv_water_body', back: 0x0b4a6e },
    portal: { frame: 'cv_portal_frame', glow: 0x7fe9ff },
  },
  village: {
    layers: [['vg_bg_sky', 0.04, 0xffffff], ['vg_bg_far', 0.12, 0xffffff], ['vg_bg_midfar', 0.3, 0xf2e6e0], ['vg_bg_midnear', 0.6, 0xc8b8b4]],
    top: 'vg_ground_top', topH: 96, lift: 4, fill: 'vg_ground_fill',
    capL: ['vg_ground_cap_l', -111, -9], capR: ['vg_ground_cap_r', -179, -9], capStand: 20, under: ['vg_ground_under', 32, 32],
    plank: { mid: 'vg_plank_mid' },
    edge: '70,36,14', shade: 0x6a5648, farTint: 0xd9c6bc, mist: 0xffe6d2,
    breakable: { sheet: 'breakable', frame: 0, size: 150, debris: ['breakable', [6, 7, 8]] },
    water: { top: 'water_top', body: 'water_body', back: 0x0e5c68 },
    portal: { frame: 'vg_portal_frame', glow: 0xffd27a },
  },
};

/** Planches posées au sol : position des pieds dans la cellule, et échelle d'affichage par défaut. */
const FOOT: Record<string, [number, number]> = {
  tree: [540 / 544, 1], veg: [132 / 136, 0.5], mushroom: [132 / 136, 0.5], ruin: [236 / 240, 0.6],
  sign: [196 / 200, 0.5], hint: [116 / 120, 0.5], env_squirrel: [124 / 128, 0.42],
  // Grottes de cristal.
  cv_geode: [204 / 208, 0.56], cv_crystal: [108 / 112, 0.5], cv_rock: [140 / 144, 0.62], cv_fg: [256 / 260, 0.7],
  cv_pillar: [456 / 460, 1.05],
  // Village perché. Les ornements et l'avant-plan pendent : leur repère est en haut de la cellule.
  vg_house: [384 / 388, 0.66], vg_item: [180 / 184, 0.42], vg_bridge: [252 / 256, 0.5],
  vg_ornament: [4 / 236, 0.42], vg_fg: [4 / 264, 0.8],
};
/** Pointes dangereuses : boîte de contact (u), plus petite que le dessin pour rester juste. */
const SPIKE_W = 30, SPIKE_H = 34;

/** Plateformes mobiles : planche, image, ligne de marche dans la cellule, largeur de collision (u), échelle. */
const MOVER_KINDS: { sheet: string; frame: number; oy: number; w: number; scale: number }[] = [
  { sheet: 'isle', frame: 0, oy: 26 / 136, w: 70, scale: 0.9 },
  { sheet: 'isle', frame: 1, oy: 24 / 136, w: 116, scale: 0.9 },
  { sheet: 'isle', frame: 2, oy: 20 / 136, w: 168, scale: 0.9 },
  { sheet: 'vplat', frame: 0, oy: 171 / 240, w: 104, scale: 0.8 },
];
const FRAGILE_W = 84;
const LUMI_W = 104;

type Collectible = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; taken: boolean; value: number; baseY: number; phase: number };
type Checkpoint = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; lit: boolean };
type Flower = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; cooldown: number };
type Enemy = {
  kind: 'roncebulle' | 'branchotin' | 'eclatillon'; def: EntityDef; sprite: Phaser.GameObjects.Sprite;
  x: number; prevX: number; dir: number;
  /** Éclatillon : hauteur du bond au-dessus du sol (u), et la même au pas précédent. */
  hop: number; prevHop: number;
  mode: 'move' | 'warn' | 'dash' | 'rest' | 'shelter'; timer: number; warned: boolean; cool: number;
};
const STEPS = ['step1', 'step2', 'step3'] as const;
type Block = { col: number; row: number; sprite: Phaser.GameObjects.Image };
type Chest = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; state: 'closed' | 'opening' | 'open' | 'empty'; timer: number };
type Mover = {
  def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Image; ropes: Phaser.GameObjects.Rectangle[];
  w: number; t: number; x: number; y: number; prevX: number; prevY: number;
};
type Fragile = { def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Sprite; state: 'idle' | 'shake' | 'gone'; timer: number };
type Lumi = { def: EntityDef; plat: Platform; sprite: Phaser.GameObjects.Sprite; ghost: Phaser.GameObjects.Graphics; on: boolean; timer: number };
type Lever = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; halo: Phaser.GameObjects.Image; used: boolean; timer: number };
type Door = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; open: boolean };
type Hint = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; timer: number };
type Animal = { def: EntityDef; sprite: Phaser.GameObjects.Sprite; kind: string; phase: number };
type Spike = { def: EntityDef; x: number; y: number };
type Water = { def: EntityDef; body: Phaser.GameObjects.TileSprite; top: Phaser.GameObjects.TileSprite };
type Target = { x: number; y: number; label: string; chest?: Chest; lever?: Lever; locked?: boolean };

export class LevelScene extends Phaser.Scene {
  private levelId = 'w01-01';
  private info!: LevelInfo;
  private level!: LevelData;
  private world!: World;
  private player!: Player;
  private pandaSprite!: Phaser.GameObjects.Sprite;
  private lanternGlow!: Phaser.GameObjects.Image;
  private glideFx!: Phaser.GameObjects.Sprite;
  private handIcon!: Phaser.GameObjects.Image;
  private debug!: Phaser.GameObjects.Graphics;
  private dust!: Phaser.GameObjects.Particles.ParticleEmitter;
  private sparks!: Phaser.GameObjects.Particles.ParticleEmitter;
  private confetti!: Phaser.GameObjects.Particles.ParticleEmitter;
  private parallax: { sprite: Phaser.GameObjects.TileSprite; factor: number }[] = [];
  private mist: Phaser.GameObjects.TileSprite | null = null;

  private fireflies: Collectible[] = [];
  private fragments: Collectible[] = [];
  private checkpoints: Checkpoint[] = [];
  private flowers: Flower[] = [];
  private enemies: Enemy[] = [];
  private stepDist = 30;
  private stepCount = 0;
  private chain = 0;
  private chainTimer = 0;
  private blocks: Block[] = [];
  /** Herbe cachée sous les blocs fissurés et secrets, par case du bloc (rangée × colonnes + colonne). */
  private grassUnder = new Map<number, Phaser.GameObjects.TileSprite>();
  private chests: Chest[] = [];
  private movers: Mover[] = [];
  private fragiles: Fragile[] = [];
  private lumis: Lumi[] = [];
  private levers: Lever[] = [];
  private doors: Door[] = [];
  private hints: Hint[] = [];
  /** Apprentissage du plané : le panda a déjà sauté dans ce niveau, et temps passé à planer. */
  private hasJumped = false;
  private glideTime = 0;
  private animals: Animal[] = [];
  private waters: Water[] = [];
  private exit: { def: EntityDef; sprite: Phaser.GameObjects.Sprite; open: boolean; glow?: Phaser.GameObjects.Image } | null = null;
  private spikes: Spike[] = [];
  private art: ThemeArt = THEMES.forest;
  private fight: SylvandreFight | null = null;
  private target: Target | null = null;

  private acc = 0;
  private prev = { x: 0, y: 0 };
  private camX = 0;
  private camY = 0;
  /** Rapprochement de la caméra sur les petits écrans tactiles, et partie du monde visible qui en découle (en unités). */
  private zoom = 1;
  /** Largeur de l'écran de jeu, en unités : 960 en 16:9, davantage sur un téléphone allongé. */
  private screenW = VIEW_W;
  private viewObserver: ResizeObserver | null = null;
  private viewW = VIEW_W;
  private viewH = VIEW_H;
  private lookAhead = 0;
  private respawnPoint = { x: 0, y: 0 };
  private vigour = 3;
  private collected = 0;
  private bonusTotal = 0;
  private hurts = 0;
  private elapsed = 0;
  private paused = false;
  private finished = false;
  private perfect = false;
  private pendingRespawn = 0;
  private offCommands: (() => void) | null = null;

  constructor() { super('level'); }

  init(data?: { id?: string }) {
    if (data?.id) this.levelId = data.id;
    this.info = levelInfo(this.levelId);
  }

  /** Images propres au niveau (gardien) : chargées à la première entrée seulement. */
  preload() {
    const manifest = this.registry.get('manifest') as Manifest;
    const base = import.meta.env.BASE_URL;
    let queued = 0;
    for (const pack of this.info.packs ?? []) {
      for (const [key, s] of Object.entries(manifest.sprites)) {
        if (s.pack !== pack || this.textures.exists(key)) continue;
        this.load.spritesheet(key, base + s.file, { frameWidth: s.frameWidth, frameHeight: s.frameHeight });
        queued++;
      }
      for (const [key, im] of Object.entries(manifest.images)) {
        if (im.pack !== pack || this.textures.exists(key)) continue;
        this.load.image(key, base + im.file);
        queued++;
      }
    }
    if (queued) hud.set({ packLoading: true });
  }

  create() {
    ensureAnims(this);
    this.level = this.info.build();
    this.world = new World(this.level);
    this.parallax = []; this.fireflies = []; this.fragments = []; this.checkpoints = [];
    this.flowers = []; this.enemies = []; this.blocks = []; this.grassUnder.clear(); this.exit = null;
    this.chests = []; this.movers = []; this.fragiles = []; this.lumis = []; this.levers = []; this.doors = [];
    this.hasJumped = false; this.glideTime = 0;
    this.hints = []; this.animals = []; this.waters = []; this.fight = null; this.target = null; this.mist = null;
    this.spikes = [];
    this.art = THEMES[this.level.theme === 'arena' ? 'forest' : this.level.theme];
    this.acc = 0; this.vigour = 3; this.collected = 0; this.bonusTotal = 0; this.hurts = 0; this.elapsed = 0;
    this.paused = false; this.finished = false; this.perfect = false; this.pendingRespawn = 0; this.lookAhead = 0;

    this.buildBackground();
    this.buildTerrain();
    this.buildEntities();

    this.player = new Player(this.world);
    this.player.glideCharges = this.info.glides ?? Infinity;
    this.respawnPoint = { ...this.level.spawn };
    this.player.placeAt(this.level.spawn.x, this.level.spawn.y);
    this.prev = { x: this.player.x, y: this.player.y };

    this.lanternGlow = this.add.image(0, 0, 'glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(Z.glow).setAlpha(0);
    this.glideFx = this.add.sprite(0, 0, 'fx_glide', 0).setScale(0.6).setDepth(Z.glow).setVisible(false);
    this.glideFx.play('fx_glide');
    this.pandaSprite = this.add.sprite(0, 0, 'panda_idle', 0).setOrigin(0.5, PANDA_ORIGIN_Y).setScale(PANDA_SCALE).setDepth(Z.panda);
    this.pandaSprite.play('panda_idle');
    // Main au-dessus d'un objet à portée : « interagir ».
    this.handIcon = this.add.image(0, 0, 'ui_pad', 5).setScale(0.36).setDepth(Z.top).setVisible(false);
    this.dust = this.add.particles(0, 0, 'dust', {
      lifespan: 380, speed: { min: 20, max: 90 }, angle: { min: 200, max: 340 }, gravityY: 120,
      scale: { start: 0.9, end: 0.2 }, alpha: { start: 0.7, end: 0 }, emitting: false,
    }).setDepth(Z.fx);
    this.sparks = this.add.particles(0, 0, 'glow', {
      lifespan: 520, speed: { min: 60, max: 220 }, scale: { start: 0.16, end: 0 }, alpha: { start: 1, end: 0 },
      blendMode: Phaser.BlendModes.ADD, emitting: false,
    }).setDepth(Z.top);
    // Confettis de victoire : feuilles et pétales (guide § 2 : ni étoiles ni pièces).
    this.confetti = this.add.particles(0, 0, 'fx_confetti', {
      frame: [0, 1, 2, 3, 4, 5], lifespan: 1900, speed: { min: 160, max: 520 }, angle: { min: 215, max: 325 }, gravityY: 620,
      rotate: { start: 0, end: 540 }, scale: { start: 0.75, end: 0.45 }, alpha: { start: 1, end: 0 }, emitting: false,
    }).setDepth(Z.top);
    this.debug = this.add.graphics().setDepth(Z.debug);

    if (this.level.boss) {
      this.fight = new SylvandreFight(this, this.level, this.player, {
        fx: (key, x, y, scale) => { this.fx(key, x, y, scale); },
        sparks: (x, y, n) => this.sparks.explode(n, x * RS, y * RS),
        puff: (x, y, n) => this.puff(x, y, n),
        onProgress: (lit, total) => hud.set({ boss: { name: 'Sylvandre', lit, total } }),
        onAppeased: () => this.win(),
      });
    } else hud.set({ boss: null });

    this.applyView();
    // La place offerte change sans que la fenêtre change (la scène s'élargit en entrant dans un niveau) : on l'observe.
    this.viewObserver?.disconnect();
    this.viewObserver = new ResizeObserver(() => this.applyView());
    if (this.scale.parent instanceof HTMLElement) this.viewObserver.observe(this.scale.parent);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.viewObserver?.disconnect(); this.viewObserver = null; });
    this.camX = Phaser.Math.Clamp(this.player.centerX - this.viewW / 2, 0, this.world.width - this.viewW);
    this.camY = this.world.height - this.viewH;

    input.clearPresses();
    hud.set({
      screen: 'game', levelId: this.levelId, levelName: this.level.name, packLoading: false, wide: this.level.theme !== 'arena',
      vigour: 3, fireflies: 0, firefliesTotal: this.fireflies.reduce((n, f) => n + f.value, 0) + this.bonusTotal,
      fragments: [false, false, false], lanternReady: 1, prompt: null, paused: false, results: null,
    });

    this.offCommands?.();
    this.offCommands = commands.on(c => {
      if (c === 'restart') this.scene.restart();
      else if (c === 'pause') { if (!this.finished) this.setPaused(true); }
      else if (c === 'resume') this.setPaused(false);
      else if (c === 'respawn') this.respawn(false);
    });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.offCommands?.(); this.offCommands = null; });
    this.game.events.on(Phaser.Core.Events.BLUR, this.onBlur, this);
    // Niveau ouvert sur un écran trop petit : il attend en pause derrière le panneau (ui/RotateHint.tsx).
    if (readScreenProblem()) this.setPaused(true);
    // Accès pour les essais en développement (téléportation, inspection).
    if (import.meta.env.DEV) (window as unknown as { __level: LevelScene }).__level = this;
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.game.events.off(Phaser.Core.Events.BLUR, this.onBlur, this));
  }

  private onBlur() { if (!this.finished) this.setPaused(true); }

  private setPaused(p: boolean) {
    this.paused = p;
    hud.set({ paused: p });
    if (p) this.anims.pauseAll(); else { this.anims.resumeAll(); input.clearPresses(); }
  }

  // ───────────────────────── Construction ─────────────────────────

  private buildBackground() {
    if (this.level.theme === 'arena') {
      // Arène : une seule illustration, le pré sert de sol.
      this.add.image(0, 0, 'bg_arena').setOrigin(0).setScrollFactor(0).setDisplaySize(VIEW_W * RS, VIEW_H * RS).setDepth(-100);
      return;
    }
    const art = this.art;
    art.layers.forEach(([key, factor, tint], i) => {
      const sprite = this.add.tileSprite(0, 0, VIEW_W * RS, VIEW_H * RS, key).setOrigin(0).setScrollFactor(0).setDepth(-100 + i).setTint(tint);
      this.parallax.push({ sprite, factor });
    });
    // Brume au fond des vides : elle suit le bas du niveau, pas l'écran.
    this.mist = this.add.tileSprite(0, this.world.height * RS - 150, VIEW_W * RS, 150, 'mist')
      .setOrigin(0).setScrollFactor(0, 1).setDepth(Z.mist).setAlpha(0.55).setTint(art.mist);
    // Tunnels et grottes : un fond sombre derrière le terrain.
    // Le fond d'un passage est la même terre que les murs, dans l'ombre : on lit un creux, pas un bandeau noir.
    if (!this.textures.exists('shade_top')) {
      const e = this.textures.createCanvas('shade_top', 4, 64)!;
      const g = e.context.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, 'rgba(10,6,12,0.7)');
      g.addColorStop(1, 'rgba(10,6,12,0)');
      e.context.fillStyle = g;
      e.context.fillRect(0, 0, 4, 64);
      e.refresh();
    }
    for (const s of this.level.shades) {
      const x = s.x * RS, y = s.y * RS, w = s.w * RS, h = s.h * RS;
      this.add.tileSprite(x, y, w, h, art.fill).setOrigin(0).setTilePosition(x, y).setTint(art.shade).setDepth(Z.shade);
      this.add.image(x, y, 'shade_top').setOrigin(0).setDisplaySize(w, Math.min(h, 72)).setDepth(Z.shade + 0.1);
    }
  }

  private buildTerrain() {
    const { cols, rows } = this.world;
    const art = this.art;
    const arena = this.level.theme === 'arena';
    const isGround = (c: number, r: number) => !arena && c >= 0 && c < cols && r >= 0 && r < rows && this.world.code(c, r) === SOLID;

    // Terre : rectangles les plus grands possibles, texture alignée sur le monde pour ne pas voir de coupure.
    const done = new Uint8Array(cols * rows);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (!isGround(c, r) || done[r * cols + c]) continue;
      let w = 1;
      while (isGround(c + w, r) && !done[r * cols + c + w]) w++;
      let h = 1;
      outer: while (r + h < rows) {
        for (let i = 0; i < w; i++) if (!isGround(c + i, r + h) || done[(r + h) * cols + c + i]) break outer;
        h++;
      }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) done[(r + j) * cols + c + i] = 1;
      this.add.tileSprite(c * TILE * RS, r * TILE * RS, w * TILE * RS, h * TILE * RS, art.fill)
        .setOrigin(0).setTilePosition(c * TILE * RS, r * TILE * RS).setDepth(0);
    }

    // Flancs : chaque paroi verticale à l'air libre reçoit un contour sombre et une ombre douce,
    // comme le bord du bloc de terre de la planche TL01, pour que le bloc ne finisse pas en coupe nette.
    const edgeKey = 'wall_edge_' + art.edge;
    if (!this.textures.exists(edgeKey)) {
      const e = this.textures.createCanvas(edgeKey, 28, 4)!;
      const g = e.context.createLinearGradient(0, 0, 28, 0);
      g.addColorStop(0, `rgba(${art.edge},0.95)`);
      g.addColorStop(0.14, `rgba(${art.edge},0.85)`);
      g.addColorStop(0.2, `rgba(${art.edge},0.42)`);
      g.addColorStop(1, `rgba(${art.edge},0)`);
      e.context.fillStyle = g;
      e.context.fillRect(0, 0, 28, 4);
      e.refresh();
    }
    // Dessous : un bloc suspendu ne finit pas en coupe nette, il repose sur sa finition (poutre, roche).
    if (art.under) {
      const [key, uh, inside] = art.under;
      for (let r = 0; r < rows - 1; r++) {
        let c = 0;
        while (c < cols) {
          if (!(isGround(c, r) && this.world.code(c, r + 1) === EMPTY)) { c++; continue; }
          const c0 = c;
          while (c < cols && isGround(c, r) && this.world.code(c, r + 1) === EMPTY) c++;
          const x0 = c0 * TILE * RS;
          this.add.tileSprite(x0, (r + 1) * TILE * RS - inside, c * TILE * RS - x0, uh, key).setOrigin(0).setTilePosition(x0, 0).setDepth(0.7);
        }
      }
    }
    const open = (c: number, r: number) => c >= 0 && c < cols && (this.world.code(c, r) === EMPTY || this.world.code(c, r) === DOOR);
    for (const side of [-1, 1]) for (let c = 0; c < cols; c++) {
      let r = 0;
      while (r < rows) {
        if (!(isGround(c, r) && open(c + side, r))) { r++; continue; }
        const r0 = r;
        while (r < rows && isGround(c, r) && open(c + side, r)) r++;
        const x = (side < 0 ? c : c + 1) * TILE * RS;
        this.add.image(x, r0 * TILE * RS, edgeKey).setOrigin(side < 0 ? 0 : 1, 0).setFlipX(side > 0)
          .setDisplaySize(28, (r - r0) * TILE * RS).setDepth(0.6);
      }
    }

    // Herbe : une bande par surface continue, avec une extrémité feuillue à chaque bord libre.
    // Une porte ne compte pas comme un mur : l'herbe continue sous elle.
    // Sous un bloc fissuré ou secret, l'herbe est posée mais cachée : elle apparaît quand le bloc disparaît.
    const free = (c: number, r: number) => r >= 0 && (this.world.code(c, r) === EMPTY || this.world.code(c, r) === DOOR);
    const covered = (c: number, r: number) => r >= 0 && (this.world.code(c, r) === BREAKABLE || this.world.code(c, r) === SECRET);
    const GRASS_LIFT = art.lift; // la bande dépasse un peu au-dessus de la ligne de marche
    for (let r = 0; r < rows; r++) {
      let c = 0;
      while (c < cols) {
        if (!(isGround(c, r) && free(c, r - 1))) { c++; continue; }
        const c0 = c;
        while (c < cols && isGround(c, r) && free(c, r - 1)) c++;
        const x0 = c0 * TILE * RS, x1 = c * TILE * RS, y = (r * TILE - GRASS_LIFT) * RS;
        this.add.tileSprite(x0, y, x1 - x0, art.topH, art.top).setOrigin(0).setTilePosition(x0, 0).setDepth(1);
        if (art.capL && !this.world.solid(c0 - 1, r)) {
          this.add.image(x0 + art.capL[1], y + (art.capL[2] ?? 0), art.capL[0]).setOrigin(0).setDepth(2);
          if (art.capStand) this.world.platforms.push({ x: c0 * TILE - art.capStand, y: r * TILE, w: art.capStand, style: 'none' });
        }
        if (art.capR && !this.world.solid(c, r)) {
          this.add.image(x1 + art.capR[1], y + (art.capR[2] ?? 0), art.capR[0]).setOrigin(0).setDepth(2);
          if (art.capStand) this.world.platforms.push({ x: c * TILE, y: r * TILE, w: art.capStand, style: 'none' });
        }
      }
      for (let k = 0; k < cols; k++) {
        if (!(isGround(k, r) && covered(k, r - 1))) continue;
        const x0 = k * TILE * RS;
        const grass = this.add.tileSprite(x0, (r * TILE - GRASS_LIFT) * RS, TILE * RS, art.topH, art.top).setOrigin(0).setTilePosition(x0, 0).setDepth(1).setVisible(false);
        this.grassUnder.set((r - 1) * cols + k, grass);
      }
    }

    // Plateformes fines traversables.
    for (const p of this.level.platforms) {
      if (p.style === 'none') continue;
      const x = p.x * RS, y = (p.y - 5) * RS, w = p.w * RS;
      this.add.tileSprite(x, y, w, 54, art.plank.mid).setOrigin(0).setDepth(3);
      const { l, r: right } = art.plank;
      if (l) this.add.image(x + l[1], y + l[2], l[0]).setOrigin(0).setDepth(4);
      if (right) this.add.image(x + w + right[1], y + right[2], right[0]).setOrigin(0).setDepth(4);
    }

    // Blocs fissurés (cassables en roulade) et blocs du passage secret (lanterne).
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const code = this.world.code(c, r);
      if (code !== BREAKABLE && code !== SECRET) continue;
      // Passage secret : un bloc de terre aux racines dorées, que la lanterne effrite.
      const sprite = code === SECRET
        ? this.add.image((c + 0.5) * TILE * RS, (r + 0.5) * TILE * RS - 4, 'secret', 1).setScale((TILE * RS) / 192).setDepth(Z.block)
        : this.add.image((c + 0.5) * TILE * RS, (r + 0.5) * TILE * RS, art.breakable.sheet, art.breakable.frame).setScale((TILE * RS) / art.breakable.size).setDepth(Z.block);
      this.blocks.push({ col: c, row: r, sprite });
    }
  }

  private buildEntities() {
    for (const def of this.level.entities) {
      const x = def.x * RS, y = def.y * RS;
      switch (def.type) {
        case 'firefly':
        case 'gold': {
          const gold = def.type === 'gold';
          const sprite = this.add.sprite(x, y, 'firefly').setScale(gold ? 0.62 : 0.5).setDepth(7);
          sprite.play({ key: gold ? 'gold_fly' : 'firefly_fly', startFrame: Math.floor(Math.random() * 6) });
          this.fireflies.push({ def, sprite, taken: false, value: gold ? 5 : 1, baseY: def.y, phase: Math.random() * 6.28 });
          break;
        }
        case 'fragment': {
          const sprite = this.add.sprite(x, y, 'fragment').setScale(0.7).setDepth(5);
          sprite.play('fragment_spin');
          this.fragments.push({ def, sprite, taken: false, value: 1, baseY: def.y, phase: Math.random() * 6.28 });
          break;
        }
        case 'checkpoint': {
          const sprite = this.add.sprite(x, y, 'checkpoint', 0).setOrigin(0.42, 252 / 256).setScale(0.86).setDepth(5);
          this.checkpoints.push({ def, sprite, lit: false });
          break;
        }
        case 'flower': {
          const sprite = this.add.sprite(x, y, 'flower', 0).setOrigin(0.5, 186 / 192).setScale(0.72).setDepth(5);
          this.flowers.push({ def, sprite, cooldown: 0 });
          break;
        }
        case 'roncebulle': {
          const sprite = this.add.sprite(x, y, 'roncebulle_roll', 0).setOrigin(0.5, 188 / 192).setDepth(Z.enemy);
          sprite.play('roncebulle_roll');
          this.enemies.push({ kind: 'roncebulle', def, sprite, x: def.x, prevX: def.x, dir: -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'exit': {
          // Sur l'image, la lueur s'arrête 5 u au-dessus du pied des piliers : le portail est enfoncé de 6 u et passe derrière
          // l'herbe (profondeur 1), qui recouvre ses pieds. Sinon le fond se voit dans une bande, entre la lueur et l'herbe.
          const portal = this.art.portal;
          if (portal) {
            // Grottes et village : le cadre validé, et une lueur en attendant l'animation d'ouverture de ces portails.
            const glow = this.add.image(x, y - 62 * RS, 'glow').setScale(0.72, 0.98).setTint(portal.glow)
              .setBlendMode(Phaser.BlendModes.ADD).setAlpha(0).setDepth(0.85);
            const sprite = this.add.sprite(x, y + 6 * RS, portal.frame).setOrigin(0.5, 1).setScale(0.78).setDepth(0.9);
            this.exit = { def, sprite, open: false, glow };
            break;
          }
          const sprite = this.add.sprite(x, y + 6 * RS, 'portal_loop', 0).setOrigin(0.5, 314 / 320).setScale(0.86).setDepth(0.9);
          this.exit = { def, sprite, open: false };
          break;
        }
        case 'branchotin': {
          const sprite = this.add.sprite(x, y, 'branchotin', 4).setOrigin(0.5, 156 / 160).setScale(0.56).setDepth(Z.enemy);
          sprite.play('branchotin_walk');
          this.enemies.push({ kind: 'branchotin', def, sprite, x: def.x, prevX: def.x, dir: -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'eclatillon': {
          const sprite = this.add.sprite(x, y, 'eclat_idle', 0).setOrigin(0.5, 170 / 176).setScale(ECLAT_SCALE).setDepth(Z.enemy);
          sprite.play({ key: 'eclat_idle', startFrame: Math.floor(Math.random() * 4) });
          this.enemies.push({ kind: 'eclatillon', def, sprite, x: def.x, prevX: def.x, dir: -1, mode: 'move', timer: 0, warned: false, cool: 0, hop: 0, prevHop: 0 });
          break;
        }
        case 'spikes': {
          // Pointes framboise : au sol (pied en y) ou au plafond (`down`, haut en y). Dessin seul, la boîte est à part.
          const down = !!def.down;
          this.add.image(x, y + (down ? -6 : 6), down ? 'cv_spike_down' : 'cv_spike_up', def.frame ?? 0)
            .setOrigin(0.5, down ? 4 / 184 : 180 / 184).setScale(0.5 * (def.scale ?? 1)).setFlipX(!!def.flip).setDepth(Z.object);
          this.spikes.push({ def, x: def.x - SPIKE_W / 2, y: down ? def.y + 14 : def.y - SPIKE_H });
          break;
        }
        case 'chest': {
          const sprite = this.add.sprite(x, y + 4, 'chest', 0).setOrigin(0.5, 196 / 200).setScale(0.5).setDepth(Z.object);
          this.chests.push({ def, sprite, state: 'closed', timer: 0 });
          if (def.reward !== 'fragment') this.bonusTotal += 10;
          break;
        }
        case 'mover': {
          const k = MOVER_KINDS[def.kind ?? 1];
          const sprite = this.add.image(x, y, k.sheet, k.frame).setOrigin(0.5, k.oy).setScale(k.scale).setDepth(Z.plank);
          const plat: Platform = { x: def.x - k.w / 2, y: def.y, w: k.w, style: 'none' };
          this.world.platforms.push(plat);
          // Plateforme suspendue : ses cordes montent jusqu'en haut du niveau.
          const ropes = def.kind === 3
            ? [-1, 1].map(s => this.add.rectangle(x + s * 101 * k.scale, 0, 7, 10, 0xb98a4e).setOrigin(0.5, 0).setDepth(Z.plank - 0.1))
            : [];
          this.movers.push({ def, plat, sprite, ropes, w: k.w, t: 0, x: def.x, y: def.y, prevX: def.x, prevY: def.y });
          break;
        }
        case 'fragile': {
          const sprite = this.add.sprite(x, y, 'fragile', 0).setOrigin(0.5, 22 / 219).setScale(0.8).setDepth(Z.plank);
          const plat: Platform = { x: def.x - FRAGILE_W / 2, y: def.y, w: FRAGILE_W, style: 'none' };
          this.world.platforms.push(plat);
          this.fragiles.push({ def, plat, sprite, state: 'idle', timer: 0 });
          break;
        }
        case 'lumi': {
          // Éteinte : un contour en pointillé, sans collision.
          const sprite = this.add.sprite(x, y, 'lumi_on', 0).setOrigin(0.5, 29 / 91).setScale(0.8).setDepth(Z.plank);
          const plat: Platform = { x: def.x - LUMI_W / 2, y: def.y, w: LUMI_W, style: 'none', off: true };
          this.world.platforms.push(plat);
          // Le pointillé de la planche est fin : un contour ambré le double pour qu'on devine la plateforme de loin.
          const ghost = this.add.graphics({ x, y }).setDepth(Z.plank - 0.1);
          ghost.fillStyle(0xffcf70, 1);
          const hw = (LUMI_W - 8) * RS / 2;
          for (let gx = -hw; gx < hw; gx += 22) { ghost.fillRect(gx, -3, 12, 5); ghost.fillRect(gx, 27, 12, 5); }
          ghost.fillRect(-hw - 10, 4, 5, 20).fillRect(hw + 2, 4, 5, 20);
          this.lumis.push({ def, plat, sprite, ghost, on: false, timer: 0 });
          break;
        }
        case 'lever': {
          const sprite = this.add.sprite(x, y + 4, 'lever', 0).setOrigin(0.5, 188 / 192).setScale(0.66).setDepth(Z.object);
          // Tant qu'il n'a pas servi, une lueur ambre bat derrière lui : c'est lui qu'il faut chercher devant une porte fermée.
          const halo = this.add.image(x, y - 44, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc45a).setScale(0.5).setAlpha(0.25).setDepth(Z.object - 0.1);
          this.tweens.add({ targets: halo, alpha: 0.6, scale: 0.62, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          this.levers.push({ def, sprite, halo, used: false, timer: 0 });
          break;
        }
        case 'door': {
          // Herse (O26) : derrière la terre du rempart, pour qu'elle disparaisse dans le plafond en montant ;
          // l'herbe (devant) cache le bas de ses pointes.
          const sprite = this.add.sprite(x, y + 6, 'gate', 0).setOrigin(0.5, 228 / 232).setScale(0.95).setDepth(Z.shade + 0.5);
          this.doors.push({ def, sprite, open: false });
          break;
        }
        case 'hint': {
          const [oy, sc] = FOOT.hint;
          const sprite = this.add.sprite(x, y + 4, 'hint', def.frame ?? 0).setOrigin(0.5, oy).setScale(sc).setDepth(Z.decor);
          this.hints.push({ def, sprite, timer: 0 });
          break;
        }
        case 'sign':
        case 'decor': {
          const sheet = def.type === 'sign' ? 'sign' : def.sheet ?? 'veg';
          const [oy, sc] = FOOT[sheet] ?? [1, 1];
          const img = this.add.image(x, y + 5, sheet, def.frame ?? 0).setOrigin(0.5, oy).setScale(sc * (def.scale ?? 1)).setFlipX(!!def.flip);
          if (def.layer === 'far') img.setDepth(Z.far).setTint(this.art.farTint);
          else img.setDepth(def.layer === 'front' ? Z.front : Z.decor);
          break;
        }
        case 'animal': {
          const kind = def.sheet ?? 'env_butterfly';
          const ground = kind === 'env_squirrel';
          const sprite = this.add.sprite(x, y + (ground ? 3 : 0), kind, 0)
            .setOrigin(0.5, ground ? FOOT.env_squirrel[0] : 0.5).setScale(ground ? FOOT.env_squirrel[1] : kind === 'env_bird' ? 0.5 : 0.42)
            .setFlipX(!!def.flip).setDepth(ground ? Z.decor : Z.item);
          sprite.play({ key: kind, startFrame: Math.floor(Math.random() * 3) });
          this.animals.push({ def, sprite, kind, phase: Math.random() * 6.28 });
          break;
        }
        case 'water': {
          const w = (def.w ?? TILE) * RS, h = (def.h ?? TILE) * RS;
          // L'eau passe derrière la terre et l'herbe des berges ; un fond opaque cache le décor lointain.
          const wa = this.art.water;
          this.add.rectangle(x, y + 14, w, h - 14, wa.back).setOrigin(0).setDepth(Z.water - 0.1);
          const body = this.add.tileSprite(x, y + 20, w, h - 20, wa.body).setOrigin(0).setDepth(Z.water).setAlpha(0.92);
          const top = this.add.tileSprite(x, y - 12, w, 44, wa.top).setOrigin(0).setDepth(Z.water);
          this.waters.push({ def, body, top });
          break;
        }
      }
    }
  }

  // ───────────────────────── Boucle ─────────────────────────

  update(_time: number, deltaMs: number) {
    if (input.consume('pause') && !this.finished) this.setPaused(!this.paused);
    if (this.paused) { input.clearPresses(); return; }

    this.acc += Math.min(deltaMs, 100) / 1000;
    let steps = 0;
    while (this.acc >= DT && steps < MAX_STEPS) {
      this.prev.x = this.player.x; this.prev.y = this.player.y;
      this.stepSim(DT);
      this.acc -= DT;
      steps++;
    }
    if (steps === MAX_STEPS) this.acc = 0;
    this.render(this.acc / DT, deltaMs / 1000);
  }

  /** Un pas de simulation à 60 Hz : seule source d'autorité pour les collisions, les états et les horloges. */
  stepSim(dt: number) {
    const p = this.player;
    if (!this.finished) this.elapsed += dt;
    for (const e of this.enemies) e.prevX = e.x;
    const wantInteract = (input.consume('interact') ? 1 : 0) + (input.consume('up') ? 1 : 0) > 0;

    if (this.pendingRespawn > 0) {
      this.pendingRespawn -= dt;
      if (this.pendingRespawn <= 0) this.respawn(true);
      return;
    }

    this.stepPlatforms(dt);
    p.step(dt);

    for (const ev of p.events) {
      switch (ev.type) {
        case 'jump': this.puff(p.centerX, p.bottom, 5); sfx('jump'); break;
        case 'land':
          if (ev.speed > 260) { this.puff(p.centerX, p.bottom, 8); sfx('land_heavy'); }
          else if (ev.speed > 90) sfx('land');
          break;
        case 'roll': sfx('roll'); break;
        case 'slide':
          sfx('slide');
          this.puff(p.centerX - p.facing * 10, p.bottom, 6);
          this.fx('fx_slide', p.centerX - p.facing * 26, p.bottom + 2, 0.55, { flip: p.facing < 0, originY: 1 });
          break;
        case 'pulse': this.lanternPulse(); break;
        case 'hurt': this.onHurt(); break;
        case 'fell': this.onFell(); break;
        case 'break': this.breakBlock(ev.col, ev.row); sfx('wall'); break;
      }
    }
    p.events.length = 0;
    if (p.onGround && p.state === 'normal' && Math.abs(p.vx) > 50) {
      this.stepDist += Math.abs(p.vx) * dt;
      if (this.stepDist >= 44) { this.stepDist = 0; sfx(STEPS[this.stepCount++ % 3], { rate: 0.92 + Math.random() * 0.16 }); }
    } else this.stepDist = 30;
    this.chainTimer -= dt;
    if (this.pendingRespawn > 0 || this.finished) { this.stepEnemies(dt); this.fight?.step(dt); return; }

    // Eau : y tomber renvoie à la dernière balise, comme une chute.
    for (const w of this.waters) {
      if (p.bottom > w.def.y + 16 && p.x + p.w > w.def.x && p.x < w.def.x + (w.def.w ?? 0)) {
        this.puff(p.centerX, w.def.y, 10);
        this.onFell('splash');
        return;
      }
    }
    this.stepObjects(dt, wantInteract);

    // Collectes.
    for (const f of this.fireflies) {
      if (f.taken || !overlaps(p.x - 6, p.y - 6, p.w + 12, p.h + 12, f.def.x - 12, f.def.y - 12, 24, 24)) continue;
      f.taken = true;
      // Lucioles prises à la suite : le son monte d'un cran à chaque fois.
      this.chain = this.chainTimer > 0 ? Math.min(this.chain + 1, 10) : 0;
      this.chainTimer = 0.7;
      sfx('firefly', { rate: 1 + this.chain * 0.05, vol: f.value > 1 ? 1.4 : 1 });
      this.collected += f.value;
      this.collectFx(f.sprite);
    }
    for (const f of this.fragments) {
      if (f.taken || this.insideBlock(f.def) || !overlaps(p.x, p.y, p.w, p.h, f.def.x - 14, f.def.y - 16, 28, 32)) continue;
      f.taken = true;
      const frags = [...hud.get().fragments];
      frags[f.def.index ?? 0] = true;
      hud.set({ fragments: frags });
      sfx('fragment');
      this.sparks.explode(18, f.sprite.x, f.sprite.y);
      this.collectFx(f.sprite);
    }

    // Balises : allumage au passage, point de reprise.
    for (const c of this.checkpoints) {
      if (c.lit || Math.abs(p.centerX - c.def.x) > 26 || Math.abs(p.bottom - c.def.y) > 70) continue;
      c.lit = true;
      sfx('checkpoint');
      this.respawnPoint = { x: c.def.x - 20, y: c.def.y };
      c.sprite.play('checkpoint_light').chain('checkpoint_lit');
      this.sparks.explode(14, (c.def.x + 22) * RS, (c.def.y - 80) * RS);
    }

    // Fleurs élastiques : rebond quand on retombe dessus.
    for (const f of this.flowers) {
      f.cooldown = Math.max(0, f.cooldown - dt);
      if (f.cooldown > 0 || p.vy < 0) continue;
      // Les pieds touchent la corolle : en retombant dessus ou en marchant dedans.
      if (overlaps(p.x, p.bottom - 12, p.w, 12, f.def.x - 20, f.def.y - 24, 40, 24)) {
        p.bounce(tuning.flowerBounce);
        sfx('bounce');
        f.cooldown = 0.25;
        f.sprite.play('flower_bounce');
        this.puff(f.def.x, f.def.y - 20, 6);
      }
    }

    this.stepEnemies(dt);
    this.fight?.step(dt);

    // Portail final.
    if (this.exit) {
      const dx = Math.abs(p.centerX - this.exit.def.x);
      if (!this.exit.open && dx < 260) {
        this.exit.open = true;
        const glow = this.exit.glow;
        if (glow) {
          this.tweens.add({ targets: glow, alpha: 0.85, duration: 600 });
          this.tweens.add({ targets: glow, scaleX: 0.8, scaleY: 1.04, duration: 900, delay: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        } else this.exit.sprite.play('portal_open').chain('portal_idle');
      }
      if (dx < 16 && Math.abs(p.bottom - this.exit.def.y) < 60 && p.onGround) this.win();
    }

    // Plateforme lumineuse éteinte à portée de lanterne : on le dit, le pointillé seul ne s'explique pas.
    const lcx = p.centerX, lcy = p.y + p.h / 2;
    const lumiHint = this.lumis.some(l => !l.on && Math.hypot(l.def.x - lcx, l.def.y - lcy) <= tuning.lanternRadius + 70)
      ? 'Lanterne : fais apparaître la plateforme' : null;

    // Plané : expliqué par écrit après le premier saut, jusqu'à ce que le joueur ait vraiment plané une fois.
    if (!p.onGround && p.vy < -50) this.hasJumped = true;
    if (p.gliding) { this.glideTime += dt; if (this.glideTime > 0.4) markGlideKnown(); }
    const glideHint = tuning.glideUnlocked && this.hasJumped && !this.fight && !glideKnown()
      ? (this.info.glides ? 'En l\'air, rappuie sur Saut et garde appuyé : le panda plane' : 'En l\'air, garde Saut appuyé : le panda plane') : null;
    const other = this.fight?.hint ?? lumiHint;

    hud.set({
      vigour: this.vigour, fireflies: this.collected,
      lanternReady: 1 - p.lanternCooldown / tuning.lanternCooldown,
      glides: this.info.glides ? Math.max(0, p.glideCharges) : 0,
      glidesMax: tuning.glideUnlocked ? this.info.glides ?? 0 : 0,
      prompt: this.target?.label ?? other ?? glideHint,
      promptKey: this.target ? (this.target.locked ? null : 'F') : other ? 'E' : glideHint ? 'Espace' : 'E',
    });
  }

  /** Plateformes mobiles, fragiles et lumineuses. À faire avant le pas du panda, pour qu'il soit emporté avec elles. */
  private stepPlatforms(dt: number) {
    const p = this.player;
    for (const m of this.movers) {
      m.prevX = m.x; m.prevY = m.y;
      m.t += dt;
      const k = 0.5 - 0.5 * Math.cos((m.t / (m.def.period ?? 5)) * Math.PI * 2);
      const nx = m.def.x + (m.def.dx ?? 0) * k, ny = m.def.y + (m.def.dy ?? 0) * k;
      if (p.platform === m.plat && p.onGround) p.carry(nx - m.x, ny - m.y);
      else if (ny < m.y && p.vy >= 0 && p.bottom <= m.y + 0.01 && p.bottom > ny && p.x + p.w > nx - m.w / 2 && p.x < nx + m.w / 2) {
        // La plateforme monte sous ses pieds entre deux pas : il se pose dessus.
        p.y = ny - p.h;
      }
      m.x = nx; m.y = ny;
      m.plat.x = nx - m.w / 2; m.plat.y = ny;
    }

    for (const f of this.fragiles) {
      if (f.state === 'idle') {
        if (p.platform === f.plat && p.onGround) { f.state = 'shake'; f.timer = 0.45; f.sprite.setFrame(1); sfx('crack'); }
      } else if (f.state === 'shake') {
        f.timer -= dt;
        if (f.timer <= 0) {
          f.state = 'gone'; f.timer = 3.5; f.plat.off = true;
          sfx('collapse');
          f.sprite.play('fragile_break');
          this.tweens.add({ targets: f.sprite, alpha: 0, delay: 380, duration: 400 });
          this.puff(f.def.x, f.def.y + 10, 6);
        }
      } else {
        f.timer -= dt;
        if (f.timer <= 0) this.restoreFragile(f);
      }
    }

    for (const l of this.lumis) {
      if (!l.on) continue;
      l.timer -= dt;
      if (l.timer <= 0) {
        l.on = false; l.plat.off = true;
        l.sprite.setAlpha(1).play('lumi_off');
      }
    }
  }

  private restoreFragile(f: Fragile) {
    f.state = 'idle'; f.timer = 0; f.plat.off = false;
    this.tweens.killTweensOf(f.sprite);
    f.sprite.anims.stop();
    f.sprite.setFrame(0).setAlpha(0);
    this.tweens.add({ targets: f.sprite, alpha: 1, duration: 300 });
  }

  /** Coffres, leviers, portes, pierres-indices : tout ce qui s'actionne ou réagit. */
  private stepObjects(dt: number, wantInteract: boolean) {
    const p = this.player;

    // Objet à portée de patte.
    this.target = null;
    if (p.onGround && (p.state === 'normal' || p.state === 'crouch')) {
      const near = (def: EntityDef) => Math.abs(p.centerX - def.x) < 38 && Math.abs(p.bottom - def.y) < 26;
      const chest = this.chests.find(c => c.state === 'closed' && near(c.def));
      const lever = chest ? undefined : this.levers.find(l => !l.used && near(l.def));
      if (chest) this.target = { x: chest.def.x, y: chest.def.y - 62, label: 'Ouvrir', chest };
      else if (lever) this.target = { x: lever.def.x, y: lever.def.y - 60, label: 'Actionner', lever };
      else {
        // Devant une porte fermée : dire quoi chercher, sans touche à presser.
        const shut = this.doors.find(d => !d.open && Math.abs(p.centerX - d.def.x) < 52 && Math.abs(p.bottom - d.def.y) < 26);
        if (shut) this.target = { x: shut.def.x, y: shut.def.y - 104, label: 'Herse baissée : cherche le levier', locked: true };
      }
    }
    if (wantInteract && this.target) {
      const { chest, lever } = this.target;
      if (chest && p.act('chest', 1.3, chest.def.x)) {
        chest.state = 'opening'; chest.timer = 0;
        sfx('chest');
        chest.sprite.play('chest_open');
      } else if (lever && p.act('interact', 0.5, lever.def.x)) {
        lever.used = true; lever.timer = 0;
        this.tweens.killTweensOf(lever.halo);
        this.tweens.add({ targets: lever.halo, alpha: 0, duration: 300 });
        sfx('lever');
      }
      this.target = null;
    }

    for (const c of this.chests) {
      if (c.state === 'closed' || c.state === 'empty') continue;
      c.timer += dt;
      if (c.state === 'opening' && c.timer >= 0.75) {
        c.state = 'open';
        this.fx('fx_chest', c.def.x, c.def.y - 44, 0.9);
        this.sparks.explode(16, c.def.x * RS, (c.def.y - 34) * RS);
        this.giveReward(c);
      } else if (c.state === 'open' && c.timer >= 2.4) {
        c.state = 'empty';
        c.sprite.anims.stop();
        c.sprite.setFrame(8);
      }
    }

    for (const l of this.levers) {
      if (!l.used || l.timer < 0) continue;
      l.timer += dt;
      l.sprite.setFrame(l.timer < 0.18 ? 0 : l.timer < 0.34 ? 1 : 2);
      if (l.timer >= 0.4) {
        l.timer = -1;
        const door = this.doors.find(d => d.def.id === l.def.target);
        if (door) this.openDoor(door);
      }
    }

    for (const h of this.hints) {
      if (h.timer <= 0) continue;
      h.timer -= dt;
      if (h.timer <= 0) h.sprite.setFrame(h.def.frame ?? 0);
    }
  }

  private giveReward(c: Chest) {
    const x = c.def.x * RS, y = (c.def.y - 40) * RS;
    if (c.def.reward === 'fragment') {
      const frags = [...hud.get().fragments];
      frags[c.def.index ?? 2] = true;
      hud.set({ fragments: frags });
      const s = this.add.sprite(x, y, 'fragment', 0).setScale(0.7).setDepth(Z.top);
      s.play('fragment_spin');
      this.tweens.add({ targets: s, y: y - 150, duration: 700, ease: 'Cubic.easeOut', hold: 500, onComplete: () => this.collectFx(s, true) });
      return;
    }
    this.collected += 10;
    for (let i = 0; i < 6; i++) {
      const s = this.add.sprite(x, y, 'firefly', 6).setScale(0.42).setDepth(Z.top);
      s.play('gold_fly');
      this.tweens.add({
        targets: s, x: x + (i - 2.5) * 46, y: y - 120 - (i % 2) * 44, alpha: 0, duration: 900, delay: i * 60, ease: 'Cubic.easeOut',
        onComplete: () => s.destroy(),
      });
    }
  }

  private openDoor(d: Door) {
    if (d.open) return;
    d.open = true;
    sfx('door');
    // Le médaillon s'allume, puis la herse monte dans le plafond : seules ses pointes dépassent encore.
    d.sprite.setFrame(1);
    this.sparks.explode(12, d.def.x * RS, (d.def.y - 56) * RS);
    this.tweens.add({ targets: d.sprite, y: d.sprite.y - GATE_LIFT * RS, delay: 260, duration: 700, ease: 'Cubic.easeInOut' });
    const col = Math.floor(d.def.x / TILE), row = Math.round(d.def.y / TILE);
    // Le passage se libère quand la herse est à mi-course.
    this.time.delayedCall(620, () => {
      for (let r = row - 1; r >= 0 && this.world.code(col, r) === DOOR; r--) this.world.setCode(col, r, EMPTY);
    });
  }

  private stepEnemies(dt: number) {
    const p = this.player;
    for (const e of this.enemies) {
      e.timer = Math.max(0, e.timer - dt);
      e.cool = Math.max(0, e.cool - dt);
      const dist = Math.abs(p.centerX - e.x);
      const sameFloor = Math.abs(p.bottom - e.def.y) < 80;
      const minX = e.def.minX ?? e.def.x - 96, maxX = e.def.maxX ?? e.def.x + 96;
      const patrol = (speed: number) => {
        e.x += e.dir * speed * dt;
        if (e.x < minX) { e.x = minX; e.dir = 1; }
        if (e.x > maxX) { e.x = maxX; e.dir = -1; }
      };

      if (e.kind === 'roncebulle') {
        if (e.mode === 'move') {
          // Avertissement lisible avant le premier contact possible (guide § 8.3 : ≥ 0,6 s).
          if (!e.warned && dist < 170 && sameFloor) {
            e.warned = true; e.mode = 'warn'; e.timer = 0.7; if (Math.abs(e.x - p.centerX) < 520) sfx('twigs');
            e.sprite.play('roncebulle_warn');
            e.sprite.setFlipX(p.centerX < e.x);
          } else {
            patrol(62);
            if (dist > 420) e.warned = false;
          }
        } else if (e.timer <= 0) {
          e.mode = 'move';
          e.sprite.play('roncebulle_roll');
        }
      } else if (e.kind === 'eclatillon') {
        // Éclatillon : immobile, il se ramasse en voyant le panda (ses élytres s'allument), puis bondit en arc vers lui.
        e.prevHop = e.hop;
        if (e.mode === 'move') {
          if (e.cool <= 0 && dist < 215 && sameFloor) {
            e.mode = 'warn'; e.timer = 0.65;
            e.dir = p.centerX < e.x ? -1 : 1;
            e.sprite.anims.stop();
            e.sprite.setTexture('eclat_hop', 1);
            if (dist < 520) sfx('twigs');
          }
        } else if (e.mode === 'warn') {
          if (e.timer <= 0) { e.mode = 'dash'; e.timer = ECLAT_HOP_TIME; e.sprite.setFrame(2); }
        } else if (e.mode === 'dash') {
          e.x = Phaser.Math.Clamp(e.x + e.dir * ECLAT_HOP_SPEED * dt, minX, maxX);
          const k = 1 - e.timer / ECLAT_HOP_TIME;
          e.hop = 4 * ECLAT_HOP_HEIGHT * k * (1 - k);
          if (e.timer <= 0) { e.hop = 0; e.mode = 'rest'; e.timer = 0.55; e.sprite.setFrame(3); }
        } else if (e.timer <= 0) {
          e.mode = 'move'; e.cool = 0.9; e.hop = 0;
          e.sprite.clearTint().play('eclat_idle');
        }
      } else if (e.mode === 'move') {
        // Branchotin : il trottine, se fige en voyant le panda, puis charge droit devant.
        if (e.cool <= 0 && dist < 190 && sameFloor) {
          e.mode = 'warn'; e.timer = 0.7;
          e.dir = p.centerX < e.x ? -1 : 1;
          e.sprite.play('branchotin_warn');
        } else patrol(40);
      } else if (e.mode === 'warn') {
        if (e.timer <= 0) { e.mode = 'dash'; e.timer = 1.1; e.sprite.play('branchotin_walk'); e.sprite.anims.timeScale = 2.2; }
      } else if (e.mode === 'dash') {
        e.x += e.dir * 150 * dt;
        const stopped = e.x <= minX || e.x >= maxX;
        e.x = Phaser.Math.Clamp(e.x, minX, maxX);
        if (stopped || e.timer <= 0) { e.mode = 'rest'; e.timer = 0.8; e.sprite.anims.timeScale = 1; e.sprite.anims.stop(); e.sprite.setFrame(0); }
      } else if (e.timer <= 0) {
        // Fin du repos ou de l'apaisement.
        e.mode = 'move'; e.cool = 1.2;
        e.sprite.clearTint().play('branchotin_walk');
      }

      if (this.finished || this.pendingRespawn > 0) continue;
      const half = e.kind === 'roncebulle' ? 17 : 15;
      if (e.mode !== 'shelter' && overlaps(p.x, p.y, p.w, p.h, e.x - half, e.def.y - e.hop - half * 2 - 2, half * 2, half * 2)) {
        if (p.state === 'roll' && Math.abs(p.vx) >= tuning.rollShelterSpeed) this.shelter(e);
        else p.hurt(e.x);
      }
    }
    // Pointes : un contact blesse, sans jamais tuer d'un coup (même règle que les ennemis).
    if (!this.finished && this.pendingRespawn <= 0) {
      for (const sp of this.spikes) {
        if (overlaps(p.x, p.y, p.w, p.h, sp.x, sp.y, SPIKE_W, SPIKE_H)) { p.hurt(sp.x + SPIKE_W / 2); break; }
      }
    }
  }

  /** Lanterne ou roulade : l'ennemi se calme trois secondes et ne blesse plus. */
  private shelter(e: Enemy) {
    if (e.mode === 'shelter') { e.timer = 3; return; }
    e.mode = 'shelter'; e.timer = 3;
    if (e.kind === 'roncebulle') e.sprite.play('roncebulle_shelter');
    else if (e.kind === 'eclatillon') { e.hop = 0; e.sprite.play('eclat_shelter'); }
    else {
      e.sprite.anims.timeScale = 1;
      e.sprite.anims.stop();
      e.sprite.setFrame(5).setTint(0xcfe6c8);
    }
    this.fx('fx_shelter', e.x, e.def.y - 52, 0.7);
    sfx('shelter');
  }

  private insideBlock(def: EntityDef) {
    return this.world.solid(Math.floor(def.x / TILE), Math.floor(def.y / TILE));
  }

  // ───────────────────────── Événements ─────────────────────────

  private lanternPulse() {
    const p = this.player, r = tuning.lanternRadius;
    const cx = p.centerX, cy = p.y + p.h / 2;
    // Onde visible : un anneau qui s'élargit jusqu'au rayon réel.
    sfx('lantern');
    const ring = this.add.circle(cx * RS, cy * RS, r * RS, 0xffd27a, 0).setStrokeStyle(6, 0xffd27a, 0.9).setDepth(Z.top).setScale(0.1);
    this.tweens.add({ targets: ring, scale: 1, alpha: 0, duration: 420, ease: 'Cubic.easeOut', onComplete: () => ring.destroy() });
    this.lanternGlow.setAlpha(0.9).setScale((r * RS * 2) / 256 * 0.6);
    this.tweens.add({ targets: this.lanternGlow, alpha: 0, scale: (r * RS * 2) / 256 * 1.15, duration: 520 });

    // Révèle les passages secrets à portée.
    for (const b of [...this.blocks]) {
      if (this.world.code(b.col, b.row) !== SECRET) continue;
      if (Math.hypot((b.col + 0.5) * TILE - cx, (b.row + 0.5) * TILE - cy) <= r + TILE / 2) this.revealSecret(b.col, b.row);
    }
    // Apaise les ennemis à portée : ils se mettent à l'abri.
    for (const e of this.enemies) {
      if (Math.hypot(e.x - cx, e.def.y - 20 - cy) > r) continue;
      if (e.mode !== 'shelter') this.fx('fx_calm', e.x, e.def.y - 30, 0.5);
      this.shelter(e);
    }
    // Plateformes lumineuses : elles prennent corps quelques secondes.
    for (const l of this.lumis) {
      if (Math.hypot(l.def.x - cx, l.def.y - cy) > r + 70) continue;
      if (!l.on) { l.on = true; l.plat.off = false; l.sprite.setAlpha(1).play('lumi_on'); sfx('lumi'); }
      l.timer = tuning.assisted ? 9 : 6;
    }
    // Pierres-indices : leur gravure s'allume.
    for (const h of this.hints) {
      if (Math.hypot(h.def.x - cx, h.def.y - 14 - cy) > r + 40) continue;
      h.timer = 4;
      h.sprite.setFrame((h.def.frame ?? 0) + 3);
    }
    this.fight?.onPulse(cx, cy, r);
  }

  /** Un passage secret s'ouvre en entier : les blocs voisins s'effritent avec lui. */
  private revealSecret(col: number, row: number) {
    if (this.world.code(col, row) !== SECRET) return;
    this.fx('fx_secret', (col + 0.5) * TILE, (row + 0.5) * TILE, 0.8);
    sfx('secret');
    this.breakBlock(col, row, false);
    this.revealSecret(col - 1, row); this.revealSecret(col + 1, row);
    this.revealSecret(col, row - 1); this.revealSecret(col, row + 1);
  }

  private breakBlock(col: number, row: number, boom = true) {
    this.world.setCode(col, row, 0);
    this.grassUnder.get(row * this.world.cols + col)?.setVisible(true);
    const i = this.blocks.findIndex(b => b.col === col && b.row === row);
    if (i < 0) return;
    const [b] = this.blocks.splice(i, 1);
    b.sprite.destroy();
    for (let k = 0; k < 4; k++) {
      const [debris, frames] = this.art.breakable.debris;
      const d = this.add.image(b.sprite.x, b.sprite.y, debris, frames[k % frames.length]).setScale(0.3 + Math.random() * 0.15).setDepth(Z.fx);
      this.tweens.add({
        targets: d, x: d.x + (Math.random() - 0.5) * 220, y: d.y + 160 + Math.random() * 80, angle: (Math.random() - 0.5) * 360,
        alpha: 0, duration: 650, ease: 'Quad.easeIn', onComplete: () => d.destroy(),
      });
    }
    this.puff((col + 0.5) * TILE, (row + 0.5) * TILE, 8);
    if (boom) this.fx('fx_boom', (col + 0.5) * TILE, (row + 0.5) * TILE, 0.6);
  }

  private onHurt() {
    this.vigour--;
    this.hurts++;
    sfx('hurt');
    this.cameras.main.shake(140, 0.004);
    hud.set({ vigour: Math.max(0, this.vigour) });
    if (this.vigour <= 0) this.pendingRespawn = 0.7;
  }

  private onFell(sound: 'fall' | 'splash' = 'fall') {
    sfx(sound);
    this.vigour--;
    this.hurts++;
    hud.set({ vigour: Math.max(0, this.vigour) });
    this.cameras.main.fadeOut(220, 20, 30, 24);
    this.pendingRespawn = 0.35;
  }

  /** Retour à la dernière balise. À 0 pétale, la vigueur est restaurée (guide § 4.5). */
  private respawn(fromDamage: boolean) {
    if (!fromDamage || this.vigour <= 0) this.vigour = 3;
    for (const f of this.fragiles) if (f.state !== 'idle') this.restoreFragile(f);
    this.fight?.onRespawn();
    this.player.respawnAt(this.respawnPoint.x, this.respawnPoint.y);
    this.player.glideCharges = this.info.glides ?? Infinity; // les planés sont rendus à chaque réapparition
    this.prev = { x: this.player.x, y: this.player.y };
    this.pandaSprite.play('panda_respawn');
    sfx('respawn');
    this.camX = Phaser.Math.Clamp(this.player.centerX - this.viewW / 2, 0, this.world.width - this.viewW);
    this.cameras.main.fadeIn(260, 20, 30, 24);
    hud.set({ vigour: this.vigour });
  }

  private win() {
    if (this.finished) return;
    this.finished = true;
    this.target = null;
    const p = this.player;
    p.win();
    const guardian = !!this.info.guardian;
    const fragments = hud.get().fragments;
    // Sans faute : tout trouvé et aucun dégât. Le panda danse.
    this.perfect = this.hurts === 0 && (guardian || fragments.every(Boolean));
    this.sparks.explode(30, p.centerX * RS, p.y * RS);
    this.confetti.explode(this.perfect ? 60 : 34, p.centerX * RS, (p.y - 10) * RS);
    sfx('victory');
    if (this.exit) this.fx('fx_portal', this.exit.def.x, this.exit.def.y - 66, 1.1, { depth: Z.object });
    // Gardien : la deuxième distinction récompense un combat presque sans faute.
    recordResult(this.levelId, {
      time: this.elapsed, fireflies: this.collected, hurts: this.hurts,
      fragments: guardian ? [0, 1, 2].map(() => this.hurts <= 1) : fragments,
    });
    this.time.delayedCall(guardian ? 1200 : 1900, () => hud.set({
      prompt: null,
      results: {
        levelId: this.levelId, levelName: this.level.name, guardian, next: nextLevel(this.levelId),
        time: this.elapsed, fireflies: this.collected, firefliesTotal: hud.get().firefliesTotal,
        fragments: fragments.filter(Boolean).length, hurts: this.hurts,
      },
    }));
  }

  /** Effet ponctuel : joue l'animation une fois, puis disparaît. Position en unités. */
  private fx(key: string, x: number, y: number, scale = 1, opts: { flip?: boolean; originY?: number; depth?: number } = {}) {
    const s = this.add.sprite(x * RS, y * RS, key, 0).setScale(scale).setOrigin(0.5, opts.originY ?? 0.5)
      .setFlipX(!!opts.flip).setDepth(opts.depth ?? Z.fx);
    s.play(key);
    s.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => s.destroy());
    return s;
  }

  private puff(x: number, y: number, n: number) { this.dust.explode(n, x * RS, y * RS); }

  private collectFx(sprite: Phaser.GameObjects.Sprite, destroy = false) {
    this.tweens.add({
      targets: sprite, y: sprite.y - 50, scale: sprite.scale * 1.5, alpha: 0, duration: 260, ease: 'Quad.easeOut',
      onComplete: () => { if (destroy) sprite.destroy(); else sprite.setVisible(false); },
    });
  }

  // ───────────────────────── Rendu ─────────────────────────

  private render(alpha: number, dt: number) {
    const p = this.player;
    const px = Phaser.Math.Linear(this.prev.x, p.x, alpha) + p.w / 2;
    const py = Phaser.Math.Linear(this.prev.y, p.y, alpha) + p.h;

    this.renderPanda(px, py);
    this.updateCamera(px, py, dt);

    const t = this.time.now / 1000;
    for (const f of this.fireflies) if (!f.taken) f.sprite.y = (f.baseY + Math.sin(t * 2.2 + f.phase) * 4) * RS;
    for (const f of this.fragments) {
      if (f.taken) continue;
      f.sprite.setVisible(!this.insideBlock(f.def));
      f.sprite.y = (f.baseY + Math.sin(t * 1.6 + f.phase) * 3) * RS;
    }
    for (const e of this.enemies) {
      const ex = Phaser.Math.Linear(e.prevX, e.x, alpha);
      e.sprite.setPosition(ex * RS, (e.def.y - Phaser.Math.Linear(e.prevHop, e.hop, alpha)) * RS);
      if (e.kind === 'eclatillon') {
        // Dessiné tourné vers la droite. Pendant l'avertissement, il tremble et ses élytres s'éclairent.
        e.sprite.setFlipX(e.dir < 0).setScale(ECLAT_SCALE);
        if (e.mode === 'warn') { e.sprite.x += Math.sin(t * 60) * 2; e.sprite.setTint(Math.sin(t * 24) > 0 ? 0xffffff : 0xbff6ff); }
        else if (e.mode !== 'shelter') e.sprite.clearTint();
      } else if (e.kind === 'branchotin') {
        // Tremblement pendant l'avertissement, tassé quand il est apaisé.
        e.sprite.setFlipX(e.dir < 0).setScale(0.56, e.mode === 'shelter' ? 0.48 : 0.56);
        if (e.mode === 'warn') e.sprite.x += Math.sin(t * 60) * 2;
      } else if (e.mode === 'move') e.sprite.setScale(0.5).setFlipX(e.dir < 0);
      // La planche de roulement est plus grande que celle des réactions : deux échelles pour une même boule.
      else e.sprite.setScale(0.82);
    }
    for (const m of this.movers) {
      const mx = Phaser.Math.Linear(m.prevX, m.x, alpha) * RS, my = Phaser.Math.Linear(m.prevY, m.y, alpha) * RS;
      m.sprite.setPosition(mx, my);
      const ropeTop = my - m.sprite.displayHeight * m.sprite.originY;
      m.ropes.forEach((r, i) => r.setPosition(mx + (i ? 101 : -101) * m.sprite.scaleX, 0).setSize(7, Math.max(0, ropeTop + 6)));
    }
    for (const f of this.fragiles) f.sprite.x = (f.def.x + (f.state === 'shake' ? Math.sin(t * 70) * 1.5 : 0)) * RS;
    for (const l of this.lumis) {
      if (l.on) l.sprite.setAlpha(l.timer < 1.5 ? 0.6 + 0.4 * Math.sin(t * 20) : 1);
      l.ghost.setVisible(!l.on).setAlpha(0.5 + 0.25 * Math.sin(t * 3 + l.def.x));
    }
    for (const a of this.animals) {
      if (a.kind === 'env_squirrel') { a.sprite.setFlipX(p.centerX < a.def.x); continue; }
      const wide = a.kind === 'env_bird';
      const ax = a.def.x + Math.sin(t * (wide ? 0.45 : 0.8) + a.phase) * (wide ? 120 : 30);
      const ay = a.def.y + Math.sin(t * (wide ? 1.3 : 2.1) + a.phase * 2) * (wide ? 16 : 12);
      a.sprite.setFlipX(Math.cos(t * (wide ? 0.45 : 0.8) + a.phase) < 0).setPosition(ax * RS, ay * RS);
    }
    for (const w of this.waters) { w.top.tilePositionX = t * 26; w.body.tilePositionX = t * 9; }
    if (this.mist) this.mist.tilePositionX = this.camX * RS * 0.9 + t * 16;
    this.handIcon.setVisible(!!this.target && !this.target.locked);
    if (this.target) this.handIcon.setPosition(this.target.x * RS, (this.target.y + Math.sin(t * 4) * 3) * RS);
    this.fight?.render(alpha, t);

    this.debug.clear();
    if (tuning.showHitboxes) this.drawDebug();
  }

  private renderPanda(px: number, py: number) {
    const p = this.player, s = this.pandaSprite;
    s.setFlipX(p.facing < 0);
    s.setRotation(0).setOrigin(0.5, PANDA_ORIGIN_Y).setScale(PANDA_SCALE);
    let y = py;

    const loop = (key: string, rate = 1) => {
      if (s.anims.currentAnim?.key !== key || !s.anims.isPlaying) s.play(key);
      s.anims.timeScale = rate;
    };
    const pose = (sheet: string, frame: number) => { s.anims.stop(); s.setTexture(sheet, frame); };

    switch (p.state) {
      case 'victory': loop(this.perfect ? 'panda_party' : 'panda_victory'); break;
      case 'busy':
        if (p.busyKind === 'chest') pose('panda_chest', Math.min(5, Math.floor(p.timeInState / 0.2)));
        else pose('panda_interact', Math.min(3, Math.floor(p.timeInState / 0.13)));
        break;
      case 'respawn': if (s.anims.currentAnim?.key !== 'panda_respawn') s.play('panda_respawn'); break;
      case 'hurt': pose('panda_hurt', Math.min(3, Math.floor(p.timeInState / 0.12))); break;
      case 'roll': {
        // La boule tourne dans le moteur, autour de son centre.
        pose('panda_roll', 2);
        const radius = LOW_H * 0.92;
        s.setOrigin(0.5, (236 - 80) / 256).setScale(PANDA_SCALE * 0.82).setRotation(p.rollAngle);
        y = py - radius;
        break;
      }
      case 'slide': pose('panda_slide', p.slideProgress < 0.12 ? 1 : p.slideProgress < 0.55 ? 2 : p.slideProgress < 0.85 ? 3 : 4); break;
      case 'crouch': pose('panda_crouch', p.timeInState < 0.06 ? 1 : 2); break;
      default:
        if (!p.onGround) {
          if (p.gliding) loop('panda_glide');
          else pose('panda_jump', p.vy < -280 ? 2 : p.vy < -90 ? 3 : p.vy < 90 ? 4 : p.vy < 320 ? 5 : 6);
        } else if (p.pulseTime > 0 && Math.abs(p.vx) < 30) {
          pose('panda_lantern', Math.min(5, Math.floor((0.45 - p.pulseTime) / 0.075)));
        } else if (p.landTime > 0 && Math.abs(p.vx) < 60) {
          pose('panda_land', p.landTime > 0.07 ? 1 : 2);
        } else {
          const speed = Math.abs(p.vx);
          if (speed < 8) loop('panda_idle');
          else if (speed < 150) loop('panda_walk', 0.6 + speed / 150);
          else loop('panda_run', 0.7 + 0.3 * speed / tuning.maxSpeed);
        }
    }

    s.setPosition(px * RS, y * RS);
    // Clignotement pendant l'invulnérabilité.
    s.setAlpha(p.invulnerable > 0 && p.state !== 'respawn' && Math.floor(this.time.now / 70) % 2 === 0 ? 0.45 : 1);
    this.lanternGlow.setPosition(px * RS, (py - p.h / 2) * RS);
    // Traînée de vent pendant le plané.
    this.glideFx.setVisible(p.gliding).setFlipX(p.facing < 0).setPosition((px - p.facing * 30) * RS, (py - 44) * RS);
  }

  /**
   * Taille de la vue, recalculée quand la place offerte à la scène change (écran tourné, plein écran, fenêtre).
   * - Largeur : hors de l'arène, la scène occupe toute la largeur d'un écran plus allongé que le 16:9 (les téléphones),
   *   jusqu'à 2,4:1 (MAX_ASPECT) ; l'interface React suit (classe `wide` de la scène, voir App.tsx).
   * - Rapprochement : sur un téléphone, la scène ne fait que 360 à 430 pixels de haut et le panda y serait minuscule. La
   *   caméra se rapproche donc, jusqu'à × 1,6 (MAX_ZOOM) ; grâce à la largeur gagnée, on voit presque aussi loin devant soi.
   * L'arène du gardien tient dans un écran 16:9, sur une illustration fixe : ni élargie, ni zoomée.
   */
  private applyView() {
    // Le jeu peut être détruit (rechargement, sortie) avant que l'observateur de taille ne se taise.
    if (!this.sys?.game?.canvas?.isConnected) return;
    const arena = this.level.theme === 'arena';
    const parent = this.scale.parent as HTMLElement | null;
    const pw = parent?.clientWidth ?? 0, ph = parent?.clientHeight ?? 0;
    const aspect = arena || !pw || !ph ? 16 / 9 : Phaser.Math.Clamp(pw / ph, 16 / 9, MAX_ASPECT);
    const gameW = Math.round((VIEW_H * RS * aspect) / 2) * 2, gameH = VIEW_H * RS;
    this.scale.getParentBounds();
    if (this.scale.gameSize.width !== gameW || this.scale.gameSize.height !== gameH) this.scale.setGameSize(gameW, gameH);
    else this.scale.refresh();
    this.cameras.main.setSize(gameW, gameH);
    this.screenW = gameW / RS;
    for (const l of this.parallax) l.sprite.setSize(gameW, gameH);
    this.mist?.setSize(gameW, 150);

    const forced = import.meta.env.DEV ? Number(new URLSearchParams(window.location.search).get('zoom')) : 0;
    let zoom = 1;
    if (forced > 0) zoom = forced;
    else if (!arena && pw && ph && window.matchMedia('(pointer: coarse)').matches) {
      const shown = Math.min(ph, pw / aspect); // hauteur de la scène à l'écran, en pixels CSS
      zoom = Phaser.Math.Clamp(ZOOM_REF_HEIGHT / shown, 1, MAX_ZOOM);
    }
    this.zoom = Math.round(zoom * 100) / 100;
    this.viewW = this.screenW / this.zoom;
    this.viewH = VIEW_H / this.zoom;
    this.cameras.main.setZoom(this.zoom);
  }

  /** Caméra : zone morte de 20 % de la largeur, avance de 64 u dans le sens du regard, amortissement 0,12 (guide § 10.8). */
  private updateCamera(px: number, py: number, dt: number) {
    const p = this.player;
    const k = 1 - Math.pow(1 - 0.12, dt * 60);
    this.lookAhead += (p.facing * 64 - this.lookAhead) * (1 - Math.pow(1 - 0.05, dt * 60));
    const focus = px + this.lookAhead;
    const dead = this.viewW * 0.1;
    let targetX = this.camX;
    const center = this.camX + this.viewW / 2;
    if (focus > center + dead) targetX = focus - dead - this.viewW / 2;
    else if (focus < center - dead) targetX = focus + dead - this.viewW / 2;
    this.camX += (targetX - this.camX) * k;

    // Vertical : suit le sol ; en l'air, ne bouge que si le panda sort d'une bande centrale.
    let targetY = this.camY;
    const screenY = py - this.camY;
    if (p.onGround) targetY = py - this.viewH * 0.68;
    else if (screenY < this.viewH * 0.25) targetY = py - this.viewH * 0.25;
    else if (screenY > this.viewH * 0.78) targetY = py - this.viewH * 0.78;
    this.camY += (targetY - this.camY) * k * 0.7;
    // Arène : le décor est une illustration fixe, la caméra ne monte pas.
    if (this.level.theme === 'arena') this.camY = this.world.height - this.viewH;

    this.camX = Phaser.Math.Clamp(this.camX, 0, this.world.width - this.viewW);
    this.camY = Phaser.Math.Clamp(this.camY, 0, this.world.height - this.viewH);
    // Phaser zoome autour du centre de l'écran : on décale le défilement pour que (camX, camY) reste le coin haut-gauche visible.
    this.cameras.main.setScroll(
      Math.round((this.camX - (this.screenW - this.viewW) / 2) * RS),
      Math.round((this.camY - (VIEW_H - this.viewH) / 2) * RS),
    );
    for (const l of this.parallax) l.sprite.tilePositionX = this.camX * RS * l.factor;
  }

  private drawDebug() {
    const g = this.debug, p = this.player;
    g.lineStyle(2, 0x00ff88, 1).strokeRect(p.x * RS, p.y * RS, p.w * RS, p.h * RS);
    g.lineStyle(2, 0xff4466, 1);
    for (const e of this.enemies) {
      const half = e.kind === 'roncebulle' ? 17 : 15;
      g.strokeRect((e.x - half) * RS, (e.def.y - half * 2 - 2) * RS, half * 2 * RS, half * 2 * RS);
    }
    this.fight?.debug(g);
    g.lineStyle(2, 0xffcc00, 1);
    for (const f of this.flowers) g.strokeRect((f.def.x - 20) * RS, (f.def.y - 24) * RS, 40 * RS, 24 * RS);
    g.lineStyle(2, 0x66aaff, 1);
    for (const pl of this.world.platforms) if (!pl.off) g.lineBetween(pl.x * RS, pl.y * RS, (pl.x + pl.w) * RS, pl.y * RS);
    g.lineStyle(1, 0xffffff, 0.35);
    const c0 = Math.floor(this.camX / TILE), c1 = Math.ceil((this.camX + this.viewW) / TILE);
    for (let r = 0; r < this.world.rows; r++) for (let c = c0; c <= c1; c++) {
      if (this.world.solid(c, r)) g.strokeRect(c * TILE * RS, r * TILE * RS, TILE * RS, TILE * RS);
    }
  }
}
