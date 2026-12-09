// Tronçons de la forêt des lucioles (monde 1), pour les chapitres 2 à 5. Comme ceux des grottes, tous entrent et sortent
// au sol de la ligne 10 : ils se raccordent sans tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et
// monte de 2, un saut plané 6 tuiles. Nouveautés du chapitre 2 : le hérisson-bogues (il fonce en boule une fois, droit
// devant) et le corbeau-brindilles (quand le panda passe sous sa souche, il pique là où il le voit) ; le reste reprend les mécaniques
// du chapitre 1 dans d'autres agencements (guide § 8.4).
import { SECRET } from '../types';
import type { Chunk } from './kit';

const FOREST = [1];

/** Orée : rien à craindre, quelques lucioles. */
export const entree: Chunk = {
  id: 'entree',
  fiche: { worlds: FOREST, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    s.ground(0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'balise',
  fiche: { worlds: FOREST, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    s.ground(0, 4);
    s.checkpoint(2.5);
  },
};

/** Clairière du portail. */
export const sortie: Chunk = {
  id: 'sortie',
  fiche: { worlds: FOREST, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    s.ground(0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    s.go(7.2);
  },
};

/**
 * Hérissons-bogues : un ou deux, assis au bout de leur sentier, tournés vers le panda. Chacun fonce une fois, en boule,
 * sur deux tuiles et demie, puis reste au bout : on l'attend hors de son chemin, ou on saute par-dessus la boule. Des
 * lucioles en arc au-dessus de l'endroit où il s'arrête.
 */
export const herissons: Chunk = {
  id: 'herissons',
  fiche: { worlds: FOREST, mechanics: ['hérisson'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    s.ground(0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('hog', c + 5, c + 2.5, c + 6);
      s.arc(c + 2, c + 5, s.G - 56, 30);
    }
    s.go(3.5 + 8 * n);
  },
};

/**
 * Corbeaux-brindilles : un ou deux, chacun perché sur sa souche au début d'un pré de dix tuiles. Le panda passé sous la
 * souche, il pique là où il le voit : qui ne s'arrête pas passe. Les lucioles du pré se prennent d'un saut, sans ralentir.
 */
export const corbeaux: Chunk = {
  id: 'corbeaux',
  fiche: { worlds: FOREST, mechanics: ['corbeau'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 2 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 2 + 10 * n;
    s.ground(0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 1 + 10 * i;
      s.foe('crow', c + 2, c + 0.5, c + 9.5);
      s.arc(c + 5, c + 7, s.G - 70, 24);
    }
    s.go(w - 0.5);
  },
};

/** Corbeau après une trouée : on saute le vide de deux tuiles, puis on passe sous sa souche sans s'arrêter. */
export const corbeauVide: Chunk = {
  id: 'corbeauVide',
  fiche: { worlds: FOREST, mechanics: ['corbeau', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 16,
  build(s) {
    // La trouée d'abord, le corbeau ensuite : on ne s'arrête pas sous lui au bord du vide pour viser son saut.
    s.ground(0, 2);
    s.ground(5, 15);
    s.arc(3, 5, s.G - 60, 40);
    s.jump(2.4, 5.6);
    s.foe('crow', 8, 6, 15);
    s.go(15.5);
  },
};

/** La garde de la clairière : un hérisson, puis un corbeau un peu plus loin. */
export const garde: Chunk = {
  id: 'garde',
  fiche: { worlds: FOREST, mechanics: ['hérisson', 'corbeau'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    s.ground(0, 21);
    s.foe('hog', 7, 4.5, 8);
    s.foe('crow', 13, 12, 20.5);
    s.fireflies(12, 14, s.G - 30);
    s.go(21.5);
  },
};

/** Branchotins (chapitre 1) : un ou deux, qui chargent droit devant après s'être figés. */
export const branchotins: Chunk = {
  id: 'branchotins',
  fiche: { worlds: FOREST, mechanics: ['branchotin'], difficulty: 2, in: 10, out: 10, slots: [] },
  width: o => 4 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    s.ground(0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('branchotin', c + 4.5, c + 2, c + 6.5);
    }
    s.go(3.5 + 8 * n);
  },
};

/**
 * Plateformes lumineuses au-dessus d'une mare : deux, que la lanterne fait tenir quelques secondes. La seconde est hors
 * de portée depuis la rive : il faut relancer la lanterne depuis la première. `frag` : un fragment au-dessus de la seconde.
 */
export const lumis: Chunk = {
  id: 'lumis',
  fiche: { worlds: FOREST, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: () => 14,
  build(s, o) {
    s.ground(0, 2);
    s.water(3, 10);
    s.ground(11, 13);
    s.add('lumi', 5, s.G - 40);
    s.add('lumi', 8, s.G - 40);
    if (o.frag) s.fragment(8, s.G - 40 - 100);
    s.pulse(2.2);
    s.jump(2.4, 5);
    s.pulse(5);
    s.jump(5.3, 8);
    if (o.frag) s.opt(() => s.jump(8, 8));
    s.jump(8.6, 11.6);
    s.go(13);
  },
};

/**
 * Courant ascendant : il monte le long d'un tertre jusqu'à son sommet, d'où l'on redescend en planant par-dessus le
 * vide. `frag` : un fragment au-dessus du sommet, par une plateforme lumineuse.
 */
export const courant: Chunk = {
  id: 'courant',
  fiche: { worlds: FOREST, mechanics: ['courant', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 18,
  build(s, o) {
    s.ground(0, 2);
    s.add('wind', 4.5, s.bottom, { w: 130, h: s.bottom - (s.top(5) - 90) });
    for (let y = s.top(5) - 30; y < s.G; y += 60) s.add('firefly', 4.5, y);
    s.block(6, 10, 5, 13);
    s.ground(15, 17);
    s.arc(11, 14, s.top(5) + 40, 40);
    if (o.frag) {
      s.add('lumi', 8.6, s.top(5) - 70);
      s.fragment(8.6, s.top(5) - 170);
    }
    s.rise(2.3, 4.5, s.top(5) - 12, 7.2);
    if (o.frag) s.opt(() => { s.pulse(7.3); s.jump(7.4, 8.6); s.jump(8.6, 8.6); });
    s.jump(10.4, 16, { glide: true });
    s.go(17);
  },
};

/** Rondins sur la mare : trois planches. `frag` : un fragment au-dessus de celle du milieu. */
export const rondins: Chunk = {
  id: 'rondins',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 14,
  build(s, o) {
    s.ground(0, 0);
    s.water(1, 11);
    s.ground(12, 13);
    for (const c of [2.5, 5.5, 8.5]) s.plank(c, 1.5, s.G - 8);
    if (o.frag) s.fragment(6.25, s.G - 108);
    else s.fireflies(5, 6, s.G - 70);
    s.jump(0.55, 3.25);
    s.jump(3.5, 6.25);
    if (o.frag) s.opt(() => s.jump(6.25, 6.25));
    s.jump(6.5, 9.25);
    s.jump(9.6, 12.7);
    s.go(13.4);
  },
};

/** Deux trouées de deux tuiles entre trois buttes. `frag` : un fragment au-dessus de la butte du milieu. */
export const trouees: Chunk = {
  id: 'trouees',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 15,
  build(s, o) {
    s.ground(0, 3);
    s.ground(6, 8);
    s.ground(11, 14);
    if (o.frag) s.fragment(7.5, s.G - 100);
    else s.arc(6, 9, s.G - 50, 30);
    s.jump(3.5, 6.6);
    if (o.frag) s.opt(() => s.jump(7.5, 7.5));
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
};

/**
 * Planches en escalier : deux, de plus en plus haut, au-dessus du sentier. `frag` : un fragment au-dessus de la plus
 * haute ; sinon des lucioles sur les planches. Détour facultatif : le sentier passe dessous.
 */
export const planches: Chunk = {
  id: 'planches',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 14,
  build(s, o) {
    s.ground(0, 13);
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
};

/** Mare : une île de terre fait l'aller-retour d'une rive à l'autre. */
export const radeau: Chunk = {
  id: 'radeau',
  fiche: { worlds: FOREST, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: [] },
  width: () => 14,
  build(s) {
    s.ground(0, 1);
    s.water(2, 11);
    s.ground(12, 13);
    // Aux deux bouts, l'île s'arrête à une dizaine d'unités de la rive : on monte et on descend en marchant.
    s.add('mover', 3.95, s.G, { kind: 2, dx: 293, dy: 0, period: 6 });
    s.arc(4, 9, s.G - 50, 30);
    s.go(13);
  },
};

/** Terrier sous un sol secret, que la lanterne effrite : un coffre, des lucioles, deux planches pour remonter. */
export const terrier: Chunk = {
  id: 'terrier',
  fiche: { worlds: FOREST, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  width: () => 14,
  build(s) {
    s.ground(0, 13);
    for (const c of [6, 7, 8]) s.set(c, 10, SECRET);
    s.clear(2, 12, 11, 12);
    s.shade(2, 12, 11, 12);
    s.plank(5.6, 1.2, s.top(13) - 34);
    s.plank(7.3, 1.2, s.top(11) + 2);
    s.chest(3.5, s.top(13));
    s.fireflies(9, 11, s.top(13) - 30);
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

/** Tous les tronçons de la forêt, pour le générateur (`npm run niveaux`). */
export const FOREST_CHUNKS: Chunk[] = [
  entree, balise, sortie, herissons, corbeaux, corbeauVide, garde, branchotins, lumis, courant, rondins, trouees,
  planches, radeau, terrier,
];
