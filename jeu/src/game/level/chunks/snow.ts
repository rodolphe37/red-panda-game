// Tronçons des cimes de givre (monde 7), pour les niveaux du chapitre 1 (W07-01 à W07-09) et du chapitre 2 (W07-11 à
// W07-19). Le monde est fait de neige tassée sur de la roche ardoise veinée de glace, entre des lacs gelés à l'eau
// sombre : y tomber, c'est revenir à la balise. Tous les tronçons entrent et sortent sur la neige de la ligne 10 : ils se
// raccordent sans tronçon de liaison. Repères du panda : un saut franchit 3 tuiles et monte de 2.
// Nouveautés du monde : le pingouin-luge (EN25, il se penche et file à plat ventre droit devant : comme le scorpion),
// la boule de neige (EN26, elle roule, tourne plus vite, puis fonce : comme le cactus), l'hermine des congères (EN27,
// sous la neige, seules ses oreilles dépassent ; elle bondit sous le panda : comme le serpent), le glaçon ailé (EN28, il
// plane au-dessus du chemin et pique droit vers le bas : comme la méduse) ; les dalles qui font la navette, les ponts de
// neige qui cèdent (W07-06), la glace glissante (P24), les pics de glace (P26), l'avalanche annoncée (P25), les dalles
// de givre et, à partir de W07-04, la chaleur de la lanterne : elle fait fondre les murs de glace et dégèle les
// mécanismes de bronze (W07-06) ; les braseros (W07-06) s'allument à la lanterne.
import { SECRET, BREAKABLE, DOOR, type EntityDef } from '../types';
import { framed, type Chunk, type Floor, type Section } from './kit';

const PEAKS = [7];

/** Neige des colonnes c0 à c1 : roche pleine jusqu'en bas du niveau, surface en haut de la ligne `row`. */
const snow = (s: Section, c0: number, c1: number, row = 10) => s.ground(c0, c1, row);
const snows: Floor = (s, c0, c1, row = 10) => snow(s, c0, c1, row);
const frame = (ch: Chunk) => framed(ch, snows, true);
/** Avant-plan des cimes, en bas de l'écran : rocher (2), petite congère (3), grande congère (4) de W07-14. */
const fore = (s: Section, col: number, frame: 2 | 3 | 4, scale = 0.8) =>
  s.add('decor', col, s.top(13) + 20, { sheet: 'pk_fg', frame, layer: 'front', scale });
/** Pont de neige (W07-06) : 144 u de large (trois tuiles), posé bord à bord avec ses voisins sur un lac. `col` : son bord gauche. */
const bridge = (s: Section, col: number) => s.add('fragile', col + 1.5, s.G, { kind: 1 });
/** Dalle qui fait la navette : `kind` 0 dalle de glace, 1 dalle de roche, 2 longue corniche ; elle part de `col` (son milieu). */
const ledge = (s: Section, col: number, kind: 0 | 1 | 2, dx: number, period: number, dy = 0, phase = 0): EntityDef =>
  s.add('mover', col, s.G, { kind, dx, dy, period, ...(phase ? { phase } : {}) });
/** Pics de glace (P26) posés sur la neige. */
const spikes = (s: Section, col: number, y = s.G) => s.add('spikes', col, y, { frame: 0 });
/** Avalanche (P25) : elle balaie la zone (colonnes c0 à c1) vers le lac d'avant ; son tas est au bout d'où elle part. */
const avalanche = (s: Section, c0: number, c1: number, phase = 0): EntityDef =>
  s.add('gust', (c0 + c1 + 1) / 2, s.G, { minX: s.x(c0), maxX: s.x(c1), phase });
/** Mur de glace (à partir de W07-04) : il barre les quatre cases au-dessus du sol de la colonne `col`, jusqu'à ce que la
 *  chaleur de la lanterne le fasse fondre. */
const wall = (s: Section, col: number, row = 10) => {
  s.block(col, col, row - 4, row - 1, DOOR);
  return s.add('gloom', col + 0.5, s.top(row));
};
/** Plaque de glace glissante (P24) des colonnes c0 à c1, posée sur la neige de la ligne `row`. */
const ice = (s: Section, c0: number, c1: number, row = 10) =>
  s.add('ice', (c0 + c1 + 1) / 2, s.top(row), { w: (c1 - c0 + 1) * 48 });
/** Glaçon ailé : il plane au-dessus de la colonne `col`, sur le sol `y`. */
const icicle = (s: Section, col: number, y = s.G, flip = false) => s.add('icicle', col, y, { minX: s.x(col), maxX: s.x(col), flip });

/** Entrée : rien à craindre, quelques lucioles, une congère devant. */
export const entree: Chunk = {
  id: 'cime-entree',
  fiche: { worlds: PEAKS, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 10,
  build(s) {
    snow(s, 0, 9);
    s.b.spawn = { x: s.x(2.5), y: s.G };
    s.fireflies(4, 8, s.G - 30);
    fore(s, 7, 4);
  },
};

/** Balise : le repos entre deux épreuves. */
export const balise: Chunk = {
  id: 'cime-balise',
  fiche: { worlds: PEAKS, mechanics: [], difficulty: 1, in: 10, out: 10, slots: [], calm: true },
  width: () => 5,
  build(s) {
    snow(s, 0, 4);
    s.checkpoint(2.5);
  },
};

/** Place du portail. */
export const sortie: Chunk = {
  id: 'cime-sortie',
  fiche: { worlds: PEAKS, mechanics: [], difficulty: 1, in: 10, out: 10, slots: ['fireflies'], calm: true },
  width: () => 11,
  build(s) {
    snow(s, 0, 10);
    s.fireflies(2, 5, s.G - 30, 'gold');
    s.add('exit', 7, s.G);
    fore(s, 3, 3, 0.7);
    s.go(7.2);
  },
};

/**
 * Lacs gelés à sauter. `frag` : un fragment au-dessus de la neige du milieu.
 */
export const lacs: Chunk = frame({
  id: 'lacs',
  fiche: { worlds: PEAKS, mechanics: ['saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un rocher haut d'une ligne entre deux lacs. Variante 2 : trois lacs et deux plots d'une tuile, puis une
  // marche et un rocher ; dans son flanc droit, un bloc de roche fendu (bloc cassable des cimes) ferme une niche de
  // lucioles dorées, qu'une roulade lancée depuis le bout de la neige ouvre (en revenant sur ses pas).
  variants: 3,
  width: o => (o.v === 2 ? 24 : 15),
  build(s, o) {
    if (o.v === 2) {
      snow(s, 0, 3);
      s.water(4, 5);
      snow(s, 6, 6);
      s.water(7, 8);
      snow(s, 9, 9);
      s.water(10, 11);
      snow(s, 12, 23);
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
    snow(s, 0, 3);
    s.water(4, 5);
    snow(s, 6, 8, mid);
    s.water(9, 10);
    snow(s, 11, 14);
    s.arc(3, 6, s.top(mid) - 60, 40);
    s.arc(8, 11, s.top(mid) - 60, 40);
    if (o.frag) s.fragment(7, s.top(mid) - 100);
    s.jump(3.5, 6.6);
    if (o.frag) { s.go(7); s.opt(() => s.jump(7, 7)); }
    s.jump(8.5, 11.6);
    s.go(14.5);
  },
});

/** Dalles qui font la navette sur un large lac ; on y monte en marchant. */
export const dalles: Chunk = frame({
  id: 'dalles',
  fiche: { worlds: PEAKS, mechanics: ['plateforme mobile'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : un lac plus large, un plus long voyage. Variante 2 : deux dalles de roche l'une après l'autre, un plot de
  // neige entre elles.
  variants: 3,
  width: o => (o.v === 1 ? 18 : o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      snow(s, 0, 1);
      s.water(2, 7);
      ledge(s, 2.9, 1, 186, 4.6);
      snow(s, 8, 9);
      s.water(10, 16);
      ledge(s, 10.9, 1, 234, 5.2, 0, 0.5);
      snow(s, 17, 19);
      s.arc(3, 6, s.G - 50, 30);
      s.arc(11, 15, s.G - 50, 30);
      if (o.frag) s.fragment(13, s.G - 120);
      s.go(19.5);
      return;
    }
    const wide = o.v === 1, end = wide ? 13 : 9;
    snow(s, 0, 1);
    s.water(2, end);
    // La longue corniche (117 u) touche la rive de départ au bout de sa course et celle d'arrivée à l'autre bout.
    ledge(s, 3.3, 2, wide ? 451 : 258, wide ? 8 : 6);
    snow(s, end + 1, end + 4);
    s.arc(4, end - 1, s.G - 50, 30);
    if (o.frag) s.fragment((end + 4) / 2, s.G - 130);
    s.go(end + 4.5);
  },
});

/**
 * Ponts de neige (W07-06) : posés bord à bord sur un lac ; la neige se fend sous le poids et le pont s'effondre en deux,
 * avant de se reformer. On les traverse sans s'arrêter.
 */
export const pontsNeige: Chunk = frame({
  id: 'pontsNeige',
  fiche: { worlds: PEAKS, mechanics: ['pont de neige'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : trois ponts. Variante 2 : un pont, un plot, un pont.
  variants: 3,
  width: o => (o.v === 1 ? 17 : o.v === 2 ? 15 : 14),
  build(s, o) {
    if (o.v === 2) {
      snow(s, 0, 3);
      s.water(4, 6);
      bridge(s, 4);
      snow(s, 7, 7);
      s.water(8, 10);
      bridge(s, 8);
      snow(s, 11, 14);
      s.fireflies(4, 6, s.G - 34);
      s.fireflies(8, 10, s.G - 34);
      s.go(14.5);
      return;
    }
    const n = o.v === 1 ? 3 : 2, end = 4 + 3 * n;
    snow(s, 0, 3);
    s.water(4, end - 1);
    for (let i = 0; i < n; i++) bridge(s, 4 + 3 * i);
    snow(s, end, end + 3);
    s.fireflies(4, end - 1, s.G - 34);
    s.go(end + 3.5);
  },
});

/**
 * Pingouins-luges (EN25) : un ou deux, chacun au bout d'une étendue de neige, tourné vers le panda qui arrive. Il se
 * penche, puis file à plat ventre droit devant jusqu'au bout de son chemin ; on l'appâte, puis on saute par-dessus.
 */
export const pingouins: Chunk = frame({
  id: 'pingouins',
  fiche: { worlds: PEAKS, mechanics: ['pingouin-luge'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : le pingouin attend sur un rocher haut d'une ligne, après un lac.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 4 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      snow(s, 0, 3);
      s.water(4, 5);
      snow(s, 6, 17, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      s.foe('penguin', 14, 10.5, 15, s.top(9));
      s.arc(10, 13, s.top(9) - 56, 30);
      s.jump(3.5, 6.6);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1;
    snow(s, 0, 3 + 8 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 8 * i;
      s.foe('penguin', c + 5, c + 2.5, c + 6);
      s.arc(c + 2, c + 5, s.G - 56, 30);
    }
    s.go(3.5 + 8 * n);
  },
});

/** Hermines des congères (EN27) : une ou deux sous la neige ; seules leurs oreilles dépassent et suivent le panda. */
export const hermines: Chunk = frame({
  id: 'hermines',
  fiche: { worlds: PEAKS, mechanics: ['hermine des congères'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1;
    snow(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 3 + 9 * i;
      s.foe('stoat', c + 5.5, c, c + 7);
      s.fireflies(c + 1, c + 6, s.G - 30);
    }
    fore(s, 2, 2, 0.7);
    s.go(3.5 + 9 * n);
  },
});

/** Boules de neige (EN26) : une ou deux, qui roulent sur la neige et foncent d'une impulsion vers le panda. */
export const boules: Chunk = frame({
  id: 'boules',
  fiche: { worlds: PEAKS, mechanics: ['boule de neige'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : la boule roule au pied d'un rocher d'une ligne ; des lucioles dorées sur le rocher.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 6 + 8 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      snow(s, 0, 17);
      s.block(13, 15, 9, 9);
      // La boule roule loin du pied du rocher, d'où l'on saute.
      s.foe('snowball', 7.5, 5, 10.5);
      s.fireflies(5, 7, s.G - 30);
      s.fireflies(13, 15, s.top(9) - 30, 'gold');
      s.jump(12.2, 14);
      s.go(17.5);
      return;
    }
    const n = o.n ?? 1;
    snow(s, 0, 5 + 8 * n);
    for (let i = 0; i < n; i++) s.foe('snowball', 6 + 8 * i, 4 + 8 * i, 8.5 + 8 * i);
    s.go(5.5 + 8 * n);
  },
});

/** Glaçons ailés (EN28) : un ou deux, chacun planant au-dessus de la neige, sept tuiles l'un de l'autre. Qui passe sans
 *  ralentir est loin quand il pique. */
export const glacons: Chunk = frame({
  id: 'glacons',
  fiche: { worlds: PEAKS, mechanics: ['glaçon ailé'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : le glaçon plane au-dessus d'un rocher haut d'une ligne, après un lac.
  variants: 2,
  width: o => (o.v === 1 ? 17 : 5 + 7 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      snow(s, 0, 3);
      s.water(4, 5);
      snow(s, 6, 16, 9);
      s.arc(3, 6, s.top(9) - 60, 40);
      icicle(s, 11.5, s.top(9));
      s.fireflies(13, 15, s.top(9) - 30);
      s.jump(3.5, 6.6);
      s.go(16.5);
      return;
    }
    const n = o.n ?? 1, w = 5 + 7 * n;
    snow(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 3 + 7 * i;
      icicle(s, c + 1.5, s.G, i % 2 === 1);
      s.fireflies(c + 4, c + 5, s.G - 30);
    }
    s.go(w - 0.5);
  },
});

/** Pics de glace (P26) : deux ou trois rangées posées sur la neige, qu'on saute ; des lucioles en arc au-dessus. */
export const pics: Chunk = frame({
  id: 'pics',
  fiche: { worlds: PEAKS, mechanics: ['saut'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : trois rangées, plus serrées. Variante 2 : une rangée au pied d'une marche, une autre en haut.
  variants: 3,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    if (o.v === 2) {
      // Les pics d'en bas se sautent sur le plat, deux tuiles avant la marche : un saut qui monte d'une ligne ne
      // franchit pas en plus une rangée de pics.
      snow(s, 0, 7);
      snow(s, 8, 15, 9);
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
      snow(s, 0, 17);
      [4.5, 9, 13.5].forEach(c => {
        spikes(s, c);
        s.arc(Math.floor(c) - 1, Math.floor(c) + 2, s.G - 50, 40);
        s.jump(c - 1.5, c + 1.8);
      });
      s.go(17.5);
      return;
    }
    snow(s, 0, 15);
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
 * Glace glissante (P24) : une longue plaque sur la neige, puis un lac à sauter depuis la glace. On y garde son élan, et
 * l'on ne s'y arrête pas : le panda glisse longtemps. `frag` : au-dessus du lac.
 */
export const glissade: Chunk = frame({
  id: 'glissade',
  fiche: { worlds: PEAKS, mechanics: ['glace glissante', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : la plaque descend d'une marche avant le lac. Variante 2 : deux plaques, un rocher d'une ligne entre elles.
  variants: 3,
  width: o => (o.v === 2 ? 22 : 18),
  build(s, o) {
    if (o.v === 2) {
      snow(s, 0, 21);
      ice(s, 3, 8);
      s.block(9, 11, 9, 9);
      ice(s, 12, 18);
      s.fireflies(4, 8, s.G - 30);
      s.fireflies(9, 11, s.top(9) - 30, 'gold');
      s.fireflies(13, 18, s.G - 30);
      if (o.frag) s.fragment(10, s.top(9) - 100);
      s.jump(7.6, 10);
      if (o.frag) s.opt(() => s.jump(10, 10));
      s.go(21.5);
      return;
    }
    // Variante 1 : la plaque est sur une marche d'une ligne, dont on redescend trois tuiles avant le lac.
    const low = o.v === 1;
    snow(s, 0, 2);
    if (low) { snow(s, 3, 8, 9); ice(s, 3, 8, 9); snow(s, 9, 11); } else { snow(s, 3, 11); ice(s, 3, 11); }
    s.water(12, 13);
    snow(s, 14, 17);
    s.fireflies(4, 8, (low ? s.top(9) : s.G) - 30);
    s.arc(11, 14, s.G - 60, 40);
    // Sur l'arc du saut : on le prend en passant.
    if (o.frag) s.fragment(13, s.G - 85);
    if (low) s.jump(1.6, 3.8);
    s.jump(11.4, 14.8);
    s.go(17.5);
  },
});

/**
 * Avalanche (P25) après un lac : la neige dévale vers le vide. Quand le tas tremble, on s'accroupit pour lui résister ;
 * on ne saute le lac que si le calme dure tout le saut. `hard` : une seconde zone, décalée dans son cycle.
 */
export const avalanches: Chunk = frame({
  id: 'avalanches',
  fiche: { worlds: PEAKS, mechanics: ['avalanche', 'accroupi', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => (o.hard ? 26 : 18),
  build(s, o) {
    snow(s, 0, 3);
    s.water(4, 5);
    const end = o.hard ? 25 : 17;
    snow(s, 6, end);
    avalanche(s, 6, 15);
    if (o.hard) avalanche(s, 17, 24, 0.5);
    s.arc(3, 6, s.G - 60, 40);
    s.fireflies(9, 13, s.G - 30);
    if (o.hard) s.fireflies(19, 22, s.G - 30);
    fore(s, 1.5, 2, 0.7);
    s.jump(3.5, 6.6);
    s.go(end + 0.5);
  },
});

/**
 * Mur de glace (à partir de W07-04) : il barre le chemin ; la chaleur de la lanterne le fait fondre. `frag` : derrière
 * lui, au-dessus d'un rocher.
 */
export const murGlace: Chunk = frame({
  id: 'murGlace',
  fiche: { worlds: PEAKS, mechanics: ['mur de glace', 'chaleur de la lanterne'], difficulty: 2, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : le mur en haut de deux marches. Variante 2 : deux murs, un lac entre eux.
  variants: 3,
  width: o => (o.v === 2 ? 20 : 14),
  build(s, o) {
    if (o.v === 2) {
      snow(s, 0, 8);
      wall(s, 5);
      s.water(9, 10);
      snow(s, 11, 19);
      wall(s, 14);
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
      snow(s, 0, 2);
      snow(s, 3, 4, 9);
      snow(s, 5, 13, 8);
      wall(s, 9, 8);
      s.fireflies(10, 12, s.top(8) - 30, 'gold');
      if (o.frag) s.fragment(11.5, s.top(8) - 100);
      s.jump(2.2, 4);
      s.jump(4.2, 6);
      s.pulse(7.5);
      if (o.frag) s.opt(() => { s.go(11.5); s.jump(11.5, 11.5); });
      s.go(13.5);
      return;
    }
    snow(s, 0, 13);
    wall(s, 7);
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
 * Mécanisme de bronze gelé (W07-06, à partir de W07-04) : la chaleur de la lanterne le dégèle, et le lien l'actionne ; il
 * met en marche la longue corniche qui traverse le lac. Variante 1 : deux braseros (W07-06) à allumer, l'un sur la rive,
 * l'autre sur un rocher ; les deux allumés, la corniche part. `frag` : au-dessus du lac.
 */
export const mecanisme: Chunk = frame({
  id: 'mecanisme',
  fiche: { worlds: PEAKS, mechanics: ['mécanisme gelé', 'chaleur de la lanterne', 'plateforme mobile'], difficulty: 3, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  variants: 2,
  width: o => (o.v === 1 ? 20 : 18),
  build(s, o) {
    if (o.v === 1) {
      // Le second brasero est sur un rocher haut d'une ligne : on y monte d'un saut.
      snow(s, 0, 6);
      s.block(4, 6, 9, 9);
      s.water(7, 15);
      // La corniche (117 u) part contre la rive et touche la rive d'arrivée au bout de sa course.
      const m = ledge(s, 8.3, 2, 6.2 * 48, 7);
      s.relay(1.8, s.G, m);
      s.relay(5.2, s.top(9), m);
      snow(s, 16, 19);
      s.arc(9, 14, s.G - 50, 30);
      if (o.frag) s.fragment(11.5, s.G - 130);
      s.pulse(1.8);
      s.jump(2.6, 4.6);
      s.pulse(5.2);
      s.go(19.5);
      return;
    }
    snow(s, 0, 4);
    s.water(5, 13);
    const m = ledge(s, 6.3, 2, 6.5 * 48, 7);
    s.add('lever', 2.5, s.G, { target: m.id });
    snow(s, 14, 17);
    s.arc(7, 12, s.G - 50, 30);
    if (o.frag) s.fragment(9.5, s.G - 130);
    s.pulse(3.2);
    s.go(17.5);
  },
});

/**
 * Dalles de givre au-dessus d'un lac : deux, que la lanterne fait tenir quelques secondes ; la seconde se rallume depuis
 * la première. `frag` : au-dessus de la seconde.
 */
export const dallesGivre: Chunk = frame({
  id: 'dallesGivre',
  fiche: { worlds: PEAKS, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 3, in: 10, out: 10, slots: ['fragment'] },
  // Variante 1 : la seconde dalle plus haute, d'où l'on redescend sur la neige.
  variants: 2,
  width: () => 14,
  build(s, o) {
    const hi = o.v === 1 ? 60 : 0;
    snow(s, 0, 2);
    s.water(3, 10);
    snow(s, 11, 13);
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
 * Chemin de givre : trois dalles en escalier sur un long lac, que seule la lanterne fait paraître ; on la relance de
 * dalle en dalle. `frag` : au-dessus de la dernière.
 */
export const cheminGivre: Chunk = frame({
  id: 'cheminGivre',
  fiche: { worlds: PEAKS, mechanics: ['plateforme lumineuse', 'lanterne'], difficulty: 4, in: 10, out: 10, slots: ['fragment', 'fireflies'] },
  // Variante 1 : les dalles montent puis redescendent.
  variants: 2,
  width: () => 17,
  build(s, o) {
    const ys = o.v === 1 ? [40, 90, 40] : [40, 70, 100];
    snow(s, 0, 2);
    s.water(3, 13);
    snow(s, 14, 16);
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
 * Grotte sous la neige : trois dalles du passage secret des cimes que la lanterne effrite ; dessous, un coffre et des
 * lucioles, deux planches pour remonter.
 */
export const grotte: Chunk = {
  id: 'cime-grotte',
  fiche: { worlds: PEAKS, mechanics: ['secret', 'lanterne'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : la grotte s'enfonce vers la droite, le coffre tout au fond ; on revient sous le trou pour remonter.
  variants: 2,
  width: o => (o.v === 1 ? 16 : 14),
  build(s, o) {
    const deep = o.v === 1;
    const w = deep ? 16 : 14, chest = deep ? 13.5 : 3.5;
    snow(s, 0, w - 1);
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
 * Cachette du sapin : des rochers en marches, sur le chemin, et au-delà une corniche cachée sous une branche de sapin de
 * l'avant-plan, où attend un coffre (un fragment ; des lucioles avec `plain`). On en redescend d'un saut.
 */
export const cachette: Chunk = {
  id: 'cime-cachette',
  fiche: { worlds: PEAKS, mechanics: ['secret', 'saut'], difficulty: 2, in: 10, out: 10, slots: ['secret', 'fireflies'] },
  // Variante 1 : trois marches et une corniche plus haute d'une ligne. Chaque marche monte d'une ligne.
  variants: 2,
  width: o => (o.v === 1 ? 18 : 16),
  build(s, o) {
    const hi = o.v === 1, w = hi ? 18 : 16;
    const steps = hi ? [[2, 9], [4, 8], [6, 7]] : [[3, 9], [5, 8]];
    snow(s, 0, w - 1);
    for (const [c, r] of steps) s.block(c, c + 1, r, 9);
    const last = steps[steps.length - 1], c0 = last[0] + 4, row = last[1] - 1;
    s.block(c0, c0 + 3, row, row);
    const chest = c0 + 2;
    s.chest(chest, s.top(row), o.plain);
    s.fireflies(c0 + 3, c0 + 3, s.top(row) - 30, 'gold');
    s.add('decor', chest, s.top(row) - 10, { sheet: 'pk_fg', frame: 0, layer: 'front', scale: 0.9 });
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

/** Une dalle qui fait la navette sur un lac, puis un pingouin-luge sur la neige d'arrivée. */
export const pingouinDalle: Chunk = frame({
  id: 'pingouinDalle',
  fiche: { worlds: PEAKS, mechanics: ['plateforme mobile', 'pingouin-luge'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    snow(s, 0, 1);
    s.water(2, 9);
    ledge(s, 3.3, 2, 258, 6);
    snow(s, 10, 21);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('penguin', 18, 15, 19);
    s.arc(14, 17, s.G - 56, 30);
    s.go(21.5);
  },
});

/** Des ponts de neige, puis une hermine des congères sur la neige d'arrivée. */
export const herminePonts: Chunk = frame({
  id: 'herminePonts',
  fiche: { worlds: PEAKS, mechanics: ['pont de neige', 'hermine des congères'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    snow(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 2; i++) bridge(s, 4 + 3 * i);
    snow(s, 10, 21);
    s.fireflies(4, 9, s.G - 34);
    s.foe('stoat', 16, 12, 19.5);
    s.go(21.5);
  },
});

/** Un glaçon ailé au-dessus d'un îlot de neige entre deux lacs ; on saute, on passe sous lui sans s'arrêter. */
export const glaconIlot: Chunk = frame({
  id: 'glaconIlot',
  fiche: { worlds: PEAKS, mechanics: ['glaçon ailé', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 20,
  build(s) {
    snow(s, 0, 3);
    s.water(4, 5);
    snow(s, 6, 13);
    s.water(14, 15);
    snow(s, 16, 19);
    icicle(s, 10);
    s.arc(3, 6, s.G - 60, 40);
    s.arc(13, 16, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(13.4, 16.6);
    s.go(19.5);
  },
});

/** Une rangée de pics de glace à sauter, puis une boule de neige qui roule plus loin. */
export const boulePics: Chunk = frame({
  id: 'boulePics',
  fiche: { worlds: PEAKS, mechanics: ['saut', 'boule de neige'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    snow(s, 0, 21);
    spikes(s, 5);
    s.arc(4, 7, s.G - 50, 40);
    s.jump(3.5, 6.8);
    s.foe('snowball', 15, 12, 18.5);
    s.go(21.5);
  },
});

/** Un mur de glace que la chaleur fait fondre, puis une hermine derrière lui (à partir de W07-04). */
export const murHermine: Chunk = frame({
  id: 'murHermine',
  fiche: { worlds: PEAKS, mechanics: ['mur de glace', 'chaleur de la lanterne', 'hermine des congères'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 22,
  build(s) {
    snow(s, 0, 21);
    wall(s, 6);
    s.fireflies(7, 9, s.G - 30, 'gold');
    s.pulse(4.5);
    s.foe('stoat', 16, 12, 19.5);
    s.go(21.5);
  },
});

/** Une plaque de glace, puis un pingouin-luge au bout de la neige ; on glisse jusqu'à lui, on l'appâte, on le saute. */
export const glissadePingouin: Chunk = frame({
  id: 'glissadePingouin',
  fiche: { worlds: PEAKS, mechanics: ['glace glissante', 'pingouin-luge'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    snow(s, 0, 23);
    ice(s, 3, 9);
    s.fireflies(4, 9, s.G - 30);
    s.foe('penguin', 20, 16.5, 21);
    s.arc(16, 19, s.G - 56, 30);
    s.go(23.5);
  },
});

// ── Chapitre 2 (W07-11 à W07-19, au crépuscule) : le phoque de givre (EN53, il rampe sur la neige d'un bout à l'autre :
// comme le lézard-mirage) et le flocon tournoyant (EN54, il traverse son couloir d'un trait à hauteur de tête, en
// tournant : comme la mite lunaire ; on s'accroupit, ou on le calme).

/** Phoques de givre : un ou deux qui rampent sur la neige, d'un bout à l'autre. */
export const phoques: Chunk = frame({
  id: 'phoques',
  fiche: { worlds: PEAKS, mechanics: ['phoque de givre'], difficulty: 2, in: 10, out: 10, slots: ['fireflies'] },
  // Variante 1 : un lac à sauter au milieu, un phoque de chaque côté.
  variants: 2,
  width: o => (o.v === 1 ? 22 : 4 + 9 * (o.n ?? 1)),
  build(s, o) {
    if (o.v === 1) {
      snow(s, 0, 9);
      s.water(10, 11);
      snow(s, 12, 21);
      // Les phoques gardent leurs distances avec le lac : on y prend son élan, on atterrit de l'autre côté.
      s.foe('pup', 5.5, 3, 7.5);
      s.foe('pup', 17.5, 15.5, 21, s.G);
      s.arc(9, 12, s.G - 60, 40);
      s.jump(9.4, 12.6);
      s.go(21.5);
      return;
    }
    const n = o.n ?? 1;
    snow(s, 0, 3 + 9 * n);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('pup', c + 5, c + 2, c + 7.5);
      s.arc(c + 3, c + 6, s.G - 60, 30);
    }
    s.go(3.5 + 9 * n);
  },
});

/** Flocons tournoyants : chacun traverse son couloir d'un trait, à hauteur de tête ; on s'accroupit, ou on le calme. */
export const flocons: Chunk = frame({
  id: 'flocons',
  fiche: { worlds: PEAKS, mechanics: ['flocon tournoyant', 'accroupi'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: o => 4 + 9 * (o.n ?? 1),
  build(s, o) {
    const n = o.n ?? 1, w = 4 + 9 * n;
    snow(s, 0, w - 1);
    for (let i = 0; i < n; i++) {
      const c = 2 + 9 * i;
      s.foe('flake', c + 4, c + 1.5, c + 7);
      s.fireflies(c + 2, c + 6, s.G - 16);
    }
    s.go(w - 0.5);
  },
});

/** Une dalle qui fait la navette, puis un phoque de givre sur la neige d'arrivée. */
export const phoqueDalle: Chunk = frame({
  id: 'phoqueDalle',
  fiche: { worlds: PEAKS, mechanics: ['plateforme mobile', 'phoque de givre'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 23,
  build(s) {
    snow(s, 0, 1);
    s.water(2, 9);
    ledge(s, 3.3, 2, 258, 6);
    snow(s, 10, 22);
    s.arc(4, 8, s.G - 50, 30);
    s.foe('pup', 17, 14, 20);
    s.go(22.5);
  },
});

/** Des ponts de neige, puis un flocon qui traverse la neige d'arrivée. */
export const floconPonts: Chunk = frame({
  id: 'floconPonts',
  fiche: { worlds: PEAKS, mechanics: ['pont de neige', 'flocon tournoyant'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 23,
  build(s) {
    snow(s, 0, 3);
    s.water(4, 9);
    for (let i = 0; i < 2; i++) bridge(s, 4 + 3 * i);
    snow(s, 10, 22);
    s.fireflies(4, 9, s.G - 34);
    s.foe('flake', 17, 14.5, 20);
    s.go(22.5);
  },
});

/** Un mur de glace que la chaleur fait fondre, puis un phoque de givre derrière lui. */
export const phoqueMur: Chunk = frame({
  id: 'phoqueMur',
  fiche: { worlds: PEAKS, mechanics: ['mur de glace', 'chaleur de la lanterne', 'phoque de givre'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 24,
  build(s) {
    snow(s, 0, 23);
    wall(s, 6);
    s.fireflies(7, 9, s.G - 30, 'gold');
    s.pulse(4.5);
    // Le phoque rampe loin du mur : on le passe lancé, sans le voir arriver.
    s.foe('pup', 18, 15, 21.5);
    s.go(23.5);
  },
});

/** Une avalanche après un lac, puis un flocon au bout de la neige. */
export const floconAvalanche: Chunk = frame({
  id: 'floconAvalanche',
  fiche: { worlds: PEAKS, mechanics: ['avalanche', 'accroupi', 'flocon tournoyant'], difficulty: 4, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 28,
  build(s) {
    snow(s, 0, 3);
    s.water(4, 5);
    snow(s, 6, 27);
    avalanche(s, 6, 15);
    s.arc(3, 6, s.G - 60, 40);
    s.fireflies(9, 13, s.G - 30);
    s.jump(3.5, 6.6);
    s.foe('flake', 23, 20, 26);
    s.go(27.5);
  },
});

/** Le soir des cimes : un phoque sur la neige, un flocon un peu plus loin. */
export const phoqueFlocon: Chunk = frame({
  id: 'phoqueFlocon',
  fiche: { worlds: PEAKS, mechanics: ['phoque de givre', 'flocon tournoyant'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 25,
  build(s) {
    snow(s, 0, 24);
    s.foe('pup', 6, 2.5, 9);
    s.foe('flake', 20, 17, 23);
    s.go(24.5);
  },
});

/** Un phoque sur un îlot de neige entre deux lacs : on saute sur l'îlot, puis par-dessus lui, puis de l'autre côté. */
export const phoqueIlot: Chunk = frame({
  id: 'phoqueIlot',
  fiche: { worlds: PEAKS, mechanics: ['phoque de givre', 'saut'], difficulty: 3, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 21,
  build(s) {
    snow(s, 0, 3);
    s.water(4, 5);
    snow(s, 6, 14);
    s.water(15, 16);
    snow(s, 17, 20);
    s.foe('pup', 11.5, 9, 13.5);
    s.arc(3, 6, s.G - 60, 40);
    s.arc(14, 17, s.G - 60, 40);
    s.jump(3.5, 6.6);
    s.jump(14.4, 17.6);
    s.go(20.5);
  },
});

/** Tous les tronçons des cimes de givre. */
export const PEAKS_CHUNKS: Chunk[] = [entree, balise, sortie, lacs, dalles, pontsNeige, pingouins, hermines, boules, glacons,
  pics, glissade, avalanches, murGlace, mecanisme, dallesGivre, cheminGivre, grotte, cachette, pingouinDalle, herminePonts,
  glaconIlot, boulePics, murHermine, glissadePingouin, phoques, flocons, phoqueDalle, floconPonts, phoqueMur,
  floconAvalanche, phoqueFlocon, phoqueIlot];
