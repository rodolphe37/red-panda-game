// Tronçons des îles-nuages (monde 4), pour les niveaux du chapitre 1 (W04-01 à W04-09) et du chapitre 2 (W04-11 à W04-19). Le monde est
// fait d'îlots flottants (trois lignes de roche sous l'herbe, le vide dessous) : tomber, c'est revenir à la balise. Tous
// les tronçons entrent et sortent sur l'îlot de la ligne 10 : ils se raccordent sans tronçon de liaison. Repères du
// panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du monde : la méduse de nuage (EN13, elle flotte et descend doucement sur qui s'arrête sous elle), le
// poisson-volant (EN15, il nage à hauteur de tête), la plumette d'orage (EN14, elle souffle), le tourbillon de coton
// (EN16, il fonce par impulsions) ; les rafales annoncées par leur panneau (P16), les nuages solides qui se dissipent
// (P17), la liane élastique (P20) et, à partir de W04-04, les socles du souffle des aurores (O23).
import { SECRET, type EntityDef } from '../types';
import type { Chunk, Section } from './kit';

const SKY = [4];

/** Îlot des colonnes c0 à c1 : herbe sur trois lignes de roche, le vide dessous. */
const isle = (s: Section, c0: number, c1: number, row = 10) => s.block(c0, c1, row, row + 2);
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
export const ilots: Chunk = {
  id: 'ilots',
  fiche: { worlds: SKY, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 15,
  build(s, o) {
    isle(s, 0, 3);
    isle(s, 6, 9);
    isle(s, 12, 14);
    s.arc(3, 6, s.G - 60, 40);
    s.arc(9, 12, s.G - 60, 40);
    if (o.frag) s.fragment(7.5, s.G - 100);
    s.jump(3.5, 6.6);
    if (o.frag) { s.go(7.5); s.opt(() => s.jump(7.5, 7.5)); }
    s.jump(9.5, 12.6);
    s.go(14.5);
  },
};

/**
 * Pont de nuages solides (P17) au-dessus du vide, entre deux îlots : chacun se troue sous le poids, s'effiloche et
 * disparaît, puis se reforme. Ils sont bord à bord : on les traverse sans s'arrêter.
 */
export const nuages: Chunk = {
  id: 'nuages',
  fiche: { worlds: SKY, mechanics: ['nuage solide'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 14,
  build(s) {
    isle(s, 0, 3);
    for (let i = 0; i < 3; i++) cloud(s, 4 * 48 + i * 90);
    isle(s, 10, 13);
    s.fireflies(5, 8, s.G - 34);
    s.go(13.5);
  },
};

/** Îlot mobile : un grand îlot fait la navette au-dessus du vide ; à ses deux bouts, on y monte en marchant. */
export const navette: Chunk = {
  id: 'navette',
  fiche: { worlds: SKY, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: [] },
  width: () => 14,
  build(s) {
    isle(s, 0, 1);
    isle(s, 12, 13);
    s.add('mover', 3.95, s.G, { kind: 2, dx: 293, dy: 0, period: 6 });
    s.arc(4, 9, s.G - 50, 30);
    fog(s, 7, 4, 0.75);
    s.go(13);
  },
};

/**
 * Courant ascendant : il monte du vide jusqu'à un îlot haut, d'où l'on redescend en planant. `frag` : un fragment
 * au-dessus de l'îlot haut, à prendre d'un saut.
 */
export const courant: Chunk = {
  id: 'courant',
  fiche: { worlds: SKY, mechanics: ['courant', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 18,
  build(s, o) {
    isle(s, 0, 2);
    s.add('wind', 4.5, s.bottom, { w: 130, h: s.bottom - (s.top(5) - 90) });
    for (let y = s.top(5) - 30; y < s.G; y += 60) s.add('firefly', 4.5, y);
    isle(s, 6, 10, 5);
    isle(s, 15, 17);
    s.arc(11, 14, s.top(5) + 40, 40);
    if (o.frag) s.fragment(8.6, s.top(5) - 90);
    s.rise(2.3, 4.5, s.top(5) - 12, 7.2);
    if (o.frag) s.opt(() => { s.go(8.6); s.jump(8.6, 8.6); });
    s.jump(10.4, 16, { glide: true });
    s.go(17);
  },
};

/**
 * Méduses de nuage : une ou deux, chacune flottant au-dessus de l'îlot, sept tuiles l'une de l'autre. Qui passe sans
 * ralentir est loin quand elle arrive en bas.
 */
export const meduses: Chunk = {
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
};

/** Poissons-volants : un ou deux, qui nagent d'un bout à l'autre à hauteur de tête. Accroupi, on les laisse passer. */
export const poissons: Chunk = {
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
};

/** Plumettes d'orage : une ou deux, chacune au bout d'un îlot, tournée vers le panda qui arrive. */
export const plumettes: Chunk = {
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
};

/** Tourbillons de coton : un ou deux, qui dérivent sur l'îlot et foncent d'une impulsion vers le panda. */
export const tourbillons: Chunk = {
  id: 'tourbillons',
  fiche: { worlds: SKY, mechanics: ['tourbillon de coton'], difficulty: 3, in: 10, out: 10, slots: [] },
  width: o => 6 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    isle(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) s.foe('whirl', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
    s.go(5.5 + 8 * n);
  },
};

/** Rafale : panneau au bout de l'îlot, zone de vent de `c0` à `c1` (colonnes), soufflant vers la trouée qui la précède. */
const gust = (s: Section, sign: number, c0: number, c1: number, phase = 0): EntityDef =>
  s.add('gust', sign, s.G, { minX: s.x(c0), maxX: s.x(c1), phase });

/**
 * Rafale (P16) après une trouée : le vent souffle vers le vide. Quand le panneau frémit, on s'accroupit au sol pour lui
 * résister ; on ne saute la trouée que si le calme dure tout le saut. `hard` : une seconde zone, décalée dans son cycle.
 */
export const rafale: Chunk = {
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
};

/**
 * Liane élastique (P20) tendue au ras du sol sur une trouée de deux tuiles, ses deux poteaux plantés dans les îlots : on
 * y retombe, elle renvoie très haut, jusqu'au haut d'un rocher de trois lignes qu'aucun saut n'atteint ; on redescend
 * de l'autre côté. `frag` : un fragment au-dessus du rocher.
 */
export const liane: Chunk = {
  id: 'liane',
  fiche: { worlds: SKY, mechanics: ['liane élastique'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 20,
  build(s, o) {
    isle(s, 0, 5);
    s.add('flower', 7, s.G, { kind: 1 });
    for (let i = 1; i <= 3; i++) s.add('firefly', 7, s.G - 40 - i * 44);
    isle(s, 8, 19);
    s.block(10, 13, 7, 9);
    s.fireflies(10, 12, s.top(7) - 30, 'gold');
    if (o.frag) s.fragment(11.5, s.top(7) - 90);
    s.jump(4.4, 11, { via: 7 });
    if (o.frag) s.opt(() => { s.go(11.5); s.jump(11.5, 11.5); });
    s.go(19.5);
  },
};

/**
 * Souffle des aurores (à partir de W04-04) : un socle endormi au bord du vide ; la lanterne l'éveille, son courant porte
 * le panda sans qu'il plane jusqu'à un îlot très haut, d'où l'on redescend en planant. `frag` : un fragment là-haut.
 */
export const aurore: Chunk = {
  id: 'aurore',
  fiche: { worlds: SKY, mechanics: ['souffle des aurores', 'lanterne', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 22,
  build(s, o) {
    isle(s, 0, 5);
    // Le haut du courant arrive au ras du bord de l'îlot haut : on en sort droit dessus.
    s.add('socle', 4.5, s.G, { w: 96, h: s.G - (s.top(4) - 90) });
    for (let y = s.top(4) + 10; y < s.G - 60; y += 60) s.add('firefly', 4.5, y);
    isle(s, 6, 12, 4);
    s.fireflies(8, 9, s.top(4) - 30, 'gold');
    isle(s, 17, 21);
    s.arc(13, 16, s.top(4) + 60, 40);
    if (o.frag) s.fragment(10.5, s.top(4) - 90);
    s.pulse(4.5);
    s.rise(2.5, 4.5, s.top(4) - 12, 7.6);
    if (o.frag) s.opt(() => { s.go(10.5); s.jump(10.5, 10.5); });
    s.jump(12.4, 18.5, { glide: true });
    s.go(21.5);
  },
};

/**
 * Cachette dans les nuages : un courant mène à un îlot caché derrière un nuage de l'avant-plan, où attend un coffre (un
 * fragment ; des lucioles avec `plain`). On en redescend en marchant.
 */
export const cachette: Chunk = {
  id: 'cachette',
  fiche: { worlds: SKY, mechanics: ['secret', 'courant'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  width: () => 15,
  build(s, o) {
    isle(s, 0, 14);
    s.add('wind', 3, s.G, { w: 96, h: s.G - (s.top(3) - 80) });
    isle(s, 5, 9, 3);
    s.chest(7.5, s.top(3), o.plain);
    s.fireflies(5, 6, s.top(3) - 30, 'gold');
    s.add('decor', 7.5, s.top(3) - 10, { sheet: 'cl_fg', frame: 4, layer: 'front', scale: 0.85 });
    s.fireflies(11, 13, s.G - 30);
    s.opt(() => {
      s.rise(1.2, 3, s.top(3) - 12, 6);
      s.open(7.5);
      s.go(12);
    });
    s.go(14.5);
  },
};

/**
 * Grotte sous l'îlot : trois dalles du passage secret (W04-18) que la lanterne effrite ; dessous, un coffre et des
 * lucioles, deux planches pour remonter (comme le grenier du village).
 */
export const grotte: Chunk = {
  id: 'grotte',
  fiche: { worlds: SKY, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  width: () => 14,
  build(s, o) {
    s.block(0, 13, 10, 13);
    for (const c of [6, 7, 8]) s.set(c, 10, SECRET);
    s.clear(2, 12, 11, 12);
    s.shade(2, 12, 11, 12);
    s.plank(5.6, 1.2, s.top(13) - 34);
    s.plank(7.3, 1.2, s.top(11) + 2);
    s.chest(3.5, s.top(13), o.plain);
    s.fireflies(9, 11, s.top(13) - 30, 'gold');
    s.opt(() => {
      s.pulse(7.5);
      s.open(3.5);
      s.jump(5.2, 6.2);
      s.jump(6.6, 7.9);
      s.jump(7.9, 9.7);
    });
    s.go(13);
  },
};

/**
 * Dalles lumineuses (W04-07) au-dessus du vide : deux, que la lanterne fait tenir quelques secondes ; la seconde se
 * rallume depuis la première. `frag` : un fragment au-dessus de la seconde.
 */
export const dalles: Chunk = {
  id: 'dalles',
  fiche: { worlds: SKY, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: () => 14,
  build(s, o) {
    isle(s, 0, 2);
    isle(s, 11, 13);
    s.add('lumi', 5, s.G - 40);
    s.add('lumi', 8, s.G - 40);
    if (o.frag) s.fragment(8, s.G - 40 - 100);
    fog(s, 6.5, 4);
    s.pulse(2.2);
    s.jump(2.4, 5);
    s.pulse(5);
    s.jump(5.3, 8);
    if (o.frag) s.opt(() => s.jump(8, 8));
    s.jump(8.6, 11.6);
    s.go(13);
  },
};

// ── Chapitre 2 (W04-11 à W04-20), au crépuscule ──

/**
 * Moutons-nuages (EN47) : un ou deux, chacun au bout d'un îlot, tourné vers le panda qui arrive. Comme le hérisson-bogues,
 * il broute, s'alarme, baisse la tête et fonce droit devant jusqu'au bout de son chemin ; on l'appâte, puis on saute
 * par-dessus. Lucioles en arc au-dessus de l'endroit où il s'arrête.
 */
export const moutons: Chunk = {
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
};

/**
 * Cerfs-volants vivants (EN48) : un ou deux, chacun au début d'un îlot de dix tuiles, planant à hauteur de perchoir. Le
 * panda passé sous lui, il pique là où il le voit : qui ne s'arrête pas passe. Les lucioles se prennent d'un saut.
 */
export const cerfsVolants: Chunk = {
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
};

/** Cerf-volant après une trouée : on saute le vide de deux tuiles, puis on passe sous lui sans s'arrêter. */
export const cerfVolantVide: Chunk = {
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
};

/** Le troupeau du soir : un mouton-nuage, puis un cerf-volant un peu plus loin. */
export const troupeau: Chunk = {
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
};

/** Tous les tronçons des îles-nuages. */
export const CLOUD_CHUNKS: Chunk[] = [entree, balise, sortie, ilots, nuages, navette, courant, meduses, poissons, plumettes, tourbillons, rafale, liane, aurore, cachette, grotte, dalles,
  moutons, cerfsVolants, cerfVolantVide, troupeau];
