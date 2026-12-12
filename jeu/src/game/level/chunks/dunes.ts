// Tronçons des dunes chantantes (monde 6), pour les niveaux du chapitre 1 (W06-01 à W06-09) et du chapitre 2 (W06-11 à
// W06-19). Le monde est fait de sable doré damé sur du grès en strates, entre des cuvettes de sables mouvants : y tomber,
// c'est revenir à la balise. Tous les tronçons entrent et sortent sur le sable de la ligne 10 : ils se raccordent sans
// tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du monde : le scorpion de grès (EN21, il lève la queue et fonce droit devant : comme le hérisson), le
// serpent des sables (EN22, sous le sable, il surgit sous le panda : comme la lueur des profondeurs), le cactus-grelot
// (EN23, il roule et fonce d'une impulsion : comme le crabe), la gerboise-ressort (EN24, elle bondit en arc : comme la
// grenouille) ; les corniches de grès qui font la navette, le sable qui s'écoule (W06-06), les dunes-tremplins, les
// buissons d'épines (P22), la tempête de sable annoncée (P21), les dalles de soleil et, à partir de W06-04, l'écho des
// dunes : l'onde de la lanterne lève les dalles de sable chantant quelques secondes.
import { SECRET, BREAKABLE, type EntityDef } from '../types';
import { framed, type Chunk, type Floor, type Section } from './kit';

const DUNES = [6];

/** Sable des colonnes c0 à c1 : grès plein jusqu'en bas du niveau, surface en haut de la ligne `row`. */
const sand = (s: Section, c0: number, c1: number, row = 10) => s.ground(c0, c1, row);
const sands: Floor = (s, c0, c1, row = 10) => sand(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, sands, true);
/** Avant-plan des dunes, en bas de l'écran : rocher (1), touffe (2), jarre (3), herbes sèches (4) de W06-14. */
const fore = (s: Section, col: number, frame: 1 | 2 | 3 | 4, scale = 0.8) =>
  s.add('decor', col, s.top(13) + 20, { sheet: 'du_fg', frame, layer: 'front', scale });
/** Sable qui s'écoule (W06-06) : 96 u de large, posé bord à bord avec ses voisins sur les sables mouvants. `col` : son bord gauche. */
const drain = (s: Section, col: number) => s.add('fragile', col + 1, s.G, { kind: 1 });
/** Corniche de grès qui fait la navette : `kind` 0 dalle, 1 rocher plat, 2 longue corniche ; elle part de `col` (son milieu). */
const ledge = (s: Section, col: number, kind: 0 | 1 | 2, dx: number, period: number, dy = 0, phase = 0): EntityDef =>
  s.add('mover', col, s.G, { kind, dx, dy, period, ...(phase ? { phase } : {}) });
/** Buisson d'épines (P22) posé sur le sable : `frame` 0, 1 ou 2. */
const thorn = (s: Section, col: number, frame = 0, y = s.G) => s.add('spikes', col, y, { frame });
/** Tempête de sable (P21) : rideau au milieu de la zone de vent (colonnes c0 à c1), qui souffle vers la cuvette d'avant. */
const storm = (s: Section, c0: number, c1: number, phase = 0): EntityDef =>
  s.add('gust', (c0 + c1 + 1) / 2, s.G, { minX: s.x(c0), maxX: s.x(c1), phase });
/** Dalle de sable chantant (écho des dunes) : couchée dans le sable, l'écho la lève 64 u au-dessus de `y`. */
const slab = (s: Section, col: number, y = s.G) => s.add('echo', col, y);
/** Dune-tremplin : posée sur le sable, on rebondit très haut en y touchant. */
const dune = (s: Section, col: number, y = s.G) => s.add('flower', col, y, { kind: 1 });

/** Entrée : rien à craindre, quelques lucioles, des herbes sèches devant. */
export const entree: Chunk = {
  id: 'dune-entree',
  fiche: { worlds: DUNES, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    sand(s, 0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
    fore(s, 7, 4);
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'dune-balise',
  fiche: { worlds: DUNES, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    sand(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'dune-sortie',
  fiche: { worlds: DUNES, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    sand(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    fore(s, 3, 2, 0.7);
    s.go(7.2);
  },
};

/**
 * Cuvettes : des sables mouvants à sauter. `frag` : un fragment au-dessus du sable du milieu.
 */
export const cuvettes: Chunk = frame({
  id: 'cuvettes',
  fiche: { worlds: DUNES, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une dune haute d'une ligne entre deux cuvettes. Variante 2 : trois cuvettes et deux plots d'une tuile,
  // puis une marche et un rocher ; dans son flanc droit, une jarre fêlée (bloc cassable des dunes) ferme une niche de
  // lucioles dorées, qu'une roulade lancée depuis le bout du sable ouvre (en revenant sur ses pas).
  variants: 3,
  width: o => (o.v === 2 ? 24 : 15),
  build(s, o) {
    if (o.v === 2) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 6);
      s.water(7, 8);
      sand(s, 9, 9);
      s.water(10, 11);
      sand(s, 12, 23);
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
    sand(s, 0, 3);
    s.water(4, 5);
    sand(s, 6, 8, mid);
    s.water(9, 10);
    sand(s, 11, 14);
    s.arc(3, 6, s.top(mid) - 60, 40);
    s.arc(8, 11, s.top(mid) - 60, 40);
    if (o.frag) s.fragment(7, s.top(mid) - 100);
    s.jump(3.5, 6.6);
    if (o.frag) { s.go(7); s.opt(() => s.jump(7, 7)); }
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
});

/** Corniches de grès qui font la navette sur une large cuvette ; on y monte en marchant. */
export const corniches: Chunk = frame({
  id: 'corniches',
  fiche: { worlds: DUNES, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une cuvette plus large, un plus long voyage. Variante 2 : deux rochers plats l'un après l'autre, un plot
  // de sable entre eux.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      sand(s, 0, 1);
      s.water(2, 7);
      ledge(s, 3.06, 1, 186, 4.6);
      sand(s, 8, 9);
      s.water(10, 16);
      ledge(s, 11.06, 1, 234, 5.2, 0, 0.5);
      sand(s, 17, 19);
      s.arc(3, 6, s.G - 50, 30);
      s.arc(11, 15, s.G - 50, 30);
      if (o.frag) s.fragment(13, s.G - 120);
      s.go(19.5);
      return;
    }
    const wide = o.v === 1, end = wide ? 13 : 9;
    sand(s, 0, 1);
    s.water(2, end);
    // La grande corniche (117 u) touche la berge de départ au bout de sa course et celle d'arrivée à l'autre bout.
    ledge(s, 3.3, 2, wide ? 451 : 258, wide ? 8 : 6);
    sand(s, end + 1, end + 4);
    s.arc(4, end - 1, s.G - 50, 30);
    if (o.frag) s.fragment((end + 4) / 2, s.G - 130);
    s.go(end + 4.5);
  },
});

/**
 * Sable qui s'écoule (W06-06) : des cadres de grès posés bord à bord sur une cuvette ; le sable se creuse sous le poids,
 * s'écoule par le dessous et le cadre ne porte plus, avant de se remplir. On les traverse sans s'arrêter.
 */
export const ecoulements: Chunk = frame({
  id: 'ecoulements',
  fiche: { worlds: DUNES, mechanics: ['sable qui s\'écoule'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : quatre cadres. Variante 2 : deux cadres, un plot, deux cadres.
  variants: 3,
  width: o => (o.v === 1 ? 16 : o.v === 2 ? 17 : 14),
  build(s, o) {
    if (o.v === 2) {
      sand(s, 0, 3);
      s.water(4, 7);
      for (let i = 0; i < 2; i++) drain(s, 4 + 2 * i);
      sand(s, 8, 8);
      s.water(9, 12);
      for (let i = 0; i < 2; i++) drain(s, 9 + 2 * i);
      sand(s, 13, 16);
      s.fireflies(4, 7, s.G - 34);
      s.fireflies(9, 12, s.G - 34);
      s.go(16.5);
      return;
    }
    const n = o.v === 1 ? 4 : 3, end = 4 + 2 * n;
    sand(s, 0, 3);
    s.water(4, end - 1);
    for (let i = 0; i < n; i++) drain(s, 4 + 2 * i);
    sand(s, end, end + 3);
    s.fireflies(4, end - 1, s.G - 34);
    s.go(end + 3.5);
  },
});

/**
 * Scorpions de grès (EN21) : un ou deux, chacun au bout d'une étendue de sable, tourné vers le panda qui arrive. Il lève
 * la queue, puis fonce droit devant jusqu'au bout de son chemin ; on l'appâte, puis on saute par-dessus.
 */
export const scorpions: Chunk = frame({
  id: 'scorpions',
  fiche: { worlds: DUNES, mechanics: ['scorpion de grès'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : le scorpion attend sur une dune haute d'une ligne, après une cuvette.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 4 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 17, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      s.foe('scorpion', 14, 10.5, 15, s.top(9));
      s.arc(10, 13, s.top(9) - 56, 30);
      s.jump(3.5, 6.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1;
    sand(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('scorpion', c + 5, c + 2.5, c + 6);
      s.arc(c + 2, c + 5, s.G - 56, 30);
    }
    s.go(3.5 + 8 * n);
  },
});

/** Serpents des sables (EN22) : un ou deux sous le sable ; seule leur tête dépasse et suit le panda. */
export const serpents: Chunk = frame({
  id: 'serpents',
  fiche: { worlds: DUNES, mechanics: ['serpent des sables'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    sand(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 3 + 9 * i;
      s.foe('snake', c + 5.5, c, c + 7);
      s.fireflies(c + 1, c + 6, s.G - 30);
    }
    fore(s, 2, 1, 0.7);
    s.go(3.5 + 9 * n);
  },
});

/** Cactus-grelots (EN23) : un ou deux, qui roulent sur le sable et foncent d'une impulsion vers le panda. */
export const cactus: Chunk = frame({
  id: 'cactus',
  fiche: { worlds: DUNES, mechanics: ['cactus-grelot'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : le cactus roule au pied d'un rocher d'une ligne ; des lucioles dorées sur le rocher.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 17);
      s.block(13, 15, 9, 9);
      // Le cactus roule loin du pied du rocher, d'où l'on saute.
      s.foe('cactus', 7.5, 5, 10.5);
      s.fireflies(5, 7, s.G - 30);
      s.fireflies(13, 15, s.top(9) - 30, 'gold');
      s.jump(12.2, 14);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1;
    sand(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) s.foe('cactus', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
    s.go(5.5 + 8 * n);
  },
});

/** Gerboises-ressorts (EN24) : une ou deux sur le sable, qui bondissent en arc vers le panda qui approche. */
export const gerboises: Chunk = frame({
  id: 'gerboises',
  fiche: { worlds: DUNES, mechanics: ['gerboise-ressort'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : la gerboise attend sur une dune haute d'une ligne, après une cuvette.
  variants: 2,
  width: o => (o.v === 1 ? 17 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 16, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      s.foe('jerboa', 12, 9, 14.5, s.top(9));
      s.fireflies(7, 9, s.top(9) - 30);
      s.jump(3.5, 6.6);
      s.go(16.5);
      return;
    }
    const n = o.n ?? 1;
    sand(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) {
      s.foe('jerboa', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
      s.fireflies(2 + 8 * i, 3 + 8 * i, s.G - 30);
    }
    s.go(5.5 + 8 * n);
  },
});

/** Buissons d'épines (P22) : deux ou trois posés sur le sable, qu'on saute ; des lucioles en arc au-dessus de chacun. */
export const epines: Chunk = frame({
  id: 'epines',
  fiche: { worlds: DUNES, mechanics: ['saut'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : trois buissons, plus serrés. Variante 2 : un buisson au pied d'une marche, un autre en haut.
  variants: 3,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    if (o.v === 2) {
      sand(s, 0, 7);
      sand(s, 8, 15, 9);
      thorn(s, 6.5, 2);
      thorn(s, 12, 0, s.top(9));
      s.arc(5, 7, s.G - 60, 40);
      s.arc(10, 13, s.top(9) - 50, 40);
      s.jump(5.1, 8.4);
      s.jump(10.6, 13.7);
      s.go(15.5);
      return;
    }
    if (o.v === 1) {
      sand(s, 0, 17);
      [4.5, 9, 13.5].forEach((c, i) => {
        thorn(s, c, i);
        s.arc(Math.floor(c) - 1, Math.floor(c) + 2, s.G - 50, 40);
        s.jump(c - 1.4, c + 1.7);
      });
      s.go(17.5);
      return;
    }
    sand(s, 0, 15);
    thorn(s, 5.5, 0);
    thorn(s, 11, 1);
    s.arc(4, 7, s.G - 50, 40);
    s.arc(9, 12, s.G - 50, 40);
    s.jump(4.1, 7.2);
    s.jump(9.6, 12.7);
    s.go(15.5);
  },
});

/**
 * Dune-tremplin au pied d'un rocher de trois lignes qu'aucun saut n'atteint : elle renvoie très haut, jusqu'en haut ; on
 * redescend de l'autre côté. `frag` : un fragment au-dessus du rocher.
 */
export const tremplin: Chunk = frame({
  id: 'tremplin',
  fiche: { worlds: DUNES, mechanics: ['dune-tremplin'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : le rocher finit au bord d'une cuvette, qu'on saute en redescendant.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 20),
  build(s, o) {
    sand(s, 0, o.v === 1 ? 13 : 19);
    dune(s, 7);
    for (let i = 1; i <= 3; i++) s.add('firefly', 7, s.G - 50 - i * 44);
    s.block(10, 13, 7, 9);
    s.fireflies(10, 12, s.top(7) - 30, 'gold');
    if (o.frag) s.fragment(11.5, s.top(7) - 90);
    s.jump(4.4, 11, { via: 7 });
    if (o.frag) s.opt(() => { s.go(11.5); s.jump(11.5, 11.5); });
    if (o.v === 1) {
      s.water(14, 15);
      sand(s, 16, 21);
      s.arc(14, 16, s.top(7) + 20, 30);
      s.jump(13.4, 16.8);
      s.go(21.5);
      return;
    }
    s.go(19.5);
  },
});

/**
 * Tempête de sable (P21) après une cuvette : le vent souffle vers le vide. Quand le sable se lève, on s'accroupit pour lui
 * résister ; on ne saute la cuvette que si le calme dure tout le saut. `hard` : une seconde zone, décalée dans son cycle.
 */
export const tempete: Chunk = frame({
  id: 'tempete',
  fiche: { worlds: DUNES, mechanics: ['tempête de sable', 'accroupi', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => (o.hard ? 26 : 18),
  build(s, o) {
    sand(s, 0, 3);
    s.water(4, 5);
    const end = o.hard ? 25 : 17;
    sand(s, 6, end);
    storm(s, 6, 15);
    if (o.hard) storm(s, 17, 24, 0.5);
    s.arc(3, 6, s.G - 60, 40);
    s.fireflies(9, 13, s.G - 30);
    if (o.hard) s.fireflies(19, 22, s.G - 30);
    fore(s, 1.5, 3, 0.7);
    s.jump(3.5, 6.6);
    s.go(end + 0.5);
  },
});

/**
 * Écho des dunes (à partir de W06-04) : la lanterne lève une dalle de sable chantant ; on y monte pour franchir ce
 * qu'aucun saut ne franchit. Variante 0 : un mur de grès de trois lignes. Variante 1 : un gué sur une large cuvette.
 * Variante 2 : deux dalles en escalier jusqu'à une corniche haute. `frag` : en haut, ou au-dessus du gué.
 */
export const echo: Chunk = frame({
  id: 'echo',
  fiche: { worlds: DUNES, mechanics: ['écho des dunes', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  variants: 3,
  width: o => (o.v === 1 ? 14 : o.v === 2 ? 19 : 18),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 8);
      // La dalle levée est haute (64 u) : posée à 6, elle s'atteint d'un saut depuis le sable avec de la marge.
      slab(s, 6);
      sand(s, 9, 13);
      s.fireflies(5.5, 6.5, s.G - 110);
      if (o.frag) s.fragment(6, s.G - 170);
      s.pulse(3.4);
      s.jump(3.5, 6);
      if (o.frag) s.opt(() => s.jump(6, 6));
      // On repart du milieu de la dalle (64 u) : visé plus loin, un panda posé un peu avant s'arrêtait au bord et attendait.
      s.jump(6.2, 9.8);
      s.go(13.5);
      return;
    }
    if (o.v === 2) {
      sand(s, 0, 18);
      slab(s, 6.5);
      s.block(8, 9, 8, 9);
      slab(s, 9, s.top(8));
      s.block(10, 14, 5, 9);
      s.fireflies(10, 13, s.top(5) - 30, 'gold');
      if (o.frag) s.fragment(12.5, s.top(5) - 90);
      s.pulse(5.5);
      s.jump(5.6, 6.5);
      s.jump(6.8, 8.6);
      s.pulse(8.4);
      s.jump(8.5, 9.2);
      s.jump(9.3, 11);
      if (o.frag) s.opt(() => { s.go(12.5); s.jump(12.5, 12.5); });
      s.go(18.5);
      return;
    }
    sand(s, 0, 17);
    slab(s, 7.5);
    s.block(9, 12, 7, 9);
    s.fireflies(9, 11, s.top(7) - 30, 'gold');
    if (o.frag) s.fragment(11.5, s.top(7) - 90);
    fore(s, 15, 2, 0.7);
    s.pulse(5.6);
    s.jump(5.8, 7.5);
    s.jump(7.7, 10);
    if (o.frag) s.opt(() => { s.go(11.5); s.jump(11.5, 11.5); });
    s.go(17.5);
  },
});

/**
 * Dalles de soleil au-dessus d'une cuvette : deux, que la lanterne fait tenir quelques secondes ; la seconde se rallume
 * depuis la première. `frag` : au-dessus de la seconde.
 */
export const dallesSoleil: Chunk = frame({
  id: 'dallesSoleil',
  fiche: { worlds: DUNES, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde dalle plus haute, d'où l'on redescend sur le sable.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    sand(s, 0, 2);
    s.water(3, 10);
    sand(s, 11, 13);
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
 * Chemin de soleil : trois dalles en escalier sur une longue cuvette, que seule la lanterne fait paraître ; on la relance
 * de dalle en dalle. `frag` : au-dessus de la dernière.
 */
export const cheminSoleil: Chunk = frame({
  id: 'cheminSoleil',
  fiche: { worlds: DUNES, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : les dalles montent puis redescendent.
  variants: 2,
  width: () => 17,
  build(s, o) {
    const ys = o.v === 1 ? [40, 90, 40] : [40, 70, 100];
    sand(s, 0, 2);
    s.water(3, 13);
    sand(s, 14, 16);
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
 * Grotte sous le sable : trois dalles du passage secret des dunes que la lanterne effrite ; dessous, un coffre et des
 * lucioles, deux planches pour remonter.
 */
export const grotte: Chunk = {
  id: 'dune-grotte',
  fiche: { worlds: DUNES, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : la grotte s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1;
    const w = deep ? 16 : 14, chest = deep ? 13.5 : 3.5;
    sand(s, 0, w - 1);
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
        // contre le coin de la berge et rechute dans la grotte.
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
 * Cachette du palmier : des rochers en marches, sur le chemin, et au-delà une corniche cachée sous les palmes de
 * l'avant-plan, où attend un coffre (un fragment ; des lucioles avec `plain`). On en redescend d'un saut.
 */
export const cachette: Chunk = {
  id: 'dune-cachette',
  fiche: { worlds: DUNES, mechanics: ['secret', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : trois marches et une corniche plus haute d'une ligne. Chaque marche monte d'une ligne.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    const hi = o.v === 1, w = hi ? 18 : 16;
    const steps = hi ? [[2, 9], [4, 8], [6, 7]] : [[3, 9], [5, 8]];
    sand(s, 0, w - 1);
    for (const [c, r] of steps) s.block(c, c + 1, r, 9);
    const last = steps[steps.length - 1], c0 = last[0] + 4, row = last[1] - 1;
    s.block(c0, c0 + 3, row, row);
    const chest = c0 + 2;
    s.chest(chest, s.top(row), o.plain);
    s.fireflies(c0 + 3, c0 + 3, s.top(row) - 30, 'gold');
    s.add('decor', chest, s.top(row) - 10, { sheet: 'du_fg', frame: 0, layer: 'front', scale: 0.9 });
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

/** Une corniche qui fait la navette sur une cuvette, puis un scorpion sur le sable d'arrivée. */
export const scorpionCorniche: Chunk = frame({
  id: 'scorpionCorniche',
  fiche: { worlds: DUNES, mechanics: ['plateforme mobile', 'scorpion de grès'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 1);
    s.water(2, 9);
    ledge(s, 3.3, 2, 258, 6);
    sand(s, 10, 21);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('scorpion', 18, 15, 19);
    s.arc(14, 17, s.G - 56, 30);
    s.go(21.5);
  },
});

/** Du sable qui s'écoule, puis un serpent des sables sur le sable d'arrivée. */
export const serpentEcoulement: Chunk = frame({
  id: 'serpentEcoulement',
  fiche: { worlds: DUNES, mechanics: ['sable qui s\'écoule', 'serpent des sables'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) drain(s, 4 + 2 * i);
    sand(s, 10, 21);
    s.fireflies(4, 9, s.G - 34);
    s.foe('snake', 16, 12, 19.5);
    s.go(21.5);
  },
});

/** Une gerboise sur un îlot de sable entre deux cuvettes ; on saute, elle bondit, on attend la fin de son bond. */
export const gerboiseIlot: Chunk = frame({
  id: 'gerboiseIlot',
  fiche: { worlds: DUNES, mechanics: ['gerboise-ressort', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 20,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 5);
    sand(s, 6, 13);
    s.water(14, 15);
    sand(s, 16, 19);
    s.foe('jerboa', 11, 8.5, 12.5);
    s.arc(3, 6, s.G - 60, 40);
    s.arc(13, 16, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(13.4, 16.6);
    s.go(19.5);
  },
});

/** Un buisson d'épines à sauter, puis un cactus-grelot qui roule sur le sable plus loin. */
export const cactusEpines: Chunk = frame({
  id: 'cactusEpines',
  fiche: { worlds: DUNES, mechanics: ['saut', 'cactus-grelot'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 21);
    thorn(s, 5, 1);
    s.arc(4, 7, s.G - 50, 40);
    s.jump(3.6, 6.7);
    s.foe('cactus', 15, 12, 18.5);
    s.go(21.5);
  },
});

/** Un mur de grès que l'écho fait franchir, puis un serpent des sables derrière lui (à partir de W06-04). */
export const echoSerpent: Chunk = frame({
  id: 'echoSerpent',
  fiche: { worlds: DUNES, mechanics: ['écho des dunes', 'lanterne', 'serpent des sables'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    sand(s, 0, 23);
    slab(s, 6.5);
    s.block(8, 10, 7, 9);
    s.fireflies(8, 10, s.top(7) - 30, 'gold');
    s.pulse(4.6);
    s.jump(4.8, 6.5);
    s.jump(6.7, 9);
    s.foe('snake', 17, 12, 21);
    s.go(23.5);
  },
});

/** Une dune-tremplin vers un plateau, puis un scorpion au bout du plateau ; on redescend derrière lui. */
export const tremplinScorpion: Chunk = frame({
  id: 'tremplinScorpion',
  fiche: { worlds: DUNES, mechanics: ['dune-tremplin', 'scorpion de grès'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 26,
  build(s) {
    sand(s, 0, 25);
    dune(s, 6);
    s.block(9, 21, 7, 9);
    s.foe('scorpion', 19, 12.5, 20, s.top(7));
    s.arc(12, 15, s.top(7) - 56, 30);
    s.jump(3.6, 10, { via: 6 });
    s.go(25.5);
  },
});

// ── Chapitre 2 (W06-11 à W06-19, au crépuscule) : le lézard-mirage (EN51, translucide, il patrouille sur le sable : comme
// le roseau marcheur) et la cruche vivante (EN52, elle s'éveille, penche et roule droit devant jusqu'au bout de son
// chemin : comme le mouton-nuage).

/** Lézards-mirages : un ou deux qui patrouillent sur le sable, d'un bout à l'autre. */
export const lezards: Chunk = frame({
  id: 'lezards',
  fiche: { worlds: DUNES, mechanics: ['lézard-mirage'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : une cuvette à sauter au milieu, un lézard de chaque côté.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 9);
      s.water(10, 11);
      sand(s, 12, 21);
      // Les lézards gardent leurs distances avec la cuvette : on y prend son élan, on atterrit de l'autre côté.
      s.foe('lizard', 5.5, 3, 7.5);
      s.foe('lizard', 17.5, 15.5, 21, s.G);
      s.arc(9, 12, s.G - 60, 40);
      s.jump(9.4, 12.6);
      s.go(21.5);
      return;
    }
    const n = o.n ?? 1;
    sand(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('lizard', c + 5, c + 2, c + 7.5);
      s.arc(c + 3, c + 6, s.G - 60, 30);
    }
    s.go(3.5 + 9 * n);
  },
});

/** Cruches vivantes : une ou deux, chacune au bout d'une étendue de sable, qui roulent droit devant vers le panda. */
export const cruches: Chunk = frame({
  id: 'cruches',
  fiche: { worlds: DUNES, mechanics: ['cruche vivante'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : la cruche attend sur une dune haute d'une ligne, après une cuvette.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 4 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 17, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      s.foe('jar', 14, 10.5, 15, s.top(9));
      s.arc(10, 13, s.top(9) - 56, 30);
      s.jump(3.5, 6.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1;
    sand(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('jar', c + 5, c + 2.5, c + 6);
      s.arc(c + 2, c + 5, s.G - 56, 30);
    }
    s.go(3.5 + 8 * n);
  },
});

/** Une corniche qui fait la navette, puis un lézard-mirage sur le sable d'arrivée. */
export const lezardCorniche: Chunk = frame({
  id: 'lezardCorniche',
  fiche: { worlds: DUNES, mechanics: ['plateforme mobile', 'lézard-mirage'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 23,
  build(s) {
    sand(s, 0, 1);
    s.water(2, 9);
    ledge(s, 3.3, 2, 258, 6);
    sand(s, 10, 22);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('lizard', 17, 14, 20);
    s.go(22.5);
  },
});

/** Du sable qui s'écoule, puis une cruche vivante sur le sable d'arrivée. */
export const crucheEcoulement: Chunk = frame({
  id: 'crucheEcoulement',
  fiche: { worlds: DUNES, mechanics: ['sable qui s\'écoule', 'cruche vivante'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) drain(s, 4 + 2 * i);
    sand(s, 10, 21);
    s.fireflies(4, 9, s.G - 34);
    s.foe('jar', 18, 15, 19);
    s.arc(14, 17, s.G - 56, 30);
    s.go(21.5);
  },
});

/** Un mur de grès que l'écho fait franchir, puis un lézard-mirage derrière lui. */
export const lezardEcho: Chunk = frame({
  id: 'lezardEcho',
  fiche: { worlds: DUNES, mechanics: ['écho des dunes', 'lanterne', 'lézard-mirage'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    sand(s, 0, 23);
    slab(s, 6.5);
    s.block(8, 10, 7, 9);
    s.fireflies(8, 10, s.top(7) - 30, 'gold');
    s.pulse(4.6);
    s.jump(4.8, 6.5);
    s.jump(6.7, 9);
    // Le lézard patrouille loin du pied du bloc : on en redescend lancé, sans le voir arriver.
    s.foe('lizard', 18, 15, 21.5);
    s.go(23.5);
  },
});

/** Une tempête de sable après une cuvette, puis une cruche au bout du sable. */
export const crucheTempete: Chunk = frame({
  id: 'crucheTempete',
  fiche: { worlds: DUNES, mechanics: ['tempête de sable', 'accroupi', 'cruche vivante'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 28,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 5);
    sand(s, 6, 27);
    storm(s, 6, 15);
    s.arc(3, 6, s.G - 60, 40);
    s.fireflies(9, 13, s.G - 30);
    s.jump(3.5, 6.6);
    s.foe('jar', 24, 21, 25);
    s.arc(20, 23, s.G - 56, 30);
    s.go(27.5);
  },
});

/** Le soir des dunes : un lézard sur le sable, une cruche un peu plus loin. */
export const lezardCruche: Chunk = frame({
  id: 'lezardCruche',
  fiche: { worlds: DUNES, mechanics: ['lézard-mirage', 'cruche vivante'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 25,
  build(s) {
    sand(s, 0, 24);
    s.foe('lizard', 6, 2.5, 9);
    s.foe('jar', 21, 17.5, 22);
    s.arc(16, 19, s.G - 56, 30);
    s.go(24.5);
  },
});

/** Une cruche sur un îlot de sable entre deux cuvettes : on saute sur l'îlot, puis par-dessus elle, puis de l'autre côté. */
export const crucheIlot: Chunk = frame({
  id: 'crucheIlot',
  fiche: { worlds: DUNES, mechanics: ['cruche vivante', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 21,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 5);
    sand(s, 6, 14);
    s.water(15, 16);
    sand(s, 17, 20);
    s.foe('jar', 12.5, 9, 13.5);
    s.arc(8, 11, s.G - 56, 30);
    s.arc(3, 6, s.G - 60, 40);
    s.arc(14, 17, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(14.4, 17.6);
    s.go(20.5);
  },
});

/** Tous les tronçons des dunes chantantes. */
export const DUNES_CHUNKS: Chunk[] = [entree, balise, sortie, cuvettes, corniches, ecoulements, scorpions, serpents, cactus, gerboises,
  epines, tremplin, tempete, echo, dallesSoleil, cheminSoleil, grotte, cachette, scorpionCorniche, serpentEcoulement, gerboiseIlot,
  cactusEpines, echoSerpent, tremplinScorpion, lezards, cruches, lezardCorniche, crucheEcoulement, lezardEcho, crucheTempete,
  lezardCruche, crucheIlot];
