// Tronçons de la lagune des coraux (monde 8), pour les niveaux des chapitres 1 et 2 (W08-01 à W08-09, W08-11 à W08-19).
// Le monde est fait de sable rose posé sur la roche de corail orange, entre des nappes d'eau turquoise : y tomber, c'est
// revenir à la balise (sauf dans la bulle d'air). Tous les tronçons entrent et sortent sur le sable de la ligne 10 : ils se
// raccordent sans tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du monde : le bernard-l'ermite (EN29, il marche ; sauté dessus, il rentre dans sa coquille qui fait rebondir :
// comme la tortue de vase), l'oursin roulant (EN30, il se hérisse puis roule droit devant : comme le pingouin-luge),
// l'anémone claqueuse (EN32, elle se referme d'un coup sur place : comme le crabe, sans marcher), le poisson-globe (EN31,
// il se gonfle et bondit sur place : comme l'écureuil à ressort) ; les radeaux qui font la navette, les bassins à marée
// (P29, W08-02), les bulles porteuses (W08-03), les rochers à oursins (P28), le courant marin (P27, W08-05), les coraux à
// rallumer (O29, W08-06), les dalles de nacre et, à partir de W08-04, la bulle d'air de la lanterne (FX33) : elle flotte
// sur l'eau quelques secondes.
import { SECRET, BREAKABLE, type EntityDef } from '../types';
import { framed, type Chunk, type Floor, type Section } from './kit';

const LAGOON = [8];

/** Sable des colonnes c0 à c1 : roche de corail pleine jusqu'en bas du niveau, surface en haut de la ligne `row`. */
const sand = (s: Section, c0: number, c1: number, row = 10) => s.ground(c0, c1, row);
const sands: Floor = (s, c0, c1, row = 10) => sand(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, sands, true);
/** Avant-plan de la lagune, en bas de l'écran : algues (2), rocher de corail (3), touffe d'algues (4) de W08-14. */
const fore = (s: Section, col: number, frame: 2 | 3 | 4, scale = 0.8) =>
  s.add('decor', col, s.top(13) + 20, { sheet: 'lg_fg', frame, layer: 'front', scale });
/** Radeau qui fait la navette : `kind` 0 petit radeau de corail, 1 dalle de sable, 2 longue planche ; il part de `col` (son milieu). */
const raft = (s: Section, col: number, kind: 0 | 1 | 2, dx: number, period: number, dy = 0, phase = 0): EntityDef =>
  s.add('mover', col, s.G, { kind, dx, dy, period, ...(phase ? { phase } : {}) });
/** Rocher à oursins (P28) posé sur le sable. */
const spikes = (s: Section, col: number, y = s.G) => s.add('spikes', col, y, { frame: 0 });
/** Courant marin (P27) : il file sur la zone (colonnes c0 à c1) vers la nappe d'eau d'avant. */
const current = (s: Section, c0: number, c1: number, phase = 0): EntityDef =>
  s.add('gust', (c0 + c1 + 1) / 2, s.G, { minX: s.x(c0), maxX: s.x(c1), phase });
/** Bassin à marée (P29) des colonnes c0 à c1, creusé d'une ligne dans le sable ; la marée haute monte presque au bord. */
const basin = (s: Section, c0: number, c1: number, phase = 0) => {
  sand(s, c0, c1, 11);
  return s.add('tide', c0, s.top(11), { w: (c1 - c0 + 1) * 48, h: 42, phase });
};
/** Bulles porteuses : un coquillage ouvert à la colonne `col` (milieu de la colonne d'eau), qui porte jusqu'à `top`. */
const column = (s: Section, col: number, top: number, y = s.G) => s.add('wind', col, y, { w: 96, h: y - top });
/** Anémone claqueuse : posée à la colonne `col`, elle ne bouge pas. */
const anemone = (s: Section, col: number, y = s.G) => s.foe('anemone', col, col, col, y);
/** Poisson-globe : il bondit sur place, à la colonne `col`. */
const puffer = (s: Section, col: number, y = s.G) => s.foe('puffer', col, col, col, y);

/** Entrée : rien à craindre, quelques lucioles, des algues devant. */
export const entree: Chunk = {
  id: 'lagune-entree',
  fiche: { worlds: LAGOON, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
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
  id: 'lagune-balise',
  fiche: { worlds: LAGOON, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    sand(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'lagune-sortie',
  fiche: { worlds: LAGOON, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    sand(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    fore(s, 3, 3, 0.7);
    s.go(7.2);
  },
};

/** Nappes d'eau à sauter. `frag` : un fragment au-dessus du sable du milieu. */
export const nappes: Chunk = frame({
  id: 'nappes',
  fiche: { worlds: LAGOON, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un banc de sable haut d'une ligne entre deux nappes. Variante 2 : trois nappes et deux plots d'une tuile,
  // puis une marche et un rocher ; dans son flanc droit, un bloc de corail fendu (bloc cassable de la lagune) ferme une
  // niche de lucioles dorées, qu'une roulade lancée depuis le bout du sable ouvre (en revenant sur ses pas).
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

/** Radeaux qui font la navette sur une large nappe ; on y monte en marchant. */
export const radeaux: Chunk = frame({
  id: 'radeaux',
  fiche: { worlds: LAGOON, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une nappe plus large, un plus long voyage. Variante 2 : deux dalles de sable l'une après l'autre, un plot
  // de sable entre elles.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      sand(s, 0, 1);
      s.water(2, 7);
      raft(s, 2.9, 1, 186, 4.6);
      sand(s, 8, 9);
      s.water(10, 16);
      raft(s, 10.9, 1, 234, 5.2, 0, 0.5);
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
    // La longue planche (112 u) touche la rive de départ au bout de sa course et celle d'arrivée à l'autre bout.
    raft(s, 3.2, 2, wide ? 455 : 262, wide ? 8 : 6);
    sand(s, end + 1, end + 4);
    s.arc(4, end - 1, s.G - 50, 30);
    if (o.frag) s.fragment((end + 4) / 2, s.G - 130);
    s.go(end + 4.5);
  },
});

/**
 * Bernard-l'ermite (EN29) : un ou deux qui marchent sur le sable, d'un bout à l'autre. On les saute, ou l'on retombe
 * dessus : il rentre dans sa coquille, qui fait rebondir très haut.
 */
export const ermites: Chunk = frame({
  id: 'ermites',
  fiche: { worlds: LAGOON, mechanics: ['bernard-l\'ermite'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : il marche sur un banc de sable entre deux nappes.
  variants: 2,
  width: o => (o.v === 1 ? 21 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 14);
      s.water(15, 16);
      sand(s, 17, 20);
      s.foe('hermit', 11, 8.5, 13.5);
      s.arc(3, 6, s.G - 60, 40);
      s.arc(14, 17, s.G - 60, 40);
      s.jump(3.5, 6.6);
      s.jump(14.4, 17.6);
      s.go(20.5);
      return;
    }
    const n = o.n ?? 1;
    sand(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 3 + 9 * i;
      s.foe('hermit', c + 5.5, c + 1, c + 7.5);
      s.fireflies(c + 1, c + 6, s.G - 30);
    }
    fore(s, 2, 2, 0.7);
    s.go(3.5 + 9 * n);
  },
});

/**
 * Oursins roulants (EN30) : un ou deux, chacun au bout d'une étendue de sable, tourné vers le panda qui arrive. Il se
 * hérisse, puis roule droit devant jusqu'au bout de son chemin ; on l'appâte, puis on saute par-dessus.
 */
export const oursins: Chunk = frame({
  id: 'oursins',
  fiche: { worlds: LAGOON, mechanics: ['oursin roulant'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : l'oursin attend sur un banc haut d'une ligne, après une nappe.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 4 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 17, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      s.foe('urchin', 14, 10.5, 15, s.top(9));
      s.arc(10, 13, s.top(9) - 56, 30);
      s.jump(3.5, 6.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1;
    sand(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('urchin', c + 5, c + 2.5, c + 6);
      s.arc(c + 2, c + 5, s.G - 56, 30);
    }
    s.go(3.5 + 8 * n);
  },
});

/**
 * Anémones claqueuses (EN32) : une ou deux, posées sur le sable. Elles tremblent quand le panda approche, se referment
 * d'un coup, et restent fermées un moment : on les laisse claquer dans le vide, puis on les saute.
 */
export const anemones: Chunk = frame({
  id: 'anemones',
  fiche: { worlds: LAGOON, mechanics: ['anémone claqueuse'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : l'anémone est en haut d'une marche d'une ligne ; des lucioles dorées derrière elle.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 5 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 7);
      sand(s, 8, 17, 9);
      anemone(s, 12, s.top(9));
      s.fireflies(14, 16, s.top(9) - 30, 'gold');
      s.jump(6.2, 8.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1, w = 5 + 8 * n;
    sand(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 3 + 8 * i;
      anemone(s, c + 4.5);
      s.fireflies(c + 6, c + 7, s.G - 30);
    }
    fore(s, 1.5, 4, 0.7);
    s.go(w - 0.5);
  },
});

/**
 * Poissons-globes (EN31) : un ou deux, chacun posé sur le sable. Il se gonfle en voyant le panda, puis bondit trois fois
 * tout rond sur place ; on passe dessous pendant qu'il est en l'air.
 */
export const globes: Chunk = frame({
  id: 'globes',
  fiche: { worlds: LAGOON, mechanics: ['poisson-globe'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : il bondit au milieu d'un banc de sable, entre deux nappes.
  variants: 2,
  width: o => (o.v === 1 ? 20 : 5 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 13);
      s.water(14, 15);
      sand(s, 16, 19);
      puffer(s, 9.5);
      s.arc(3, 6, s.G - 60, 40);
      s.arc(13, 16, s.G - 60, 40);
      s.jump(3.5, 6.6);
      s.jump(13.4, 16.6);
      s.go(19.5);
      return;
    }
    const n = o.n ?? 1, w = 5 + 9 * n;
    sand(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 3 + 9 * i;
      puffer(s, c + 4.5);
      s.fireflies(c + 6, c + 8, s.G - 30);
    }
    s.go(w - 0.5);
  },
});

/** Rochers à oursins (P28) : deux ou trois posés sur le sable, qu'on saute ; des lucioles en arc au-dessus. */
export const rochers: Chunk = frame({
  id: 'rochers',
  fiche: { worlds: LAGOON, mechanics: ['saut'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : trois rochers, plus serrés. Variante 2 : un rocher au pied d'une marche, un autre en haut.
  variants: 3,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    if (o.v === 2) {
      // Le rocher d'en bas se saute sur le plat, deux tuiles avant la marche : un saut qui monte d'une ligne ne franchit
      // pas en plus un rocher.
      sand(s, 0, 7);
      sand(s, 8, 15, 9);
      spikes(s, 4.5);
      spikes(s, 12, s.top(9));
      s.arc(3, 6, s.G - 60, 40);
      s.arc(10, 13, s.top(9) - 50, 40);
      s.jump(3.1, 6.3);
      s.jump(7.1, 8.8);
      s.jump(10.5, 13.8);
      s.go(15.5);
      return;
    }
    if (o.v === 1) {
      sand(s, 0, 17);
      [4.5, 9, 13.5].forEach(c => {
        spikes(s, c);
        s.arc(Math.floor(c) - 1, Math.floor(c) + 2, s.G - 50, 40);
        s.jump(c - 1.5, c + 1.8);
      });
      s.go(17.5);
      return;
    }
    sand(s, 0, 15);
    spikes(s, 5.5);
    spikes(s, 11);
    s.arc(4, 7, s.G - 50, 40);
    s.arc(9, 12, s.G - 50, 40);
    s.jump(4, 7.3);
    s.jump(9.5, 12.8);
    s.go(15.5);
  },
});

/**
 * Bassins à marée (P29, à partir de W08-02) : creusés d'une ligne dans le sable, ils se remplissent puis se vident. On y
 * descend à marée basse, on le traverse sans s'arrêter, on en remonte d'un saut ; le poteau gradué dit où en est l'eau.
 * `frag` : au fond du bassin le plus large, qu'on prend en passant.
 */
export const bassins: Chunk = frame({
  id: 'bassins',
  fiche: { worlds: LAGOON, mechanics: ['marée', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : deux bassins, un banc de sable entre eux, leurs marées décalées. Variante 2 : un bassin plus large.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 16 : 14),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      basin(s, 4, 7);
      sand(s, 8, 9);
      basin(s, 10, 13, 0.5);
      sand(s, 14, 17);
      s.fireflies(5, 6, s.top(11) - 30);
      s.fireflies(11, 12, s.top(11) - 30);
      if (o.frag) s.fragment(12, s.top(11) - 40);
      s.tideWait(3.3);
      s.go(7.4);
      s.jump(7.5, 8.7);
      s.tideWait(9.3);
      s.go(13.4);
      s.jump(13.5, 14.8);
      s.go(17.5);
      return;
    }
    const end = o.v === 2 ? 10 : 8;
    sand(s, 0, 3);
    basin(s, 4, end);
    sand(s, end + 1, end + 5);
    s.fireflies(5, end - 1, s.top(11) - 30);
    if (o.frag) s.fragment((4 + end + 1) / 2, s.top(11) - 40);
    s.tideWait(3.3);
    s.go(end + 0.4);
    s.jump(end + 0.5, end + 1.8);
    s.go(end + 5.5);
  },
});

/**
 * Bulles porteuses (W08-03) : un coquillage ouvert souffle une colonne de bulles qui porte le panda jusqu'à un récif haut,
 * d'où l'on redescend sur le sable. `frag` : un fragment au-dessus du récif, à prendre d'un saut.
 */
export const colonnes: Chunk = frame({
  id: 'colonnes',
  fiche: { worlds: LAGOON, mechanics: ['bulles porteuses'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un récif plus haut d'une ligne et plus long, des lucioles dorées dessus.
  variants: 2,
  width: o => (o.v === 1 ? 20 : 17),
  build(s, o) {
    const hi = o.v === 1, row = hi ? 5 : 6, c1 = hi ? 13 : 11, w = hi ? 20 : 17;
    sand(s, 0, w - 1);
    s.block(7, c1, row, 9);
    column(s, 5, s.top(row) - 90);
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
 * Bulle d'air (à partir de W08-04) : une nappe d'eau trop large pour un saut. La lanterne enferme le panda dans une bulle,
 * qui flotte sur l'eau quelques secondes : on traverse sans s'arrêter. `frag` : au-dessus du milieu de la nappe.
 */
export const bulle: Chunk = frame({
  id: 'bulle',
  fiche: { worlds: LAGOON, mechanics: ['bulle d\'air', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une nappe plus large. Variante 2 : deux nappes, un banc de sable entre elles ; une bulle pour chacune.
  variants: 3,
  width: o => (o.v === 2 ? 19 : o.v === 1 ? 14 : 13),
  build(s, o) {
    if (o.v === 2) {
      sand(s, 0, 2);
      s.water(3, 7);
      sand(s, 8, 10);
      s.water(11, 15);
      sand(s, 16, 18);
      s.fireflies(3, 7, s.G - 40);
      s.fireflies(11, 15, s.G - 40);
      if (o.frag) s.fragment(13.5, s.G - 40);
      s.pulse(2.3);
      s.go(9);
      s.pulse(10.3);
      s.go(18.5);
      return;
    }
    const end = o.v === 1 ? 9 : 8;
    sand(s, 0, 2);
    s.water(3, end);
    sand(s, end + 1, end + 4);
    s.fireflies(3, end, s.G - 40);
    if (o.frag) s.fragment((3 + end + 1) / 2, s.G - 40);
    fore(s, 1, 2, 0.7);
    s.pulse(2.3);
    s.go(end + 4.5);
  },
});

/**
 * Courant marin (P27, à partir de W08-05) après une nappe : l'eau se trouble, puis file vers la nappe. Quand elle se
 * trouble, on s'accroupit pour résister ; on ne saute la nappe que si le calme dure tout le saut. `hard` : une seconde
 * zone, décalée dans son cycle.
 */
export const courants: Chunk = frame({
  id: 'courants',
  fiche: { worlds: LAGOON, mechanics: ['courant marin', 'accroupi', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => (o.hard ? 26 : 18),
  build(s, o) {
    sand(s, 0, 3);
    s.water(4, 5);
    const end = o.hard ? 25 : 17;
    sand(s, 6, end);
    current(s, 6, 15);
    if (o.hard) current(s, 17, 24, 0.5);
    s.arc(3, 6, s.G - 60, 40);
    s.fireflies(9, 13, s.G - 30);
    if (o.hard) s.fireflies(19, 22, s.G - 30);
    fore(s, 1.5, 4, 0.7);
    s.jump(3.5, 6.6);
    s.go(end + 0.5);
  },
});

/**
 * Récif à rallumer (O29, à partir de W08-06) : deux coraux éteints, l'un sur la rive, l'autre sur un rocher ; la lanterne
 * les rallume, et la longue planche se met à faire la navette sur la nappe. `frag` : au-dessus de la nappe.
 */
export const recif: Chunk = frame({
  id: 'recif',
  fiche: { worlds: LAGOON, mechanics: ['corail', 'lanterne', 'plateforme mobile'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un seul corail, sur la rive ; la planche est une dalle de sable.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 20),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 4);
      s.water(5, 13);
      const m = raft(s, 6.4, 2, 6.4 * 48, 7);
      s.relay(2.5, s.G, m);
      sand(s, 14, 17);
      s.arc(7, 12, s.G - 50, 30);
      if (o.frag) s.fragment(9.5, s.G - 130);
      s.pulse(3.2);
      s.go(17.5);
      return;
    }
    // Le second corail est sur un rocher haut d'une ligne : on y monte d'un saut.
    sand(s, 0, 6);
    s.block(4, 6, 9, 9);
    s.water(7, 15);
    // La planche (112 u) part contre la rive et touche la rive d'arrivée au bout de sa course.
    const m = raft(s, 8.2, 2, 6.3 * 48, 7);
    s.relay(1.8, s.G, m);
    s.relay(5.2, s.top(9), m);
    sand(s, 16, 19);
    s.arc(9, 14, s.G - 50, 30);
    if (o.frag) s.fragment(11.5, s.G - 130);
    s.pulse(1.8);
    s.jump(2.6, 4.6);
    s.pulse(5.2);
    s.go(19.5);
  },
});

/**
 * Dalles de nacre au-dessus d'une nappe : deux, que la lanterne fait tenir quelques secondes ; la seconde se rallume depuis
 * la première. `frag` : au-dessus de la seconde.
 */
export const nacre: Chunk = frame({
  id: 'nacre',
  fiche: { worlds: LAGOON, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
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
 * Chemin de nacre : trois dalles en escalier sur une longue nappe, que seule la lanterne fait paraître ; on la relance de
 * dalle en dalle. `frag` : au-dessus de la dernière.
 */
export const cheminNacre: Chunk = frame({
  id: 'cheminNacre',
  fiche: { worlds: LAGOON, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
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
 * Grotte sous le sable : trois dalles du passage secret de la lagune que la lanterne effrite ; dessous, un coffre et des
 * lucioles, deux planches pour remonter.
 */
export const grotte: Chunk = {
  id: 'lagune-grotte',
  fiche: { worlds: LAGOON, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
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
        // contre le coin de la rive et rechute dans la grotte.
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
  id: 'lagune-cachette',
  fiche: { worlds: LAGOON, mechanics: ['secret', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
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
    s.add('decor', chest, s.top(row) - 10, { sheet: 'lg_fg', frame: 0, layer: 'front', scale: 0.9 });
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

/** Une longue planche qui fait la navette sur une nappe, puis un bernard-l'ermite sur le sable d'arrivée. */
export const ermiteRadeau: Chunk = frame({
  id: 'ermiteRadeau',
  fiche: { worlds: LAGOON, mechanics: ['plateforme mobile', 'bernard-l\'ermite'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 1);
    s.water(2, 9);
    raft(s, 3.2, 2, 262, 6);
    sand(s, 10, 21);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('hermit', 17, 13, 20);
    s.go(21.5);
  },
});

/** Un bassin à marée, puis un oursin roulant sur le sable d'arrivée. */
export const oursinBassin: Chunk = frame({
  id: 'oursinBassin',
  fiche: { worlds: LAGOON, mechanics: ['marée', 'oursin roulant'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    sand(s, 0, 3);
    basin(s, 4, 7);
    sand(s, 8, 23);
    s.fireflies(5, 6, s.top(11) - 30);
    s.foe('urchin', 20, 15.5, 21);
    s.arc(15, 18, s.G - 56, 30);
    s.tideWait(3.3);
    s.go(7.4);
    s.jump(7.5, 8.8);
    s.go(23.5);
  },
});

/** Un rocher à oursins à sauter, puis une anémone claqueuse plus loin. */
export const anemoneRochers: Chunk = frame({
  id: 'anemoneRochers',
  fiche: { worlds: LAGOON, mechanics: ['saut', 'anémone claqueuse'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 21);
    spikes(s, 5);
    s.arc(4, 7, s.G - 50, 40);
    s.jump(3.5, 6.8);
    anemone(s, 15.5);
    s.fireflies(17, 19, s.G - 30);
    s.go(21.5);
  },
});

/** Une nappe à traverser dans la bulle d'air, puis un poisson-globe sur le sable d'arrivée (à partir de W08-04). */
export const globeBulle: Chunk = frame({
  id: 'globeBulle',
  fiche: { worlds: LAGOON, mechanics: ['bulle d\'air', 'lanterne', 'poisson-globe'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 2);
    s.water(3, 7);
    sand(s, 8, 21);
    s.fireflies(3, 7, s.G - 40);
    puffer(s, 15.5);
    s.pulse(2.3);
    s.go(21.5);
  },
});

/** Un courant marin, puis une anémone claqueuse au bout de la zone (à partir de W08-05). */
export const anemoneCourant: Chunk = frame({
  id: 'anemoneCourant',
  fiche: { worlds: LAGOON, mechanics: ['courant marin', 'accroupi', 'anémone claqueuse'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 26,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 5);
    sand(s, 6, 25);
    current(s, 6, 14);
    s.arc(3, 6, s.G - 60, 40);
    anemone(s, 20.5);
    s.fireflies(22, 24, s.G - 30);
    s.jump(3.5, 6.6);
    s.go(25.5);
  },
});

// ── Chapitre 2, au crépuscule (W08-11 à W08-19) : la mouette de corail (EN55, perchée sur un pilier de coquilles, elle
// pique là où elle a vu le panda : comme le corbeau-brindilles) et la crevette sauteuse (EN56, elle se ramasse puis
// bondit en arc vers le panda : comme la grenouille de nacre), seules puis mêlées à ce que le chapitre 1 a appris.

/**
 * Mouettes de corail (EN55) : une ou deux, chacune sur son pilier de coquilles au début d'une étendue de sable de dix
 * tuiles. Le panda passé dessous, elle pique là où elle le voit : qui ne s'arrête pas passe. Les lucioles se prennent d'un
 * saut, sans s'arrêter.
 */
export const mouettes: Chunk = frame({
  id: 'mouettes',
  fiche: { worlds: LAGOON, mechanics: ['mouette de corail'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : la mouette garde un banc de sable entre deux nappes.
  variants: 2,
  width: o => (o.v === 1 ? 20 : 2 + 10 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 13);
      s.water(14, 15);
      sand(s, 16, 19);
      s.foe('gull', 8, 6.5, 13.5);
      s.arc(3, 6, s.G - 60, 40);
      s.arc(13, 16, s.G - 60, 40);
      if (o.frag) s.fragment(11, s.G - 100);
      s.jump(3.5, 6.6);
      s.jump(13.4, 16.6);
      s.go(19.5);
      return;
    }
    const n = o.n ?? 1, w = 2 + 10 * n;
    sand(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 1 + 10 * i;
      s.foe('gull', c + 2, c + 0.5, c + 9.5);
      s.arc(c + 5, c + 7, s.G - 70, 24);
    }
    if (o.frag) s.fragment(w - 2.5, s.G - 100);
    fore(s, w - 1.5, 4, 0.7);
    s.go(w - 0.5);
  },
});

/**
 * Crevettes sauteuses (EN56) : une ou deux sur le sable, qui se ramassent quand le panda approche, puis bondissent en arc
 * vers lui. On s'écarte, on la laisse retomber, on passe pendant qu'elle reprend son souffle.
 */
export const crevettes: Chunk = frame({
  id: 'crevettes',
  fiche: { worlds: LAGOON, mechanics: ['crevette sauteuse'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : la crevette attend sur un banc haut d'une ligne, après une nappe.
  variants: 2,
  width: o => (o.v === 1 ? 17 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      sand(s, 0, 3);
      s.water(4, 5);
      sand(s, 6, 16, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      s.foe('shrimp', 12, 9, 14.5, s.top(9));
      s.fireflies(7, 9, s.top(9) - 30);
      if (o.frag) s.fragment(15, s.top(9) - 100);
      s.jump(3.5, 6.6);
      s.go(16.5);
      return;
    }
    const n = o.n ?? 1, w = 6 + 8 * n;
    sand(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      s.foe('shrimp', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
      s.fireflies(2 + 8 * i, 3 + 8 * i, s.G - 30);
    }
    if (o.frag) s.fragment(w - 2, s.G - 100);
    fore(s, 1, 2, 0.7);
    s.go(w - 0.5);
  },
});

/** Une longue planche qui fait la navette sur une nappe, puis une mouette sur son pilier, sur le sable d'arrivée. */
export const mouetteRadeau: Chunk = frame({
  id: 'mouetteRadeau',
  fiche: { worlds: LAGOON, mechanics: ['plateforme mobile', 'mouette de corail'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 1);
    s.water(2, 9);
    raft(s, 3.2, 2, 262, 6);
    sand(s, 10, 21);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('gull', 13, 11.5, 20.5);
    s.arc(16, 18, s.G - 70, 24);
    s.go(21.5);
  },
});

/** Un bassin à marée, puis une crevette sauteuse sur le sable d'arrivée. */
export const crevetteBassin: Chunk = frame({
  id: 'crevetteBassin',
  fiche: { worlds: LAGOON, mechanics: ['marée', 'crevette sauteuse'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    sand(s, 0, 3);
    basin(s, 4, 7);
    sand(s, 8, 21);
    s.fireflies(5, 6, s.top(11) - 30);
    s.foe('shrimp', 16, 13.5, 18.5);
    s.fireflies(19, 20, s.G - 30);
    s.tideWait(3.3);
    s.go(7.4);
    s.jump(7.5, 8.8);
    s.go(21.5);
  },
});

/** Une mouette sur son pilier, puis une crevette sauteuse plus loin : ne pas s'arrêter sous l'une, s'écarter de l'autre. */
export const mouetteCrevette: Chunk = frame({
  id: 'mouetteCrevette',
  fiche: { worlds: LAGOON, mechanics: ['mouette de corail', 'crevette sauteuse'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    sand(s, 0, 23);
    s.foe('gull', 3, 1.5, 10.5);
    s.arc(6, 8, s.G - 70, 24);
    s.foe('shrimp', 18, 15.5, 20.5);
    s.fireflies(21, 22, s.G - 30);
    s.go(23.5);
  },
});

/** Une crevette sauteuse sur un banc de sable entre deux nappes : on attend son bond, puis on passe. */
export const crevetteIlot: Chunk = frame({
  id: 'crevetteIlot',
  fiche: { worlds: LAGOON, mechanics: ['crevette sauteuse', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 20,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 5);
    sand(s, 6, 13);
    s.water(14, 15);
    sand(s, 16, 19);
    s.foe('shrimp', 11, 8.5, 12.5);
    s.arc(3, 6, s.G - 60, 40);
    s.arc(13, 16, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(13.4, 16.6);
    s.go(19.5);
  },
});

/** Une nappe à traverser dans la bulle d'air, puis une mouette sur son pilier (à partir de W08-04). */
export const mouetteBulle: Chunk = frame({
  id: 'mouetteBulle',
  fiche: { worlds: LAGOON, mechanics: ['bulle d\'air', 'lanterne', 'mouette de corail'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    sand(s, 0, 2);
    s.water(3, 7);
    sand(s, 8, 23);
    s.fireflies(3, 7, s.G - 40);
    s.foe('gull', 12, 10.5, 19.5);
    s.arc(15, 17, s.G - 70, 24);
    s.pulse(2.3);
    s.go(23.5);
  },
});

/** Une crevette sauteuse, puis un poisson-globe plus loin : s'écarter du bond de l'une, passer sous les bonds de l'autre. */
export const crevetteGlobe: Chunk = frame({
  id: 'crevetteGlobe',
  fiche: { worlds: LAGOON, mechanics: ['crevette sauteuse', 'poisson-globe'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 26,
  build(s) {
    sand(s, 0, 25);
    s.foe('shrimp', 7, 4.5, 9.5);
    s.fireflies(2, 3, s.G - 30);
    puffer(s, 18.5);
    s.fireflies(20, 22, s.G - 30);
    s.go(25.5);
  },
});

/** Un courant marin, puis une mouette sur son pilier au bout de la zone (à partir de W08-05). */
export const mouetteCourant: Chunk = frame({
  id: 'mouetteCourant',
  fiche: { worlds: LAGOON, mechanics: ['courant marin', 'accroupi', 'mouette de corail'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 28,
  build(s) {
    sand(s, 0, 3);
    s.water(4, 5);
    sand(s, 6, 27);
    current(s, 6, 14);
    s.arc(3, 6, s.G - 60, 40);
    s.foe('gull', 18, 16.5, 26.5);
    s.arc(21, 23, s.G - 70, 24);
    s.jump(3.5, 6.6);
    s.go(27.5);
  },
});

/** Tous les tronçons de la lagune des coraux. */
export const LAGOON_CHUNKS: Chunk[] = [entree, balise, sortie, nappes, radeaux, ermites, oursins, anemones, globes, rochers,
  bassins, colonnes, bulle, courants, recif, nacre, cheminNacre, grotte, cachette, ermiteRadeau, oursinBassin, anemoneRochers,
  globeBulle, anemoneCourant, mouettes, crevettes, mouetteRadeau, crevetteBassin, mouetteCrevette, crevetteIlot,
  mouetteBulle, crevetteGlobe, mouetteCourant];
