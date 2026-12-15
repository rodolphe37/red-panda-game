import { DOOR, EMPTY, SOLID, TILE, type EntityDef, type EntityType, type LevelData, type Lesson, type PlanStep, type Platform } from './types';

/** Petit constructeur de niveau en code, en attendant l'éditeur LDtk (guide § 10.1). */
/** Objets du décor des thèmes bonus (`bNN_item`, `config-bonus.mjs`) : planche et nombre de dessins. */
/** `alt` : un objet sur `every` est pris dans cette autre planche (décor animé : décor tournant du théâtre). */
const BONUS_ITEMS: Partial<Record<LevelData['theme'], { sheet: string; frames: number; alt?: { sheet: string; every: number } }>> = {
  library: { sheet: 'b01_item', frames: 5 }, kitchen: { sheet: 'b02_item', frames: 1 }, toys: { sheet: 'b03_item', frames: 4 },
  // Rapides : les objets de la berge, au sec (B05-18, `config-bonus.mjs`).
  train: { sheet: 'b04_item', frames: 4 }, rapids: { sheet: 'b05_item', frames: 7 }, market: { sheet: 'b06_item', frames: 5 },
  // Observatoire : la coupole, qui s'ouvre sur sa lunette (animée).
  tree: { sheet: 'b07_item', frames: 4 }, observatory: { sheet: 'b08_dome', frames: 1 },
  theatre: { sheet: 'b09_item', frames: 3, alt: { sheet: 'b09_panel', every: 3 } },
  voyage: { sheet: 'b10_item', frames: 10 },
};

export class LevelBuilder {
  grid: Uint8Array;
  readonly platforms: Platform[] = [];
  readonly entities: EntityDef[] = [];
  private counters: Record<string, number> = {};
  spawn = { x: 0, y: 0 };
  theme: LevelData['theme'] = 'forest';
  boss: LevelData['boss'];
  arena: LevelData['arena'];
  mood: LevelData['mood'];
  /** Parcours du robot de contrôle (tools/robot) : les gestes d'un joueur, d'un bout à l'autre du niveau. */
  readonly plan: PlanStep[] = [];
  readonly shades: LevelData['shades'] = [];
  readonly lessons: NonNullable<LevelData['lessons']> = [];

  readonly id: string;
  readonly name: string;
  readonly cols: number;
  readonly rows: number;

  constructor(id: string, name: string, cols: number, rows: number) {
    this.id = id; this.name = name; this.cols = cols; this.rows = rows;
    this.grid = new Uint8Array(cols * rows);
  }

  set(col: number, row: number, code: number) {
    if (col >= 0 && col < this.cols && row >= 0 && row < this.rows) this.grid[row * this.cols + col] = code;
  }

  /** Bloc plein, colonnes et lignes incluses. */
  block(c0: number, c1: number, r0: number, r1: number, code = SOLID) {
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) this.set(c, r, code);
  }

  /** Sol dont la surface est en haut de la ligne `row`, plein jusqu'en bas du niveau. */
  ground(c0: number, c1: number, row: number) { this.block(c0, c1, row, this.rows - 1); }

  clear(c0: number, c1: number, r0: number, r1: number) { this.block(c0, c1, r0, r1, EMPTY); }

  /** Plateforme traversable : colonne de départ (peut être fractionnaire), largeur en tuiles, hauteur en unités. */
  plank(col: number, widthTiles: number, y: number) {
    this.platforms.push({ x: col * TILE, y, w: widthTiles * TILE });
  }

  add(type: EntityType, x: number, y: number, extra: Partial<EntityDef> = {}) {
    const n = (this.counters[type] = (this.counters[type] ?? 0) + 1);
    const def: EntityDef = { id: `${type}-${String(n).padStart(3, '0')}`, type, x, y, ...extra };
    this.entities.push(def);
    return def;
  }

  /** Décor posé au sol : planche, image, colonne (peut être fractionnaire), hauteur du sol. `scale` multiplie la taille habituelle. */
  decor(sheet: string, frame: number, col: number, y: number, extra: Partial<EntityDef> = {}) {
    return this.add('decor', col * TILE, y, { sheet, frame, layer: 'back', ...extra });
  }

  /** Porte : deux tuiles de haut, fermée tant que son levier n'est pas actionné. */
  door(col: number, floorRow: number) {
    this.block(col, col, floorRow - 2, floorRow - 1, DOOR);
    return this.add('door', (col + 0.5) * TILE, floorRow * TILE);
  }

  /** Ombre bloquante du marais (P19) : quatre cases au-dessus du sol `floorRow`, barrées jusqu'à la lumière lunaire. */
  gloom(col: number, floorRow: number) {
    this.block(col, col, floorRow - 4, floorRow - 1, DOOR);
    return this.add('gloom', (col + 0.5) * TILE, floorRow * TILE);
  }

  /** Bassin : creusé jusqu'au bas du niveau, rempli jusqu'à 10 u sous la surface du sol. */
  water(c0: number, c1: number, row: number) {
    this.clear(c0, c1, row, this.rows - 1);
    this.add('water', c0 * TILE, row * TILE + 10, { w: (c1 - c0 + 1) * TILE, h: (this.rows - row) * TILE - 10 });
  }

  /** Fond sombre d'un tunnel ou d'une grotte, colonnes et lignes incluses. */
  shade(c0: number, c1: number, r0: number, r1: number) {
    this.shades.push({ x: c0 * TILE, y: r0 * TILE, w: (c1 - c0 + 1) * TILE, h: (r1 - r0 + 1) * TILE });
  }

  /** Hauteur du sol libre d'une colonne (première tuile pleine sous au moins trois tuiles vides), ou −1. */
  /** Vrai si le sol est plat (même ligne de dessus, trois cases libres au-dessus) de `x - half` à `x + half` (u). */
  flatAt(x: number, half: number): boolean {
    const r = this.surfaceRow(Math.floor(x / TILE));
    if (r < 0) return false;
    for (let c = Math.floor((x - half) / TILE); c <= Math.floor((x + half) / TILE); c++) if (c < 0 || c >= this.cols || this.surfaceRow(c) !== r) return false;
    return true;
  }

  /** Hauteur (u) du dessus du sol à `x` (le sol le plus haut, trois cases libres au-dessus), 10 cases si aucun. */
  surfaceY(x: number): number {
    const r = this.surfaceRow(Math.floor(x / TILE));
    return (r < 0 ? 10 : r) * TILE;
  }

  private surfaceRow(col: number): number {
    for (let r = 3; r < this.rows; r++) {
      if (this.grid[r * this.cols + col] !== SOLID) continue;
      for (let k = 1; k <= 3; k++) if (this.grid[(r - k) * this.cols + col] !== EMPTY) return -1;
      return r;
    }
    return -1;
  }

  /**
   * Habille le niveau selon son monde : arbres, buissons et champignons en forêt ; colonnes, cristaux et éboulis
   * dans les grottes ; maisons et objets d'atelier au village.
   * Tirage reproductible ; rien n'est posé près d'un objet de jeu, pour le laisser lisible.
   */
  dress(seed: number) {
    let s = seed >>> 0;
    const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
    const busy = this.entities.filter(e => !['firefly', 'gold', 'fragment', 'decor', 'animal', 'mover', 'fragile', 'lumi', 'water'].includes(e.type));
    // Bassin à marée (lagune) : rien n'est posé dans le bassin, que l'eau recouvre.
    const basins = this.entities.filter(e => e.type === 'tide');
    // Corail à rallumer (lagune) : aucun grand corail du décor derrière lui, qui se confondrait avec lui. De même derrière
    // la mouette de corail et son pilier de coquilles.
    const relays = this.entities.filter(e => e.type === 'relay' || e.type === 'gull');
    // Tunnel du train, tuyau de la cuisine : rien n'est posé au sol dans leur passage (on y passe, dans le noir ou le cuivre).
    const passages = this.entities.filter(e => e.type === 'tunnel' || e.type === 'pipe');
    const free = (x: number, margin: number) => !busy.some(e => Math.abs(e.x - x) < margin)
      && !passages.some(e => x > e.x - 60 && x < e.x + (e.w ?? 0) + 60)
      && !basins.some(e => x > e.x - 30 && x < e.x + (e.w ?? 0) + 30);
    let nextTree = 2 + rnd() * 3, nextLow = 1 + rnd() * 2, placed = 0;
    for (let c = 0; c < this.cols; c++) {
      const r = this.surfaceRow(c);
      if (r < 0) continue;
      const y = r * TILE;
      const wide = this.surfaceRow(c - 1) === r && this.surfaceRow(c + 1) === r;
      const bonus = BONUS_ITEMS[this.theme];
      if (bonus) {
        // Niveau bonus : les objets du thème (planche d'éléments Bnn-06, ou souvenirs du voyage), posés au sol un peu
        // partout, derrière le panda ; ni arbre ni buisson des mondes.
        if (bonus.frames && c >= nextLow && wide) {
          const x = (c + 0.2 + rnd() * 0.6) * TILE;
          const frame = Math.floor(rnd() * bonus.frames), sheet = bonus.alt && ++placed % bonus.alt.every === 0 ? bonus.alt.sheet : bonus.sheet;
          if (free(x, 80)) this.add('decor', x, y, { sheet, frame: sheet === bonus.sheet ? frame : 0, layer: 'back', scale: 0.9 + rnd() * 0.2, flip: rnd() < 0.5 });
          nextLow = c + 5 + rnd() * 6;
        }
        continue;
      }
      if (c >= nextTree && wide && free((c + 0.5) * TILE, 0)) {
        if (this.theme === 'caves') {
          this.decor('cv_pillar', [0, 1, 2, 2][Math.floor(rnd() * 4)], c + rnd(), y, { layer: 'far', scale: 0.8 + rnd() * 0.4, flip: rnd() < 0.5 });
          nextTree = c + 8 + rnd() * 7;
        } else if (this.theme === 'clouds') {
          // Îles-nuages : arbre de coton, saule, moulin, girouette, colonne au lierre ; ou l'architecture du ciel (arche,
          // colonne torsadée, pilier de moulin, pilier brisé, tour de guet). Jamais le rocher fleuri, qui flotte.
          if (rnd() < 0.6) this.decor('cl_big', [0, 1, 2, 3, 5, 0, 1][Math.floor(rnd() * 7)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.decor('cl_arch', [0, 1, 2, 4, 5][Math.floor(rnd() * 5)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        } else if (this.theme === 'marsh') {
          // Marais lunaire : saule argenté, cyprès, arbre mort ; ou ses ruines (arche de racines, pilier de galets, saule
          // creux, muret, stèle à la lune). Jamais le rocher de nacre ni les joncs, posés au premier plan.
          if (rnd() < 0.6) this.decor('mr_big', [0, 1, 3, 0, 1][Math.floor(rnd() * 5)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.decor('mr_arch', [0, 1, 3, 4, 5][Math.floor(rnd() * 5)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        } else if (this.theme === 'dunes') {
          // Dunes chantantes : palmier, cactus, acacia, rocher-champignon ; ou l'oasis bâtie (arche de grès, colonne,
          // porte, muret, tente, margelle). Jamais la jarre renversée ni le tas de sable, posés plus près.
          if (rnd() < 0.6) this.decor('du_big', [0, 1, 2, 3, 0, 2][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.decor('du_arch', [0, 1, 2, 3, 4, 5][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        } else if (this.theme === 'peaks') {
          // Cimes de givre : épicéa, sapin élancé, bouleau givré, rocher enneigé ; ou les cimes bâties (arche de glace,
          // pilier de roche, chalet, tour de guet, mur de briques de glace, grotte de glace). Jamais la cascade gelée ni
          // la colonne de glace, trop hautes pour le fond.
          if (rnd() < 0.6) this.decor('pk_big', [0, 1, 2, 3, 0, 1][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.decor('pk_arch', [0, 1, 2, 3, 4, 5][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        } else if (this.theme === 'lagoon') {
          if (relays.some(e => Math.abs(e.x - (c + 0.5) * TILE) < 3 * TILE)) continue;
          // Lagune des coraux : palmier, éventail de corail, corail-cerveau, grandes algues ; ou la lagune bâtie (arche de
          // corail, pilier, épave, phare, pile de coquillages, grotte). Jamais l'épave couchée ni le rocher à oursins, trop
          // larges pour le fond.
          if (rnd() < 0.6) this.decor('lg_big', [0, 1, 2, 5, 0, 1][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.decor('lg_arch', [0, 1, 2, 3, 4, 5][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        } else if (this.theme === 'forge') {
          if (relays.some(e => Math.abs(e.x - (c + 0.5) * TILE) < 3 * TILE)) continue;
          // Forges endormies : four à cheminée, roue de laiton, souche de basalte, arbre calciné ; ou les forges bâties
          // (arche et pilier de basalte, cheminée, soufflet, entrée de mine, coude de tuyau). Jamais le tas de pierres ni
          // le chaudron renversé, trop bas pour le fond. Pas de four derrière une forge à rallumer (ils se confondraient).
          if (rnd() < 0.6) this.decor('fo_big', [0, 1, 4, 5, 1, 4][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.decor('fo_arch', [0, 1, 2, 3, 4, 5][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        } else if (this.theme === 'sanctuary') {
          if (relays.some(e => Math.abs(e.x - (c + 0.5) * TILE) < 3 * TILE)) continue;
          // Sanctuaire : arbre d'or, colonne-lanterne, étagère à lanternes, rideau entre deux colonnes ; ou l'architecture
          // (arche, colonne, escalier, balustrade, niche, porte voûtée). Jamais la cloche ni la vasque, trop basses pour le
          // fond ; ni colonne-lanterne ni étagère derrière une lanterne ancestrale à rallumer (elles se confondraient).
          if (rnd() < 0.6) this.decor('sa_big', [0, 1, 2, 4, 0, 4][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.decor('sa_arch', [0, 1, 2, 3, 4, 5][Math.floor(rnd() * 6)], c + rnd(), y, { layer: 'far', scale: 0.85 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        } else if (this.theme === 'village') {
          this.decor('vg_house', Math.floor(rnd() * 5), c + rnd(), y, { layer: 'far', scale: 0.9 + rnd() * 0.25, flip: rnd() < 0.5 });
          nextTree = c + 9 + rnd() * 6;
        } else {
          const frame = [0, 1, 2, 3, 1, 4, 0, 5][Math.floor(rnd() * 8)];
          this.decor('tree', frame, c + rnd(), y, { layer: 'far', scale: 0.75 + rnd() * 0.3, flip: rnd() < 0.5 });
          nextTree = c + 7 + rnd() * 6;
        }
      }
      if (c >= nextLow) {
        const x = (c + 0.2 + rnd() * 0.6) * TILE;
        if (free(x, 62)) {
          const k = rnd();
          const front = rnd() < 0.22;
          if (this.theme === 'caves') {
            const flip = rnd() < 0.5;
            if (k < 0.5) this.add('decor', x, y, { sheet: 'cv_crystal', frame: Math.floor(rnd() * 8), layer: 'back', scale: 0.8 + rnd() * 0.4, flip });
            else if (k < 0.76) this.add('decor', x, y, { sheet: 'cv_rock', frame: 1 + Math.floor(rnd() * 6), layer: 'back', scale: 0.9 + rnd() * 0.5, flip });
            else if (k < 0.9 && wide) this.add('decor', x, y, { sheet: 'cv_geode', frame: Math.floor(rnd() * 4), layer: 'back', scale: 0.85 + rnd() * 0.3, flip });
            else if (wide) this.add('decor', x, y, { sheet: 'cv_fg', frame: Math.floor(rnd() * 3), layer: 'front', scale: 0.42 + rnd() * 0.16, flip });
          } else if (this.theme === 'clouds') {
            // Touffes de nuage, buissons fleuris, herbes folles, cairn, manche à air, nichoir, plume ; un peu d'herbe devant.
            const frame = [0, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9][Math.floor(rnd() * 12)];
            const ahead = front && (frame === 4 || frame === 5);
            if (frame < 2 || frame > 5 ? wide : true) this.add('decor', x, y, { sheet: 'cl_item', frame, layer: ahead ? 'front' : 'back', scale: (ahead ? 0.85 : 0.9) + rnd() * 0.3, flip: rnd() < 0.5 });
          } else if (this.theme === 'marsh') {
            // Joncs, touffe, fleur de lune, clochette, souche, champignon, pierre moussue, galet ; parfois le rocher de nacre
            // ou les grands joncs ; un peu de joncs devant.
            const frame = [2, 3, 3, 4, 5, 6, 7, 8, 9, 2, 3][Math.floor(rnd() * 11)];
            const ahead = front && (frame === 2 || frame === 3);
            if (k < 0.1 && wide) this.add('decor', x, y, { sheet: 'mr_big', frame: rnd() < 0.5 ? 4 : 5, layer: 'back', scale: 0.55 + rnd() * 0.2, flip: rnd() < 0.5 });
            else if (frame === 6 || frame === 8 ? wide : true) this.add('decor', x, y, { sheet: 'mr_item', frame, layer: ahead ? 'front' : 'back', scale: (ahead ? 0.85 : 0.9) + rnd() * 0.3, flip: rnd() < 0.5 });
          } else if (this.theme === 'dunes') {
            // Herbes sèches, cactus, poteries, natte roulée, panier de dattes, palme tombée, cairn ; parfois la jarre
            // renversée ou le tas de sable ; un peu d'herbes sèches devant.
            const frame = [0, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1][Math.floor(rnd() * 13)];
            const ahead = front && (frame === 0 || frame === 1);
            if (k < 0.1 && wide) this.add('decor', x, y, { sheet: 'du_big', frame: rnd() < 0.5 ? 4 : 5, layer: 'back', scale: 0.55 + rnd() * 0.2, flip: rnd() < 0.5 });
            else if (frame === 6 || frame === 7 ? wide : true) this.add('decor', x, y, { sheet: 'du_item', frame, layer: ahead ? 'front' : 'back', scale: (ahead ? 0.85 : 0.9) + rnd() * 0.3, flip: rnd() < 0.5 });
          } else if (this.theme === 'peaks') {
            // Petits sapins, rochers, herbes de glace, touffe, cairn, luge, skis, branche ; parfois la cascade gelée ou la
            // colonne de glace ; un peu d'herbes de glace devant.
            const frame = [0, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9][Math.floor(rnd() * 12)];
            const ahead = front && (frame === 4 || frame === 5);
            if (k < 0.1 && wide) this.add('decor', x, y, { sheet: 'pk_big', frame: rnd() < 0.5 ? 4 : 5, layer: 'back', scale: 0.5 + rnd() * 0.2, flip: rnd() < 0.5 });
            else if (frame === 3 || frame === 7 ? wide : true) this.add('decor', x, y, { sheet: 'pk_item', frame, layer: ahead ? 'front' : 'back', scale: (ahead ? 0.85 : 0.9) + rnd() * 0.3, flip: rnd() < 0.5 });
          } else if (this.theme === 'lagoon') {
            // Coquillages, algues, coraux, filet, ancre, tonnelet, petit crabe ; parfois le corail-cerveau ou le rocher à
            // oursins ; un peu d'algues devant.
            const frame = [0, 1, 2, 3, 4, 5, 2, 3, 4, 6, 7, 8, 9][Math.floor(rnd() * 13)];
            const ahead = front && (frame === 2 || frame === 3);
            if (k < 0.1 && wide) this.add('decor', x, y, { sheet: 'lg_big', frame: rnd() < 0.5 ? 2 : 4, layer: 'back', scale: 0.5 + rnd() * 0.2, flip: rnd() < 0.5 });
            else if (frame === 6 || frame === 7 ? wide : true) this.add('decor', x, y, { sheet: 'lg_item', frame, layer: ahead ? 'front' : 'back', scale: (ahead ? 0.85 : 0.9) + rnd() * 0.3, flip: rnd() < 0.5 });
          } else if (this.theme === 'forge') {
            // Cailloux de basalte, tenailles, marteau, seau de cendre, chaîne, lingots, petit cône fumant, roue dentée,
            // enclume ; parfois le tas de pierres ou le chaudron renversé ; un peu de cailloux devant.
            const frame = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1][Math.floor(rnd() * 12)];
            const ahead = front && (frame === 0 || frame === 1);
            if (k < 0.1 && wide) this.add('decor', x, y, { sheet: 'fo_big', frame: rnd() < 0.5 ? 2 : 3, layer: 'back', scale: 0.5 + rnd() * 0.2, flip: rnd() < 0.5 });
            else if (frame === 7 || frame === 9 ? wide : true) this.add('decor', x, y, { sheet: 'fo_item', frame, layer: ahead ? 'front' : 'back', scale: (ahead ? 0.85 : 0.9) + rnd() * 0.3, flip: rnd() < 0.5 });
          } else if (this.theme === 'sanctuary') {
            // Lanternes rondes et hautes, plante en pot, vasque fleurie, livres, tapis roulé, bougeoir, coussin, clochette,
            // coupe ; parfois la cloche ou la vasque ; un peu de plantes devant.
            const frame = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 2, 3][Math.floor(rnd() * 12)];
            const ahead = front && (frame === 2 || frame === 3);
            if (k < 0.1 && wide) this.add('decor', x, y, { sheet: 'sa_big', frame: rnd() < 0.5 ? 3 : 5, layer: 'back', scale: 0.5 + rnd() * 0.2, flip: rnd() < 0.5 });
            else if (frame === 3 || frame === 5 ? wide : true) this.add('decor', x, y, { sheet: 'sa_item', frame, layer: ahead ? 'front' : 'back', scale: (ahead ? 0.85 : 0.9) + rnd() * 0.3, flip: rnd() < 0.5 });
          } else if (this.theme === 'village') {
            // Enseigne, établi, tonneau : peu d'objets, le plancher reste dégagé.
            if (k < 0.5) this.add('decor', x, y, { sheet: 'vg_item', frame: [3, 5, 6, 6][Math.floor(rnd() * 4)], layer: 'back', scale: 0.9 + rnd() * 0.25, flip: rnd() < 0.5 });
          } else if (k < 0.22) this.add('decor', x, y, { sheet: 'mushroom', frame: Math.floor(rnd() * 5), layer: 'back', scale: 0.9 + rnd() * 0.3, flip: rnd() < 0.5 });
          else this.add('decor', x, y, {
            sheet: 'veg', frame: Math.floor(rnd() * 10), layer: front ? 'front' : 'back', scale: (front ? 0.85 : 1) + rnd() * 0.36, flip: rnd() < 0.5,
          });
        }
        nextLow = c + 1.2 + rnd() * 2.6;
      }
    }
  }

  /** Ligne de lucioles espacées d'une tuile, centrées sur les colonnes. */
  fireflies(c0: number, c1: number, y: number, type: 'firefly' | 'gold' = 'firefly') {
    for (let c = c0; c <= c1; c++) this.add(type, (c + 0.5) * TILE, y);
  }

  /** Arc de lucioles au-dessus d'un saut. */
  arc(c0: number, c1: number, yBase: number, height: number) {
    const n = c1 - c0;
    for (let i = 0; i <= n; i++) {
      const t = n ? i / n : 0.5;
      this.add('firefly', (c0 + i + 0.5) * TILE, yBase - height * 4 * t * (1 - t));
    }
  }

  /** Entraînement : consigne écrite tant que le panda est entre les colonnes `c0` et `c1` (incluses). */
  lesson(c0: number, c1: number, text: string, opts: Pick<Lesson, 'key' | 'at'> = {}) {
    this.lessons.push({ x0: c0 * TILE, x1: (c1 + 1) * TILE, text, ...opts });
  }

  build(): LevelData {
    return {
      id: this.id, name: this.name, cols: this.cols, rows: this.rows, grid: this.grid,
      platforms: this.platforms, entities: this.entities, spawn: this.spawn, theme: this.theme, shades: this.shades, boss: this.boss, arena: this.arena,
      ...(this.lessons.length ? { lessons: this.lessons } : {}),
      ...(this.mood ? { mood: this.mood } : {}),
      ...(this.plan.length ? { plan: this.plan } : {}),
    };
  }
}
