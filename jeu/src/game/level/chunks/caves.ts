// Tronçons des grottes de cristal (monde 2). Tous entrent et sortent au sol de la ligne 10 : ils se raccordent sans
// tronçon de liaison. Les distances suivent le panda : un saut franchit 3 tuiles et monte de 2, un saut plané 6 tuiles ;
// le dos d'une limace endormie renvoie à 3 tuiles de haut.
import { SECRET } from '../types';
import { CLEARING_W, clearing, framed, type Chunk, type Floor } from './kit';

const CAVES = [2];
/** Sol des grottes, pour les cadres des variantes (`framed`) : la roche pleine ; de l'eau dans les trouées du gué. */
const rock: Floor = (s, c0, c1, row = 10) => s.ground(c0, c1, row);
const frame = (ch: Chunk) => framed(ch, rock, true);

/** Entrée sous la voûte : rien à craindre, quelques lucioles. */
export const entree: Chunk = {
  id: 'entree',
  fiche: { worlds: CAVES, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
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
  fiche: { worlds: CAVES, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    s.ground(0, 4);
    s.checkpoint(2.5);
  },
};

/** Rive du portail. */
export const sortie: Chunk = {
  id: 'sortie',
  fiche: { worlds: CAVES, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    s.ground(0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    s.go(7.2);
  },
};

/**
 * Limaces-cristal : une ou deux, chacune sur son bout de sentier. `frag` : un fragment flotte au-dessus de la
 * première, trop haut pour un saut ; il faut l'endormir et rebondir sur son dos.
 */
export const limaces: Chunk = frame({
  id: 'limaces',
  fiche: { worlds: CAVES, mechanics: ['limace', 'lanterne', 'rebond'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: o => 6 + 7 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    s.ground(0, 5 + 7 * n);
    for (let i = 0; i < n; i++) {
      const c = 3.5 + 7 * i;
      s.foe('slug', c + 1.25, c, c + 2.5);
      if (i === 0 && o.frag) {
        s.fragment(c + 1.25, s.G - 200);
        s.opt(() => s.bounce(c + 1.25, c + 1.25));
      } else s.arc(Math.floor(c), Math.floor(c) + 3, s.G - 46, 44);
    }
    s.go(5.5 + 7 * n);
  },
});

/**
 * Corniche de gelée : un mur de trois tuiles, trop haut pour un saut. Une limace-cristal vit à son pied : endormie,
 * son dos renvoie jusqu'en haut. `frag` : un fragment au-dessus de la corniche.
 */
export const falaise: Chunk = frame({
  id: 'falaise',
  fiche: { worlds: CAVES, mechanics: ['limace', 'lanterne', 'rebond'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 14,
  build(s, o) {
    s.ground(0, 13);
    s.block(8, 10, 7, 9);
    // Sa balise de droite s'arrête avant le mur : collé à la paroi, le panda n'est pas à sa portée.
    s.foe('slug', 6.2, 5.4, 6.9);
    s.fireflies(8, 10, s.top(7) - 30);
    if (o.frag) s.fragment(9.5, s.top(7) - 100);
    s.bounce(6.2, 9.2);
    if (o.frag) s.opt(() => s.jump(9.5, 9.5));
    s.go(12.5);
  },
});

/** Taupes de géode : une ou deux galeries où elles suivent le panda sous le sol. Des lucioles donnent envie de s'arrêter. */
export const taupes: Chunk = frame({
  id: 'taupes',
  fiche: { worlds: CAVES, mechanics: ['taupe'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    s.ground(0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 3 + 9 * i;
      s.foe('mole', c + 5.5, c, c + 7);
      s.fireflies(c + 1, c + 6, s.G - 30);
    }
    s.go(3.5 + 9 * n);
  },
});

/**
 * Taupe et plateforme lumineuse : le fragment flotte au milieu de la galerie de la taupe. La lanterne allume la
 * plateforme et immobilise la taupe trois secondes : juste le temps de monter le prendre.
 */
export const taupeLumi: Chunk = frame({
  id: 'taupeLumi',
  fiche: { worlds: CAVES, mechanics: ['taupe', 'lanterne', 'plateforme lumineuse'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: () => 14,
  build(s) {
    s.ground(0, 13);
    s.foe('mole', 9, 2, 11.5);
    s.add('lumi', 6.5, s.G - 78);
    s.fragment(6.5, s.G - 78 - 100);
    s.opt(() => {
      s.pulse(5);
      s.jump(5, 6.5);
      s.jump(6.5, 6.5);
    });
    s.go(13);
  },
});

/**
 * Couloir de cristaux-pilons (deux ou trois, en décalé). `foe` : une limace ou une toupie entre le premier et le
 * deuxième. `frag` : un fragment sous le deuxième, à prendre d'un saut pendant qu'il est en haut.
 */
export const pilons: Chunk = frame({
  id: 'pilons',
  fiche: { worlds: CAVES, mechanics: ['cristal-pilon'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: o => 7 + 6 * (o.n ?? 2),
  build(s, o) {
    const n = o.n ?? 2, w = 7 + 6 * n;
    s.ground(0, w - 1);
    s.ceiling(2, w - 3);
    for (let i = 0; i < n; i++) s.crusher(4.5 + 6 * i, o.hard ? 2.9 : 3.3, (i * 0.37) % 1);
    if (o.foe) s.foe(o.foe, 7.3, 6.3, 8.2);
    if (o.frag) {
      s.fragment(10.5, s.G - 92);
      s.opt(() => s.jump(10.5 - 79 / 48, 10.5 + 79 / 48, { for: 'crusher' }));
    }
    s.go(w - 0.5);
  },
});

/**
 * Pont de prisme au-dessus de l'eau : il ne tient que le temps de la résonance. `hard` : deux ponts à la suite, le
 * second plus court en durée, avec un îlot entre eux. `frag` : un fragment au-dessus du premier pont.
 */
export const pontPrisme: Chunk = frame({
  id: 'pontPrisme',
  fiche: { worlds: CAVES, mechanics: ['prisme', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: o => (o.hard ? 20 : 13),
  build(s, o) {
    s.ground(0, 2);
    const pa = s.prism(1.8, s.G, 6);
    s.water(3, 8);
    s.bridge(3, 8, pa);
    if (o.frag) s.fragment(6, s.G - 92);
    s.pulse(1.3);
    if (o.frag) s.opt(() => s.jump(6 - 79 / 48, 6 + 79 / 48));
    if (!o.hard) { s.ground(9, 12); s.go(12); return; }
    s.ground(9, 11);
    const pb = s.prism(10.8, s.G, 4.5);
    s.water(12, 16);
    s.bridge(12, 16, pb);
    s.ground(17, 19);
    s.pulse(10.2);
    s.go(19);
  },
});

/**
 * Relais de résonance : le prisme du pont ne s'éveille que si ses deux relais brillent. Le premier est au sol ; le
 * second est sur une corniche, par deux plateformes lumineuses. `frag` : un fragment au-dessus de la corniche.
 */
export const relais: Chunk = frame({
  id: 'relais',
  fiche: { worlds: CAVES, mechanics: ['relais', 'prisme', 'plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment'] },
  width: () => 22,
  build(s, o) {
    // Trois tuiles de sol entre la corniche et l'eau : qui saute de la corniche en courant retombe sur la rive.
    s.ground(0, 14);
    const pr = s.prism(14.3);
    s.relay(2.5, s.G, pr);
    s.add('lumi', 5, s.G - 70);
    s.add('lumi', 6.6, s.G - 140);
    s.block(8, 10, 6, 6);
    s.relay(9.3, s.top(6), pr);
    s.water(15, 19);
    s.bridge(15, 19, pr);
    s.ground(20, 21);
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
 * Plateformes lumineuses au-dessus de l'eau : deux, que la lanterne fait tenir six secondes. La seconde est hors de
 * portée depuis la rive : il faut relancer la lanterne depuis la première. `frag` : un fragment au-dessus de la seconde.
 */
export const lumis: Chunk = frame({
  id: 'lumis',
  fiche: { worlds: CAVES, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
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

/** Lac : une plateforme de roche fait l'aller-retour d'une rive à l'autre. */
export const lac: Chunk = frame({
  id: 'lac',
  fiche: { worlds: CAVES, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: [] },
  // Variante 1 : un lac plus large, la plateforme fait un plus long voyage.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 14),
  build(s, o) {
    const end = o.v === 1 ? 17 : 13;
    s.ground(0, 1);
    s.water(2, end - 2);
    s.ground(end - 1, end);
    // Aux deux bouts, la plateforme s'arrête à une dizaine d'unités de la rive : on monte et on descend en marchant.
    s.add('mover', 3.95, s.G, { kind: 2, dx: 293 + (end - 13) * 48, dy: 0, period: o.v === 1 ? 8 : 6 });
    s.arc(4, end - 4, s.G - 50, 30);
    s.go(end);
  },
});

/**
 * Courant de la faille : il monte le long d'un pilier jusqu'à un plateau, d'où l'on redescend en planant par-dessus
 * le vide. `frag` : un fragment au-dessus du plateau, par une plateforme lumineuse.
 */
export const courant: Chunk = frame({
  id: 'courant',
  fiche: { worlds: CAVES, mechanics: ['courant', 'plané'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un plateau plus haut d'une ligne, un plané plus long jusqu'à une rive plus lointaine.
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

/**
 * Galerie de stalactites qui se détachent (deux ou trois), puis un ennemi sur le sentier dégagé. `frag` : un fragment
 * entre les deux premières, à prendre d'un saut.
 */
export const stalactites: Chunk = frame({
  id: 'stalactites',
  fiche: { worlds: CAVES, mechanics: ['stalactite'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  width: o => 5 * (o.n ?? 2) + 10,
  build(s, o) {
    const n = o.n ?? 2, w = 5 * n + 10;
    s.ground(0, w - 1);
    s.ceiling(1, 5 * n + 1);
    for (let i = 0; i < n; i++) s.drop(3.5 + 5 * i, i % 3);
    if (o.frag) {
      s.fragment(6, s.G - 92);
      s.opt(() => s.jump(6 - 79 / 48, 6 + 79 / 48));
    }
    s.foe(o.foe ?? 'eclatillon', 5 * n + 5, 5 * n + 3, 5 * n + 7);
    s.go(w - 0.5);
  },
});

/** Salle sous un sol secret, que la lanterne effrite : un coffre, des lucioles, deux dalles pour remonter. */
export const salleSecrete: Chunk = {
  id: 'salleSecrete',
  fiche: { worlds: CAVES, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : la salle s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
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

/** Toupies de quartz : une ou deux, qui vont et viennent le long de leurs balises. */
export const toupies: Chunk = frame({
  id: 'toupies',
  fiche: { worlds: CAVES, mechanics: ['toupie'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 5 + 7 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    s.ground(0, 4 + 7 * n);
    for (let i = 0; i < n; i++) {
      const c = 3 + 7 * i;
      s.foe('top', c + 2.5, c, c + 5);
      s.fireflies(c + 1, c + 4, s.G - 100);
    }
    s.go(4.5 + 7 * n);
  },
});

/** Luciole d'ombre : elle traverse son couloir d'un trait ; on s'accroupit, ou on la calme. */
export const ombres: Chunk = frame({
  id: 'ombres',
  fiche: { worlds: CAVES, mechanics: ['luciole d\'ombre', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 13,
  build(s) {
    s.ground(0, 12);
    s.foe('shade', 6, 3.5, 9);
    s.fireflies(4, 8, s.G - 16);
    s.go(12.5);
  },
});

/** Crabe-géode sur son sentier ; un prisme à l'entrée, dont l'onde le fait rentrer sous sa carapace. */
export const crabes: Chunk = frame({
  id: 'crabes',
  fiche: { worlds: CAVES, mechanics: ['crabe-géode', 'prisme'], difficulty: 3, in: 10, out: 10, slots: [] },
  width: () => 13,
  build(s) {
    s.ground(0, 12);
    s.prism(2.2, s.G, 5);
    s.foe('crab', 7.5, 5.5, 9.5);
    s.go(12.5);
  },
});

/** Éclatillons : un ou deux, qui bondissent vers le panda. */
export const eclats: Chunk = frame({
  id: 'eclats',
  fiche: { worlds: CAVES, mechanics: ['éclatillon'], difficulty: 3, in: 10, out: 10, slots: [] },
  width: o => 6 + 8 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    s.ground(0, 5 + 8 * n);
    for (let i = 0; i < n; i++) s.foe('eclatillon', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
    s.go(5.5 + 8 * n);
  },
});

/** Trois dalles sur l'eau. `frag` : un fragment au-dessus de celle du milieu. */
export const dalles: Chunk = frame({
  id: 'dalles',
  fiche: { worlds: CAVES, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : une eau plus large, quatre dalles.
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

/** Pointes de cristal (chapitre 1) : deux bouquets posés au sol, qu'on saute ; des lucioles en arc au-dessus de chacun. */
export const pointes: Chunk = frame({
  id: 'pointes',
  fiche: { worlds: CAVES, mechanics: ['saut'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : trois bouquets, plus serrés.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    if (o.v === 1) {
      s.ground(0, 17);
      [4.5, 9, 13.5].forEach((c, i) => {
        s.add('spikes', c, s.G, { frame: i % 2 });
        s.arc(Math.floor(c) - 1, Math.floor(c) + 2, s.G - 50, 40);
        s.jump(c - 1.4, c + 1.7);
      });
      s.go(17.5);
      return;
    }
    s.ground(0, 15);
    s.add('spikes', 5.5, s.G, { frame: 0 });
    s.add('spikes', 11, s.G, { frame: 1 });
    s.arc(4, 7, s.G - 50, 40);
    s.arc(9, 12, s.G - 50, 40);
    s.jump(4.1, 7.2);
    s.jump(9.6, 12.7);
    s.go(15.5);
  },
});

// ── Tronçons neufs (0.69.0) : les mêmes habitants et les mêmes pièges, dans d'autres agencements ──

/**
 * Gradins de quartz : deux marches d'une tuile, puis un creux hérissé de pointes qu'on franchit d'un saut à la même
 * hauteur, et la descente. `frag` : un fragment au-dessus du creux.
 */
export const gradins: Chunk = frame({
  id: 'gradins',
  fiche: { worlds: CAVES, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  width: () => 17,
  build(s, o) {
    s.ground(0, 2);
    s.ground(3, 5, 9);
    s.ground(6, 8, 8);
    s.ground(9, 10);
    s.add('spikes', 10, s.G, { frame: 1 });
    s.ground(11, 13, 8);
    s.ground(14, 16);
    s.fireflies(4, 5, s.top(9) - 30);
    s.fireflies(6, 8, s.top(8) - 30);
    s.fireflies(11, 13, s.top(8) - 30, 'gold');
    if (o.frag) s.fragment(10, s.top(8) - 60);
    s.jump(2.2, 4);
    s.jump(5.2, 7);
    s.jump(8.5, 11.6);
    s.go(16.5);
  },
});

/** Pointes puis éclatillon : on saute le bouquet, l'éclatillon bondit plus loin sur le sentier. */
export const eclatPointes: Chunk = frame({
  id: 'eclatPointes',
  fiche: { worlds: CAVES, mechanics: ['saut', 'éclatillon'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 18,
  build(s) {
    s.ground(0, 17);
    s.add('spikes', 4.5, s.G, { frame: 2 });
    s.arc(3, 6, s.G - 50, 40);
    s.jump(3.1, 6.2);
    s.foe('eclatillon', 12, 10, 14.5);
    s.go(17.5);
  },
});

/** Dalles sur l'eau, puis une toupie sur la rive : on traverse, puis on la passe quand elle s'éloigne. */
export const toupieDalles: Chunk = frame({
  id: 'toupieDalles',
  fiche: { worlds: CAVES, mechanics: ['saut', 'toupie'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 21,
  build(s) {
    s.ground(0, 0);
    s.water(1, 8);
    s.ground(9, 20);
    for (const c of [2.5, 5.5]) s.plank(c, 1.5, s.G - 8);
    s.fireflies(4, 5, s.G - 70);
    s.jump(0.55, 3.25);
    s.jump(3.5, 6.25);
    s.jump(6.6, 9.7);
    s.foe('top', 15, 12.5, 17.5);
    s.fireflies(13.5, 16.5, s.G - 100);
    s.go(20.5);
  },
});

/** Stalactite, puis luciole d'ombre : on passe dessous sans s'arrêter, puis on s'accroupit quand l'ombre traverse. */
export const ombreStalactite: Chunk = frame({
  id: 'ombreStalactite',
  fiche: { worlds: CAVES, mechanics: ['stalactite', 'luciole d\'ombre', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 18,
  build(s) {
    s.ground(0, 17);
    s.ceiling(1, 6);
    s.drop(3.5, 1);
    s.foe('shade', 12.5, 10, 15.5);
    s.fireflies(10.5, 14.5, s.G - 16);
    s.go(17.5);
  },
});

/** Limace puis taupe : on passe la limace (ou on l'endort), puis la taupe suit le panda sous la galerie. */
export const limaceTaupe: Chunk = frame({
  id: 'limaceTaupe',
  fiche: { worlds: CAVES, mechanics: ['limace', 'taupe'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    s.ground(0, 21);
    s.foe('slug', 4.75, 3.5, 6);
    s.arc(3, 6, s.G - 46, 44);
    s.foe('mole', 16, 10, 17.5);
    s.fireflies(11, 16, s.G - 30);
    s.go(21.5);
  },
});

/** Tous les tronçons des grottes, pour le générateur (`npm run niveaux`). */
/** Clairière d'un gardien de passage (`clearing`) : `warden` donne l'espèce, mg05 par défaut. */
export const gardien: Chunk = {
  id: 'gardien',
  fiche: { worlds: CAVES, mechanics: ['gardien de passage', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => CLEARING_W,
  build(s, o) { clearing(s, o.warden ?? 'mg05', (a, b) => s.ground(a, b)); },
};

export const CAVE_CHUNKS: Chunk[] = [
  entree, balise, sortie, limaces, falaise, taupes, taupeLumi, pilons, pontPrisme, relais, lumis, lac, courant,
  stalactites, salleSecrete, toupies, ombres, crabes, eclats, dalles, pointes, gardien,
  gradins, eclatPointes, toupieDalles, ombreStalactite, limaceTaupe,
];
