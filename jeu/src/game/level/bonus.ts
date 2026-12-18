// Carte bonus (0.91.0, guide § 12.64) : dix niveaux « fun » qui s'ouvrent quand les 200 niveaux sont finis. Chacun a
// trois étages (haut, milieu, bas) de onze lignes, l'un au-dessus de l'autre, qui mènent tous au même portail : le niveau
// fait 33 lignes, et la caméra suit le panda en hauteur. Chaque étage est un parcours entier, au moins deux fois plus
// long qu'un niveau normal, fait d'épreuves reprises des tronçons des dix mondes (`chunks/`), celles dont le parcours du
// robot est éprouvé, rhabillées aux couleurs du thème : leurs ennemis prennent l'allure des ennemis du thème (EN62 à
// EN79), avec le comportement de l'ennemi d'origine. Des carrefours relient les étages : une trouée pour descendre, un
// courant ascendant pour monter. Le robot de contrôle a un parcours par étage (`routes`).
import { LevelBuilder } from './builder';
import { clearDecor } from './decorClear';
import { Section, signature, type Chunk, type Opts } from './chunks/kit';
import * as forest from './chunks/forest';
import * as caves from './chunks/caves';
import * as village from './chunks/village';
import * as clouds from './chunks/clouds';
import * as marsh from './chunks/marsh';
import * as dunes from './chunks/dunes';
import * as snow from './chunks/snow';
import * as lagoon from './chunks/lagoon';
import * as forge from './chunks/forge';
import * as sanctuary from './chunks/sanctuary';
import { BUILT, EMPTY, SOLID, TILE, type BonusTheme, type EntityDef, type EntityType, type LevelData, type PlanStep } from './types';

/** Lignes d'un étage ; trois étages. */
export const BAND = 11;
export const FLOORS = 3;
export const BONUS_ROWS = BAND * FLOORS;
/** Ligne du dessus du sol de l'étage `k` (0 en haut). */
export const floorRow = (k: number) => k * BAND + 7;
/** Un étage reprend les lignes 3 à 13 d'un tronçon (sol à la ligne 10) : ligne du niveau = ligne du tronçon + `off(k)`. */
const SRC0 = 3;
const off = (k: number) => k * BAND - SRC0;

export type Route = 'haut' | 'milieu' | 'bas';
export const ROUTES: readonly Route[] = ['haut', 'milieu', 'bas'];

/** Comportement d'un ennemi des tronçons : marcheur (scarabée de cuivre), volant (oiseau de papier), sauteur (éclatillon). */
type Behaviour = 'walk' | 'fly' | 'hop';
const BEHAVIOUR: Partial<Record<EntityType, Behaviour>> = {
  beetle: 'walk', reed: 'walk', lizard: 'walk', pup: 'walk', ant: 'walk', lantern: 'walk',
  paperbird: 'fly', skyfish: 'fly', spark: 'fly', wisp: 'fly',
  eclatillon: 'hop', frog: 'hop', jerboa: 'hop', shrimp: 'hop', cauldron: 'hop', statue: 'hop',
};
const BASE: Record<Behaviour, EntityType> = { walk: 'beetle', fly: 'paperbird', hop: 'eclatillon' };
/** Objets repris tels quels ; ceux du décor des mondes (panneaux, animaux, décor posé à la main) et les balises partent. */
const KEEP = new Set<EntityType>(['firefly', 'gold', 'fragment', 'chest', 'water', 'crate', 'mover', 'fragile']);
const DROP = new Set<EntityType>(['decor', 'animal', 'sign', 'hint', 'checkpoint']);
/** Épreuves de la bulle d'air (lagune), qu'on ne prend que dans le voyage de Nima. */
const BUBBLE = /bulle/i;

/** Les ennemis d'un thème bonus, par comportement : leur nom de planche (`look`). */
export type BonusFoe = 'book' | 'mouse' | 'pea' | 'teapot' | 'dustsheep' | 'spintop' | 'suitcase' | 'owl' | 'salmon' | 'kingfisher'
  | 'umbrellafrog' | 'raccoon' | 'caterpillar' | 'ladybug' | 'meteor' | 'planet' | 'shadowcrow' | 'shadowhog'
  // 0.97.0 : une espèce de plus par thème (`prompts-especes.md`), qui partage les places de celle du même comportement.
  | 'inkpot' | 'popcorn' | 'robot' | 'watch' | 'pebble' | 'basket' | 'acorn' | 'spyglass' | 'shadowfox';
export const BONUS_FOES: Record<BonusFoe, { code: string; name: string; behaviour: Behaviour }> = {
  book: { code: 'EN62', name: 'Livre battant', behaviour: 'fly' },
  mouse: { code: 'EN63', name: 'Souris bouquineuse', behaviour: 'walk' },
  pea: { code: 'EN64', name: 'Petit pois sauteur', behaviour: 'hop' },
  teapot: { code: 'EN65', name: 'Théière trottinante', behaviour: 'walk' },
  dustsheep: { code: 'EN66', name: 'Mouton de poussière', behaviour: 'walk' },
  spintop: { code: 'EN67', name: 'Toupie à rubans', behaviour: 'walk' },
  suitcase: { code: 'EN68', name: 'Valise trotteuse', behaviour: 'walk' },
  owl: { code: 'EN69', name: 'Chouette contrôleuse', behaviour: 'fly' },
  salmon: { code: 'EN70', name: 'Saumon sauteur', behaviour: 'hop' },
  kingfisher: { code: 'EN71', name: 'Martin-pêcheur', behaviour: 'fly' },
  umbrellafrog: { code: 'EN72', name: 'Grenouille à ombrelle', behaviour: 'hop' },
  raccoon: { code: 'EN73', name: 'Raton chapardeur', behaviour: 'walk' },
  caterpillar: { code: 'EN74', name: 'Chenille arpenteuse', behaviour: 'walk' },
  ladybug: { code: 'EN75', name: 'Coccinelle volante', behaviour: 'fly' },
  meteor: { code: 'EN76', name: 'Météorite roulante', behaviour: 'walk' },
  planet: { code: 'EN77', name: 'Planète-bulle', behaviour: 'fly' },
  shadowcrow: { code: 'EN78', name: 'Corbeau d’ombre', behaviour: 'fly' },
  shadowhog: { code: 'EN79', name: 'Hérisson d’ombre', behaviour: 'walk' },
  inkpot: { code: 'EN96', name: 'Encrier trotteur', behaviour: 'walk' },
  popcorn: { code: 'EN97', name: 'Pop-corn sauteur', behaviour: 'hop' },
  robot: { code: 'EN98', name: 'Robot à clef', behaviour: 'walk' },
  watch: { code: 'EN99', name: 'Montre à gousset trotteuse', behaviour: 'walk' },
  pebble: { code: 'EN100', name: 'Galet ricocheur', behaviour: 'hop' },
  basket: { code: 'EN101', name: 'Panier trotteur', behaviour: 'walk' },
  acorn: { code: 'EN102', name: 'Gland trotteur', behaviour: 'walk' },
  spyglass: { code: 'EN103', name: 'Longue-vue à trois pattes', behaviour: 'walk' },
  shadowfox: { code: 'EN104', name: 'Renard d’ombre', behaviour: 'walk' },
};

/** Familles de tronçons par monde d'origine (le voyage de Nima prend, à chaque étage, celles d'un monde). */
const MODULES: Record<string, Record<string, unknown>> = { forest, caves, village, clouds, marsh, dunes, snow, lagoon, forge, sanctuary };
const isChunk = (v: unknown): v is Chunk => !!v && typeof v === 'object' && 'fiche' in v && 'build' in v && 'id' in v;
const FAMILIES: { mod: string; ch: Chunk }[] = (() => {
  const seen = new Set<string>(), out: { mod: string; ch: Chunk }[] = [];
  // Exports rangés par nom (ordre des codes) : un module chargé par le navigateur les énumère ainsi, pas Vite côté
  // Node (ordre de déclaration) ; sans ce tri, le niveau du jeu et celui des contrôles (`check-levels`) différaient.
  for (const [mod, m] of Object.entries(MODULES)) {
    for (const [, v] of Object.entries(m).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
      if (!isChunk(v) || seen.has(v.id) || v.fiche.calm || v.fiche.in !== 10 || v.fiche.out !== 10) continue;
      seen.add(v.id);
      out.push({ mod, ch: v });
    }
  }
  return out;
})();
const modOf = new Map(FAMILIES.map(f => [f.ch, f.mod]));

/** Ce qu'un tronçon devient sur un étage : refusé (raison), ou les comportements de ses ennemis et ses fragments. */
type Fit = { ok: false; why: string } | { ok: true; foes: Set<Behaviour>; frags: number; width: number };
const FITS = new Map<string, Fit>();

/**
 * Un tronçon tient-il sur un étage ? Rien au-dessus de la ligne 3 du tronçon (le dessous de l'étage d'au-dessus), aucun
 * sol où l'on se pose au-dessus de la ligne 6 (un saut y toucherait le plafond), ni courant ni fleur (ils portent
 * plus haut), rien sous le sol que du plein ou du vide jusqu'en bas (pas de salle creusée), aucun objet propre à un
 * monde (leviers, prismes, pièges…), aucune étape du robot qui attende un piège ou rebondisse sur un ennemi.
 */
function fit(ch: Chunk, o: Opts): Fit {
  const key = `${signature(ch, o)}${o.frag ? '+f' : ''}${o.plain ? '+p' : ''}`;
  const known = FITS.get(key);
  if (known) return known;
  const res = ((): Fit => {
    let w: number, b: LevelBuilder;
    const shared = { frags: 0 };
    try {
      w = ch.width(o);
      b = new LevelBuilder('essai', 'essai', w, 14);
      ch.build(new Section(b, 0, shared), o);
    } catch (e) {
      return { ok: false, why: `construction : ${(e as Error).message}` };
    }
    const at = (c: number, r: number) => b.grid[r * w + c];
    if (b.shades.length) return { ok: false, why: 'zone sombre' };
    for (let c = 0; c < w; c++) {
      for (let r = 0; r < SRC0; r++) if (at(c, r) !== EMPTY) return { ok: false, why: `plein à la ligne ${r}` };
      for (let r = 0; r < 14; r++) {
        const v = at(c, r);
        if (v !== EMPTY && v !== SOLID) return { ok: false, why: `case ${v}` };
        if (v === SOLID && (r === 0 || at(c, r - 1) === EMPTY) && r < 6) return { ok: false, why: `sol à la ligne ${r}` };
      }
      for (let r = 12; r < 14; r++) if (at(c, r) !== at(c, 11)) return { ok: false, why: 'salle sous le sol' };
      if (at(c, 11) !== SOLID && at(c, 10) === SOLID) return { ok: false, why: 'creux sous le sol' };
    }
    for (const p of b.platforms) if (p.y < 6 * TILE) return { ok: false, why: 'plateforme haute' };
    const foes = new Set<Behaviour>();
    for (const e of b.entities) {
      const beh = BEHAVIOUR[e.type];
      if (beh) { foes.add(beh); continue; }
      if (DROP.has(e.type)) continue;
      if (!KEEP.has(e.type)) return { ok: false, why: e.type };
      if (e.type === 'mover' && ((e.kind ?? 1) > 2 || e.y + Math.min(0, e.dy ?? 0) < 6 * TILE)) return { ok: false, why: 'plateforme mobile' };
      if (e.type === 'fragile' && e.kind) return { ok: false, why: 'pont fragile du monde' };
      if (e.y < 175) return { ok: false, why: `${e.type} trop haut` };
    }
    for (const st of b.plan) if (st.do === 'bounce' || st.do === 'rise' || st.for) return { ok: false, why: `étape ${st.do}` };
    return { ok: true, foes, frags: shared.frags, width: w };
  })();
  FITS.set(key, res);
  return res;
}

/**
 * Épreuves des mécanismes propres aux thèmes (guide § 12.66), posées entre deux épreuves des tronçons, une fois sur
 * `MECH_EVERY` : la marche trop haute qu'on franchit d'un rebond sur le tremplin du thème (cuillère, ressort, auvent,
 * feuille, planète), la confiture qui colle aux pattes, la trappe du théâtre qui cède si l'on s'y attarde, le tuyau de
 * cuivre sous le meuble de la cuisine, le tunnel du train (0.93.2). Les montures (pages, wagonnet, draisine, radeau,
 * barques, marchand-tortue) habillent les plateformes mobiles des tronçons.
 */
type Mech = 'bounce' | 'jam' | 'trap' | 'pipe' | 'tunnel';
const MECHS: Partial<Record<BonusTheme, Mech[]>> = {
  kitchen: ['bounce', 'jam', 'pipe'], toys: ['bounce'], train: ['tunnel'], market: ['bounce'], tree: ['bounce'], observatory: ['bounce'],
  theatre: ['trap'],
};
const MECH_EVERY = 6;
/** Largeur (cases) de chaque épreuve : le tuyau, à l'échelle de son meuble, en demande quatorze et demie. */
/** Sous une monture à rail, l'eau du bassin est plus basse d'autant (u) : sous le rail et sa poutre, quelle que soit sa taille. */
const RAIL_DROP = 84;
/**
 * Marché : sous un marchand-tortue (monture 2), l'eau du bassin est plus basse d'autant (u). Le toit de son étal, qu'on
 * foule, reste au ras des berges comme toute monture ; la tortue nage dessous, carapace et tête hors de l'eau.
 */
export const TURTLE_DROP = 56;
const MECH_W: Record<Mech, number> = { bounce: 11, jam: 11, trap: 11, tunnel: 11, pipe: 15 };
/** Voyage de Nima : la porte de chaque monde (B10-06), à l'entrée de ses tronçons. */
/** Demi-largeur (u) du pied d'une porte des mondes, et de celui du plus large décor des mondes (`check-levels`). */
const DOOR_HALF = 76, WORLD_DECOR_HALF = 64;
const DOORS: Record<string, number> = { forest: 0, caves: 1, village: 2, clouds: 3, marsh: 4, dunes: 5, snow: 6, lagoon: 7, forge: 8, sanctuary: 9 };

/** Une épreuve de mécanisme, de `MECH_W[m]` colonnes, à la colonne `c` du tronçon (sol à la ligne 10). */
function mechStep(b: LevelBuilder, c: number, m: Mech) {
  const X = (col: number) => col * TILE, G = 10 * TILE;
  if (m === 'bounce') {
    // Marche de trois cases, trop haute pour un saut : le tremplin, deux cases avant, y porte en marchant dessus.
    b.ground(c, c + MECH_W[m] - 1, 10);
    b.ground(c + 4, c + 7, 7);
    b.add('flower', X(c + 2), G);
    for (let i = 0; i < 4; i++) b.add('firefly', X(c + 4.5 + i), 5.6 * TILE);
  } else if (m === 'jam') {
    // Flaque de confiture de cinq cases : on la traverse deux fois moins vite.
    b.ground(c, c + MECH_W[m] - 1, 10);
    b.add('jam', X(c + 5.5), G, { w: 5 * TILE });
    for (let i = 0; i < 3; i++) b.add('firefly', X(c + 4.5 + i), 8.6 * TILE);
  } else if (m === 'tunnel') {
    // Tunnel du train (B04-06, entrées 5 et 6) : une voûte de pierre sur neuf cases, haute de trois ; on la traverse dans
    // le noir, des lucioles au milieu. Sa voûte (ligne 6) est pleine, dessinée par le tunnel (`BUILT`), pas en wagon.
    b.ground(c, c + MECH_W[m] - 1, 10);
    b.block(c + 1, c + 9, 6, 6, BUILT);
    b.add('tunnel', X(c + 1), G, { w: 9 * TILE });
    for (let i = 0; i < 4; i++) b.add('firefly', X(c + 3.5 + i), G - 0.9 * TILE);
  } else if (m === 'pipe') {
    // Tuyau de cuivre sous le meuble (B02-06, 9, 10 et 12), ouvert sur le devant : on passe dedans, sous le meuble (ligne 7,
    // neuf cases), dans un couloir haut de deux cases ; ou l'on saute sur le meuble.
    b.ground(c, c + MECH_W[m] - 1, 10);
    b.block(c + 3, c + 11, 7, 7);
    b.add('pipe', X(c + 0.5), G, { w: 14 * TILE });
    for (let i = 0; i < 4; i++) b.add('firefly', X(c + 5.5 + i), G - 0.9 * TILE);
  } else {
    // Trappe du théâtre au-dessus d'un vide de quatre cases : elle tient le temps de passer, puis s'ouvre.
    b.ground(c, c + 2, 10);
    b.ground(c + 7, c + MECH_W[m] - 1, 10);
    b.add('fragile', X(c + 5), G, { kind: 1 });
  }
  b.plan.push({ do: 'go', x: X(c + MECH_W[m] - 0.5) });
}

/**
 * Voyage : le décor des mondes traversés (plantes, cristaux, objets) est plus large que celui des thèmes ; celui qui n'a pas
 * un sol plat sous tout son pied (bord d'une trouée, d'une marche, de l'eau) part (0.93.2, contrôlé par `check-levels`).
 */
function keepFlat(b: LevelBuilder) {
  for (let i = b.entities.length - 1; i >= 0; i--) {
    const e = b.entities[i];
    if (e.type === 'decor' && e.layer === 'back' && e.sheet !== 'b10_door' && !b.flatAt(e.x, WORLD_DECOR_HALF)) b.entities.splice(i, 1);
  }
}

/** Tirage reproductible. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

export type BonusSpec = {
  id: string; name: string; theme: BonusTheme; seed: number;
  /** Ennemis du thème, par comportement. Absent (voyage) : les ennemis d'origine des tronçons. */
  foes?: Partial<Record<Behaviour, BonusFoe[]>>;
  /** Voyage de Nima : le monde d'origine des tronçons de chaque tronçon de parcours, étage par étage (haut, milieu,
   *  bas) ; son décor aussi. Absent : tous les mondes, et le décor du thème. */
  worlds?: string[][];
};

/** Le décor (`LevelBuilder.dress`) des tronçons d'un monde, pour le voyage de Nima. */
const DECOR: Record<string, Exclude<LevelData['theme'], 'arena' | BonusTheme>> = {
  forest: 'forest', caves: 'caves', village: 'village', clouds: 'clouds', marsh: 'marsh', dunes: 'dunes', snow: 'peaks',
  lagoon: 'lagoon', forge: 'forge', sanctuary: 'sanctuary',
};

/** Largeurs : entrée, carrefour, arrivée ; longueur d'un tronçon de parcours entre deux carrefours. */
export const START_W = 26, CROSS_W = 28, END_W = 34, STRETCH = 196, STRETCHES = 4;
/** Petit repos entre deux épreuves (une balise ou, en Difficile, un ennemi de plus) : tous les `REST_EVERY` tronçons ;
 *  en Difficile, de `HARD_REST_W` cases, tous les `HARD_REST_EVERY` (0.93.3 : de la place pour deux fois plus d'ennemis ;
 *  sur six cases, la ronde d'un ennemi tombait toujours trop près du point où le parcours s'arrête). */
const REST_W = 6, REST_EVERY = 3, HARD_REST_W = 10, HARD_REST_EVERY = 1;
/** Demi-ronde (en cases) d'un ennemi ajouté en Difficile, comme HALF dans foes.ts. */
const HARD_HALF = 1.5;
/** Poses d'une même famille d'épreuves sur un étage, au plus : deux fois la limite d'un niveau (un étage est au moins deux
 *  fois plus long), comme le contrôle `check-levels`. */
const FAMILY_CAP = 4;
/** Écart des balises sur un étage (cases) ; le mode Difficile en pose deux fois moins. */
export const BONUS_GAP = 40;
/** Pas de balise à moins de `EXIT_ROOM` cases du portail. */
const EXIT_ROOM = 20;

/** Un tronçon de parcours posé : son étage, ses colonnes, ce qu'il a construit (au sol de la ligne 10, sur 14 lignes). */
type Stretch = { k: number; c0: number; b: LevelBuilder; rests: number[]; route: { x: number; sig: string }[] };

export function buildBonus(spec: BonusSpec, hard = false): LevelData {
  const W = START_W + STRETCHES * STRETCH + (STRETCHES - 1) * CROSS_W + END_W;
  const rnd = rng(spec.seed);
  const shuffle = <T>(a: T[]) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const used = new Set<string>();
  const shared = { frags: 0 };
  const RW = hard ? HARD_REST_W : REST_W;
  const behaviourOk = (f: Set<Behaviour>) => !spec.foes || [...f].every(x => spec.foes![x]?.length);

  /** Un tronçon de parcours de l'étage `k` : des épreuves jamais posées deux fois dans le niveau, et un repos toutes les
   *  `REST_EVERY` ; deux épreuves de suite ne sont jamais de la même famille. `frag` : l'étage y pose son fragment. */
  /** Diversité de chaque étage, d'un tronçon de parcours au suivant (les carrefours n'y comptent pas) : la famille de la
   *  dernière épreuve, le nombre de poses de chaque famille, les suites de deux familles déjà vues (`check-levels`). */
  const floorsState = [0, 1, 2].map(() => ({ last: '', count: new Map<string, number>(), pairs: new Set<string>() }));
  const stretch = (k: number, s: number, c0: number, frag: boolean): Stretch => {
    const st = floorsState[k];
    const mod = spec.worlds?.[k][s];
    const fams = FAMILIES.filter(f => !mod || f.mod === mod);
    const b = new LevelBuilder(spec.id, spec.name, STRETCH, 14);
    b.theme = mod ? DECOR[mod] : spec.theme;
    const out: Stretch = { k, c0, b, rests: [], route: [] };
    let c = 0, n = 0, wantFrag = frag;
    const rest = (len: number) => {
      b.ground(c, c + len - 1, 10);
      if (len >= RW) out.rests.push(c);
      b.plan.push({ do: 'go', x: (c + len - 0.5) * TILE });
      c += len;
    };
    const mechs = mod ? undefined : MECHS[spec.theme];
    let m = 0;
    while (STRETCH - c >= 12) {
      if (n > 0 && n % (hard ? HARD_REST_EVERY : REST_EVERY) === 0 && STRETCH - c >= RW + 12) rest(RW);
      const mech = mechs?.[(k + s + m) % mechs.length];
      if (mech && n % MECH_EVERY === REST_EVERY + 1 && STRETCH - c >= MECH_W[mech] + 12) {
        m++;
        mechStep(b, c, mech);
        c += MECH_W[mech];
      }
      let done = false;
      for (const { ch } of shuffle([...fams])) {
        if (ch.id === st.last || (st.count.get(ch.id) ?? 0) >= FAMILY_CAP || st.pairs.has(`${st.last}>${ch.id}`)) continue;
        const count = ch.variants ?? 1, first = Math.floor(rnd() * count);
        const fragHere = wantFrag && ch.fiche.slots.some(x => x === 'fragment' || x === 'secret');
        for (let i = 0; i < count && !done; i++) {
          const o: Opts = fragHere ? { v: (first + i) % count, frag: true } : { v: (first + i) % count, plain: true };
          const sig = signature(ch, o);
          if (used.has(sig)) continue;
          const f = fit(ch, o);
          // Bulle d'air de la lagune : ses images sont dans le lot du monde 8, que seul le voyage charge (et la bulle n'est
          // permise que là, `BONUS_LEVELS`). Ailleurs, ses nappes trop larges pour un saut ne se traverseraient pas.
          if (!spec.worlds && BUBBLE.test(ch.fiche.mechanics.join(' '))) continue;
          if (!f.ok || !behaviourOk(f.foes) || f.width > STRETCH - c || f.frags !== (fragHere ? 1 : 0)) continue;
          used.add(sig);
          out.route.push({ x: (c0 + c) * TILE, sig: `${ROUTES[k]}:${sig}` });
          const before = b.entities.length;
          ch.build(new Section(b, c, shared), o);
          // Plateforme mobile (radeau, île) : elle garde la largeur de celle de son monde, pour laquelle le tronçon a été
          // dessiné (le radeau de la forêt fait 168 u, celui du sanctuaire 118 : avec l'autre, le trou de la berge
          // dépasse ce qu'on franchit en marchant). L'image du thème bonus est mise à cette largeur par le jeu.
          for (const e of b.entities.slice(before)) if (e.type === 'mover' && (e.kind ?? 1) <= 2) e.origin = DECOR[modOf.get(ch)!];
          c += f.width;
          if (st.last) st.pairs.add(`${st.last}>${ch.id}`);
          st.count.set(ch.id, (st.count.get(ch.id) ?? 0) + 1);
          st.last = ch.id;
          if (fragHere) wantFrag = false;
          done = true;
        }
        if (done) break;
      }
      if (!done) break;
      n++;
    }
    if (wantFrag) throw new Error(`${spec.id} : aucune épreuve à fragment sur l'étage ${ROUTES[k]}`);
    if (c < STRETCH) rest(STRETCH - c);
    // Le décor des mondes posé par les tronçons part ; celui du thème (ou du monde traversé) est tiré ici.
    for (let i = b.entities.length - 1; i >= 0; i--) if (DROP.has(b.entities[i].type)) b.entities.splice(i, 1);
    // Voyage : la porte du monde traversé, à l'entrée du tronçon ; observatoire : deux comètes qui filent dans le ciel.
    // La porte (B10-06, environ trois cases de large) cherche un sol plat sous tout son pied, au début du tronçon (0.93.2 :
    // posée à 1,6 case quel que soit le sol, elle entrait dans une marche ou passait au-dessus de l'eau).
    if (mod && DOORS[mod] != null) {
      let at = 1.6;
      while (at < 12 && !b.flatAt(at * TILE, DOOR_HALF)) at += 0.5;
      b.add('decor', at * TILE, b.surfaceY(at * TILE), { sheet: 'b10_door', frame: DOORS[mod], layer: 'back' });
    }
    if (spec.theme === 'observatory') for (const f of [0.35, 0.8]) b.add('decor', STRETCH * f * TILE, 5 * TILE, { sheet: 'b08_comet', frame: (k + s) % 4, layer: 'back' });
    b.dress(spec.seed + 1009 * k + 31 * s);
    if (mod) keepFlat(b);
    return out;
  };

  // ── Les trois étages en colonnes : entrée, tronçons de parcours et carrefours, arrivée ; dessinés au sol de la
  // ligne 10 sur 14 lignes, comme des tronçons, puis glissés l'un sous l'autre. ──
  const frames = [0, 1, 2].map(k => {
    const b = new LevelBuilder(spec.id, spec.name, W, 14);
    b.theme = spec.worlds ? DECOR[spec.worlds[k][0]] : spec.theme;
    return b;
  });
  const [top, mid] = frames;
  const winds: EntityDef[] = [];
  const routes: Record<Route, PlanStep[]> = { haut: [], milieu: [], bas: [] };
  const rests: number[][] = [[], [], []];
  const X = (c: number) => c * TILE;
  /** Hauteur (u) du dessus du sol de l'étage `k`, dans le niveau. */
  const Y = (k: number) => floorRow(k) * TILE;
  /** Courant ascendant de l'étage `k + 1` vers l'étage `k`, d'axe `col` : il monte par la trouée de l'étage `k`. */
  const wind = (k: number, col: number) => {
    winds.push({ id: '', type: 'wind', x: X(col), y: Y(k + 1), w: 96, h: Y(k + 1) - (Y(k) - 80) });
    // Une colonne de lucioles dans le courant : elle invite à y monter.
    for (let y = Y(k + 1) - 70; y > Y(k) - 40; y -= 62) winds.push({ id: '', type: 'firefly', x: X(col), y });
  };
  const rise = (k: number, from: number, col: number, to: number): PlanStep => ({ do: 'rise', x: X(from), t: X(col), y: Y(k) - 12, to: X(to) });
  const jump = (from: number, to: number): PlanStep => ({ do: 'jump', x: X(from), to: X(to) });
  const go = (c: number): PlanStep => ({ do: 'go', x: X(c) });
  const hole = (b: LevelBuilder, c0: number) => b.clear(c0, c0 + 1, 10, 13);
  /** Panneau fléché (planche commune `sign` : 2 vers le haut, 3 vers le bas) au sol de l'étage `k`, à la colonne `col` :
   *  il montre au joueur qu'un autre étage s'ouvre là (courant qui monte, trouée qui descend). */
  // Panneau d'un carrefour (flèche vers le haut devant un courant, vers le bas devant une trouée) : une fois et demie
  // celui de la forêt, pour qu'on le voie en courant.
  const sign = (k: number, col: number, up: boolean) => frames[k].add('sign', X(col), 10 * TILE, { frame: up ? 2 : 3, scale: 1.5 });

  // Entrée : le panda part de l'étage du milieu. Un courant monte à l'étage du haut, qui commence après lui ; une trouée
  // descend à l'étage du bas.
  for (const b of frames) b.ground(0, START_W - 1, 10);
  top.clear(0, 6, 10, 13);
  hole(mid, 16);
  wind(0, 5);
  sign(1, 7.3, true); sign(1, 14, false);
  routes.haut.push(rise(0, 3.4, 5, 9), go(START_W - 0.5));
  routes.milieu.push(go(13), jump(15.3, 18.8), go(START_W - 0.5));
  routes.bas.push(go(14), jump(15.4, 17), go(START_W - 0.5));

  const stretches: Stretch[] = [];
  let c = START_W;
  for (let s = 0; s < STRETCHES; s++) {
    for (let k = 0; k < 3; k++) {
      const st = stretch(k, s, c, s === 1);
      stretches.push(st);
      routes[ROUTES[k]].push(...st.b.plan.map(p => ({ ...p, x: p.x + X(c), ...(p.to != null ? { to: p.to + X(c) } : {}), ...(p.via != null ? { via: p.via + X(c) } : {}), ...(p.t != null ? { t: p.t + X(c) } : {}) })));
      rests[k].push(...st.rests.map(r => r + c));
    }
    c += STRETCH;
    if (s === STRETCHES - 1) break;
    // Carrefour : en haut, la trouée du courant qui monte du milieu (5–6) et une trouée vers le milieu (12–13) ; au
    // milieu, la trouée du courant qui monte du bas (17–18) et une trouée vers le bas (23–24).
    for (const b of frames) b.ground(c, c + CROSS_W - 1, 10);
    hole(top, c + 5); hole(top, c + 12);
    hole(mid, c + 17); hole(mid, c + 23);
    wind(0, c + 6); wind(1, c + 18);
    sign(0, c + 10, false); sign(1, c + 3.3, true); sign(1, c + 21, false); sign(2, c + 15.3, true);
    // Repos du carrefour (balise, ou ennemi de plus en Difficile), sur un sol plein de chaque étage : à l'étage du milieu,
    // avant ses trouées (17–18, 23–24) ; 0.93.2 : il tombait sur la trouée qui descend, la balise flottait dans le vide.
    rests[0].push(c + CROSS_W - REST_W - 1); rests[1].push(c + 8); rests[2].push(c + CROSS_W - REST_W - 1);
    routes.haut.push(jump(c + 4.2, c + 7.8), jump(c + 11.2, c + 14.8), go(c + CROSS_W - 0.5));
    routes.milieu.push(jump(c + 16.2, c + 19.8), jump(c + 22.2, c + 25.8), go(c + CROSS_W - 0.5));
    routes.bas.push(go(c + CROSS_W - 0.5));
    c += CROSS_W;
  }
  if (shared.frags !== 3) throw new Error(`${spec.id} : ${shared.frags} fragments posés, il en faut 3`);

  // Arrivée : l'étage du haut s'arrête et l'on saute au milieu ; un courant remonte du bas ; le portail est au milieu.
  for (const b of frames) b.ground(c, c + END_W - 1, 10);
  top.clear(c + 10, c + END_W - 1, 10, 13);
  hole(mid, c + 18);
  wind(1, c + 19);
  sign(0, c + 8, false); sign(2, c + 16.3, true);
  const exitCol = c + 30;
  routes.haut.push(go(c + 9), jump(c + 9.6, c + 13), jump(c + 17.2, c + 20.8), go(exitCol));
  routes.milieu.push(jump(c + 17.2, c + 20.8), go(exitCol));
  routes.bas.push(rise(1, c + 16.4, c + 19, c + 22.5), go(exitCol));
  for (const r of rests) r.push(c + 2);
  frames.forEach((b, k) => b.dress(spec.seed + 7 * k));
  if (spec.worlds) frames.forEach(keepFlat);

  // ── Le niveau : les trois étages l'un sous l'autre. ──
  const rows = BONUS_ROWS;
  const grid = new Uint8Array(W * rows);
  const entities: EntityDef[] = [];
  const platforms: LevelData['platforms'] = [];
  const counters: Record<string, number> = {};
  const newId = (type: string) => `${type}-${String((counters[type] = (counters[type] ?? 0) + 1)).padStart(3, '0')}`;
  const looks: Record<string, number> = {};
  const lookFor = (beh: Behaviour) => {
    const list = spec.foes?.[beh];
    if (!list?.length) return undefined;
    const i = (looks[beh] = (looks[beh] ?? -1) + 1);
    return list[i % list.length];
  };
  /** Ce qu'a construit `b` (au sol de la ligne 10, sur 14 lignes), posé à la colonne `c0` de l'étage `k`. */
  const lay = (b: LevelBuilder, k: number, c0: number) => {
    const dx = X(c0), dy = off(k) * TILE;
    for (let r = SRC0; r < 14; r++) {
      const src = b.grid.subarray(r * b.cols, (r + 1) * b.cols), at = (r + off(k)) * W + c0;
      for (let i = 0; i < b.cols; i++) if (src[i] !== EMPTY || b !== frames[k]) grid[at + i] = src[i];
    }
    for (const e of b.entities) {
      const beh = BEHAVIOUR[e.type], look = beh ? lookFor(beh) : undefined;
      const type = look ? BASE[beh!] : e.type;
      const d: EntityDef = {
        ...e, id: newId(type), type, x: e.x + dx, y: e.y + dy,
        ...(e.minX != null ? { minX: e.minX + dx } : {}), ...(e.maxX != null ? { maxX: e.maxX + dx } : {}), ...(look ? { look } : {}),
      };
      // Thèmes à rail (wagonnet des jouets, draisine du train de nuit, 0.96.1) : sous une monture qui roule, l'eau du
      // bassin descend sous son rail (`RAIL_DROP`) ; le rail franchit le bassin comme un pont, au lieu de passer sous l'eau.
      const rail = spec.theme === 'toys' || spec.theme === 'train';
      if (e.type === 'water' && (rail || spec.theme === 'market') && b.entities.some(m => m.type === 'mover' && (rail ? (m.kind ?? 1) <= 2 : m.kind === 2)
        && !!m.dx && !m.dy && Math.abs(m.y - e.y) <= TILE && Math.min(m.x, m.x + m.dx) < e.x + (e.w ?? TILE) && Math.max(m.x, m.x + m.dx) > e.x)) {
        const drop = rail ? RAIL_DROP : TURTLE_DROP;
        d.y += drop;
        if (d.h != null) d.h -= drop;
      }
      if (e.type === 'water' && k < 2) {
        // L'eau d'un étage du haut ou du milieu a un fond : la dernière ligne de l'étage, sous le bassin.
        const last = 13 + off(k), w0 = Math.round(d.x / TILE), w1 = w0 + Math.round((e.w ?? TILE) / TILE) - 1;
        for (let col = w0; col <= w1; col++) grid[last * W + col] = SOLID;
        d.h = last * TILE - d.y;
      }
      entities.push(d);
    }
    for (const p of b.platforms) platforms.push({ ...p, x: p.x + dx, y: p.y + dy });
  };
  frames.forEach((b, k) => lay(b, k, 0));
  for (const st of stretches) lay(st.b, st.k, st.c0);
  // Les trouées sans eau des étages du haut et du milieu s'ouvrent sur l'étage d'en dessous : on y tombe, sans dommage.
  for (const w of winds) entities.push({ ...w, id: newId(w.type) });

  // ── Balises : sur chaque étage, à un repos, espacées d'au moins `BONUS_GAP` cases (deux fois plus en Difficile) ;
  // aucune à moins de `EXIT_ROOM` cases du portail. ──
  const gap = BONUS_GAP * (hard ? 2 : 1);
  const kept: number[][] = [[], [], []];
  rests.forEach((list, k) => {
    let last = 2.5;
    for (const r of [...list].sort((a, b) => a - b)) {
      const col = r + 2.5;
      if (col - last < gap || exitCol - col < EXIT_ROOM) continue;
      entities.push({ id: newId('checkpoint'), type: 'checkpoint', x: X(col), y: Y(k) });
      kept[k].push(r);
      last = col;
    }
  });
  // ── Difficile (revu en 0.93.3, demandé par le joueur : deux fois plus d'ennemis, toutes les espèces) : un repos de
  // `HARD_REST_W` cases après chaque épreuve ; sur chaque étage, deux fois plus d'ennemis que le même étage en Normal, les
  // nouveaux aux repos sans balise, tant qu'il en reste ; chaque espèce du thème
  // (`spec.foes`, tous comportements) au moins une fois par étage, puis la moins présente. Voyage de Nima : les espèces
  // déjà sur l'étage (celles des mondes traversés). ──
  if (hard) {
    // Le même niveau en mode Normal : son nombre d'ennemis par étage, à doubler.
    const normal = buildBonus(spec, false);
    const foesOn = (lv: { entities: EntityDef[] }, k: number) => {
      const y = Y(k);
      return lv.entities.filter(e => e.y > y - (BAND - 3) * TILE && e.y <= y + 4 * TILE && (BEHAVIOUR[e.type] || e.look)).length;
    };
    const kinds: { beh: Behaviour; look?: BonusFoe; type: EntityType }[] = spec.foes
      ? (Object.entries(spec.foes) as [Behaviour, BonusFoe[]][]).flatMap(([beh, list]) => list.map(look => ({ beh, look, type: BASE[beh] })))
      : [];
    rests.forEach((list, k) => {
      const y = Y(k), here = (e: EntityDef) => e.y > y - (BAND - 3) * TILE && e.y <= y + 4 * TILE;
      const foes = entities.filter(e => here(e) && (BEHAVIOUR[e.type] || e.look));
      const pool = kinds.length ? kinds
        : [...new Set(foes.map(e => e.type))].map(type => ({ beh: BEHAVIOUR[type]!, look: undefined, type }));
      if (!pool.length) pool.push({ beh: 'walk', look: undefined, type: 'beetle' });
      const keyOf = (e: { look?: string; type: EntityType }) => e.look ?? e.type;
      const count = new Map<string, number>(pool.map(p => [keyOf(p), 0]));
      for (const e of foes) if (count.has(keyOf(e))) count.set(keyOf(e), count.get(keyOf(e))! + 1);
      // Comme `foes.ts` : une ronde courte, loin des points où le panda touche le sol en suivant le parcours de l'étage
      // (arrêt, appel ou réception d'un saut).
      const marks = routes[ROUTES[k]].flatMap(p => [p.x, p.to, p.via, p.t].filter((v): v is number => v != null));
      const spot = (r: number) => {
        const mid = r + RW / 2;
        for (let c = mid; c >= r + 0.6 + HARD_HALF; c -= 0.25) {
          for (const x of c === mid ? [c] : [c, 2 * mid - c]) {
            if (x + HARD_HALF > r + RW - 0.6) continue;
            if (marks.every(m => Math.abs(m - X(x)) >= (HARD_HALF + 2) * TILE)) return x;
          }
        }
        return null;
      };
      const free = list.filter(r => r > START_W && r + RW < exitCol - 8 && !kept[k].includes(r)).sort((a, b) => a - b)
        .map(r => spot(r)).filter((c): c is number => c != null);
      const want = Math.min(free.length, Math.max(2 * foesOn(normal, k) - foes.length, pool.length));
      for (let i = 0; i < want; i++) {
        const c = free[Math.floor(((i + 0.5) * free.length) / want)];
        const kind = [...pool].sort((a, b) => count.get(keyOf(a))! - count.get(keyOf(b))!)[0];
        count.set(keyOf(kind), count.get(keyOf(kind))! + 1);
        entities.push({ id: newId(kind.type), type: kind.type, x: X(c), y, minX: X(c - HARD_HALF), maxX: X(c + HARD_HALF), ...(kind.look ? { look: kind.look } : {}) });
      }
    });
  }
  entities.push({ id: newId('exit'), type: 'exit', x: X(exitCol), y: Y(1) });
  // Relais, courants et arche sont posés après le décor des tronçons : chaque décor qui en touche un est décalé au plus
  // près sur son sol (0.96.1, `decorClear.ts`).
  clearDecor({ cols: W, rows, grid, platforms, entities });

  return {
    id: spec.id, name: spec.name, cols: W, rows, grid, platforms, entities,
    spawn: { x: X(2.5), y: Y(1) }, theme: spec.theme, shades: [],
    plan: routes.milieu, routes, route: stretches.flatMap(st => st.route).sort((a, b) => a.x - b.x),
    floors: [Y(0), Y(1), Y(2)],
  };
}

/** Les dix niveaux de la carte bonus, dans l'ordre de la carte (C17). */
export const BONUS_SPECS: BonusSpec[] = [
  { id: 'bonus-01', name: 'La bibliothèque géante', theme: 'library', seed: 1101, foes: { walk: ['mouse', 'inkpot'], fly: ['book'] } },
  { id: 'bonus-02', name: 'La cuisine des géants', theme: 'kitchen', seed: 1102, foes: { walk: ['teapot'], hop: ['pea', 'popcorn'] } },
  { id: 'bonus-03', name: 'La chambre des jouets', theme: 'toys', seed: 1103, foes: { walk: ['dustsheep', 'spintop', 'robot'] } },
  { id: 'bonus-04', name: 'Le grand train de nuit', theme: 'train', seed: 1104, foes: { walk: ['suitcase', 'watch'], fly: ['owl'] } },
  { id: 'bonus-05', name: 'Les rapides en radeau', theme: 'rapids', seed: 1105, foes: { hop: ['salmon', 'pebble'], fly: ['kingfisher'] } },
  { id: 'bonus-06', name: 'Le marché flottant', theme: 'market', seed: 1106, foes: { walk: ['raccoon', 'basket'], hop: ['umbrellafrog'] } },
  { id: 'bonus-07', name: 'L’arbre-monde', theme: 'tree', seed: 1107, foes: { walk: ['caterpillar', 'acorn'], fly: ['ladybug'] } },
  { id: 'bonus-08', name: 'L’observatoire des étoiles filantes', theme: 'observatory', seed: 1108, foes: { walk: ['meteor', 'spyglass'], fly: ['planet'] } },
  { id: 'bonus-09', name: 'Le théâtre d’ombres', theme: 'theatre', seed: 1109, foes: { walk: ['shadowhog', 'shadowfox'], fly: ['shadowcrow'] } },
  {
    id: 'bonus-10', name: 'Le voyage de Nima', theme: 'voyage', seed: 1110,
    worlds: [['forest', 'dunes', 'snow', 'sanctuary'], ['caves', 'marsh', 'lagoon', 'forge'], ['forest', 'dunes', 'marsh', 'lagoon']],
  },
];
