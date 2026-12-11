// Tronçons du village perché (monde 3), pour les chapitres 2 à 5. Le village est fait de planchers de bois (deux lignes,
// 10 et 11) au-dessus du vide : tomber, c'est revenir à la balise. Tous les tronçons entrent et sortent sur le plancher de
// la ligne 10 : ils se raccordent sans tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du chapitre 2 : l'écureuil à ressort (il bondit sur place quand le panda approche : on passe dessous pendant
// qu'il est en l'air) et l'araignée de laiton (pendue à son fil sous une poutre, elle descend sur qui s'arrête sous elle) ;
// le reste reprend le chapitre 1 (ponts de cordes, nacelles, planches, greniers secrets) dans d'autres agencements.
import { SECRET } from '../types';
import { CLEARING_W, clearing, framed, type Chunk, type Floor, type Section } from './kit';

const VILLAGE = [3];

/** Plancher des colonnes c0 à c1 (deux lignes d'épaisseur, le vide dessous). */
const deck = (s: Section, c0: number, c1: number, row = 10) => s.block(c0, c1, row, row + 1);
/** Planchers du village, pour les cadres des variantes (`framed`) : le vide sous les trouées. */
const planks: Floor = (s, c0, c1, row = 10) => deck(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, planks);
/** Écureuil à ressort, à son poste. */
const squirrel = (s: Section, col: number, y = s.G) => s.add('squirrel', col, y, { minX: s.x(col), maxX: s.x(col) });
/** Araignée de laiton sous une poutre de trois tuiles (ligne `beam`), au-dessus du plancher de hauteur `y`. */
const spider = (s: Section, col: number, beam = 5, y = s.G) => {
  s.block(Math.floor(col) - 1, Math.floor(col) + 1, beam, beam);
  return s.add('spider', col, y, { minX: s.x(col), maxX: s.x(col), h: y - s.top(beam + 1) });
};
/** Pont de cordes après un plancher qui finit en colonne `end` ; le plancher suivant commence en `end + 5`. */
const bridge = (s: Section, end: number, y = s.G) => s.b.add('fragile', s.x(end + 1) + 97, y, { kind: 1 });

/** Entrée : rien à craindre, quelques lucioles, un ruban qui pend. */
export const entree: Chunk = {
  id: 'entree',
  fiche: { worlds: VILLAGE, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    deck(s, 0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
    s.add('decor', 7, s.top(0) - 12, { sheet: 'vg_fg', frame: 1, layer: 'front', scale: 0.75 });
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'balise',
  fiche: { worlds: VILLAGE, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    deck(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'sortie',
  fiche: { worlds: VILLAGE, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    deck(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    s.add('decor', 4, s.top(0) - 12, { sheet: 'vg_fg', frame: 3, layer: 'front', scale: 0.7 });
    s.go(7.2);
  },
};

/**
 * Écureuils à ressort : un ou deux, chacun à son poste au milieu d'un plancher de huit tuiles. Le panda approche, il
 * bondit trois fois sur place : on file dessous pendant qu'il est en l'air. Des lucioles juste derrière lui.
 */
export const ecureuils: Chunk = frame({
  id: 'ecureuils',
  fiche: { worlds: VILLAGE, mechanics: ['écureuil'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    deck(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      squirrel(s, c + 4.5);
      s.fireflies(c + 6, c + 7, s.G - 30);
    }
    s.go(3.5 + 8 * n);
  },
});

/**
 * Araignées de laiton : une ou deux, chacune sous sa poutre, sept tuiles l'une de l'autre. Qui passe sans ralentir est
 * loin quand elle arrive en bas.
 */
export const araignees: Chunk = frame({
  id: 'araignees',
  fiche: { worlds: VILLAGE, mechanics: ['araignée'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 5 + 7 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 5 + 7 * n;
    deck(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 3 + 7 * i;
      spider(s, c + 1.5);
      s.fireflies(c + 4, c + 5, s.G - 30);
    }
    s.go(w - 0.5);
  },
});

/** Écureuil sur un plancher étroit, entre deux trouées : on l'attend à deux pas, on file dessous, on saute la trouée. */
export const ecureuilEtroit: Chunk = frame({
  id: 'ecureuilEtroit',
  fiche: { worlds: VILLAGE, mechanics: ['écureuil', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 18,
  build(s) {
    deck(s, 0, 3);
    deck(s, 6, 12);
    deck(s, 15, 17);
    squirrel(s, 9.5);
    s.arc(4, 6, s.G - 60, 40);
    s.arc(13, 15, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(12.5, 15.6);
    s.go(17.5);
  },
});

/** Araignée après une trouée : on saute le vide, puis on passe sous sa poutre sans s'arrêter. */
export const araigneeTrouee: Chunk = frame({
  id: 'araigneeTrouee',
  fiche: { worlds: VILLAGE, mechanics: ['araignée', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 16,
  build(s) {
    deck(s, 0, 3);
    deck(s, 6, 15);
    s.arc(4, 6, s.G - 60, 40);
    s.jump(3.5, 6.6);
    spider(s, 11.5);
    s.fireflies(13, 14, s.G - 30);
    s.go(15.5);
  },
});

/** La garde du village : un écureuil, puis une araignée un peu plus loin. */
export const garde: Chunk = frame({
  id: 'garde',
  fiche: { worlds: VILLAGE, mechanics: ['écureuil', 'araignée'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    deck(s, 0, 21);
    squirrel(s, 6.5);
    spider(s, 15.5);
    s.fireflies(9, 11, s.G - 30);
    s.go(21.5);
  },
});

/** Branchotins (chapitre 1) : un ou deux, qui chargent droit devant après s'être figés. */
export const branchotins: Chunk = frame({
  id: 'branchotins',
  fiche: { worlds: VILLAGE, mechanics: ['branchotin'], difficulty: 2, in: 10, out: 10, slots: [] },
  width: o => 4 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    deck(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('branchotin', c + 4.5, c + 2, c + 6.5);
    }
    s.go(3.5 + 8 * n);
  },
});

/**
 * Ponts de cordes : un ou deux, entre de petits planchers. Ils craquent sous le panda et cèdent un peu moins d'une seconde
 * plus tard : on traverse sans s'arrêter. `frag` : un fragment au-dessus du plancher du milieu (deux ponts) ou du bout.
 */
export const pontsCordes: Chunk = frame({
  id: 'pontsCordes',
  fiche: { worlds: VILLAGE, mechanics: ['pont de cordes'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: o => 4 + 7 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 7 * n;
    deck(s, 0, 3);
    for (let i = 0; i < n; i++) {
      const end = 3 + 7 * i;
      bridge(s, end);
      deck(s, end + 5, i === n - 1 ? w - 1 : end + 7);
    }
    const mid = 9.5;
    if (o.frag) s.fragment(mid, s.G - 100);
    else s.fireflies(9, 10, s.G - 30);
    if (o.frag) { s.go(mid); s.opt(() => s.jump(mid, mid)); }
    s.go(w - 0.5);
  },
});

/** Deux trouées de deux tuiles entre trois planchers. `frag` : un fragment au-dessus du plancher du milieu. */
export const trouees: Chunk = frame({
  id: 'trouees',
  fiche: { worlds: VILLAGE, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : le plancher du milieu plus haut d'une ligne. Variante 2 : quatre planchers, le troisième plus haut.
  variants: 3,
  width: o => (o.v === 2 ? 18 : 15),
  build(s, o) {
    if (o.v === 2) {
      deck(s, 0, 3);
      deck(s, 6, 7);
      deck(s, 10, 11, 9);
      deck(s, 14, 17);
      if (o.frag) s.fragment(7, s.G - 100);
      else s.arc(6, 8, s.G - 50, 30);
      s.fireflies(10, 11, s.top(9) - 30);
      s.jump(3.5, 6.6);
      if (o.frag) s.opt(() => s.jump(7, 7));
      s.jump(7.5, 10.6);
      s.jump(11.5, 14.6);
      s.go(17.5);
      return;
    }
    const mid = o.v === 1 ? 9 : 10;
    deck(s, 0, 3);
    deck(s, 6, 8, mid);
    deck(s, 11, 14);
    if (o.frag) s.fragment(7.5, s.top(mid) - 100);
    else s.arc(6, 9, s.top(mid) - 50, 30);
    s.jump(3.5, 6.6);
    if (o.frag) s.opt(() => s.jump(7.5, 7.5));
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
});

/**
 * Planches en escalier au-dessus du plancher : deux, de plus en plus haut. `frag` : un fragment au-dessus de la plus
 * haute ; sinon des lucioles. Détour facultatif : le plancher passe dessous.
 */
export const planches: Chunk = frame({
  id: 'planches',
  fiche: { worlds: VILLAGE, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : trois planches, de plus en plus haut, plus serrées.
  variants: 2,
  width: () => 14,
  build(s, o) {
    deck(s, 0, 13);
    if (o.v === 1) {
      s.plank(2.5, 2, s.G - 70);
      s.plank(5.5, 2, s.G - 140);
      s.plank(8.5, 2, s.G - 210);
      if (o.frag) s.fragment(9.5, s.G - 300);
      else { s.fireflies(2.5, 3.5, s.G - 100); s.fireflies(5.5, 6.5, s.G - 170); s.fireflies(8.5, 9.5, s.G - 240); }
      s.opt(() => {
        s.jump(2, 3.5);
        s.jump(4.4, 6.5);
        s.jump(7.4, 9.5);
        if (o.frag) s.jump(9.5, 9.5);
        s.jump(10.4, 12.5);
      });
      s.go(13.5);
      return;
    }
    s.plank(3, 2, s.G - 80);
    s.plank(6.5, 2, s.G - 160);
    if (o.frag) s.fragment(7.5, s.G - 250);
    else { s.fireflies(3, 4, s.G - 110); s.fireflies(6.5, 7.5, s.G - 190); }
    s.opt(() => {
      s.jump(2.4, 4);
      s.jump(4.6, 7.5);
      if (o.frag) s.jump(7.5, 7.5);
      s.jump(8.2, 10.5);
    });
    s.go(13.5);
  },
});

/**
 * Plateformes lumineuses au-dessus du vide : deux, que la lanterne fait tenir quelques secondes ; la seconde se rallume
 * depuis la première. `frag` : un fragment au-dessus de la seconde.
 */
export const lumis: Chunk = frame({
  id: 'lumis',
  fiche: { worlds: VILLAGE, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde plateforme plus haute, d'où l'on redescend sur le plancher.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    deck(s, 0, 2);
    deck(s, 11, 13);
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

/** Nacelle : elle roule seule sous son câble d'un plancher à l'autre, par-dessus le vide ; on monte quand elle arrive. */
export const nacelle: Chunk = frame({
  id: 'nacelle',
  fiche: { worlds: VILLAGE, mechanics: ['nacelle'], difficulty: 2, in: 10, out: 10, slots: [] },
  // Variante 1 : deux nacelles plus courtes, un plancher entre elles.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 14),
  build(s, o) {
    if (o.v === 1) {
      deck(s, 0, 1);
      deck(s, 8, 9);
      deck(s, 16, 17);
      // Chacune s'arrête à dix unités des planchers, comme la grande.
      s.add('mover', 161 / 48, s.G, { kind: 4, dx: 158, dy: 0, period: 4.5, h: 150 });
      s.add('mover', 545 / 48, s.G, { kind: 4, dx: 158, dy: 0, period: 4.5, h: 150, phase: 0.5 });
      s.arc(3, 6, s.G - 60, 20);
      s.arc(11, 14, s.G - 60, 20);
      s.go(9);
      s.go(17);
      return;
    }
    deck(s, 0, 1);
    deck(s, 12, 13);
    // Aux deux bouts, la nacelle (110 u de large) s'arrête à dix unités du plancher : on y monte en marchant.
    s.add('mover', 3.354, s.G, { kind: 4, dx: 350, dy: 0, period: 6.5, h: 150 });
    s.arc(4, 9, s.G - 60, 20);
    s.go(13);
  },
});

/** Grenier sous un plancher secret, que la lanterne effrite : un coffre, des lucioles, deux planches pour remonter. */
export const grenier: Chunk = {
  id: 'grenier',
  fiche: { worlds: VILLAGE, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : le grenier s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1 && !o.power;
    const w = deep ? 16 : 14, chest = deep ? 13.5 : 3.5;
    s.block(0, w - 1, 10, 13);
    for (const c of [6, 7, 8]) s.set(c, 10, SECRET);
    s.clear(deep ? 4 : 2, w - 2, 11, 12);
    s.shade(deep ? 4 : 2, w - 2, 11, 12);
    // Dans la variante profonde, les planches montent vers la gauche : on tombe sur la première, on en descend vers le
    // coffre, et l'on ressort par le trou d'un saut vers la droite depuis la seconde.
    s.plank(deep ? 7.6 : 5.6, 1.2, s.top(13) - 34);
    s.plank(deep ? 5.9 : 7.3, 1.2, s.top(11) + 2);
    s.chest(chest, s.top(13), o.plain);
    if (deep) s.fireflies(10, 12, s.top(13) - 30);
    else s.fireflies(9, 11, s.top(13) - 30);
    // Objet à pouvoir (W03-15, foulard des nuées) : tout au fond du grenier, derrière le coffre.
    if (o.power) s.add('power', 2.6, s.top(13) - 34, { power: o.power });
    s.opt(() => {
      s.pulse(7.5);
      if (o.power) s.go(2.6);
      s.open(chest);
      if (deep) {
        s.jump(9.4, 8.2);
        s.jump(7.8, 6.5);
        s.jump(6.5, 9.7);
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
 * Scarabées de cuivre (chapitre 1) : un ou deux, qui filent d'un bout à l'autre de leur plancher et marquent une pause à
 * chaque bout. On les saute quand ils viennent vers soi. Des lucioles au-dessus de leur chemin.
 */
export const scarabees: Chunk = frame({
  id: 'scarabees',
  fiche: { worlds: VILLAGE, mechanics: ['scarabée'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 9 * n;
    deck(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('beetle', c + 5, c + 2, c + 7.5);
      s.arc(c + 3, c + 7, s.G - 60, 40);
    }
    s.go(w - 0.5);
  },
});

/**
 * Poupons-poulies (chapitre 1) : un ou deux, pendus à leur corde sous une poutre au-dessus du plancher. Ils descendent
 * se balancer au ras des planches puis remontent : on passe dessous quand ils sont en haut, sans s'arrêter.
 */
export const poupons: Chunk = frame({
  id: 'poupons',
  fiche: { worlds: VILLAGE, mechanics: ['poupon-poulie'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 5 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 5 + 8 * n;
    deck(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 6 + 8 * i;
      s.block(c - 1, c + 1, 4, 4);
      s.add('puppet', c + 0.5, s.G, { minX: s.x(c + 0.5), maxX: s.x(c + 0.5), h: s.G - s.top(5), phase: (i * 0.45) % 1 });
      s.fireflies(c - 3, c - 2, s.G - 30);
    }
    s.go(w - 0.5);
  },
});

/** Oiseaux de papier (chapitre 1) : un ou deux, en navette à hauteur de tête ; on se baisse quand ils passent. */
export const oiseaux: Chunk = frame({
  id: 'oiseaux',
  fiche: { worlds: VILLAGE, mechanics: ['oiseau de papier', 'accroupi'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 10 * n;
    deck(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 10 * i;
      s.foe('paperbird', c + 4, c + 1.5, c + 8);
      s.fireflies(c + 3, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/**
 * Ballotins de vent (chapitre 1) : un ou deux, chacun au bout d'un plancher, tourné vers le panda qui arrive. Il se gonfle
 * et souffle : accroupi, on tient ; quand il se repose, on le saute.
 */
export const ballotins: Chunk = frame({
  id: 'ballotins',
  fiche: { worlds: VILLAGE, mechanics: ['ballotin de vent', 'accroupi'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 10 * n;
    deck(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 10 * i;
      s.add('windbag', c + 7, s.G);
      s.fireflies(c + 2, c + 4, s.G - 30);
    }
    s.go(w - 0.5);
  },
});

// ── Tronçons neufs (0.69.0) : les mêmes habitants et les mêmes planchers, dans d'autres agencements ──

/** Escalier de planchers : deux planchers de plus en plus hauts au-dessus des trouées, puis la descente. */
export const escalier: Chunk = frame({
  id: 'escalier',
  fiche: { worlds: VILLAGE, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 17,
  build(s, o) {
    deck(s, 0, 2);
    deck(s, 5, 6, 9);
    deck(s, 9, 10, 8);
    deck(s, 13, 16);
    s.fireflies(5, 6, s.top(9) - 30);
    s.fireflies(9, 10, s.top(8) - 30, 'gold');
    s.arc(11, 13, s.G - 60, 30);
    if (o.frag) s.fragment(10, s.top(8) - 100);
    s.jump(2.5, 5.6);
    s.jump(6.5, 9.6);
    if (o.frag) s.opt(() => s.jump(10, 10));
    s.jump(10.5, 13.6);
    s.go(16.5);
  },
});

/** Pont de cordes, puis un scarabée sur le plancher d'arrivée : on traverse sans s'arrêter, puis on le saute. */
export const scarabeePont: Chunk = frame({
  id: 'scarabeePont',
  fiche: { worlds: VILLAGE, mechanics: ['pont de cordes', 'scarabée'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    deck(s, 0, 3);
    bridge(s, 3);
    deck(s, 8, 21);
    s.fireflies(5, 6, s.G - 30);
    s.foe('beetle', 16, 13, 19.5);
    s.arc(14, 18, s.G - 60, 40);
    s.go(21.5);
  },
});

/** Oiseau de papier après une trouée : on saute le vide, puis on se baisse quand il passe. */
export const oiseauTrouee: Chunk = frame({
  id: 'oiseauTrouee',
  fiche: { worlds: VILLAGE, mechanics: ['saut', 'oiseau de papier', 'accroupi'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 19,
  build(s) {
    deck(s, 0, 2);
    deck(s, 5, 18);
    s.arc(2, 5, s.G - 60, 40);
    s.jump(2.4, 5.6);
    s.foe('paperbird', 13, 10.5, 17);
    s.fireflies(11.5, 14.5, s.G - 16);
    s.go(18.5);
  },
});

/** Pont de cordes, puis un écureuil à ressort sur le plancher d'arrivée : on file dessous pendant qu'il est en l'air. */
export const ecureuilPont: Chunk = frame({
  id: 'ecureuilPont',
  fiche: { worlds: VILLAGE, mechanics: ['pont de cordes', 'écureuil'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 21,
  build(s) {
    deck(s, 0, 3);
    bridge(s, 3);
    deck(s, 8, 20);
    s.fireflies(5, 6, s.G - 30);
    squirrel(s, 15.5);
    s.fireflies(17, 18, s.G - 30);
    s.go(20.5);
  },
});

/** Tous les tronçons du village, pour le générateur (`npm run niveaux`). */
/** Clairière d'un gardien de passage (`clearing`) : `warden` donne l'espèce, mg08 par défaut. */
export const gardien: Chunk = {
  id: 'gardien',
  fiche: { worlds: VILLAGE, mechanics: ['gardien de passage', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => CLEARING_W,
  build(s, o) { clearing(s, o.warden ?? 'mg08', (a, b) => deck(s, a, b)); },
};

export const VILLAGE_CHUNKS: Chunk[] = [
  entree, balise, sortie, ecureuils, araignees, ecureuilEtroit, araigneeTrouee, garde, branchotins, pontsCordes, trouees,
  planches, lumis, nacelle, grenier, scarabees, poupons, oiseaux, ballotins, gardien,
  escalier, scarabeePont, oiseauTrouee, ecureuilPont,
];
