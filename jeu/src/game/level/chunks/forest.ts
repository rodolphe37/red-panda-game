// Tronçons de la forêt des lucioles (monde 1), pour les chapitres 2 à 5. Comme ceux des grottes, tous entrent et sortent
// au sol de la ligne 10 : ils se raccordent sans tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et
// monte de 2, un saut plané 6 tuiles. Nouveautés du chapitre 2 : le hérisson-bogues (il fonce en boule une fois, droit
// devant) et le corbeau-brindilles (quand le panda passe sous sa souche, il pique là où il le voit) ; le reste reprend les mécaniques
// du chapitre 1 dans d'autres agencements (guide § 8.4).
import { SECRET } from '../types';
import { CLEARING_W, clearing, framed, type Chunk, type Floor } from './kit';

const FOREST = [1];
/** Sol de la forêt, pour les cadres des variantes (`framed`) : de la terre pleine ; de l'eau dans les trouées du gué. */
const earth: Floor = (s, c0, c1, row = 10) => s.ground(c0, c1, row);
const frame = (ch: Chunk) => framed(ch, earth, true);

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
export const herissons: Chunk = frame({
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
});

/**
 * Corbeaux-brindilles : un ou deux, chacun perché sur sa souche au début d'un pré de dix tuiles. Le panda passé sous la
 * souche, il pique là où il le voit : qui ne s'arrête pas passe. Les lucioles du pré se prennent d'un saut, sans ralentir.
 */
export const corbeaux: Chunk = frame({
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
});

/** Corbeau après une trouée : on saute le vide de deux tuiles, puis on passe sous sa souche sans s'arrêter. */
export const corbeauVide: Chunk = frame({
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
});

/** La garde de la clairière : un hérisson, puis un corbeau un peu plus loin. */
export const garde: Chunk = frame({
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
});

/** Branchotins (chapitre 1) : un ou deux, qui chargent droit devant après s'être figés. */
export const branchotins: Chunk = frame({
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
});

/**
 * Plateformes lumineuses au-dessus d'une mare : deux, que la lanterne fait tenir quelques secondes. La seconde est hors
 * de portée depuis la rive : il faut relancer la lanterne depuis la première. `frag` : un fragment au-dessus de la seconde.
 */
export const lumis: Chunk = frame({
  id: 'lumis',
  fiche: { worlds: FOREST, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde plateforme plus haute, d'où l'on redescend sur la rive.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    s.ground(0, 2);
    s.water(3, 10);
    s.ground(11, 13);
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
 * Courant ascendant : il monte le long d'un tertre jusqu'à son sommet, d'où l'on redescend en planant par-dessus le
 * vide. `frag` : un fragment au-dessus du sommet, par une plateforme lumineuse.
 */
export const courant: Chunk = frame({
  id: 'courant',
  fiche: { worlds: FOREST, mechanics: ['courant', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un tertre plus haut d'une ligne, un plané plus long jusqu'à une rive plus lointaine.
  variants: 2,
  width: o => (o.v === 1 ? 21 : 18),
  build(s, o) {
    const row = o.v === 1 ? 4 : 5, end = o.v === 1 ? 20 : 17;
    s.ground(0, 2);
    s.add('wind', 4.5, s.bottom, { w: 130, h: s.bottom - (s.top(row) - 90) });
    for (let y = s.top(row) - 30; y < s.G; y += 60) s.add('firefly', 4.5, y);
    s.block(6, 10, row, 13);
    s.ground(end - 2, end);
    s.arc(11, end - 3, s.top(row) + 40, 40);
    if (o.frag) {
      s.add('lumi', 8.6, s.top(row) - 70);
      s.fragment(8.6, s.top(row) - 170);
    }
    s.rise(2.3, 4.5, s.top(row) - 12, 7.2);
    if (o.frag) s.opt(() => { s.pulse(7.3); s.jump(7.4, 8.6); s.jump(8.6, 8.6); });
    s.jump(10.4, end - 1, { glide: true });
    s.go(end);
  },
});

/** Rondins sur la mare : trois planches. `frag` : un fragment au-dessus de celle du milieu. */
export const rondins: Chunk = frame({
  id: 'rondins',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une mare plus large, quatre planches.
  variants: 2,
  width: o => (o.v === 1 ? 17 : 14),
  build(s, o) {
    const logs = o.v === 1 ? [2.5, 5.5, 8.5, 11.5] : [2.5, 5.5, 8.5];
    const end = 3 * logs.length + 4;
    s.ground(0, 0);
    s.water(1, end - 2);
    s.ground(end - 1, end);
    for (const c of logs) s.plank(c, 1.5, s.G - 8);
    if (o.frag) s.fragment(6.25, s.G - 108);
    else s.fireflies(5, 6, s.G - 70);
    s.jump(0.55, 3.25);
    logs.slice(1).forEach((c, i) => {
      s.jump(c - 2, c + 0.75);
      if (i === 0 && o.frag) s.opt(() => s.jump(6.25, 6.25));
    });
    s.jump(logs[logs.length - 1] + 1.1, end - 0.3);
    s.go(end + 0.4);
  },
});

/** Deux trouées de deux tuiles entre trois buttes. `frag` : un fragment au-dessus de la butte du milieu. */
export const trouees: Chunk = frame({
  id: 'trouees',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : la butte du milieu plus haute d'une ligne. Variante 2 : quatre buttes, la troisième plus haute.
  variants: 3,
  width: o => (o.v === 2 ? 18 : 15),
  build(s, o) {
    if (o.v === 2) {
      s.ground(0, 3);
      s.ground(6, 7);
      s.ground(10, 11, 9);
      s.ground(14, 17);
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
    s.ground(0, 3);
    s.ground(6, 8, mid);
    s.ground(11, 14);
    if (o.frag) s.fragment(7.5, s.top(mid) - 100);
    else s.arc(6, 9, s.top(mid) - 50, 30);
    s.jump(3.5, 6.6);
    if (o.frag) s.opt(() => s.jump(7.5, 7.5));
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
});

/**
 * Planches en escalier : deux, de plus en plus haut, au-dessus du sentier. `frag` : un fragment au-dessus de la plus
 * haute ; sinon des lucioles sur les planches. Détour facultatif : le sentier passe dessous.
 */
export const planches: Chunk = frame({
  id: 'planches',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : trois planches, de plus en plus haut, plus serrées.
  variants: 2,
  width: () => 14,
  build(s, o) {
    s.ground(0, 13);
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
    // Objet à pouvoir (W01-11, plume des brises) : sur une branche haute, à près de quatre tuiles de la dernière planche,
    // hors de portée d'un saut ; on l'atteint en planant.
    if (o.power) {
      s.plank(12.2, 1.6, s.G - 176);
      s.add('power', 13, s.G - 176 - 34, { power: o.power });
    }
    s.opt(() => {
      s.jump(2.4, 4);
      s.jump(4.6, 7.5);
      if (o.frag) s.jump(7.5, 7.5);
      if (o.power) s.jump(8.2, 13, { glide: true });
      else s.jump(8.2, 10.5);
    });
    s.go(13.5);
  },
});

/** Mare : une île de terre fait l'aller-retour d'une rive à l'autre. */
export const radeau: Chunk = frame({
  id: 'radeau',
  fiche: { worlds: FOREST, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: [] },
  // Variante 1 : une mare plus large, l'île fait un plus long voyage.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 14),
  build(s, o) {
    const end = o.v === 1 ? 17 : 13;
    s.ground(0, 1);
    s.water(2, end - 2);
    s.ground(end - 1, end);
    // Aux deux bouts, l'île s'arrête à une dizaine d'unités de la rive : on monte et on descend en marchant.
    s.add('mover', 3.95, s.G, { kind: 2, dx: 293 + (end - 13) * 48, dy: 0, period: o.v === 1 ? 8 : 6 });
    s.arc(4, end - 4, s.G - 50, 30);
    s.go(end);
  },
});

/** Terrier sous un sol secret, que la lanterne effrite : un coffre, des lucioles, deux planches pour remonter. */
export const terrier: Chunk = {
  id: 'terrier',
  fiche: { worlds: FOREST, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : le terrier s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1;
    const w = deep ? 16 : 14, chest = deep ? 13.5 : 3.5;
    s.ground(0, w - 1);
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
 * Roncebulles (chapitre 1) : une ou deux, qui roulent d'un bout à l'autre de leur sentier sans s'arrêter. On les saute
 * quand elles viennent vers soi ; des lucioles en arc au-dessus du milieu de leur sentier.
 */
export const roncebulles: Chunk = frame({
  id: 'roncebulles',
  fiche: { worlds: FOREST, mechanics: ['roncebulle'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 10 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 10 * n;
    s.ground(0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 10 * i;
      s.foe('roncebulle', c + 5, c + 2, c + 8);
      s.arc(c + 3, c + 7, s.G - 60, 40);
    }
    s.go(w - 0.5);
  },
});

/** Escargots de mousse (chapitre 1) : un ou deux, qui rampent ; on les saute, ou on rebondit sur leur coquille. */
export const escargots: Chunk = frame({
  id: 'escargots',
  fiche: { worlds: FOREST, mechanics: ['escargot'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 8 * n;
    s.ground(0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('snail', c + 4, c + 2, c + 6);
      s.fireflies(c + 3, c + 5, s.G - 110);
    }
    s.go(w - 0.5);
  },
});

/** Buttes : le sentier monte de deux marches d'une tuile, puis redescend. Des lucioles sur chaque marche. */
export const buttes: Chunk = frame({
  id: 'buttes',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : trois marches à monter, puis la descente. Variante 2 : une butte, un creux, une autre butte.
  variants: 3,
  width: () => 20,
  build(s, o) {
    if (o.v === 1) {
      s.ground(0, 3);
      s.ground(4, 6, 9);
      s.ground(7, 9, 8);
      s.ground(10, 12, 7);
      s.ground(13, 15, 8);
      s.ground(16, 19);
      s.fireflies(5, 6, s.top(9) - 30);
      s.fireflies(8, 9, s.top(8) - 30);
      s.fireflies(10, 12, s.top(7) - 30, 'gold');
      s.jump(3.2, 5);
      s.jump(6.2, 8);
      s.jump(9.2, 11);
      s.go(19.5);
      return;
    }
    if (o.v === 2) {
      s.ground(0, 3);
      s.ground(4, 7, 9);
      s.ground(8, 11);
      s.ground(12, 15, 9);
      s.ground(16, 19);
      s.fireflies(5, 6, s.top(9) - 30);
      s.fireflies(9, 10, s.G - 30, 'gold');
      s.fireflies(13, 14, s.top(9) - 30);
      s.jump(3.2, 5);
      s.jump(11.2, 13);
      s.go(19.5);
      return;
    }
    s.ground(0, 3);
    s.ground(4, 7, 9);
    s.ground(8, 11, 8);
    s.ground(12, 15, 9);
    s.ground(16, 19);
    s.fireflies(5, 6, s.top(9) - 30);
    s.fireflies(9, 10, s.top(8) - 30, 'gold');
    s.fireflies(13, 14, s.top(9) - 30);
    s.jump(3.2, 5);
    s.jump(7.2, 9);
    s.go(19.5);
  },
});

/**
 * Fleur élastique au pied d'une falaise de trois tuiles, trop haute pour un saut : on retombe sur la fleur, qui renvoie
 * le panda au sommet. Une colonne de lucioles au-dessus de la fleur ; on redescend de l'autre côté.
 */
export const fleur: Chunk = frame({
  id: 'fleur',
  fiche: { worlds: FOREST, mechanics: ['fleur'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : la falaise finit au bord d'une trouée, qu'on saute en redescendant.
  variants: 2,
  width: o => (o.v === 1 ? 19 : 17),
  build(s, o) {
    s.ground(0, 5);
    s.add('flower', 4, s.G);
    for (let i = 1; i <= 3; i++) s.add('firefly', 4, s.G - 40 - i * 44);
    s.ground(6, 11, 7);
    s.fireflies(8, 10, s.top(7) - 30, 'gold');
    s.jump(2.4, 7.5, { via: 4 });
    if (o.v === 1) {
      s.ground(14, 18);
      s.arc(12, 14, s.top(7) + 20, 30);
      s.jump(11.4, 14.8);
      s.go(18.5);
      return;
    }
    s.ground(12, 16);
    s.go(16.5);
  },
});

// ── Tronçons neufs (0.69.0) : les mêmes habitants et le même terrain, dans d'autres agencements ──

/** Souches : deux buttes de plus en plus hautes au-dessus des trouées, puis la descente. `frag` : au-dessus de la plus haute. */
export const souches: Chunk = frame({
  id: 'souches',
  fiche: { worlds: FOREST, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 17,
  build(s, o) {
    s.ground(0, 2);
    s.ground(5, 6, 9);
    s.ground(9, 10, 8);
    s.ground(13, 16);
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

/** Roncebulle sur une butte : on monte d'un saut, elle roule sur le plateau ; on la saute quand elle vient vers soi. */
export const ronceButte: Chunk = frame({
  id: 'ronceButte',
  fiche: { worlds: FOREST, mechanics: ['roncebulle', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 18,
  build(s) {
    s.ground(0, 2);
    s.ground(3, 14, 9);
    s.ground(15, 17);
    s.foe('roncebulle', 9.5, 6, 13, s.top(9));
    s.arc(7, 12, s.top(9) - 60, 40);
    s.jump(2.2, 4);
    s.go(17.5);
  },
});

/** Escargot au pied de la falaise : on le passe, puis la fleur élastique renvoie le panda au sommet. */
export const escargotFleur: Chunk = frame({
  id: 'escargotFleur',
  fiche: { worlds: FOREST, mechanics: ['escargot', 'fleur'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 23,
  build(s) {
    s.ground(0, 11);
    s.foe('snail', 4, 1.5, 6.5);
    s.fireflies(3, 5, s.G - 110);
    s.add('flower', 10, s.G);
    for (let i = 1; i <= 3; i++) s.add('firefly', 10, s.G - 40 - i * 44);
    s.ground(12, 17, 7);
    s.fireflies(14, 16, s.top(7) - 30, 'gold');
    s.ground(18, 22);
    s.jump(8.4, 13.5, { via: 10 });
    s.go(22.5);
  },
});

/** Hérisson après une trouée : on saute le vide, puis on l'appâte sur le sentier et on saute la boule. */
export const bogueTrouee: Chunk = frame({
  id: 'bogueTrouee',
  fiche: { worlds: FOREST, mechanics: ['hérisson', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 18,
  build(s) {
    s.ground(0, 2);
    s.ground(5, 17);
    s.arc(2, 5, s.G - 60, 40);
    s.jump(2.4, 5.6);
    s.foe('hog', 13, 10.5, 14);
    s.arc(10, 13, s.G - 56, 30);
    s.go(17.5);
  },
});

/** Hérisson sur une butte : on monte d'un saut, il fonce sur le plateau ; on redescend de l'autre côté. */
export const herissonButte: Chunk = frame({
  id: 'herissonButte',
  fiche: { worlds: FOREST, mechanics: ['hérisson', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 20,
  build(s) {
    s.ground(0, 3);
    s.ground(4, 15, 9);
    s.ground(16, 19);
    s.foe('hog', 12, 9.5, 13, s.top(9));
    s.arc(9, 12, s.top(9) - 56, 30);
    s.jump(3.2, 5);
    s.go(19.5);
  },
});

/** Tous les tronçons de la forêt, pour le générateur (`npm run niveaux`). */
/** Clairière d'un gardien de passage (`clearing`) : `warden` donne l'espèce, mg02 par défaut. */
export const gardien: Chunk = {
  id: 'gardien',
  fiche: { worlds: FOREST, mechanics: ['gardien de passage', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => CLEARING_W,
  build(s, o) { clearing(s, o.warden ?? 'mg02', (a, b) => s.ground(a, b)); },
};

export const FOREST_CHUNKS: Chunk[] = [
  entree, balise, sortie, herissons, corbeaux, corbeauVide, garde, branchotins, lumis, courant, rondins, trouees,
  planches, radeau, terrier, roncebulles, escargots, buttes, fleur, gardien,
  souches, ronceButte, escargotFleur, bogueTrouee, herissonButte,
];
