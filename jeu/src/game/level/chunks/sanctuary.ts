// Tronçons du sanctuaire des lanternes perdues (monde 10), pour les niveaux des chapitres 1 et 2 (W10-01 à W10-09,
// W10-11 à W10-19). Le sanctuaire est fait de dalles d'ivoire au liseré d'or posées sur la maçonnerie ivoire, entre les
// bassins d'eau sombre : y tomber, c'est revenir à la balise. Tous les tronçons entrent et sortent sur la pierre de la
// ligne 10 : ils se raccordent sans tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du monde : la lanterne errante (EN37, elle patrouille : comme la fourmi de cuivre), le papillon de cendre
// (EN38, il traverse son couloir à hauteur de tête : comme la boule de suie), la statuette éveillée (EN39, elle bondit
// vers le panda : comme le chaudron), le voile d'oubli (EN40, il se ramasse puis glisse au ras du sol : comme l'oursin) ;
// les dalles qui font la navette, les plateformes lumineuses (W10-07), les dalles de mémoire (W10-06 : elles se défont
// en poussière d'or sous le poids, puis se refont), les dalles qui s'effondrent (P35), les pics de cristal (P33), les
// pendules (P34), les portes rondes (W10-06 : la lanterne les ouvre, une dalle se met en marche), les lanternes
// ancestrales à rallumer (O31) ; à partir de W10-03, la mémoire des lanternes (FX35) : elle rallume les
// lanternes-souvenirs, qui tendent un pont de lumière sur les bassins. Au chapitre 2, la nuit : le miroir errant (EN59,
// il tourne sur lui-même puis fonce : comme le tourbillon) et la lueur égarée (EN60, elle file d'un bout à l'autre de son
// vol : comme l'étincelle errante).
import { SECRET, BREAKABLE, type EntityDef, type EntityType } from '../types';
import { framed, type Chunk, type Floor, type Opts, type Section } from './kit';

const SANCT = [10];

/** Pierre du sanctuaire des colonnes c0 à c1 : pleine jusqu'en bas du niveau, surface en haut de la ligne `row`. */
const stone = (s: Section, c0: number, c1: number, row = 10) => s.ground(c0, c1, row);
const stones: Floor = (s, c0, c1, row = 10) => stone(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, stones, true);
/**
 * Gardien de la rive : avec `foe`, l'épreuve se prolonge de GUARD_W colonnes de pierre où patrouille un habitant du
 * sanctuaire, à la manière de son propre tronçon (les lanternes, les papillons, etc.), passé l'épreuve. Le sanctuaire est
 * le plus peuplé des mondes (une douzaine d'habitants au moins par niveau) : ses épreuves ne restent pas désertes.
 */
const GUARD_W = 10;
const GUARD: Partial<Record<EntityType, (s: Section) => void>> = {
  lantern: s => { s.foe('lantern', 6, 3, 8.5); s.arc(4, 7, s.G - 60, 30); },
  ashmoth: s => { s.foe('ashmoth', 5, 2.5, 8); s.fireflies(3, 7, s.G - 16); },
  statue: s => { s.foe('statue', 6.5, 4.5, 9); s.fireflies(2, 3, s.G - 30); },
  shroud: s => { s.foe('shroud', 7, 4.5, 8); s.arc(4, 7, s.G - 56, 30); },
  glass: s => { s.foe('glass', 6.5, 4.5, 9); s.fireflies(2, 3, s.G - 30); },
  wisp: s => { s.foe('wisp', 5, 2.5, 8.5); s.fireflies(3, 7, s.G - 16); },
};
const guard = (ch: Chunk): Chunk => ({
  ...ch,
  width: o => ch.width({ ...o, foe: undefined }) + (o.foe ? GUARD_W : 0),
  build(s, o: Opts) {
    const w = ch.width({ ...o, foe: undefined });
    ch.build(s, { ...o, foe: undefined });
    if (!o.foe) return;
    const g = s.sub(w), place = GUARD[o.foe];
    if (!place) throw new Error(`pas de gardien de rive ${o.foe}`);
    stone(g, 0, GUARD_W - 1);
    place(g);
    g.go(GUARD_W - 0.5);
  },
});
/** Avant-plan du sanctuaire, en bas de l'écran : rideau (1), colonne brisée (3), branche (4) de W10-14. */
const fore = (s: Section, col: number, frame: 1 | 3 | 4, scale = 0.8) =>
  s.add('decor', col, s.top(13) + 20, { sheet: 'sa_fg', frame, layer: 'front', scale });
/** Dalle qui fait la navette : `kind` 0 dalle, 1 console, 2 longue dalle (W10-02) ; elle part de `col` (son milieu). */
const slab = (s: Section, col: number, kind: 0 | 1 | 2, dx: number, period: number, dy = 0, phase = 0): EntityDef =>
  s.add('mover', col, s.G, { kind, dx, dy, period, ...(phase ? { phase } : {}) });
/** Dalle de mémoire posée sur un bassin, des colonnes `col` à `col` + 1 : elle se défait sous le poids, puis se refait. */
const memory = (s: Section, col: number) => s.add('fragile', col + 1, s.G, { kind: 1 });
/** Dalle qui s'effondre (P35), des colonnes `col` à `col` + 1 : fendue de pourpre sous le poids, elle tombe. */
const crumble = (s: Section, col: number) => s.add('fragile', col + 1, s.G, { kind: 2 });
/** Pic de cristal pâle (P33), posé au sol. */
const spike = (s: Section, col: number, y = s.G) => s.add('spikes', col, y, { frame: 0 });
/**
 * Pendule (P34) sous un plafond de quatre lignes : au milieu de sa course, sa boule passe à hauteur de tête (un panda
 * accroupi passe dessous) ; aux deux bouts, elle remonte au-dessus du panda. `period` : son aller et retour (s).
 */
const pendulum = (s: Section, col: number, period: number, phase = 0) =>
  s.add('crusher', col, s.top(4), { kind: 4, h: 220, period, phase });

/** Entrée : rien à craindre, quelques lucioles, une colonne brisée devant. */
export const entree: Chunk = {
  id: 'sanct-entree',
  fiche: { worlds: SANCT, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    stone(s, 0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
    fore(s, 7, 3);
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'sanct-balise',
  fiche: { worlds: SANCT, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    stone(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'sanct-sortie',
  fiche: { worlds: SANCT, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    stone(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    fore(s, 3, 1, 0.7);
    s.go(7.2);
  },
};

/** Bassins à sauter. `frag` : un fragment au-dessus de la pierre du milieu. */
export const bassins: Chunk = guard(frame({
  id: 'bassins',
  fiche: { worlds: SANCT, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un palier haut d'une ligne entre deux bassins. Variante 2 : trois bassins et deux plots d'une tuile,
  // puis une marche et un massif ; dans son flanc droit, un bloc d'ivoire fendu (bloc cassable du sanctuaire) ferme une
  // niche de lucioles dorées, qu'une roulade lancée depuis le bout de la pierre ouvre (en revenant sur ses pas).
  variants: 3,
  width: o => (o.v === 2 ? 24 : 15),
  build(s, o) {
    if (o.v === 2) {
      stone(s, 0, 3);
      s.water(4, 5);
      stone(s, 6, 6);
      s.water(7, 8);
      stone(s, 9, 9);
      s.water(10, 11);
      stone(s, 12, 23);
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
    // Le palier haut (variante 1) ne laisse qu'une case d'eau à franchir en montant : sauter deux cases pour monter d'une
    // ligne ne passe pas depuis l'arrêt au bord. On en redescend par-dessus deux cases, comme dans la variante 0.
    const hi = o.v === 1, mid = hi ? 9 : 10, up = hi ? 5 : 6;
    stone(s, 0, 3);
    s.water(4, up - 1);
    stone(s, up, 8, mid);
    s.water(9, 10);
    stone(s, 11, 14);
    s.arc(3, up, s.top(mid) - 60, 40);
    s.arc(8, 11, s.top(mid) - 60, 40);
    if (o.frag) s.fragment(7, s.top(mid) - 100);
    s.jump(3.5, up + 0.6);
    if (o.frag) { s.go(7); s.opt(() => s.jump(7, 7)); }
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
}));

/** Dalles qui font la navette sur un large bassin ; on y monte en marchant. */
export const dalles: Chunk = guard(frame({
  id: 'sanct-dalles',
  fiche: { worlds: SANCT, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un bassin plus large, un plus long voyage. Variante 2 : deux petites dalles l'une après l'autre, un plot
  // de pierre entre elles.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      stone(s, 0, 1);
      s.water(2, 7);
      // Au bout de sa course, chaque dalle (66 u, lue par son milieu) s'arrête à 12 u du plot : on en descend sans sauter
      // (à 23 u, un panda arrêté au bout de la dalle devait faire un vrai pas au-dessus de l'eau au moment où elle repart).
      slab(s, 2.75, 0, 207, 4.6);
      stone(s, 8, 9);
      s.water(10, 16);
      slab(s, 10.75, 0, 255, 5.2, 0, 0.5);
      stone(s, 17, 19);
      s.arc(3, 6, s.G - 50, 30);
      s.arc(11, 15, s.G - 50, 30);
      if (o.frag) s.fragment(13, s.G - 120);
      s.go(19.5);
      return;
    }
    const wide = o.v === 1, end = wide ? 13 : 9;
    stone(s, 0, 1);
    s.water(2, end);
    // La longue dalle (118 u) touche la rive de départ au bout de sa course et celle d'arrivée à l'autre bout.
    slab(s, 3.2, 2, wide ? 449 : 257, wide ? 8 : 6);
    stone(s, end + 1, end + 4);
    s.arc(4, end - 1, s.G - 50, 30);
    if (o.frag) s.fragment((end + 4) / 2, s.G - 130);
    s.go(end + 4.5);
  },
}));

/** Lanternes errantes (EN37) : une ou deux qui patrouillent sur la pierre, d'un bout à l'autre. */
export const lanternes: Chunk = frame({
  id: 'lanternes',
  fiche: { worlds: SANCT, mechanics: ['lanterne errante'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : un bassin à sauter au milieu, une lanterne de chaque côté.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      stone(s, 0, 9);
      s.water(10, 11);
      stone(s, 12, 21);
      s.foe('lantern', 6, 3, 8.5);
      // Celle d'après patrouille à trois cases du bassin : on se reçoit du saut sans l'avoir sous les pattes.
      s.foe('lantern', 17, 15, 20.5);
      s.arc(9, 12, s.G - 60, 40);
      s.jump(9.4, 12.6);
      s.go(21.5);
      return;
    }
    const n = o.n ?? 1;
    stone(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('lantern', c + 5, c + 2, c + 7.5);
      s.arc(c + 3, c + 6, s.G - 60, 30);
    }
    s.go(3.5 + 9 * n);
  },
});

/** Papillons de cendre (EN38) : chacun traverse son couloir d'un trait, à hauteur de tête ; on s'accroupit, ou on le calme. */
export const papillons: Chunk = frame({
  id: 'papillons',
  fiche: { worlds: SANCT, mechanics: ['papillon de cendre', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 9 * n;
    stone(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('ashmoth', c + 4, c + 1.5, c + 7);
      s.fireflies(c + 2, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/**
 * Statuettes éveillées (EN39) : une ou deux sur la pierre, qui bondissent vers le panda qui approche ; on s'écarte, puis
 * on passe pendant qu'elle reprend son souffle.
 */
export const statuettes: Chunk = frame({
  id: 'statuettes',
  fiche: { worlds: SANCT, mechanics: ['statuette éveillée'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : un bassin à sauter, puis la statuette qui attend sur la pierre, au même niveau.
  variants: 2,
  width: o => (o.v === 1 ? 17 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      stone(s, 0, 3);
      s.water(4, 5);
      stone(s, 6, 16);
      s.arc(3, 6, s.G - 60, 40);
      s.foe('statue', 12.5, 10, 14.5);
      s.fireflies(7, 9, s.G - 30);
      s.jump(3.5, 6.6);
      s.go(16.5);
      return;
    }
    const n = o.n ?? 1;
    stone(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) {
      s.foe('statue', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
      s.fireflies(2 + 8 * i, 3 + 8 * i, s.G - 30);
    }
    s.go(5.5 + 8 * n);
  },
});

/**
 * Voiles d'oubli (EN40) : un ou deux, posés sur la pierre ; quand le panda approche, le voile se ramasse puis glisse au
 * ras du sol droit devant lui, et s'arrête au bout de sa course : on le saute.
 */
export const voiles: Chunk = frame({
  id: 'voiles',
  fiche: { worlds: SANCT, mechanics: ['voile d\'oubli'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : le voile attend sur un palier haut d'une ligne, après un bassin. Le bassin n'a qu'une case : un saut
  // montant au-dessus de deux cases d'eau ne passe qu'avec de l'élan (sans élan, le panda heurte le flanc du palier).
  variants: 2,
  width: o => (o.v === 1 ? 18 : 4 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      stone(s, 0, 4);
      s.water(5, 5);
      stone(s, 6, 17, 9);
      s.arc(4, 6, s.top(9) - 60, 40);
      s.foe('shroud', 14, 10.5, 15, s.top(9));
      s.arc(10, 13, s.top(9) - 56, 30);
      s.jump(4.5, 6.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1;
    stone(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('shroud', c + 5, c + 2.5, c + 6);
      s.arc(c + 2, c + 5, s.G - 56, 30);
    }
    s.go(3.5 + 8 * n);
  },
});

/**
 * Dalles de mémoire (W10-06) : posées bord à bord sur un bassin, chacune se défait en poussière d'or sous le poids, puis
 * se refait un peu plus tard. On les traverse sans s'arrêter.
 */
export const souvenirs: Chunk = guard(frame({
  id: 'souvenirs',
  fiche: { worlds: SANCT, mechanics: ['dalle de mémoire'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : quatre dalles. Variante 2 : deux dalles, un plot, deux dalles.
  variants: 3,
  width: o => (o.v === 1 ? 16 : o.v === 2 ? 17 : 14),
  build(s, o) {
    if (o.v === 2) {
      stone(s, 0, 3);
      s.water(4, 7);
      for (let i = 0; i < 2; i++) memory(s, 4 + 2 * i);
      stone(s, 8, 8);
      s.water(9, 12);
      for (let i = 0; i < 2; i++) memory(s, 9 + 2 * i);
      stone(s, 13, 16);
      s.fireflies(4, 7, s.G - 34);
      s.fireflies(9, 12, s.G - 34);
      s.go(16.5);
      return;
    }
    const n = o.v === 1 ? 4 : 3, end = 4 + 2 * n;
    stone(s, 0, 3);
    s.water(4, end - 1);
    for (let i = 0; i < n; i++) memory(s, 4 + 2 * i);
    stone(s, end, end + 3);
    s.fireflies(4, end - 1, s.G - 34);
    s.go(end + 3.5);
  },
}));

/**
 * Dalles qui s'effondrent (P35) : sur un bassin, chacune se fend de pourpre sous le poids et tombe un instant plus tard ;
 * elle se refait ensuite. On les traverse d'une traite. `frag` : un fragment au-dessus du bassin.
 */
export const effondrees: Chunk = guard(frame({
  id: 'effondrees',
  fiche: { worlds: SANCT, mechanics: ['dalle qui s\'effondre'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : la rive d'arrivée plus haute d'une ligne : on saute de la dernière dalle.
  variants: 2,
  width: () => 15,
  build(s, o) {
    const hi = o.v === 1;
    stone(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) crumble(s, 4 + 2 * i);
    stone(s, 10, 14, hi ? 9 : 10);
    s.fireflies(4, 9, s.G - 34);
    if (o.frag) s.fragment(7, s.G - 120);
    if (hi) { s.go(8.6); s.jump(8.8, 11); }
    s.go(14.5);
  },
}));

/**
 * Plateformes lumineuses (W10-07) au-dessus d'un bassin : deux, que la lanterne fait tenir quelques secondes ; on la
 * relance de l'une à l'autre. `frag` : au-dessus de la seconde.
 */
export const lumieres: Chunk = guard(frame({
  id: 'lumieres',
  fiche: { worlds: SANCT, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde plus haute, d'où l'on redescend sur la pierre.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    stone(s, 0, 2);
    s.water(3, 10);
    stone(s, 11, 13);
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
}));

/**
 * Escalier de lumière : trois plateformes lumineuses en escalier au-dessus d'un long bassin, que seule la lanterne fait
 * paraître ; on la relance de marche en marche. `frag` : au-dessus de la dernière.
 */
export const escalier: Chunk = guard(frame({
  id: 'sanct-escalier',
  fiche: { worlds: SANCT, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : les marches montent puis redescendent.
  variants: 2,
  width: () => 17,
  build(s, o) {
    const ys = o.v === 1 ? [40, 90, 40] : [40, 70, 100];
    stone(s, 0, 2);
    s.water(3, 13);
    stone(s, 14, 16);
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
}));

/**
 * Lanterne-souvenir au bord d'un bassin (à partir de W10-03) : la mémoire des lanternes la rallume, et elle tend un pont
 * de lumière sur l'eau le temps de sa lueur. `hard` : deux lanternes et deux ponts à la suite, le second plus bref.
 * `frag` : au-dessus du pont.
 */
export const ponts: Chunk = guard(frame({
  id: 'ponts',
  fiche: { worlds: SANCT, mechanics: ['mémoire des lanternes', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la lanterne sur une rive haute, un pont qui redescend vers une rive basse plus loin.
  variants: 2,
  width: o => (o.hard ? 20 : o.v === 1 ? 15 : 13),
  build(s, o) {
    if (o.v === 1 && !o.hard) {
      stone(s, 0, 1);
      stone(s, 2, 4, 9);
      const m = s.prism(3.4, s.top(9), 6);
      s.water(5, 10);
      s.bridge(5, 10, m);
      stone(s, 11, 14);
      if (o.frag) s.fragment(8, s.G - 92);
      s.jump(1.2, 2.6);
      s.pulse(2.8);
      if (o.frag) s.opt(() => s.jump(8 - 79 / 48, 8 + 79 / 48));
      s.go(14.5);
      return;
    }
    stone(s, 0, 2);
    const ma = s.prism(1.8, s.G, 6);
    s.water(3, 8);
    s.bridge(3, 8, ma);
    if (o.frag) s.fragment(6, s.G - 92);
    s.pulse(1.3);
    if (o.frag) s.opt(() => s.jump(6 - 79 / 48, 6 + 79 / 48));
    if (!o.hard) { stone(s, 9, 12); s.go(12); return; }
    stone(s, 9, 11);
    const mb = s.prism(10.8, s.G, 4.5);
    s.water(12, 16);
    s.bridge(12, 16, mb);
    stone(s, 17, 19);
    s.pulse(10.2);
    s.go(19);
  },
}));

/**
 * Chaîne de souvenirs (à partir de W10-03) : deux lanternes-souvenirs, l'une sur la rive, l'autre au bout d'un premier pont ;
 * rallumée, la première réveille la seconde, et deux ponts de lumière se suivent au-dessus d'un long bassin.
 */
export const souvenance: Chunk = guard(frame({
  id: 'souvenance',
  fiche: { worlds: SANCT, mechanics: ['mémoire des lanternes', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 19,
  build(s, o) {
    stone(s, 0, 2);
    const ma = s.prism(1.8, s.G, 7);
    s.water(3, 7);
    s.bridge(3, 7, ma);
    stone(s, 8, 9);
    // La seconde, à 6 tuiles de la première (moins que la portée de la résonance) : elle s'éveille après elle.
    const mb = s.prism(8.5, s.G, 7);
    s.water(10, 14);
    s.bridge(10, 14, mb);
    stone(s, 15, 18);
    s.fireflies(4, 6, s.G - 40);
    if (o.frag) s.fragment(12, s.G - 92);
    s.pulse(1.3);
    if (o.frag) s.opt(() => s.jump(12 - 79 / 48, 12 + 79 / 48));
    s.go(18.5);
  },
}));

/**
 * Pendules (P34) : un ou deux sous un plafond, huit tuiles l'un de l'autre. La boule balaie le passage à hauteur de
 * tête ; on passe quand elle est remontée de l'autre côté. `frag` : sous le premier, à prendre d'un saut.
 */
export const pendules: Chunk = guard(frame({
  id: 'pendules',
  fiche: { worlds: SANCT, mechanics: ['pendule'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 8 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 8 + 8 * n;
    stone(s, 0, w - 1);
    s.ceiling(2, w - 3);
    for (let i = 0; i < n; i++) pendulum(s, 5.5 + 8 * i, o.hard ? 3.0 : 3.4, (i * 0.37) % 1);
    s.fireflies(1, 2, s.G - 30);
    if (n > 1) s.fireflies(9, 10, s.G - 30, 'gold');
    s.go(w - 0.5);
  },
}));

/** Pics de cristal pâle (P33) : deux ou trois posés au sol, qu'on saute ; des lucioles en arc au-dessus de chacun. */
export const pics: Chunk = guard(frame({
  id: 'pics',
  fiche: { worlds: SANCT, mechanics: ['saut'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : trois pics, plus serrés. Variante 2 : une marche, un pic en haut, un pic au pied de la descente.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 17 : 16),
  build(s, o) {
    if (o.v === 2) {
      stone(s, 0, 2);
      stone(s, 3, 5, 9);
      stone(s, 6, 8, 8);
      stone(s, 9, 10);
      spike(s, 10);
      stone(s, 11, 13, 8);
      stone(s, 14, 16);
      s.fireflies(4, 5, s.top(9) - 30);
      s.fireflies(6, 8, s.top(8) - 30);
      s.fireflies(11, 13, s.top(8) - 30, 'gold');
      s.jump(2.2, 4);
      s.jump(5.2, 7);
      s.jump(8.5, 11.6);
      s.go(16.5);
      return;
    }
    if (o.v === 1) {
      stone(s, 0, 17);
      [4.5, 9, 13.5].forEach(c => {
        spike(s, c);
        s.arc(Math.floor(c) - 1, Math.floor(c) + 2, s.G - 50, 40);
        s.jump(c - 1.4, c + 1.7);
      });
      s.go(17.5);
      return;
    }
    stone(s, 0, 15);
    spike(s, 5.5);
    spike(s, 11);
    s.arc(4, 7, s.G - 50, 40);
    s.arc(9, 12, s.G - 50, 40);
    s.jump(4.1, 7.2);
    s.jump(9.6, 12.7);
    s.go(15.5);
  },
}));

/** Porte ronde : la lanterne l'ouvre (lien des sentiers), et la longue dalle se met à faire la navette sur le bassin. */
export const portes: Chunk = guard(frame({
  id: 'portes',
  fiche: { worlds: SANCT, mechanics: ['levier', 'lanterne', 'plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : la porte est en haut d'un palier d'une ligne ; on y monte d'un saut pour l'ouvrir.
  variants: 2,
  width: o => (o.v === 1 ? 20 : 18),
  build(s, o) {
    if (o.v === 1) {
      stone(s, 0, 6);
      s.block(4, 6, 9, 9);
      s.water(7, 15);
      // La longue dalle (118 u) part contre la rive et touche la rive d'arrivée au bout de sa course.
      const m = slab(s, 8.3, 2, 6.2 * 48, 7);
      s.add('lever', 5.2, s.top(9), { target: m.id });
      stone(s, 16, 19);
      s.arc(9, 14, s.G - 50, 30);
      if (o.frag) s.fragment(11.5, s.G - 130);
      s.jump(2.6, 4.6);
      s.pulse(4.8);
      s.go(19.5);
      return;
    }
    stone(s, 0, 4);
    s.water(5, 13);
    const m = slab(s, 6.3, 2, 6.4 * 48, 7);
    s.add('lever', 2.5, s.G, { target: m.id });
    stone(s, 14, 17);
    s.arc(7, 12, s.G - 50, 30);
    if (o.frag) s.fragment(9.5, s.G - 130);
    s.pulse(3.2);
    s.go(17.5);
  },
}));

/**
 * Lanternes ancestrales à rallumer (O31) : deux, l'une sur la rive, l'autre sur un palier ; la lanterne les rallume, et
 * la longue dalle se met à faire la navette sur le bassin. `frag` : au-dessus du bassin.
 */
export const ancestrales: Chunk = guard(frame({
  id: 'ancestrales',
  fiche: { worlds: SANCT, mechanics: ['lanterne ancestrale', 'lanterne', 'plateforme mobile'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une seule lanterne ancestrale, sur la rive.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 20),
  build(s, o) {
    if (o.v === 1) {
      stone(s, 0, 4);
      s.water(5, 13);
      const m = slab(s, 6.3, 2, 6.4 * 48, 7);
      s.relay(2.5, s.G, m);
      stone(s, 14, 17);
      s.arc(7, 12, s.G - 50, 30);
      if (o.frag) s.fragment(9.5, s.G - 130);
      s.pulse(3.2);
      s.go(17.5);
      return;
    }
    // La seconde est sur un palier haut d'une ligne : on y monte d'un saut.
    stone(s, 0, 6);
    s.block(4, 6, 9, 9);
    s.water(7, 15);
    const m = slab(s, 8.3, 2, 6.2 * 48, 7);
    s.relay(1.8, s.G, m);
    s.relay(5.2, s.top(9), m);
    stone(s, 16, 19);
    s.arc(9, 14, s.G - 50, 30);
    if (o.frag) s.fragment(11.5, s.G - 130);
    s.pulse(1.8);
    s.jump(2.6, 4.6);
    s.pulse(5.2);
    s.go(19.5);
  },
}));

/**
 * Galerie sous les dalles : trois dalles du passage secret du sanctuaire que la lanterne fait s'ouvrir ; dessous, un
 * coffre et des lucioles, deux barres d'or pour remonter.
 */
export const grotte: Chunk = {
  id: 'sanct-grotte',
  fiche: { worlds: SANCT, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : la galerie s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1;
    const w = deep ? 16 : 14, chest = deep ? 13.5 : 3.5;
    stone(s, 0, w - 1);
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
        // On ressort du bord droit de la barre (5,9 à 7,1) : sauté à l'arrêt depuis son milieu, le panda retombe contre
        // le coin de la rive et rechute dans la galerie.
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
 * Cachette du rideau : des paliers en marches, sur le chemin, et au-delà une corniche cachée derrière une colonne brisée
 * de l'avant-plan, où attend un coffre (un fragment ; des lucioles avec `plain`). On en redescend d'un saut.
 */
export const cachette: Chunk = {
  id: 'sanct-cachette',
  fiche: { worlds: SANCT, mechanics: ['secret', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : trois marches et une corniche plus haute d'une ligne. Chaque marche monte d'une ligne.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    const hi = o.v === 1, w = hi ? 18 : 16;
    const steps = hi ? [[2, 9], [4, 8], [6, 7]] : [[3, 9], [5, 8]];
    stone(s, 0, w - 1);
    for (const [c, r] of steps) s.block(c, c + 1, r, 9);
    const last = steps[steps.length - 1], c0 = last[0] + 4, row = last[1] - 1;
    s.block(c0, c0 + 3, row, row);
    const chest = c0 + 2;
    s.chest(chest, s.top(row), o.plain);
    s.fireflies(c0 + 3, c0 + 3, s.top(row) - 30, 'gold');
    // Une colonne brisée (W10-14), au premier plan, cache le coffre.
    s.add('decor', chest, s.top(row) - 10, { sheet: 'sa_fg', frame: 3, layer: 'front', scale: 0.9 });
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

// ── Épreuves mêlées : deux habitants ou un habitant et un piège, l'un après l'autre ──

/** Une longue dalle qui fait la navette sur un bassin, puis une lanterne errante sur la pierre d'arrivée. */
export const lanterneDalle: Chunk = frame({
  id: 'lanterneDalle',
  fiche: { worlds: SANCT, mechanics: ['plateforme mobile', 'lanterne errante'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    stone(s, 0, 1);
    s.water(2, 9);
    slab(s, 3.2, 2, 257, 6);
    stone(s, 10, 21);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('lantern', 17, 13, 20);
    s.go(21.5);
  },
});

/** Des dalles de mémoire, puis une statuette éveillée sur la pierre d'arrivée. */
export const statuetteSouvenirs: Chunk = frame({
  id: 'statuetteSouvenirs',
  fiche: { worlds: SANCT, mechanics: ['dalle de mémoire', 'statuette éveillée'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    stone(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) memory(s, 4 + 2 * i);
    stone(s, 10, 23);
    s.fireflies(4, 9, s.G - 34);
    s.foe('statue', 18, 16, 20.5);
    s.go(23.5);
  },
});

/** Un papillon de cendre dans son couloir, puis un pic à sauter et une lanterne errante. */
export const papillonPics: Chunk = frame({
  id: 'papillonPics',
  fiche: { worlds: SANCT, mechanics: ['papillon de cendre', 'accroupi', 'saut', 'lanterne errante'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 26,
  build(s) {
    stone(s, 0, 25);
    s.foe('ashmoth', 5, 2.5, 8);
    s.fireflies(3, 7, s.G - 16);
    spike(s, 12.5);
    s.arc(11, 14, s.G - 50, 40);
    s.foe('lantern', 21, 18, 24);
    s.go(11.1);
    s.jump(11.1, 14.2);
    s.go(25.5);
  },
});

/** Un pendule sous son plafond, puis un voile d'oubli plus loin. */
export const penduleVoile: Chunk = frame({
  id: 'penduleVoile',
  fiche: { worlds: SANCT, mechanics: ['pendule', 'voile d\'oubli'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 25,
  build(s) {
    stone(s, 0, 24);
    s.ceiling(2, 9);
    pendulum(s, 5.5, 3.4);
    s.foe('shroud', 20, 17, 21);
    s.fireflies(12, 13, s.G - 30);
    s.go(24.5);
  },
});

/** Des dalles qui s'effondrent, puis un papillon de cendre sur la pierre d'arrivée. */
export const papillonEffondrees: Chunk = frame({
  id: 'papillonEffondrees',
  fiche: { worlds: SANCT, mechanics: ['dalle qui s\'effondre', 'papillon de cendre'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 27,
  build(s) {
    stone(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) crumble(s, 4 + 2 * i);
    // Le papillon vole loin de la rive : on se reçoit des dalles, on reprend son pas, puis on le voit venir.
    stone(s, 10, 26);
    s.fireflies(4, 9, s.G - 34);
    s.foe('ashmoth', 21, 17.5, 24);
    s.fireflies(19, 22, s.G - 16);
    s.go(26.5);
  },
});

/** Une lanterne-souvenir et son pont, puis une statuette éveillée sur la rive d'arrivée (à partir de W10-03). */
export const statuettePont: Chunk = frame({
  id: 'statuettePont',
  fiche: { worlds: SANCT, mechanics: ['mémoire des lanternes', 'lanterne', 'statuette éveillée'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    stone(s, 0, 2);
    const m = s.prism(1.8, s.G, 7);
    s.water(3, 8);
    s.bridge(3, 8, m);
    stone(s, 9, 21);
    s.fireflies(4, 7, s.G - 40);
    s.foe('statue', 17, 15, 19.5);
    s.pulse(1.3);
    s.go(21.5);
  },
});

/** Pics, puis deux lanternes errantes l'une après l'autre. */
export const lanternesPics: Chunk = frame({
  id: 'lanternesPics',
  fiche: { worlds: SANCT, mechanics: ['saut', 'lanterne errante'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 28,
  build(s) {
    stone(s, 0, 27);
    spike(s, 4.5);
    s.arc(3, 6, s.G - 50, 40);
    s.jump(3.1, 6.2);
    s.foe('lantern', 12, 9.5, 14.5);
    s.foe('lantern', 22, 19.5, 25);
    s.go(27.5);
  },
});

// ── Chapitre 2, la nuit ──

/** Miroirs errants (EN59) : un ou deux, qui dérivent sur la pierre, tournent sur eux-mêmes et foncent vers le panda. */
export const miroirs: Chunk = frame({
  id: 'miroirs',
  fiche: { worlds: SANCT, mechanics: ['miroir errant'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : un bassin à sauter, puis le miroir sur la pierre d'arrivée.
  variants: 2,
  width: o => (o.v === 1 ? 19 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      stone(s, 0, 3);
      s.water(4, 5);
      stone(s, 6, 18);
      s.arc(3, 6, s.G - 60, 40);
      s.foe('glass', 13, 10.5, 16);
      s.fireflies(7, 8, s.G - 30);
      s.jump(3.5, 6.6);
      s.go(18.5);
      return;
    }
    const n = o.n ?? 1;
    stone(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) s.foe('glass', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
    s.fireflies(1, 2, s.G - 30);
    s.go(5.5 + 8 * n);
  },
});

/** Lueurs égarées (EN60) : chacune file d'un bout à l'autre de son couloir, à hauteur de tête, puis se pose un moment. */
export const lueurs: Chunk = frame({
  id: 'lueurs',
  fiche: { worlds: SANCT, mechanics: ['lueur égarée', 'accroupi'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 10 * n;
    stone(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 10 * i;
      s.foe('wisp', c + 4, c + 1.5, c + 8);
      s.fireflies(c + 3, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/** Un miroir errant, puis des dalles de mémoire sur un bassin. */
export const miroirSouvenirs: Chunk = frame({
  id: 'miroirSouvenirs',
  fiche: { worlds: SANCT, mechanics: ['miroir errant', 'dalle de mémoire'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    stone(s, 0, 13);
    s.foe('glass', 8, 5.5, 11);
    s.fireflies(2, 3, s.G - 30);
    s.water(14, 19);
    for (let i = 0; i < 3; i++) memory(s, 14 + 2 * i);
    stone(s, 20, 23);
    s.fireflies(14, 19, s.G - 34);
    s.go(23.5);
  },
});

/** Une lueur égarée au-dessus d'une longue dalle qui fait la navette : on s'accroupit sur la dalle. */
export const lueurDalle: Chunk = frame({
  id: 'lueurDalle',
  fiche: { worlds: SANCT, mechanics: ['lueur égarée', 'plateforme mobile'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 25,
  build(s) {
    stone(s, 0, 1);
    s.water(2, 9);
    slab(s, 3.2, 2, 257, 6);
    stone(s, 10, 24);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('wisp', 18, 14.5, 22);
    s.fireflies(16, 19, s.G - 16);
    s.go(24.5);
  },
});

/** Un pendule, puis un miroir errant : on passe sous la boule, puis on laisse le miroir foncer. */
export const miroirPendule: Chunk = frame({
  id: 'miroirPendule',
  fiche: { worlds: SANCT, mechanics: ['pendule', 'miroir errant'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 26,
  build(s) {
    stone(s, 0, 25);
    s.ceiling(2, 9);
    pendulum(s, 5.5, 3.2, 0.3);
    s.foe('glass', 19, 16.5, 22);
    s.fireflies(12, 13, s.G - 30);
    s.go(25.5);
  },
});

/** Une marche avec un pic au pied, puis une lueur égarée en haut. */
export const lueurPics: Chunk = frame({
  id: 'lueurPics',
  fiche: { worlds: SANCT, mechanics: ['saut', 'lueur égarée'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 26,
  build(s) {
    stone(s, 0, 9);
    stone(s, 10, 25, 9);
    spike(s, 5);
    s.arc(4, 6, s.G - 50, 40);
    s.foe('wisp', 19, 15.5, 23, s.top(9));
    s.fireflies(17, 21, s.top(9) - 16);
    s.jump(3.6, 6.7);
    s.go(8.2);
    s.jump(8.4, 10.8);
    s.go(25.5);
  },
});

/** Deux lanternes ancestrales et la dalle qu'elles mettent en marche, puis un voile d'oubli sur la rive d'arrivée. */
export const voileAncestrales: Chunk = frame({
  id: 'voileAncestrales',
  fiche: { worlds: SANCT, mechanics: ['lanterne ancestrale', 'lanterne', 'plateforme mobile', 'voile d\'oubli'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 27,
  build(s) {
    stone(s, 0, 4);
    s.water(5, 13);
    const m = slab(s, 6.3, 2, 6.4 * 48, 7);
    s.relay(1.5, s.G, m);
    s.relay(3.4, s.G, m);
    stone(s, 14, 26);
    s.arc(7, 12, s.G - 50, 30);
    s.foe('shroud', 22, 19.5, 23);
    s.pulse(2.4);
    s.go(26.5);
  },
});

