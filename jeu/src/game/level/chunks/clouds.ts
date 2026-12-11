// Tronçons des îles-nuages (monde 4), pour les niveaux du chapitre 1 (W04-01 à W04-09) et du chapitre 2 (W04-11 à W04-19). Le monde est
// fait d'îlots flottants (trois lignes de roche sous l'herbe, le vide dessous) : tomber, c'est revenir à la balise. Tous
// les tronçons entrent et sortent sur l'îlot de la ligne 10 : ils se raccordent sans tronçon de liaison. Repères du
// panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du monde : la méduse de nuage (EN13, elle flotte et descend doucement sur qui s'arrête sous elle), le
// poisson-volant (EN15, il nage à hauteur de tête), la plumette d'orage (EN14, elle souffle), le tourbillon de coton
// (EN16, il fonce par impulsions) ; les rafales annoncées par leur panneau (P16), les nuages solides qui se dissipent
// (P17), la liane élastique (P20) et, à partir de W04-04, les socles du souffle des aurores (O23).
import { SECRET, type EntityDef } from '../types';
import { framed, type Chunk, type Floor, type Section } from './kit';

const SKY = [4];

/** Îlot des colonnes c0 à c1 : herbe sur trois lignes de roche, le vide dessous. */
const isle = (s: Section, c0: number, c1: number, row = 10) => s.block(c0, c1, row, row + 2);
/** Îlots, pour les cadres des variantes (`framed`) : le vide sous les trouées. */
const isles: Floor = (s, c0, c1, row = 10) => isle(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, isles);
/** Nuage de l'avant-plan, en bas de l'écran (images 3 et 4 de W04-14). */
const fog = (s: Section, col: number, frame: 3 | 4, scale = 0.8) =>
  s.add('decor', col, s.top(13) + 20, { sheet: 'cl_fg', frame, layer: 'front', scale });
/** Nuage solide (P17) : 90 u de large, posé bord à bord avec ses voisins. `x` : son bord gauche (u, depuis le tronçon). */
const cloud = (s: Section, left: number, y = s.G) => s.b.add('fragile', s.x(0) + left + 45, y, { kind: 1 });

/** Entrée : rien à craindre, quelques lucioles, un nuage devant. */
export const entree: Chunk = {
  id: 'entree',
  fiche: { worlds: SKY, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    isle(s, 0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
    fog(s, 7, 3);
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'balise',
  fiche: { worlds: SKY, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    isle(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'sortie',
  fiche: { worlds: SKY, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    isle(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    fog(s, 3, 4, 0.7);
    s.go(7.2);
  },
};

/** Trois îlots séparés par deux trouées de deux tuiles. `frag` : un fragment au-dessus de l'îlot du milieu. */
export const ilots: Chunk = frame({
  id: 'ilots',
  fiche: { worlds: SKY, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : l'îlot du milieu plus haut d'une ligne. Variante 2 : quatre îlots, le troisième plus haut.
  variants: 3,
  width: o => (o.v === 2 ? 18 : 15),
  build(s, o) {
    if (o.v === 2) {
      isle(s, 0, 3);
      isle(s, 6, 7);
      isle(s, 10, 11, 9);
      isle(s, 14, 17);
      s.arc(3, 6, s.G - 60, 40);
      s.fireflies(10, 11, s.top(9) - 30);
      s.arc(11, 14, s.top(9) - 60, 40);
      if (o.frag) s.fragment(7, s.G - 100);
      s.jump(3.5, 6.6);
      if (o.frag) { s.go(7); s.opt(() => s.jump(7, 7)); }
      s.jump(7.5, 10.6);
      s.jump(11.5, 14.6);
      s.go(17.5);
      return;
    }
    const mid = o.v === 1 ? 9 : 10;
    isle(s, 0, 3);
    isle(s, 6, 9, mid);
    isle(s, 12, 14);
    s.arc(3, 6, s.top(mid) - 60, 40);
    s.arc(9, 12, s.top(mid) - 60, 40);
    if (o.frag) s.fragment(7.5, s.top(mid) - 100);
    s.jump(3.5, 6.6);
    if (o.frag) { s.go(7.5); s.opt(() => s.jump(7.5, 7.5)); }
    s.jump(9.5, 12.6);
    s.go(14.5);
  },
});

/**
 * Pont de nuages solides (P17) au-dessus du vide, entre deux îlots : chacun se troue sous le poids, s'effiloche et
 * disparaît, puis se reforme. Ils sont bord à bord : on les traverse sans s'arrêter.
 */
export const nuages: Chunk = frame({
  id: 'nuages',
  fiche: { worlds: SKY, mechanics: ['nuage solide'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : un pont de quatre nuages. Variante 2 : deux ponts de deux nuages, un petit îlot entre eux.
  variants: 3,
  width: o => (o.v === 1 ? 16 : o.v === 2 ? 18 : 14),
  build(s, o) {
    if (o.v === 1) {
      isle(s, 0, 3);
      for (let i = 0; i < 4; i++) cloud(s, 4 * 48 + 6 + i * 90);
      isle(s, 12, 15);
      s.fireflies(5, 10, s.G - 34);
      s.go(15.5);
      return;
    }
    if (o.v === 2) {
      isle(s, 0, 3);
      for (let i = 0; i < 2; i++) cloud(s, 4 * 48 + i * 90);
      isle(s, 8, 9);
      for (let i = 0; i < 2; i++) cloud(s, 10 * 48 + i * 90);
      isle(s, 14, 17);
      s.fireflies(4, 7, s.G - 34);
      s.fireflies(10, 13, s.G - 34);
      s.go(17.5);
      return;
    }
    isle(s, 0, 3);
    for (let i = 0; i < 3; i++) cloud(s, 4 * 48 + i * 90);
    isle(s, 10, 13);
    s.fireflies(5, 8, s.G - 34);
    s.go(13.5);
  },
});

/** Îlot mobile : un grand îlot fait la navette au-dessus du vide ; à ses deux bouts, on y monte en marchant. */
export const navette: Chunk = frame({
  id: 'navette',
  fiche: { worlds: SKY, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: [] },
  // Variante 1 : un vide plus large, l'îlot mobile fait un plus long voyage.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 14),
  build(s, o) {
    const end = o.v === 1 ? 17 : 13;
    isle(s, 0, 1);
    isle(s, end - 1, end);
    s.add('mover', 3.95, s.G, { kind: 2, dx: 293 + (end - 13) * 48, dy: 0, period: o.v === 1 ? 8 : 6 });
    s.arc(4, end - 4, s.G - 50, 30);
    fog(s, 7, 4, 0.75);
    s.go(end);
  },
});

/**
 * Courant ascendant : il monte du vide jusqu'à un îlot haut, d'où l'on redescend en planant. `frag` : un fragment
 * au-dessus de l'îlot haut, à prendre d'un saut.
 */
export const courant: Chunk = frame({
  id: 'courant',
  fiche: { worlds: SKY, mechanics: ['courant', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un îlot haut plus haut d'une ligne, un plané plus long jusqu'à un îlot plus lointain.
  variants: 2,
  width: o => (o.v === 1 ? 21 : 18),
  build(s, o) {
    const row = o.v === 1 ? 4 : 5, end = o.v === 1 ? 20 : 17;
    isle(s, 0, 2);
    s.add('wind', 4.5, s.bottom, { w: 130, h: s.bottom - (s.top(row) - 90) });
    for (let y = s.top(row) - 30; y < s.G; y += 60) s.add('firefly', 4.5, y);
    isle(s, 6, 10, row);
    isle(s, end - 2, end);
    s.arc(11, end - 3, s.top(row) + 40, 40);
    if (o.frag) s.fragment(8.6, s.top(row) - 90);
    s.rise(2.3, 4.5, s.top(row) - 12, 7.2);
    if (o.frag) s.opt(() => { s.go(8.6); s.jump(8.6, 8.6); });
    s.jump(10.4, end - 1, { glide: true });
    s.go(end);
  },
});

/**
 * Méduses de nuage : une ou deux, chacune flottant au-dessus de l'îlot, sept tuiles l'une de l'autre. Qui passe sans
 * ralentir est loin quand elle arrive en bas.
 */
export const meduses: Chunk = frame({
  id: 'meduses',
  fiche: { worlds: SKY, mechanics: ['méduse de nuage'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 5 + 7 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 5 + 7 * n;
    isle(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 3 + 7 * i;
      s.add('medusa', c + 1.5, s.G, { minX: s.x(c + 1.5), maxX: s.x(c + 1.5), flip: i % 2 === 1 });
      s.fireflies(c + 4, c + 5, s.G - 30);
    }
    s.go(w - 0.5);
  },
});

/** Poissons-volants : un ou deux, qui nagent d'un bout à l'autre à hauteur de tête. Accroupi, on les laisse passer. */
export const poissons: Chunk = frame({
  id: 'poissons',
  fiche: { worlds: SKY, mechanics: ['poisson-volant', 'accroupi'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 10 * n;
    isle(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 10 * i;
      s.foe('skyfish', c + 4, c + 1.5, c + 8);
      s.fireflies(c + 3, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/** Plumettes d'orage : une ou deux, chacune au bout d'un îlot, tournée vers le panda qui arrive. */
export const plumettes: Chunk = frame({
  id: 'plumettes',
  fiche: { worlds: SKY, mechanics: ['plumette d\'orage', 'accroupi'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 10 * n;
    isle(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 10 * i;
      s.add('plume', c + 7, s.G);
      s.fireflies(c + 2, c + 4, s.G - 30);
    }
    s.go(w - 0.5);
  },
});

/** Tourbillons de coton : un ou deux, qui dérivent sur l'îlot et foncent d'une impulsion vers le panda. */
export const tourbillons: Chunk = frame({
  id: 'tourbillons',
  fiche: { worlds: SKY, mechanics: ['tourbillon de coton'], difficulty: 3, in: 10, out: 10, slots: [] },
  width: o => 6 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    isle(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) s.foe('whirl', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
    s.go(5.5 + 8 * n);
  },
});

/** Rafale : panneau au bout de l'îlot, zone de vent de `c0` à `c1` (colonnes), soufflant vers la trouée qui la précède. */
const gust = (s: Section, sign: number, c0: number, c1: number, phase = 0): EntityDef =>
  s.add('gust', sign, s.G, { minX: s.x(c0), maxX: s.x(c1), phase });

/**
 * Rafale (P16) après une trouée : le vent souffle vers le vide. Quand le panneau frémit, on s'accroupit au sol pour lui
 * résister ; on ne saute la trouée que si le calme dure tout le saut. `hard` : une seconde zone, décalée dans son cycle.
 */
export const rafale: Chunk = frame({
  id: 'rafale',
  fiche: { worlds: SKY, mechanics: ['rafale', 'accroupi', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => (o.hard ? 26 : 18),
  build(s, o) {
    isle(s, 0, 3);
    const end = o.hard ? 25 : 17;
    isle(s, 6, end);
    s.add('decor', 1.5, s.G, { sheet: 'cl_mast', frame: 2, layer: 'back', scale: 0.9, flip: true });
    gust(s, 15.6, 6, 15);
    if (o.hard) gust(s, 24.6, 17, 24, 0.5);
    s.arc(3, 6, s.G - 60, 40);
    s.fireflies(9, 13, s.G - 30);
    if (o.hard) s.fireflies(19, 22, s.G - 30);
    s.jump(3.5, 6.6);
    s.go(end + 0.5);
  },
});

/**
 * Liane élastique (P20) tendue au ras du sol sur une trouée de deux tuiles, ses deux poteaux plantés dans les îlots : on
 * y retombe, elle renvoie très haut, jusqu'au haut d'un rocher de trois lignes qu'aucun saut n'atteint ; on redescend
 * de l'autre côté. `frag` : un fragment au-dessus du rocher.
 */
export const liane: Chunk = frame({
  id: 'liane',
  fiche: { worlds: SKY, mechanics: ['liane élastique'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : le rocher finit au bord d'une trouée, qu'on saute en redescendant.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 20),
  build(s, o) {
    isle(s, 0, 5);
    s.add('flower', 7, s.G, { kind: 1 });
    for (let i = 1; i <= 3; i++) s.add('firefly', 7, s.G - 40 - i * 44);
    isle(s, 8, o.v === 1 ? 13 : 19);
    s.block(10, 13, 7, 9);
    s.fireflies(10, 12, s.top(7) - 30, 'gold');
    if (o.frag) s.fragment(11.5, s.top(7) - 90);
    s.jump(4.4, 11, { via: 7 });
    if (o.frag) s.opt(() => { s.go(11.5); s.jump(11.5, 11.5); });
    if (o.v === 1) {
      isle(s, 16, 21);
      s.arc(14, 16, s.top(7) + 20, 30);
      s.jump(13.4, 16.8);
      s.go(21.5);
      return;
    }
    s.go(19.5);
  },
});

/**
 * Souffle des aurores (à partir de W04-04) : un socle endormi au bord du vide ; la lanterne l'éveille, son courant porte
 * le panda sans qu'il plane jusqu'à un îlot très haut, d'où l'on redescend en planant. `frag` : un fragment là-haut.
 */
export const aurore: Chunk = frame({
  id: 'aurore',
  fiche: { worlds: SKY, mechanics: ['souffle des aurores', 'lanterne', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un îlot haut plus bas d'une ligne, mais un plané plus long jusqu'à un îlot plus lointain.
  variants: 2,
  width: o => (o.v === 1 ? 25 : 22),
  build(s, o) {
    const row = o.v === 1 ? 5 : 4, end = o.v === 1 ? 24 : 21;
    isle(s, 0, 5);
    // Le haut du courant arrive au ras du bord de l'îlot haut : on en sort droit dessus.
    s.add('socle', 4.5, s.G, { w: 96, h: s.G - (s.top(row) - 90) });
    for (let y = s.top(row) + 10; y < s.G - 60; y += 60) s.add('firefly', 4.5, y);
    isle(s, 6, 12, row);
    s.fireflies(8, 9, s.top(row) - 30, 'gold');
    isle(s, end - 4, end);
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
 * Cachette dans les nuages : un courant mène à un îlot caché derrière un nuage de l'avant-plan, où attend un coffre (un
 * fragment ; des lucioles avec `plain`). On en redescend en marchant.
 */
export const cachette: Chunk = {
  id: 'cachette',
  fiche: { worlds: SKY, mechanics: ['secret', 'courant'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : en miroir, le courant à droite et l'îlot caché à gauche ; on y remonte en revenant sur ses pas.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 15),
  build(s, o) {
    const back = o.v === 1;
    const w = back ? 16 : 15, row = 3, c0 = back ? 4 : 5, chest = c0 + 2.5, wind = back ? 11 : 3;
    isle(s, 0, w - 1);
    s.add('wind', wind, s.G, { w: 96, h: s.G - (s.top(row) - 80) });
    isle(s, c0, c0 + 4, row);
    s.chest(chest, s.top(row), o.plain);
    s.fireflies(back ? c0 + 3 : c0, back ? c0 + 4 : c0 + 1, s.top(row) - 30, 'gold');
    s.add('decor', chest, s.top(row) - 10, { sheet: 'cl_fg', frame: 4, layer: 'front', scale: 0.85 });
    s.fireflies(back ? 1 : w - 4, back ? 3 : w - 2, s.G - 30);
    s.opt(() => {
      if (back) s.rise(13.8, wind, s.top(row) - 12, c0 + 2);
      else s.rise(1.2, wind, s.top(row) - 12, c0 + 1);
      s.open(chest);
      s.go(w - 3);
    });
    s.go(w - 0.5);
  },
};

/**
 * Grotte sous l'îlot : trois dalles du passage secret (W04-18) que la lanterne effrite ; dessous, un coffre et des
 * lucioles, deux planches pour remonter (comme le grenier du village).
 */
export const grotte: Chunk = {
  id: 'grotte',
  fiche: { worlds: SKY, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : la grotte s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1;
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
 * Dalles lumineuses (W04-07) au-dessus du vide : deux, que la lanterne fait tenir quelques secondes ; la seconde se
 * rallume depuis la première. `frag` : un fragment au-dessus de la seconde.
 */
export const dalles: Chunk = frame({
  id: 'dalles',
  fiche: { worlds: SKY, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde dalle plus haute, d'où l'on redescend sur l'îlot.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    isle(s, 0, 2);
    isle(s, 11, 13);
    s.add('lumi', 5, s.G - 40);
    s.add('lumi', 8, s.G - 40 - hi);
    if (o.frag) s.fragment(8, s.G - 40 - hi - 100);
    fog(s, 6.5, 4);
    s.pulse(2.2);
    s.jump(2.4, 5);
    s.pulse(5);
    s.jump(5.3, 8);
    if (o.frag) s.opt(() => s.jump(8, 8));
    s.jump(8.6, 11.6);
    s.go(13);
  },
});

// ── Chapitre 2 (W04-11 à W04-20), au crépuscule ──

/**
 * Moutons-nuages (EN47) : un ou deux, chacun au bout d'un îlot, tourné vers le panda qui arrive. Comme le hérisson-bogues,
 * il broute, s'alarme, baisse la tête et fonce droit devant jusqu'au bout de son chemin ; on l'appâte, puis on saute
 * par-dessus. Lucioles en arc au-dessus de l'endroit où il s'arrête.
 */
export const moutons: Chunk = frame({
  id: 'moutons',
  fiche: { worlds: SKY, mechanics: ['mouton-nuage'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    isle(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('sheep', c + 5, c + 2.5, c + 6);
      s.arc(c + 2, c + 5, s.G - 56, 30);
    }
    s.go(3.5 + 8 * n);
  },
});

/**
 * Cerfs-volants vivants (EN48) : un ou deux, chacun au début d'un îlot de dix tuiles, planant à hauteur de perchoir. Le
 * panda passé sous lui, il pique là où il le voit : qui ne s'arrête pas passe. Les lucioles se prennent d'un saut.
 */
export const cerfsVolants: Chunk = frame({
  id: 'cerfsVolants',
  fiche: { worlds: SKY, mechanics: ['cerf-volant'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 2 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 2 + 10 * n;
    isle(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 1 + 10 * i;
      s.foe('kite', c + 2, c + 0.5, c + 9.5);
      s.arc(c + 5, c + 7, s.G - 70, 24);
    }
    s.go(w - 0.5);
  },
});

/** Cerf-volant après une trouée : on saute le vide de deux tuiles, puis on passe sous lui sans s'arrêter. */
export const cerfVolantVide: Chunk = frame({
  id: 'cerfVolantVide',
  fiche: { worlds: SKY, mechanics: ['cerf-volant', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 16,
  build(s) {
    isle(s, 0, 2);
    isle(s, 5, 15);
    s.arc(3, 5, s.G - 60, 40);
    s.jump(2.4, 5.6);
    s.foe('kite', 8, 6, 15);
    s.go(15.5);
  },
});

/** Le troupeau du soir : un mouton-nuage, puis un cerf-volant un peu plus loin. */
export const troupeau: Chunk = frame({
  id: 'troupeau',
  fiche: { worlds: SKY, mechanics: ['mouton-nuage', 'cerf-volant'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    isle(s, 0, 21);
    s.foe('sheep', 7, 4.5, 8);
    s.foe('kite', 13, 12, 20.5);
    s.fireflies(12, 14, s.G - 30);
    s.go(21.5);
  },
});

// ── Tronçons neufs (0.69.0) : les mêmes habitants et les mêmes îlots, dans d'autres agencements ──

/** Marelle : quatre petits îlots, tour à tour plus haut et plus bas. `frag` : au-dessus du troisième. */
export const marelle: Chunk = frame({
  id: 'marelle',
  fiche: { worlds: SKY, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 20,
  build(s, o) {
    isle(s, 0, 2);
    isle(s, 5, 6, 9);
    isle(s, 9, 10);
    isle(s, 13, 14, 9);
    isle(s, 17, 19);
    s.fireflies(5, 6, s.top(9) - 30);
    s.fireflies(9, 10, s.G - 30);
    s.fireflies(13, 14, s.top(9) - 30, 'gold');
    if (o.frag) s.fragment(10, s.G - 100);
    s.jump(2.5, 5.6);
    s.jump(6.5, 9.6);
    if (o.frag) s.opt(() => s.jump(10, 10));
    s.jump(10.5, 13.6);
    s.jump(14.5, 17.6);
    s.go(19.5);
  },
});

/** Deux méduses, l'une au-dessus de l'îlot bas, l'autre au-dessus d'un îlot plus haut d'une ligne : on ne ralentit pas. */
export const medusesMarche: Chunk = frame({
  id: 'medusesMarche',
  fiche: { worlds: SKY, mechanics: ['méduse de nuage', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 19,
  build(s) {
    isle(s, 0, 7);
    isle(s, 8, 15, 9);
    isle(s, 16, 18);
    s.add('medusa', 3.5, s.G, { minX: s.x(3.5), maxX: s.x(3.5) });
    s.add('medusa', 12.5, s.top(9), { minX: s.x(12.5), maxX: s.x(12.5), flip: true });
    s.fireflies(5, 6, s.G - 30);
    s.fireflies(14, 15, s.top(9) - 30);
    s.jump(7.2, 9);
    s.go(18.5);
  },
});

/** Pont de nuages solides, puis un poisson-volant sur l'îlot d'arrivée : on traverse, puis on s'accroupit. */
export const poissonNuages: Chunk = frame({
  id: 'poissonNuages',
  fiche: { worlds: SKY, mechanics: ['nuage solide', 'poisson-volant', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    isle(s, 0, 3);
    for (let i = 0; i < 3; i++) cloud(s, 4 * 48 + i * 90);
    isle(s, 10, 23);
    s.fireflies(5, 8, s.G - 34);
    s.foe('skyfish', 17, 14.5, 21);
    s.fireflies(15.5, 18.5, s.G - 16);
    s.go(23.5);
  },
});

/** Pont de nuages solides, puis un mouton-nuage au bout de l'îlot d'arrivée : on l'appâte, puis on le saute. */
export const moutonNuages: Chunk = frame({
  id: 'moutonNuages',
  fiche: { worlds: SKY, mechanics: ['nuage solide', 'mouton-nuage'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    isle(s, 0, 3);
    for (let i = 0; i < 3; i++) cloud(s, 4 * 48 + i * 90);
    isle(s, 10, 21);
    s.fireflies(5, 8, s.G - 34);
    s.foe('sheep', 18, 15.5, 19);
    s.arc(15, 18, s.G - 56, 30);
    s.go(21.5);
  },
});

/** Tous les tronçons des îles-nuages. */
export const CLOUD_CHUNKS: Chunk[] = [entree, balise, sortie, ilots, nuages, navette, courant, meduses, poissons, plumettes, tourbillons, rafale, liane, aurore, cachette, grotte, dalles,
  moutons, cerfsVolants, cerfVolantVide, troupeau, marelle, medusesMarche, poissonNuages, moutonNuages];
