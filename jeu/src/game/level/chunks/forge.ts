// Tronçons des forges endormies (monde 9), pour les niveaux des chapitres 1 et 2 (W09-01 à W09-09, W09-11 à W09-19).
// Le monde est fait de colonnes de basalte posées sur la roche de cendre veinée de braise, entre des coulées de lave : y
// tomber, c'est revenir à la balise. Tous les tronçons entrent et sortent sur le basalte de la ligne 10 : ils se
// raccordent sans tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du monde : l'escargot de lave (EN33, il marche ; sauté dessus, il rentre dans sa coquille qui fait rebondir :
// comme le bernard-l'ermite), la boule de suie (EN34, elle traverse son couloir à hauteur de tête : comme la mite
// lunaire), le marteau-pilon (EN35, il frappe le sol sur place : comme l'anémone claqueuse), la fourmi de cuivre (EN36,
// elle patrouille : comme le scarabée) ; les dalles qui font la navette, les geysers (W09-02 : leur jet de vapeur porte le
// panda), les roches tièdes (W09-03 : elles rougeoient sous le poids, fondent, puis durcissent de nouveau), à partir de
// W09-04 le cœur de braise de la lanterne (FX34 : il rallume les forges et réveille les geysers endormis), les coulées
// annoncées (P30), les pistons (P32) et les grilles de vapeur (P31), les forges à rallumer (O30), les vannes de laiton,
// les tapis de laiton qui emportent le panda et les dalles de braise (plateformes lumineuses). Au chapitre 2, au
// crépuscule : le chaudron sautillant (EN57, il bondit vers le panda : comme l'éclatillon) et l'étincelle errante (EN58,
// elle vole d'un bout à l'autre de son couloir : comme l'oiseau de papier).
import { SECRET, BREAKABLE, TILE, type EntityDef } from '../types';
import { framed, type Chunk, type Floor, type Section } from './kit';

const FORGE = [9];

/** Basalte des colonnes c0 à c1 : roche pleine jusqu'en bas du niveau, surface en haut de la ligne `row`. */
const rock = (s: Section, c0: number, c1: number, row = 10) => s.ground(c0, c1, row);
const rocks: Floor = (s, c0, c1, row = 10) => rock(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, rocks, true);
/** Avant-plan des forges, en bas de l'écran : tas de pierres (2), colonne de basalte (3), roue dentée (4) de W09-14. */
const fore = (s: Section, col: number, frame: 2 | 3 | 4, scale = 0.8) =>
  s.add('decor', col, s.top(13) + 20, { sheet: 'fo_fg', frame, layer: 'front', scale });
/** Dalle qui fait la navette : `kind` 0 dalle de basalte, 1 bloc hexagonal, 2 grande dalle de forge ; elle part de `col` (son milieu). */
const slab = (s: Section, col: number, kind: 0 | 1 | 2, dx: number, period: number, dy = 0, phase = 0): EntityDef =>
  s.add('mover', col, s.G, { kind, dx, dy, period, ...(phase ? { phase } : {}) });
/** Roche tiède posée sur la lave, des colonnes `col` à `col` + 1 : elle rougeoie sous le poids, fond, puis durcit. */
const warm = (s: Section, col: number) => s.add('fragile', col + 1, s.G, { kind: 1 });
/** Geyser toujours en éruption (W09-02) à la colonne `col` : son jet de vapeur porte jusqu'à `top`. */
const geyser = (s: Section, col: number, top: number, y = s.G) => s.add('wind', col, y, { w: 96, h: y - top });
/** Geyser endormi (à partir de W09-04) : le cœur de braise le réveille un moment. */
const sleeper = (s: Section, col: number, top: number) => s.add('socle', col, s.G, { w: 96, h: s.G - top });
/** Piston de forge (P32) sous un plafond de quatre lignes ; course jusqu'au sol, comme le cristal-pilon. */
const piston = (s: Section, col: number, period: number, phase = 0) =>
  s.add('crusher', col, s.top(4), { kind: 1, h: s.G - s.top(4) - 126, period, phase });
/** Coulée annoncée (P30) : un bec sous un plafond de quatre lignes ; la lave descend jusqu'au sol, puis se retire. */
const spout = (s: Section, col: number, period: number, phase = 0) =>
  s.add('crusher', col, s.top(4), { kind: 2, h: s.G - s.top(4) - 126, period, phase });
/** Grille de vapeur (P31) posée dans le sol : un jet de `h` u jaillit, reste, retombe. */
const vent = (s: Section, col: number, period: number, phase = 0, h = 150) => s.add('crusher', col, s.G, { kind: 3, h, period, phase });
/** Tapis de laiton des colonnes c0 à c1, au-dessus de la lave ; il emporte le panda vers la droite (vers la gauche avec `back`). */
const belt = (s: Section, c0: number, c1: number, back = false) => {
  s.water(c0, c1);
  return s.add('belt', c0, s.G, { w: (c1 - c0 + 1) * TILE, ...(back ? { flip: true } : {}) });
};
/** Marteau-pilon : posé à la colonne `col`, il frappe sur place. */
const hammer = (s: Section, col: number, y = s.G) => s.foe('hammer', col, col, col, y);

/** Entrée : rien à craindre, quelques lucioles, des pierres devant. */
export const entree: Chunk = {
  id: 'forge-entree',
  fiche: { worlds: FORGE, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    rock(s, 0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
    fore(s, 7, 2);
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'forge-balise',
  fiche: { worlds: FORGE, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    rock(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'forge-sortie',
  fiche: { worlds: FORGE, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    rock(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    fore(s, 3, 3, 0.7);
    s.go(7.2);
  },
};

/** Coulées de lave à sauter. `frag` : un fragment au-dessus du basalte du milieu. */
export const coulees: Chunk = frame({
  id: 'coulees',
  fiche: { worlds: FORGE, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une colonne haute d'une ligne entre deux coulées. Variante 2 : trois coulées et deux plots d'une tuile,
  // puis une marche et un rocher ; dans son flanc droit, un bloc de basalte fendu (bloc cassable des forges) ferme une
  // niche de lucioles dorées, qu'une roulade lancée depuis le bout du basalte ouvre (en revenant sur ses pas).
  variants: 3,
  width: o => (o.v === 2 ? 24 : 15),
  build(s, o) {
    if (o.v === 2) {
      rock(s, 0, 3);
      s.water(4, 5);
      rock(s, 6, 6);
      s.water(7, 8);
      rock(s, 9, 9);
      s.water(10, 11);
      rock(s, 12, 23);
      s.block(13, 13, 9, 9);
      s.block(14, 17, 8, 9);
      s.clear(15, 16, 9, 9);
      s.set(17, 9, BREAKABLE);
      s.shade(15, 16, 9, 9);
      s.fireflies(15, 16, s.top(9) + 20, 'gold');
      s.arc(3, 6, s.G - 60, 40);
      s.arc(9, 12, s.G - 60, 40);
      if (o.frag) s.fragment(6.5, s.G - 100);
      s.jump(3.5, 6.5);
      if (o.frag) s.opt(() => s.jump(6.5, 6.5));
      s.jump(6.6, 9.5);
      s.jump(9.6, 12.6);
      s.jump(12.4, 13.5);
      s.jump(13.6, 15.5);
      s.go(23.5);
      return;
    }
    const mid = o.v === 1 ? 9 : 10;
    rock(s, 0, 3);
    s.water(4, 5);
    rock(s, 6, 8, mid);
    s.water(9, 10);
    rock(s, 11, 14);
    s.arc(3, 6, s.top(mid) - 60, 40);
    s.arc(8, 11, s.top(mid) - 60, 40);
    if (o.frag) s.fragment(7, s.top(mid) - 100);
    s.jump(3.5, 6.6);
    if (o.frag) { s.go(7); s.opt(() => s.jump(7, 7)); }
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
});

/** Dalles qui font la navette sur une large coulée ; on y monte en marchant. */
export const dalles: Chunk = frame({
  id: 'dalles',
  fiche: { worlds: FORGE, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une coulée plus large, un plus long voyage. Variante 2 : deux blocs hexagonaux l'un après l'autre, un plot
  // de basalte entre eux.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      rock(s, 0, 1);
      s.water(2, 7);
      // Au bout de sa course, chaque dalle (64 u, lue par son milieu) s'arrête à 22 u du plot : un pas les franchit.
      slab(s, 2.75, 1, 198, 4.6);
      rock(s, 8, 9);
      s.water(10, 16);
      slab(s, 10.75, 1, 246, 5.2, 0, 0.5);
      rock(s, 17, 19);
      s.arc(3, 6, s.G - 50, 30);
      s.arc(11, 15, s.G - 50, 30);
      if (o.frag) s.fragment(13, s.G - 120);
      s.go(19.5);
      return;
    }
    const wide = o.v === 1, end = wide ? 13 : 9;
    rock(s, 0, 1);
    s.water(2, end);
    // La grande dalle (116 u) touche la rive de départ au bout de sa course et celle d'arrivée à l'autre bout.
    slab(s, 3.2, 2, wide ? 451 : 259, wide ? 8 : 6);
    rock(s, end + 1, end + 4);
    s.arc(4, end - 1, s.G - 50, 30);
    if (o.frag) s.fragment((end + 4) / 2, s.G - 130);
    s.go(end + 4.5);
  },
});

/**
 * Escargots de lave (EN33) : un ou deux qui marchent sur le basalte, d'un bout à l'autre. On les saute, ou l'on retombe
 * dessus : il rentre dans sa coquille, qui fait rebondir très haut.
 */
export const escargots: Chunk = frame({
  id: 'escargots',
  fiche: { worlds: FORGE, mechanics: ['escargot de lave'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : il marche sur une colonne entre deux coulées.
  variants: 2,
  width: o => (o.v === 1 ? 21 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 3);
      s.water(4, 5);
      rock(s, 6, 14);
      s.water(15, 16);
      rock(s, 17, 20);
      s.foe('lavasnail', 11, 8.5, 13.5);
      s.arc(3, 6, s.G - 60, 40);
      s.arc(14, 17, s.G - 60, 40);
      s.jump(3.5, 6.6);
      s.jump(14.4, 17.6);
      s.go(20.5);
      return;
    }
    const n = o.n ?? 1;
    rock(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 3 + 9 * i;
      s.foe('lavasnail', c + 5.5, c + 1, c + 7.5);
      s.fireflies(c + 1, c + 6, s.G - 30);
    }
    fore(s, 2, 2, 0.7);
    s.go(3.5 + 9 * n);
  },
});

/** Boules de suie (EN34) : chacune traverse son couloir d'un trait, à hauteur de tête ; on s'accroupit, ou on la calme. */
export const suies: Chunk = frame({
  id: 'suies',
  fiche: { worlds: FORGE, mechanics: ['boule de suie', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 9 * n;
    rock(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('soot', c + 4, c + 1.5, c + 7);
      s.fireflies(c + 2, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/**
 * Marteaux-pilons (EN35) : un ou deux, posés sur le basalte. Ils se lèvent quand le panda approche, frappent le sol d'un
 * coup, et restent écrasés un moment : on les laisse frapper dans le vide, puis on les saute.
 */
export const marteaux: Chunk = frame({
  id: 'marteaux',
  fiche: { worlds: FORGE, mechanics: ['marteau-pilon'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : le marteau est en haut d'une marche d'une ligne ; des lucioles dorées derrière lui.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 5 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 7);
      rock(s, 8, 17, 9);
      hammer(s, 12, s.top(9));
      s.fireflies(14, 16, s.top(9) - 30, 'gold');
      s.jump(6.2, 8.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1, w = 5 + 8 * n;
    rock(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 3 + 8 * i;
      hammer(s, c + 4.5);
      s.fireflies(c + 6, c + 7, s.G - 30);
    }
    fore(s, 1.5, 2, 0.7);
    s.go(w - 0.5);
  },
});

/** Fourmis de cuivre (EN36) : une ou deux qui patrouillent sur le basalte, d'un bout à l'autre. */
export const fourmis: Chunk = frame({
  id: 'fourmis',
  fiche: { worlds: FORGE, mechanics: ['fourmi de cuivre'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : une coulée à sauter au milieu, une fourmi de chaque côté.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 9);
      s.water(10, 11);
      rock(s, 12, 21);
      s.foe('ant', 6, 3, 8.5);
      // Celle d'après patrouille à trois cases de la coulée : on se reçoit du saut sans l'avoir sous les pattes.
      s.foe('ant', 17, 15, 20.5);
      s.arc(9, 12, s.G - 60, 40);
      s.jump(9.4, 12.6);
      s.go(21.5);
      return;
    }
    const n = o.n ?? 1;
    rock(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('ant', c + 5, c + 2, c + 7.5);
      s.arc(c + 3, c + 6, s.G - 60, 30);
    }
    s.go(3.5 + 9 * n);
  },
});

/**
 * Geysers (W09-02) : un geyser toujours en éruption, dont le jet de vapeur porte le panda jusqu'à une corniche haute,
 * d'où l'on redescend sur le basalte. `frag` : un fragment au-dessus de la corniche, à prendre d'un saut.
 */
export const geysers: Chunk = frame({
  id: 'geysers',
  fiche: { worlds: FORGE, mechanics: ['geyser'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une corniche plus haute d'une ligne et plus longue, des lucioles dorées dessus.
  variants: 2,
  width: o => (o.v === 1 ? 20 : 17),
  build(s, o) {
    const hi = o.v === 1, row = hi ? 5 : 6, c1 = hi ? 13 : 11, w = hi ? 20 : 17;
    rock(s, 0, w - 1);
    s.block(7, c1, row, 9);
    geyser(s, 5, s.top(row) - 90);
    for (let y = s.top(row) - 30; y < s.G - 40; y += 60) s.add('firefly', 5, y);
    if (hi) s.fireflies(9, c1 - 1, s.top(row) - 30, 'gold');
    if (o.frag) s.fragment(c1 - 1.5, s.top(row) - 90);
    s.rise(3, 5, s.top(row) - 12, 8.2);
    if (o.frag) s.opt(() => { s.go(c1 - 1.5); s.jump(c1 - 1.5, c1 - 1.5); });
    s.go(c1 - 0.5);
    s.jump(c1 + 0.3, c1 + 2.6);
    s.go(w - 0.5);
  },
});

/**
 * Roches tièdes (W09-03) : posées bord à bord sur une coulée, chacune rougeoie sous le poids, puis fond dans la lave avant
 * de durcir de nouveau. On les traverse sans s'arrêter.
 */
export const roches: Chunk = frame({
  id: 'roches',
  fiche: { worlds: FORGE, mechanics: ['roche tiède'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : quatre roches. Variante 2 : deux roches, une colonne, deux roches.
  variants: 3,
  width: o => (o.v === 1 ? 16 : o.v === 2 ? 17 : 14),
  build(s, o) {
    if (o.v === 2) {
      rock(s, 0, 3);
      s.water(4, 7);
      for (let i = 0; i < 2; i++) warm(s, 4 + 2 * i);
      rock(s, 8, 8);
      s.water(9, 12);
      for (let i = 0; i < 2; i++) warm(s, 9 + 2 * i);
      rock(s, 13, 16);
      s.fireflies(4, 7, s.G - 34);
      s.fireflies(9, 12, s.G - 34);
      s.go(16.5);
      return;
    }
    const n = o.v === 1 ? 4 : 3, end = 4 + 2 * n;
    rock(s, 0, 3);
    s.water(4, end - 1);
    for (let i = 0; i < n; i++) warm(s, 4 + 2 * i);
    rock(s, end, end + 3);
    s.fireflies(4, end - 1, s.G - 34);
    s.go(end + 3.5);
  },
});

/**
 * Cœur de braise (à partir de W09-04) : un geyser endormi au bord d'une coulée ; le cœur de braise de la lanterne le
 * réveille, son jet porte le panda sans qu'il plane jusqu'à une colonne très haute, d'où l'on redescend en planant.
 * `frag` : un fragment là-haut.
 */
export const braise: Chunk = frame({
  id: 'braise',
  fiche: { worlds: FORGE, mechanics: ['cœur de braise', 'lanterne', 'geyser', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une colonne haute plus basse d'une ligne, mais un plané plus long jusqu'à une rive plus lointaine.
  variants: 2,
  width: o => (o.v === 1 ? 25 : 22),
  build(s, o) {
    const row = o.v === 1 ? 5 : 4, end = o.v === 1 ? 24 : 21;
    rock(s, 0, 5);
    // Le haut du jet arrive au ras du bord de la colonne haute : on en sort droit dessus.
    sleeper(s, 4.5, s.top(row) - 90);
    for (let y = s.top(row) + 10; y < s.G - 60; y += 60) s.add('firefly', 4.5, y);
    rock(s, 6, 12, row);
    s.water(13, end - 5);
    s.fireflies(8, 9, s.top(row) - 30, 'gold');
    rock(s, end - 4, end);
    s.arc(13, end - 5, s.top(row) + 60, 40);
    if (o.frag) s.fragment(10.5, s.top(row) - 90);
    s.pulse(4.5);
    s.rise(2.5, 4.5, s.top(row) - 12, 7.6);
    if (o.frag) s.opt(() => { s.go(10.5); s.jump(10.5, 10.5); });
    s.jump(12.4, end - 2.5, { glide: true });
    s.go(end + 0.5);
  },
});

/**
 * Pistons de forge (P32) : deux ou trois, en décalé, sous un plafond de basalte. Le piston tremble puis frappe ; on passe
 * dessous pendant qu'il remonte. `frag` : un fragment sous le deuxième, à prendre d'un saut pendant qu'il est en haut.
 */
export const pistons: Chunk = frame({
  id: 'pistons',
  fiche: { worlds: FORGE, mechanics: ['piston'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: o => 7 + 6 * (o.n ?? 2),
  build(s, o) {
    const n = o.n ?? 2, w = 7 + 6 * n;
    rock(s, 0, w - 1);
    s.ceiling(2, w - 3);
    for (let i = 0; i < n; i++) piston(s, 4.5 + 6 * i, o.hard ? 2.9 : 3.3, (i * 0.37) % 1);
    if (o.frag) {
      s.fragment(10.5, s.G - 92);
      s.opt(() => s.jump(10.5 - 79 / 48, 10.5 + 79 / 48, { for: 'crusher' }));
    }
    s.go(w - 0.5);
  },
});

/**
 * Coulées annoncées (P30) : deux ou trois becs sous un plafond de basalte. Le filet de lave s'allonge (l'annonce), la
 * coulée descend jusqu'au sol, y reste, puis se retire en se figeant ; on passe quand elle s'est retirée.
 */
export const becs: Chunk = frame({
  id: 'becs',
  fiche: { worlds: FORGE, mechanics: ['coulée annoncée'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : une coulée à sauter entre le premier et le deuxième bec.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 7 + 6 * (o.n ?? 2)),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 9);
      s.water(10, 11);
      rock(s, 12, 21);
      s.ceiling(2, 7);
      s.ceiling(14, 19);
      spout(s, 4.5, 3.4);
      spout(s, 16.5, 3.4, 0.45);
      s.arc(9, 12, s.G - 60, 40);
      s.fireflies(3, 6, s.G - 30);
      s.go(8.5);
      s.jump(9.4, 12.6);
      s.go(21.5);
      return;
    }
    const n = o.n ?? 2, w = 7 + 6 * n;
    rock(s, 0, w - 1);
    s.ceiling(2, w - 3);
    for (let i = 0; i < n; i++) spout(s, 4.5 + 6 * i, o.hard ? 3.0 : 3.4, (i * 0.41) % 1);
    s.fireflies(6, 8, s.G - 30);
    s.go(w - 0.5);
  },
});

/**
 * Grilles de vapeur (P31) : deux ou trois dans le basalte. La grille siffle (l'annonce), un jet de vapeur brûlant jaillit,
 * reste, puis retombe ; on passe quand il est retombé.
 */
export const vapeurs: Chunk = frame({
  id: 'vapeurs',
  fiche: { worlds: FORGE, mechanics: ['grille de vapeur'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : la seconde grille en haut d'une marche d'une ligne.
  variants: 2,
  width: o => (o.v === 1 ? 19 : 5 + 6 * (o.n ?? 2)),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 8);
      rock(s, 9, 18, 9);
      vent(s, 5, 3.2);
      s.add('crusher', 14, s.top(9), { kind: 3, h: 150, period: 3.2, phase: 0.5 });
      s.fireflies(1, 3, s.G - 30);
      s.fireflies(15, 17, s.top(9) - 30, 'gold');
      s.go(7.2);
      s.jump(7.4, 9.8);
      s.go(18.5);
      return;
    }
    const n = o.n ?? 2, w = 5 + 6 * n;
    rock(s, 0, w - 1);
    for (let i = 0; i < n; i++) vent(s, 4 + 6 * i, o.hard ? 2.9 : 3.2, (i * 0.43) % 1);
    s.fireflies(1, 2, s.G - 30);
    fore(s, w - 2, 3, 0.7);
    s.go(w - 0.5);
  },
});

/**
 * Forges à rallumer (O30, à partir de W09-06) : deux forges éteintes, l'une sur la rive, l'autre sur un rocher ; le cœur
 * de braise les rallume, et la grande dalle se met à faire la navette sur la coulée. `frag` : au-dessus de la coulée.
 */
export const forges: Chunk = frame({
  id: 'forges',
  fiche: { worlds: FORGE, mechanics: ['forge', 'lanterne', 'plateforme mobile'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une seule forge, sur la rive.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 20),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 4);
      s.water(5, 13);
      const m = slab(s, 6.3, 2, 6.4 * 48, 7);
      s.relay(2.5, s.G, m);
      rock(s, 14, 17);
      s.arc(7, 12, s.G - 50, 30);
      if (o.frag) s.fragment(9.5, s.G - 130);
      s.pulse(3.2);
      s.go(17.5);
      return;
    }
    // La seconde forge est sur un rocher haut d'une ligne : on y monte d'un saut.
    rock(s, 0, 6);
    s.block(4, 6, 9, 9);
    s.water(7, 15);
    // La grande dalle (116 u) part contre la rive et touche la rive d'arrivée au bout de sa course.
    const m = slab(s, 8.3, 2, 6.2 * 48, 7);
    s.relay(1.8, s.G, m);
    s.relay(5.2, s.top(9), m);
    rock(s, 16, 19);
    s.arc(9, 14, s.G - 50, 30);
    if (o.frag) s.fragment(11.5, s.G - 130);
    s.pulse(1.8);
    s.jump(2.6, 4.6);
    s.pulse(5.2);
    s.go(19.5);
  },
});

/** Vanne de laiton : la lanterne la tourne (lien des sentiers), et la grande dalle se met à faire la navette sur la coulée. */
export const vannes: Chunk = frame({
  id: 'vannes',
  fiche: { worlds: FORGE, mechanics: ['levier', 'lanterne', 'plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : la vanne est en haut d'un rocher d'une ligne ; on y monte d'un saut pour la tourner.
  variants: 2,
  width: o => (o.v === 1 ? 20 : 18),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 6);
      s.block(4, 6, 9, 9);
      s.water(7, 15);
      // La grande dalle (116 u) part contre la rive et touche la rive d'arrivée au bout de sa course.
      const m = slab(s, 8.3, 2, 6.2 * 48, 7);
      s.add('lever', 5.2, s.top(9), { target: m.id });
      rock(s, 16, 19);
      s.arc(9, 14, s.G - 50, 30);
      if (o.frag) s.fragment(11.5, s.G - 130);
      s.jump(2.6, 4.6);
      s.pulse(4.8);
      s.go(19.5);
      return;
    }
    rock(s, 0, 4);
    s.water(5, 13);
    const m = slab(s, 6.3, 2, 6.4 * 48, 7);
    s.add('lever', 2.5, s.G, { target: m.id });
    rock(s, 14, 17);
    s.arc(7, 12, s.G - 50, 30);
    if (o.frag) s.fragment(9.5, s.G - 130);
    s.pulse(3.2);
    s.go(17.5);
  },
});

/** Tapis de laiton au-dessus de la lave : il emporte le panda. `hard` : un second, qui défile à rebours. */
export const tapis: Chunk = frame({
  id: 'tapis',
  fiche: { worlds: FORGE, mechanics: ['tapis de laiton'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un tapis plus long. Variante 2 : deux tapis, une colonne entre eux.
  variants: 3,
  width: o => (o.v === 2 ? 22 : o.v === 1 ? 18 : 14),
  build(s, o) {
    if (o.v === 2) {
      rock(s, 0, 2);
      belt(s, 3, 8);
      rock(s, 9, 11);
      belt(s, 12, 17, o.hard);
      rock(s, 18, 21);
      s.fireflies(4, 7, s.G - 40);
      s.fireflies(13, 16, s.G - 40);
      if (o.frag) s.fragment(14.5, s.G - 110);
      fore(s, 10, 4, 0.6);
      s.go(21.5);
      return;
    }
    const end = o.v === 1 ? 13 : 9;
    rock(s, 0, 2);
    belt(s, 3, end, o.hard);
    rock(s, end + 1, end + 4);
    s.fireflies(4, end - 1, s.G - 40);
    if (o.frag) s.fragment((3 + end + 1) / 2, s.G - 110);
    s.go(end + 4.5);
  },
});

/**
 * Dalles de braise au-dessus d'une coulée : deux, que la lanterne fait tenir quelques secondes ; la seconde se rallume
 * depuis la première. `frag` : au-dessus de la seconde.
 */
export const braises: Chunk = frame({
  id: 'braises',
  fiche: { worlds: FORGE, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde dalle plus haute, d'où l'on redescend sur le basalte.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    rock(s, 0, 2);
    s.water(3, 10);
    rock(s, 11, 13);
    s.add('lumi', 5, s.G - 40);
    s.add('lumi', 8, s.G - 40 - hi);
    if (o.frag) s.fragment(8, s.G - 40 - hi - 100);
    s.pulse(2.2);
    s.jump(2.4, 5);
    s.pulse(5);
    s.jump(5.3, 8);
    if (o.frag) s.opt(() => s.jump(8, 8));
    s.jump(8.6, 11.6);
    s.go(13);
  },
});

/**
 * Cheminées : trois dalles de braise en escalier au-dessus d'une longue coulée, que seule la lanterne fait paraître ; on la
 * relance de dalle en dalle. `frag` : au-dessus de la dernière.
 */
export const cheminees: Chunk = frame({
  id: 'cheminees',
  fiche: { worlds: FORGE, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : les dalles montent puis redescendent.
  variants: 2,
  width: () => 17,
  build(s, o) {
    const ys = o.v === 1 ? [40, 90, 40] : [40, 70, 100];
    rock(s, 0, 2);
    s.water(3, 13);
    rock(s, 14, 16);
    const cols = [5, 8, 11];
    cols.forEach((c, i) => s.add('lumi', c, s.G - ys[i]));
    s.fireflies(4, 5, s.G - ys[0] - 40);
    if (o.frag) s.fragment(11, s.G - ys[2] - 100);
    s.pulse(2.2);
    s.jump(2.4, 5);
    s.pulse(5);
    s.jump(5.3, 8);
    s.pulse(8);
    s.jump(8.3, 11);
    if (o.frag) s.opt(() => s.jump(11, 11));
    s.jump(11.6, 14.6);
    s.go(16);
  },
});

/**
 * Galerie sous le basalte : trois dalles du passage secret des forges que la lanterne effrite ; dessous, un coffre et des
 * lucioles, deux planches pour remonter.
 */
export const grotte: Chunk = {
  id: 'forge-grotte',
  fiche: { worlds: FORGE, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : la galerie s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1;
    const w = deep ? 16 : 14, chest = deep ? 13.5 : 3.5;
    rock(s, 0, w - 1);
    for (const c of [6, 7, 8]) s.set(c, 10, SECRET);
    s.clear(deep ? 4 : 2, w - 2, 11, 12);
    s.shade(deep ? 4 : 2, w - 2, 11, 12);
    s.plank(deep ? 7.6 : 5.6, 1.2, s.top(13) - 34);
    s.plank(deep ? 5.9 : 7.3, 1.2, s.top(11) + 2);
    s.chest(chest, s.top(13), o.plain);
    if (deep) s.fireflies(10, 12, s.top(13) - 30, 'gold');
    else s.fireflies(9, 11, s.top(13) - 30, 'gold');
    s.opt(() => {
      s.pulse(7.5);
      s.open(chest);
      if (deep) {
        s.jump(9.4, 8.2);
        s.jump(7.8, 6.5);
        // On ressort du bord droit de la planche (5,9 à 7,1) : sauté à l'arrêt depuis son milieu, le panda retombe
        // contre le coin de la rive et rechute dans la galerie.
        s.jump(6.95, 9.7);
      } else {
        s.jump(5.2, 6.2);
        s.jump(6.6, 7.9);
        s.jump(7.9, 9.7);
      }
    });
    s.go(w - 1);
  },
};

/**
 * Cachette de la colonne : des colonnes en marches, sur le chemin, et au-delà une corniche cachée derrière une colonne de
 * basalte de l'avant-plan, où attend un coffre (un fragment ; des lucioles avec `plain`). On en redescend d'un saut.
 */
export const cachette: Chunk = {
  id: 'forge-cachette',
  fiche: { worlds: FORGE, mechanics: ['secret', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : trois marches et une corniche plus haute d'une ligne. Chaque marche monte d'une ligne.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    const hi = o.v === 1, w = hi ? 18 : 16;
    const steps = hi ? [[2, 9], [4, 8], [6, 7]] : [[3, 9], [5, 8]];
    rock(s, 0, w - 1);
    for (const [c, r] of steps) s.block(c, c + 1, r, 9);
    const last = steps[steps.length - 1], c0 = last[0] + 4, row = last[1] - 1;
    s.block(c0, c0 + 3, row, row);
    const chest = c0 + 2;
    s.chest(chest, s.top(row), o.plain);
    s.fireflies(c0 + 3, c0 + 3, s.top(row) - 30, 'gold');
    // Une colonne de basalte (W09-14), au premier plan, cache le coffre.
    s.add('decor', chest, s.top(row) - 10, { sheet: 'fo_fg', frame: 3, layer: 'front', scale: 0.9 });
    s.fireflies(w - 3, w - 2, s.G - 30);
    for (const [c] of steps) s.jump(c - 0.8, c + 0.8);
    s.opt(() => {
      s.jump(last[0] + 1.6, c0 + 0.8);
      s.open(chest);
      s.jump(c0 + 3.6, c0 + 5.5);
    });
    s.go(w - 0.5);
  },
};

/** Une grande dalle qui fait la navette sur une coulée, puis un escargot de lave sur le basalte d'arrivée. */
export const escargotDalle: Chunk = frame({
  id: 'escargotDalle',
  fiche: { worlds: FORGE, mechanics: ['plateforme mobile', 'escargot de lave'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    rock(s, 0, 1);
    s.water(2, 9);
    slab(s, 3.2, 2, 259, 6);
    rock(s, 10, 21);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('lavasnail', 17, 13, 20);
    s.go(21.5);
  },
});

/** Des roches tièdes, puis une fourmi de cuivre sur le basalte d'arrivée. */
export const fourmiRoches: Chunk = frame({
  id: 'fourmiRoches',
  fiche: { worlds: FORGE, mechanics: ['roche tiède', 'fourmi de cuivre'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    rock(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) warm(s, 4 + 2 * i);
    rock(s, 10, 23);
    s.fireflies(4, 9, s.G - 34);
    s.foe('ant', 19, 15, 22);
    s.go(23.5);
  },
});

/** Un tapis de laiton, puis un marteau-pilon plus loin. */
export const marteauTapis: Chunk = frame({
  id: 'marteauTapis',
  fiche: { worlds: FORGE, mechanics: ['tapis de laiton', 'marteau-pilon'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    rock(s, 0, 2);
    belt(s, 3, 8);
    rock(s, 9, 21);
    s.fireflies(4, 7, s.G - 40);
    hammer(s, 16);
    s.fireflies(18, 19, s.G - 30);
    s.go(21.5);
  },
});

/** Une boule de suie dans son couloir, puis un geyser qui porte jusqu'à une corniche. */
export const suieGeyser: Chunk = frame({
  id: 'suieGeyser',
  fiche: { worlds: FORGE, mechanics: ['boule de suie', 'accroupi', 'geyser'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 25,
  build(s) {
    rock(s, 0, 24);
    s.foe('soot', 5, 2.5, 8);
    s.fireflies(3, 7, s.G - 16);
    s.block(15, 19, 6, 9);
    geyser(s, 13, s.top(6) - 90);
    s.rise(11, 13, s.top(6) - 12, 16.2);
    s.go(18.5);
    s.jump(19.3, 21.6);
    s.go(24.5);
  },
});

/** Un piston sous son plafond, puis un marteau-pilon plus loin. */
export const pistonsMarteau: Chunk = frame({
  id: 'pistonsMarteau',
  fiche: { worlds: FORGE, mechanics: ['piston', 'marteau-pilon'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    rock(s, 0, 23);
    s.ceiling(2, 9);
    piston(s, 5.5, 3.2);
    hammer(s, 17);
    s.fireflies(12, 13, s.G - 30);
    s.go(23.5);
  },
});

/**
 * Chaudrons sautillants (EN57, chapitre 2) : un ou deux sur le basalte, qui bondissent vers le panda qui approche ; on
 * s'écarte, puis on passe pendant qu'il reprend son souffle.
 */
export const chaudrons: Chunk = frame({
  id: 'chaudrons',
  fiche: { worlds: FORGE, mechanics: ['chaudron sautillant'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : une coulée à sauter, puis le chaudron qui attend sur le basalte, au même niveau (une colonne plus haute
  // juste après la coulée : un panda arrêté au bord se cognait à son flanc et tombait dans la lave).
  variants: 2,
  width: o => (o.v === 1 ? 17 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      rock(s, 0, 3);
      s.water(4, 5);
      rock(s, 6, 16);
      s.arc(3, 6, s.G - 60, 40);
      s.foe('cauldron', 12.5, 10, 14.5);
      s.fireflies(7, 9, s.G - 30);
      s.jump(3.5, 6.6);
      s.go(16.5);
      return;
    }
    const n = o.n ?? 1;
    rock(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) {
      s.foe('cauldron', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
      s.fireflies(2 + 8 * i, 3 + 8 * i, s.G - 30);
    }
    s.go(5.5 + 8 * n);
  },
});

/** Étincelles errantes (EN58, chapitre 2) : chacune vole d'un bout à l'autre de son couloir, à hauteur de tête. */
export const etincelles: Chunk = frame({
  id: 'etincelles',
  fiche: { worlds: FORGE, mechanics: ['étincelle errante', 'accroupi'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 10 * n;
    rock(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 10 * i;
      s.foe('spark', c + 4, c + 1.5, c + 8);
      s.fireflies(c + 3, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/** Un chaudron sautillant, puis des roches tièdes sur une coulée. */
export const chaudronRoches: Chunk = frame({
  id: 'chaudronRoches',
  fiche: { worlds: FORGE, mechanics: ['chaudron sautillant', 'roche tiède'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    rock(s, 0, 13);
    s.foe('cauldron', 8, 6, 10.5);
    s.fireflies(2, 3, s.G - 30);
    s.water(14, 19);
    for (let i = 0; i < 3; i++) warm(s, 14 + 2 * i);
    rock(s, 20, 23);
    s.fireflies(14, 19, s.G - 34);
    s.go(23.5);
  },
});

/** Une étincelle errante au-dessus d'un tapis de laiton : on s'accroupit sur le tapis, qui continue d'emporter. */
export const etincelleTapis: Chunk = frame({
  id: 'etincelleTapis',
  fiche: { worlds: FORGE, mechanics: ['étincelle errante', 'tapis de laiton'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 25,
  build(s) {
    rock(s, 0, 2);
    belt(s, 3, 8);
    rock(s, 9, 24);
    s.fireflies(4, 7, s.G - 40);
    s.foe('spark', 18, 14.5, 22);
    s.fireflies(16, 19, s.G - 16);
    s.go(24.5);
  },
});

/** Des coulées annoncées, puis un chaudron sautillant : on passe la coulée, puis on attend son bond. */
export const chaudronBecs: Chunk = frame({
  id: 'chaudronBecs',
  fiche: { worlds: FORGE, mechanics: ['coulée annoncée', 'chaudron sautillant'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    rock(s, 0, 23);
    s.ceiling(2, 7);
    spout(s, 4.5, 3.3);
    s.foe('cauldron', 17, 15, 19.5);
    s.fireflies(10, 11, s.G - 30);
    s.go(23.5);
  },
});

/** Une grille de vapeur au pied d'une marche, puis une étincelle errante en haut. */
export const etincelleVapeur: Chunk = frame({
  id: 'etincelleVapeur',
  fiche: { worlds: FORGE, mechanics: ['grille de vapeur', 'étincelle errante'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 26,
  build(s) {
    rock(s, 0, 9);
    rock(s, 10, 25, 9);
    vent(s, 5, 3.2);
    s.foe('spark', 19, 15.5, 23, s.top(9));
    s.fireflies(17, 21, s.top(9) - 16);
    s.go(8.2);
    s.jump(8.4, 10.8);
    s.go(25.5);
  },
});
