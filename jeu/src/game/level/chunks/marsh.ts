// Tronçons du marais lunaire (monde 5), pour les niveaux du chapitre 1 (W05-01 à W05-09) et du chapitre 2 (W05-11 à W05-19). Le monde est fait de berges de
// vase moussue entre des bassins d'eau sombre : tomber à l'eau, c'est revenir à la balise. Tous les tronçons entrent et
// sortent sur la berge de la ligne 10 : ils se raccordent sans tronçon de liaison. Repères du panda : un saut franchit
// 3 tuiles et monte de 2.
// Nouveautés du monde : la grenouille de nacre (EN17, elle bondit en arc vers le panda), le roseau marcheur (EN19, il
// patrouille sur la berge), la mite lunaire (EN18, elle traverse son couloir à hauteur de tête), la lueur des profondeurs
// (EN20, sous la vase, elle émerge sous le panda) ; les nénuphars mobiles (P18), les pontons qui s'enfoncent (W05-06),
// les miroirs lunaires et leurs ponts de reflets (O24), les pierres-reflets (relais, W05-06), les dalles de lune
// (W05-07) et, à partir de W05-04, les ombres bloquantes (P19) que dissipe la lumière lunaire.
import { DOOR, SECRET, BREAKABLE, type EntityDef } from '../types';
import { framed, type Chunk, type Floor, type Section } from './kit';

const MARSH = [5];

/** Berge des colonnes c0 à c1 : vase pleine jusqu'en bas du niveau, surface en haut de la ligne `row`. */
const bank = (s: Section, c0: number, c1: number, row = 10) => s.ground(c0, c1, row);
const banks: Floor = (s, c0, c1, row = 10) => bank(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, banks, true);
/** Avant-plan du marais, en bas de l'écran : souche (2), joncs (3), feuille de nénuphar (4) de W05-14. */
const fore = (s: Section, col: number, frame: 2 | 3 | 4, scale = 0.8) =>
  s.add('decor', col, s.top(13) + 20, { sheet: 'mr_fg', frame, layer: 'front', scale });
/** Ponton qui s'enfonce (W05-06) : 96 u de large, posé bord à bord avec ses voisins sur l'eau. `col` : son bord gauche. */
const ponton = (s: Section, col: number) => s.add('fragile', col + 1, s.G, { kind: 1 });
/** Nénuphar mobile (P18) : `kind` 0 petit, 1 moyen, 2 grand ; il part de `col` (son milieu) et fait la navette. */
const lily = (s: Section, col: number, kind: 0 | 1 | 2, dx: number, period: number, dy = 0, phase = 0): EntityDef =>
  s.add('mover', col, s.G, { kind, dx, dy, period, ...(phase ? { phase } : {}) });
/** Ombre bloquante (P19) : elle barre les quatre cases au-dessus du sol de la colonne `col`, jusqu'à la lumière lunaire. */
const gloom = (s: Section, col: number, row = 10) => {
  s.block(col, col, row - 4, row - 1, DOOR);
  return s.add('gloom', col + 0.5, s.top(row));
};

/** Entrée : rien à craindre, quelques lucioles, des joncs devant. */
export const entree: Chunk = {
  id: 'rive-entree',
  fiche: { worlds: MARSH, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    bank(s, 0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
    fore(s, 7, 3);
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'rive-balise',
  fiche: { worlds: MARSH, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    bank(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'rive-sortie',
  fiche: { worlds: MARSH, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    bank(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    fore(s, 3, 4, 0.7);
    s.go(7.2);
  },
};

/**
 * Berges : des bassins à sauter. `frag` : un fragment au-dessus de la pierre du milieu.
 */
export const berges: Chunk = frame({
  id: 'berges',
  fiche: { worlds: MARSH, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une berge haute d'une ligne entre deux bassins. Variante 2 : trois bassins et deux pierres d'une tuile,
  // puis une marche et un rocher ; dans le flanc droit du rocher, une souche fissurée (bloc cassable du marais, W05-18)
  // ferme une niche de lucioles dorées, qu'une roulade lancée depuis le bout de la berge ouvre (en revenant sur ses pas).
  variants: 3,
  width: o => (o.v === 2 ? 24 : 15),
  build(s, o) {
    if (o.v === 2) {
      bank(s, 0, 3);
      s.water(4, 5);
      bank(s, 6, 6);
      s.water(7, 8);
      bank(s, 9, 9);
      s.water(10, 11);
      bank(s, 12, 23);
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
    bank(s, 0, 3);
    s.water(4, 5);
    bank(s, 6, 8, mid);
    s.water(9, 10);
    bank(s, 11, 14);
    s.arc(3, 6, s.top(mid) - 60, 40);
    s.arc(8, 11, s.top(mid) - 60, 40);
    if (o.frag) s.fragment(7, s.top(mid) - 100);
    s.jump(3.5, 6.6);
    if (o.frag) { s.go(7); s.opt(() => s.jump(7, 7)); }
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
});

/** Nénuphars mobiles (P18) : un grand nénuphar fait la navette sur un large bassin ; on y monte en marchant. */
export const nenuphars: Chunk = frame({
  id: 'nenuphars',
  fiche: { worlds: MARSH, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un bassin plus large, un plus long voyage. Variante 2 : deux nénuphars moyens l'un après l'autre, une
  // pierre entre eux.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      bank(s, 0, 1);
      s.water(2, 7);
      lily(s, 3.06, 1, 186, 4.6);
      bank(s, 8, 9);
      s.water(10, 16);
      lily(s, 11.06, 1, 234, 5.2, 0, 0.5);
      bank(s, 17, 19);
      s.arc(3, 6, s.G - 50, 26);
      s.arc(11, 15, s.G - 50, 26);
      if (o.frag) s.fragment(9, s.G - 100);
      if (o.frag) s.opt(() => s.jump(9, 9));
      s.go(19.5);
      return;
    }
    const end = o.v === 1 ? 17 : 13;
    bank(s, 0, 1);
    s.water(2, end - 2);
    bank(s, end - 1, end);
    lily(s, 3.8, 2, 306 + (end - 13) * 48, o.v === 1 ? 8 : 6);
    s.arc(4, end - 4, s.G - 50, 30);
    if (o.frag) s.fragment(end - 0.5, s.G - 100);
    fore(s, 7, 4, 0.75);
    s.go(end);
    if (o.frag) s.opt(() => s.jump(end - 0.5, end - 0.5));
  },
});

/**
 * Pontons qui s'enfoncent (W05-06) : posés bord à bord sur un bassin, chacun penche sous le poids, puis s'enfonce et
 * disparaît sous l'eau avant de remonter. On les traverse sans s'arrêter.
 */
export const pontons: Chunk = frame({
  id: 'pontons',
  fiche: { worlds: MARSH, mechanics: ['ponton'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : quatre pontons. Variante 2 : deux pontons, une pierre, deux pontons.
  variants: 3,
  width: o => (o.v === 1 ? 16 : o.v === 2 ? 17 : 14),
  build(s, o) {
    if (o.v === 2) {
      bank(s, 0, 3);
      s.water(4, 7);
      for (let i = 0; i < 2; i++) ponton(s, 4 + 2 * i);
      bank(s, 8, 8);
      s.water(9, 12);
      for (let i = 0; i < 2; i++) ponton(s, 9 + 2 * i);
      bank(s, 13, 16);
      s.fireflies(4, 7, s.G - 34);
      s.fireflies(9, 12, s.G - 34);
      s.go(16.5);
      return;
    }
    const n = o.v === 1 ? 4 : 3, end = 4 + 2 * n;
    bank(s, 0, 3);
    s.water(4, end - 1);
    for (let i = 0; i < n; i++) ponton(s, 4 + 2 * i);
    bank(s, end, end + 3);
    s.fireflies(4, end - 1, s.G - 34);
    s.go(end + 3.5);
  },
});

/** Grenouilles de nacre (EN17) : une ou deux sur la berge, qui bondissent vers le panda qui approche. */
export const grenouilles: Chunk = frame({
  id: 'grenouilles',
  fiche: { worlds: MARSH, mechanics: ['grenouille de nacre'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : la grenouille attend sur une berge haute d'une ligne, après un bassin.
  variants: 2,
  width: o => (o.v === 1 ? 17 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      bank(s, 0, 3);
      s.water(4, 5);
      bank(s, 6, 16, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      s.foe('frog', 12, 9, 14.5, s.top(9));
      s.fireflies(7, 9, s.top(9) - 30);
      s.jump(3.5, 6.6);
      s.go(16.5);
      return;
    }
    const n = o.n ?? 1;
    bank(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) {
      s.foe('frog', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
      s.fireflies(2 + 8 * i, 3 + 8 * i, s.G - 30);
    }
    s.go(5.5 + 8 * n);
  },
});

/** Roseaux marcheurs (EN19) : un ou deux qui patrouillent sur la berge, d'un bout à l'autre. */
export const roseaux: Chunk = frame({
  id: 'roseaux',
  fiche: { worlds: MARSH, mechanics: ['roseau marcheur'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : un bassin à sauter au milieu, un roseau de chaque côté.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      bank(s, 0, 9);
      s.water(10, 11);
      bank(s, 12, 21);
      s.foe('reed', 6, 3, 8.5);
      s.foe('reed', 16, 14, 20, s.G);
      s.arc(9, 12, s.G - 60, 40);
      s.jump(9.4, 12.6);
      s.go(21.5);
      return;
    }
    const n = o.n ?? 1;
    bank(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('reed', c + 5, c + 2, c + 7.5);
      s.arc(c + 3, c + 6, s.G - 60, 30);
    }
    s.go(3.5 + 9 * n);
  },
});

/** Mites lunaires (EN18) : chacune traverse son couloir d'un trait, à hauteur de tête ; on s'accroupit, ou on la calme. */
export const mites: Chunk = frame({
  id: 'mites',
  fiche: { worlds: MARSH, mechanics: ['mite lunaire', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 9 * n;
    bank(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('moth', c + 4, c + 1.5, c + 7);
      s.fireflies(c + 2, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/** Lueurs des profondeurs (EN20) : une ou deux sous la vase ; seul leur lumignon dépasse et suit le panda. */
export const lueurs: Chunk = frame({
  id: 'lueurs',
  fiche: { worlds: MARSH, mechanics: ['lueur des profondeurs'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    bank(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 3 + 9 * i;
      s.foe('angler', c + 5.5, c, c + 7);
      s.fireflies(c + 1, c + 6, s.G - 30);
    }
    s.go(3.5 + 9 * n);
  },
});

/**
 * Lueur et dalle de lune : le fragment flotte au-dessus de la vase de la lueur. La lanterne allume la dalle et calme la
 * lueur trois secondes : juste le temps de monter le prendre.
 */
export const lueurDalle: Chunk = frame({
  id: 'lueurDalle',
  fiche: { worlds: MARSH, mechanics: ['lueur des profondeurs', 'lanterne', 'plateforme lumineuse'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: () => 14,
  build(s, o) {
    bank(s, 0, 13);
    s.foe('angler', 9, 2, 11.5);
    s.add('lumi', 6.5, s.G - 78);
    if (o.frag) s.fragment(6.5, s.G - 78 - 100);
    else s.fireflies(6, 7, s.G - 78 - 40, 'gold');
    s.opt(() => {
      s.pulse(5);
      s.jump(5, 6.5);
      s.jump(6.5, 6.5);
    });
    s.go(13);
  },
});

/**
 * Miroir lunaire (O24) au bord d'un bassin : la lanterne le fait briller, et son reflet tend un pont de nacre sur l'eau le
 * temps de la résonance. `hard` : deux miroirs et deux ponts à la suite, le second plus bref. `frag` : au-dessus du pont.
 */
export const miroir: Chunk = frame({
  id: 'miroir',
  fiche: { worlds: MARSH, mechanics: ['miroir lunaire', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : le miroir sur une berge haute, un pont qui redescend vers une berge basse plus loin.
  variants: 2,
  width: o => (o.hard ? 20 : o.v === 1 ? 15 : 13),
  build(s, o) {
    if (o.v === 1 && !o.hard) {
      bank(s, 0, 1);
      bank(s, 2, 4, 9);
      const m = s.prism(3.4, s.top(9), 6);
      s.water(5, 10);
      s.bridge(5, 10, m);
      bank(s, 11, 14);
      if (o.frag) s.fragment(8, s.G - 92);
      s.jump(1.2, 2.6);
      s.pulse(2.8);
      if (o.frag) s.opt(() => s.jump(8 - 79 / 48, 8 + 79 / 48));
      s.go(14.5);
      return;
    }
    bank(s, 0, 2);
    const ma = s.prism(1.8, s.G, 6);
    s.water(3, 8);
    s.bridge(3, 8, ma);
    if (o.frag) s.fragment(6, s.G - 92);
    s.pulse(1.3);
    if (o.frag) s.opt(() => s.jump(6 - 79 / 48, 6 + 79 / 48));
    if (!o.hard) { bank(s, 9, 12); s.go(12); return; }
    bank(s, 9, 11);
    const mb = s.prism(10.8, s.G, 4.5);
    s.water(12, 16);
    s.bridge(12, 16, mb);
    bank(s, 17, 19);
    s.pulse(10.2);
    s.go(19);
  },
});

/**
 * Pierres-reflets (W05-06) : le miroir du pont ne s'éveille que si ses deux pierres brillent. La première est sur la
 * berge ; la seconde sur un rocher, par deux dalles de lune. `frag` : un fragment au-dessus du rocher.
 */
export const reflets: Chunk = frame({
  id: 'reflets',
  fiche: { worlds: MARSH, mechanics: ['pierre-reflet', 'miroir lunaire', 'plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment'] },
  width: () => 22,
  build(s, o) {
    bank(s, 0, 14);
    const m = s.prism(14.3);
    s.relay(2.5, s.G, m);
    s.add('lumi', 5, s.G - 70);
    s.add('lumi', 6.6, s.G - 140);
    s.block(8, 10, 6, 6);
    s.relay(9.3, s.top(6), m);
    s.water(15, 19);
    s.bridge(15, 19, m);
    bank(s, 20, 21);
    if (o.frag) s.fragment(8.6, s.top(6) - 100);
    s.pulse(2.5);
    s.pulse(3.9);
    s.jump(3.9, 5);
    s.jump(5, 6.6);
    s.jump(6.6, 8.7);
    if (o.frag) s.opt(() => s.jump(8.6, 8.6));
    s.pulse(9.2);
    s.go(21);
  },
});

/**
 * Dalles de lune (W05-07) au-dessus d'un bassin : deux, que la lanterne fait tenir quelques secondes ; la seconde se
 * rallume depuis la première. `frag` : au-dessus de la seconde.
 */
export const dallesLune: Chunk = frame({
  id: 'dallesLune',
  fiche: { worlds: MARSH, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde dalle plus haute, d'où l'on redescend sur la berge.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    bank(s, 0, 2);
    s.water(3, 10);
    bank(s, 11, 13);
    s.add('lumi', 5, s.G - 40);
    s.add('lumi', 8, s.G - 40 - hi);
    if (o.frag) s.fragment(8, s.G - 40 - hi - 100);
    fore(s, 6.5, 4);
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
 * Chemin invisible (W05-08) : trois dalles de lune en escalier sur un long bassin, que seule la lanterne fait paraître ;
 * on la relance de dalle en dalle. `frag` : au-dessus de la dernière.
 */
export const chemin: Chunk = frame({
  id: 'chemin',
  fiche: { worlds: MARSH, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : les dalles montent puis redescendent.
  variants: 2,
  width: () => 17,
  build(s, o) {
    const ys = o.v === 1 ? [40, 90, 40] : [40, 70, 100];
    bank(s, 0, 2);
    s.water(3, 13);
    bank(s, 14, 16);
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
 * Ombre bloquante (P19, à partir de W05-04) : elle barre la berge ; la lumière lunaire la dissipe. `frag` : derrière elle,
 * au-dessus d'un rocher.
 */
export const ombre: Chunk = frame({
  id: 'ombre',
  fiche: { worlds: MARSH, mechanics: ['ombre bloquante', 'lumière lunaire'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : l'ombre en haut de deux marches. Variante 2 : deux ombres, un bassin entre elles.
  variants: 3,
  width: o => (o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      bank(s, 0, 8);
      gloom(s, 5);
      s.water(9, 10);
      bank(s, 11, 19);
      gloom(s, 14);
      s.fireflies(6, 8, s.G - 30, 'gold');
      s.arc(8, 11, s.G - 60, 40);
      if (o.frag) s.fragment(17, s.G - 100);
      s.pulse(3.5);
      s.jump(8.4, 11.6);
      s.pulse(12.5);
      if (o.frag) s.opt(() => { s.go(17); s.jump(17, 17); });
      s.go(19.5);
      return;
    }
    if (o.v === 1) {
      bank(s, 0, 2);
      bank(s, 3, 4, 9);
      bank(s, 5, 13, 8);
      gloom(s, 9, 8);
      s.fireflies(10, 12, s.top(8) - 30, 'gold');
      if (o.frag) s.fragment(11.5, s.top(8) - 100);
      s.jump(2.2, 4);
      s.jump(4.2, 6);
      s.pulse(7.5);
      if (o.frag) s.opt(() => { s.go(11.5); s.jump(11.5, 11.5); });
      s.go(13.5);
      return;
    }
    bank(s, 0, 13);
    gloom(s, 7);
    s.block(10, 11, 9, 9);
    s.fireflies(8, 9, s.G - 30, 'gold');
    if (o.frag) s.fragment(10.5, s.top(9) - 100);
    s.pulse(5.5);
    s.jump(9.2, 10.5);
    if (o.frag) s.opt(() => s.jump(10.5, 10.5));
    s.go(13.5);
  },
});

/**
 * Grotte sous la berge : trois dalles du passage secret du marais (W05-18) que la lanterne effrite ; dessous, un coffre et
 * des lucioles, deux planches pour remonter.
 */
export const grotte: Chunk = {
  id: 'rive-grotte',
  fiche: { worlds: MARSH, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : la grotte s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1;
    const w = deep ? 16 : 14, chest = deep ? 13.5 : 3.5;
    bank(s, 0, w - 1);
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
 * Cachette du saule : des rochers en marches, sur le chemin, et au-delà une corniche cachée sous les branches de
 * l'avant-plan, où attend un coffre (un fragment ; des lucioles avec `plain`). On en redescend d'un saut.
 */
export const cachette: Chunk = {
  id: 'rive-cachette',
  fiche: { worlds: MARSH, mechanics: ['secret', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : trois marches et une corniche plus haute d'une ligne. Chaque marche monte d'une ligne.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    const hi = o.v === 1, w = hi ? 18 : 16;
    // Marches de deux colonnes, chacune plus haute d'une ligne ; deux colonnes de vide, puis la corniche (quatre colonnes)
    // une ligne au-dessus de la dernière marche : on passe dessous en marchant.
    const steps = hi ? [[2, 9], [4, 8], [6, 7]] : [[3, 9], [5, 8]];
    bank(s, 0, w - 1);
    for (const [c, r] of steps) s.block(c, c + 1, r, 9);
    const last = steps[steps.length - 1], c0 = last[0] + 4, row = last[1] - 1;
    s.block(c0, c0 + 3, row, row);
    const chest = c0 + 2;
    s.chest(chest, s.top(row), o.plain);
    s.fireflies(c0 + 3, c0 + 3, s.top(row) - 30, 'gold');
    s.add('decor', chest, s.top(row) - 10, { sheet: 'mr_fg', frame: 0, layer: 'front', scale: 0.9 });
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

/** Le bassin des grenouilles : un nénuphar sur un bassin, puis une grenouille sur la berge d'arrivée. */
export const grenouilleNenuphar: Chunk = frame({
  id: 'grenouilleNenuphar',
  fiche: { worlds: MARSH, mechanics: ['plateforme mobile', 'grenouille de nacre'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 23,
  build(s) {
    bank(s, 0, 1);
    s.water(2, 9);
    lily(s, 3.8, 2, 210, 5);
    bank(s, 10, 22);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('frog', 17, 14, 20);
    s.go(22.5);
  },
});

/** Pontons qui s'enfoncent, puis un roseau marcheur sur la berge d'arrivée. */
export const roseauPontons: Chunk = frame({
  id: 'roseauPontons',
  fiche: { worlds: MARSH, mechanics: ['ponton', 'roseau marcheur'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    bank(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) ponton(s, 4 + 2 * i);
    bank(s, 10, 21);
    s.fireflies(4, 9, s.G - 34);
    s.foe('reed', 16, 13, 20);
    s.go(21.5);
  },
});

/** Une mite lunaire au-dessus d'un ponton : on traverse accroupi, sans s'arrêter (le ponton s'enfonce). */
export const mitePonton: Chunk = frame({
  id: 'mitePonton',
  fiche: { worlds: MARSH, mechanics: ['mite lunaire', 'ponton', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 19,
  build(s) {
    bank(s, 0, 5);
    s.water(6, 9);
    for (let i = 0; i < 2; i++) ponton(s, 6 + 2 * i);
    bank(s, 10, 18);
    s.foe('moth', 14, 11, 17.5);
    s.fireflies(6, 9, s.G - 34);
    s.fireflies(12, 16, s.G - 16);
    s.go(18.5);
  },
});

/** Une ombre bloquante, puis une lueur des profondeurs derrière elle (à partir de W05-04). */
export const ombreLueur: Chunk = frame({
  id: 'ombreLueur',
  fiche: { worlds: MARSH, mechanics: ['ombre bloquante', 'lumière lunaire', 'lueur des profondeurs'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 21,
  build(s) {
    bank(s, 0, 20);
    gloom(s, 5);
    s.foe('angler', 14, 8, 17.5);
    s.fireflies(9, 13, s.G - 30);
    s.pulse(3.5);
    s.go(20.5);
  },
});

/** Une grenouille sur un îlot de vase entre deux bassins ; on saute, elle bondit, on attend la fin de son bond. */
export const grenouilleIlot: Chunk = frame({
  id: 'grenouilleIlot',
  fiche: { worlds: MARSH, mechanics: ['grenouille de nacre', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 20,
  build(s) {
    bank(s, 0, 3);
    s.water(4, 5);
    bank(s, 6, 13);
    s.water(14, 15);
    bank(s, 16, 19);
    s.foe('frog', 11, 8.5, 12.5);
    s.arc(3, 6, s.G - 60, 40);
    s.arc(13, 16, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(13.4, 16.6);
    s.go(19.5);
  },
});

// ── Chapitre 2 (W05-11 à W05-19, au crépuscule) : la libellule d'argent (EN49, elle vole sur place au-dessus du chemin,
// recule pour prendre son élan et file là où elle a vu le panda : comme le cerf-volant vivant) et la tortue de vase (EN50,
// elle marche sur la berge et rentre dans sa carapace quand on lui saute dessus ; la carapace fait rebondir : comme
// l'escargot de mousse). Les lucioles dorées au-dessus d'une tortue ne s'attrapent qu'en rebondissant sur sa carapace.

/** Libellules d'argent : une ou deux au-dessus de la berge ; on passe dessous sans s'arrêter. */
export const libellules: Chunk = frame({
  id: 'libellules',
  fiche: { worlds: MARSH, mechanics: ['libellule d\'argent'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : un bassin à sauter d'abord, la libellule guette la berge d'arrivée.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 2 + 10 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      bank(s, 0, 3);
      s.water(4, 5);
      bank(s, 6, 17);
      s.arc(3, 6, s.G - 60, 40);
      s.foe('dragonfly', 11, 7, 16.5);
      s.fireflies(8, 9, s.G - 30);
      s.jump(3.5, 6.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1, w = 2 + 10 * n;
    bank(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 1 + 10 * i;
      s.foe('dragonfly', c + 2, c + 0.5, c + 9.5);
      s.arc(c + 5, c + 7, s.G - 70, 24);
    }
    fore(s, w - 2, 3, 0.7);
    s.go(w - 0.5);
  },
});

/** Tortues de vase : une ou deux qui marchent sur la berge ; on les saute, ou on rebondit sur leur carapace. */
export const tortues: Chunk = frame({
  id: 'tortues',
  fiche: { worlds: MARSH, mechanics: ['tortue de vase'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : la tortue devant un rocher de deux lignes, une marche pour y monter ; des lucioles dorées sur le rocher.
  variants: 2,
  width: o => (o.v === 1 ? 20 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      bank(s, 0, 19);
      s.foe('turtle', 6, 2.5, 9);
      s.block(11, 11, 9, 9);
      s.block(12, 15, 8, 9);
      s.fireflies(12, 15, s.top(8) - 30, 'gold');
      s.fireflies(5, 7, s.G - 120, 'gold');
      s.jump(10.4, 11.5);
      s.jump(11.6, 13);
      s.go(19.5);
      return;
    }
    const n = o.n ?? 1, w = 4 + 9 * n;
    bank(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('turtle', c + 4, c + 2, c + 6.5);
      s.fireflies(c + 3, c + 5, s.G - 120, 'gold');
    }
    s.go(w - 0.5);
  },
});

/** Un grand nénuphar, puis une libellule qui guette la berge d'arrivée. */
export const libelluleNenuphar: Chunk = frame({
  id: 'libelluleNenuphar',
  fiche: { worlds: MARSH, mechanics: ['plateforme mobile', 'libellule d\'argent'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    bank(s, 0, 1);
    s.water(2, 9);
    lily(s, 3.8, 2, 210, 5);
    bank(s, 10, 23);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('dragonfly', 17, 12, 22.5);
    s.go(23.5);
  },
});

/** Pontons qui s'enfoncent, puis une tortue de vase sur la berge d'arrivée. */
export const tortuePontons: Chunk = frame({
  id: 'tortuePontons',
  fiche: { worlds: MARSH, mechanics: ['ponton', 'tortue de vase'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 21,
  build(s) {
    bank(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 3; i++) ponton(s, 4 + 2 * i);
    bank(s, 10, 20);
    s.fireflies(4, 9, s.G - 34);
    s.foe('turtle', 16, 13, 19);
    s.fireflies(15, 17, s.G - 120, 'gold');
    s.go(20.5);
  },
});

/** Une ombre bloquante à dissiper, puis une libellule au-dessus du chemin. */
export const libelluleOmbre: Chunk = frame({
  id: 'libelluleOmbre',
  fiche: { worlds: MARSH, mechanics: ['ombre bloquante', 'lumière lunaire', 'libellule d\'argent'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    bank(s, 0, 21);
    gloom(s, 5);
    s.foe('dragonfly', 14, 9, 20.5);
    s.fireflies(7, 9, s.G - 30, 'gold');
    s.pulse(3.5);
    s.go(21.5);
  },
});

/** Une tortue de vase, puis le lumignon d'une lueur des profondeurs plus loin sur la berge. */
export const tortueLueur: Chunk = frame({
  id: 'tortueLueur',
  fiche: { worlds: MARSH, mechanics: ['tortue de vase', 'lueur des profondeurs'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    bank(s, 0, 23);
    s.foe('turtle', 6, 2.5, 8.5);
    s.fireflies(5, 7, s.G - 120, 'gold');
    s.foe('angler', 17, 12, 20.5);
    s.go(23.5);
  },
});

/** Le soir du marais : une tortue sur la berge, une libellule au-dessus, un peu plus loin. */
export const libelluleTortue: Chunk = frame({
  id: 'libelluleTortue',
  fiche: { worlds: MARSH, mechanics: ['tortue de vase', 'libellule d\'argent'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 25,
  build(s) {
    bank(s, 0, 24);
    s.foe('turtle', 6, 2.5, 8.5);
    s.foe('dragonfly', 17, 12.5, 23.5);
    s.arc(10, 12, s.G - 60, 24);
    s.go(24.5);
  },
});

/** Une tortue sur un îlot de vase entre deux bassins : on saute sur l'îlot, puis par-dessus elle, puis de l'autre côté. */
export const tortueIlot: Chunk = frame({
  id: 'tortueIlot',
  fiche: { worlds: MARSH, mechanics: ['tortue de vase', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 20,
  build(s) {
    bank(s, 0, 3);
    s.water(4, 5);
    bank(s, 6, 13);
    s.water(14, 15);
    bank(s, 16, 19);
    s.foe('turtle', 10.5, 8.5, 12.5);
    s.fireflies(9.5, 11.5, s.G - 120, 'gold');
    s.arc(3, 6, s.G - 60, 40);
    s.arc(13, 16, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(13.4, 16.6);
    s.go(19.5);
  },
});

/** Tous les tronçons du marais lunaire. */
export const MARSH_CHUNKS: Chunk[] = [entree, balise, sortie, berges, nenuphars, pontons, grenouilles, roseaux, mites, lueurs, lueurDalle,
  miroir, reflets, dallesLune, chemin, ombre, grotte, cachette, grenouilleNenuphar, roseauPontons, mitePonton, ombreLueur, grenouilleIlot,
  libellules, tortues, libelluleNenuphar, tortuePontons, libelluleOmbre, tortueLueur, libelluleTortue, tortueIlot];
