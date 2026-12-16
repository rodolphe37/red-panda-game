/**
 * Parcours du mode Difficile (0.88.0, `game/difficulty.ts`) : le niveau est deux fois plus long. Des épreuves du même
 * monde, prises parmi celles que le niveau pose déjà (le joueur y connaît tout), dans d'autres variantes quand il en reste,
 * sont glissées sur des sols plats répartis le long du niveau (`lengthen`, `chunks/kit.ts`, mêmes règles de raccord que
 * les passages du chapitre 1, plus une : jamais entre deux appuis proches, `splitsAids`). Depuis la 0.93.3, d'abord le
 * tronçon le plus simple de chaque espèce d'ennemi du monde absente du niveau (`speciesChunk`), puis les épreuves du
 * niveau, puis les tronçons des autres espèces du monde : tous les ennemis du monde dans chaque niveau, demandé par le
 * joueur (`foes.ts` comble ce qui manquerait encore). Ni fragment, ni portail, ni objet à pouvoir n'y sont posés : ceux du niveau restent les
 * siens. Les arènes de gardien et les niveaux d'apprentissage ne changent pas (`level/index.ts`).
 */
import { lengthen, resolve, Section, signature, type Chunk, type Opts } from './chunks/kit';
import { LevelBuilder } from './builder';
import { HARD_KINDS } from './foes';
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
import { HEART_SITES } from './heart';
import { TILE, type LevelData } from './types';

/** Longueur du parcours en Difficile, en multiple de celle du mode Normal. */
export const HARD_LENGTH = 2;
/** Pas de passage dans les premières cases (l'entrée) ni dans les dernières (le portail). */
const EDGE = 14;

const isChunk = (v: unknown): v is Chunk => !!v && typeof v === 'object' && 'fiche' in v && 'build' in v && 'id' in v;
const BY_ID = new Map<string, Chunk>();
/** Tous les tronçons, ceux de même nom compris (`branchotins` de la forêt et du village). */
const ALL: Chunk[] = [];
for (const m of [forest, caves, village, clouds, marsh, dunes, snow, lagoon, forge, sanctuary]) {
  for (const v of Object.values(m)) if (isChunk(v)) { if (!BY_ID.has(v.id)) BY_ID.set(v.id, v); if (!ALL.includes(v)) ALL.push(v); }
}

/** Ce qui n'est pas une épreuve dans un tronçon. */
const SCENERY = new Set(['decor', 'animal', 'firefly', 'gold', 'hint', 'sign', 'checkpoint']);
const SPECIES = new Map<number, Map<string, Chunk>>();
/**
 * Tronçon le plus simple du monde qui présente l'espèce `type` (le moins d'autres épreuves, puis le plus court), essayé
 * dans sa première variante.
 */
function speciesChunk(world: number, type: string): Chunk | undefined {
  let by = SPECIES.get(world);
  if (!by) {
    by = new Map();
    const best = new Map<string, [number, number]>();
    for (const ch of ALL) {
      if (ch.fiche.calm || !ch.fiche.worlds.includes(world) || ch.fiche.in !== 10 || ch.fiche.out !== 10) continue;
      const b = new LevelBuilder('essai', '', ch.width({ v: 0 }), 14);
      try { ch.build(new Section(b, 0, { frags: 0 }), { v: 0 }); } catch { continue; }
      const types = new Set(b.entities.map(e => e.type).filter(t => !SCENERY.has(t)));
      for (const t of types) {
        const score: [number, number] = [types.size, ch.width({ v: 0 })];
        const old = best.get(t);
        if (!old || score[0] < old[0] || (score[0] === old[0] && score[1] < old[1])) { best.set(t, score); by.set(t, ch); }
      }
    }
    SPECIES.set(world, by);
  }
  return by.get(type);
}

/** Réglages lus dans une signature (`signature`, `chunks/kit.ts`) ; `null` pour une clairière de gardien. */
function optsOf(parts: string[]): Opts | null {
  const o: Opts = {};
  for (const p of parts) {
    if (/^v\d+$/.test(p)) continue;
    if (/^n\d+$/.test(p)) o.n = Number(p.slice(1));
    else if (p === 'dur') o.hard = true;
    else if (/^mg\d+$/.test(p) || /^warden/.test(p)) return null;
    else o.foe = p as Opts['foe'];
  }
  return o;
}

/** Niveau doublé, et où est passée chaque colonne du niveau d'origine (la pièce secrète s'ouvre à une colonne écrite
 *  d'avance, `secretRoom.ts`). */
export type Doubled = { lv: LevelData; col: (c: number) => number };

/** Objets qui blessent ou qui bougent (tout sauf le décor, les lucioles, les panneaux et les repères). */
const CALM = new Set(['decor', 'animal', 'firefly', 'gold', 'hint', 'sign', 'flower', 'checkpoint', 'exit', 'chest', 'power', 'fragment', 'water', 'wind']);
/** Un ennemi ou un piège à moins de FOE_GAP cases de la coupure `x`, avec sa ronde. */
const FOE_GAP = 5;
function nearFoe(lv: LevelData, x: number): boolean {
  return lv.entities.some(e => !CALM.has(e.type)
    && Math.min(e.x, e.minX ?? e.x) - FOE_GAP * TILE < x && Math.max(e.x, e.maxX ?? e.x) + FOE_GAP * TILE > x);
}

/** Zone d'un ennemi ou d'un piège : sa ronde, ou sa place. */
const zoneOf = (e: LevelData['entities'][number]): [number, number] => [Math.min(e.x, e.minX ?? e.x), Math.max(e.x, e.maxX ?? e.x)];
/**
 * Le passage posé de `x0` à `x1` serre-t-il deux ennemis l'un contre l'autre à un de ses raccords (W07-14 : une hermine du
 * niveau et une du passage, à deux cases : on ne pouvait reculer devant l'une sans tomber sur l'autre) ?
 */
function crowded(lv: LevelData, x0: number, x1: number): boolean {
  const z = lv.entities.filter(e => !CALM.has(e.type)).map(e => ({ z: zoneOf(e), inside: e.x >= x0 && e.x < x1 }));
  for (const a of z) for (const b of z) {
    if (a.inside || !b.inside) continue;
    if (Math.max(b.z[0] - a.z[1], a.z[0] - b.z[1]) < FOE_GAP * TILE) return true;
  }
  return false;
}

export function doubleRoute(lv: LevelData, world: number): Doubled {
  const cuts: [number, number][] = [];
  const heart = HEART_SITES[lv.id];
  const col = (c: number) => cuts.reduce((x, [at, w]) => (x >= at ? x + w : x), c);
  const used = new Set((lv.route ?? []).map(r => r.sig));
  // Les épreuves du niveau, une fois chacune, dans leur ordre d'apparition.
  const pool: [Chunk, Opts][] = [];
  const seen = new Set<string>();
  for (const r of lv.route ?? []) {
    const [id, ...rest] = r.sig.split('/');
    const ch = BY_ID.get(id);
    if (!ch || ch.fiche.calm || !ch.fiche.worlds.includes(world) || ch.fiche.in !== 10 || ch.fiche.out !== 10) continue;
    const o = optsOf(rest);
    if (!o || seen.has(signature(ch, o))) continue;
    seen.add(signature(ch, o));
    pool.push([ch, o]);
  }
  // Les espèces du monde (deux ennemis par tronçon quand il le permet) : celles absentes du niveau d'abord, puis les autres ;
  // en alternance avec les épreuves du niveau.
  const present = new Set<string>(lv.entities.map(e => e.type));
  const kinds = (HARD_KINDS[world] ?? []).map(([t]) => t);
  const species: [Chunk, Opts][] = [];
  for (const t of [...kinds.filter(t => !present.has(t)), ...kinds.filter(t => present.has(t))]) {
    const ch = speciesChunk(world, t);
    if (ch && !species.some(([c]) => c === ch)) species.push([ch, { n: 2 }]);
  }
  // Trois tronçons d'espèces pour une épreuve du niveau : en Difficile, à peu près deux fois plus d'ennemis par colonne
  // qu'en Normal (demandé par le joueur le 16 déc. : on ne sentait pas la différence).
  const own = pool.splice(0);
  for (let i = 0, j = 0; i < own.length || j < species.length; i++) {
    for (let k = 0; k < 3 && species.length; k++) pool.push(species[j++ % species.length]);
    if (own[i]) pool.push(own[i]);
    if (i >= own.length && j >= species.length) break;
  }
  if (!pool.length) return { lv, col };

  const want = lv.cols * (HARD_LENGTH - 1);
  const hadSegments = lv.segments != null;
  let out = lv, added = 0, k = 0, misses = 0;
  // Les passages se répartissent sur la longueur d'origine ; chacun cherche un sol plat autour de sa place.
  while (added < want && misses < pool.length * 3) {
    const [ch, o] = pool[k % pool.length];
    k++;
    const [part] = resolve(lv.id, [[ch, { ...o, plain: true }]], used);
    const w = part[0].width(part[1]);
    const share = Math.min(0.95, (added + w / 2) / want);
    // Colonne visée dans le niveau tel qu'il est, passages déjà posés compris.
    const span = out.cols - 2 * EDGE;
    const aim = Math.round(EDGE + span * share);
    let placed = false;
    for (let d = 0; d < span / 2 && !placed; d++) {
      for (const at of d ? [aim + d, aim - d] : [aim]) {
        if (at < EDGE || at > out.cols - EDGE) continue;
        // Ni juste avant un passage existant : son départ, 1,5 case avant lui, tomberait dans le nouveau.
        if ((out.segments ?? []).some(sg => at * TILE <= sg.x0 && sg.x0 - at * TILE < 3 * TILE)) continue;
        // Ni au ras d'un ennemi : on arrive sur le passage en sortant de sa ronde (le départ du robot, 1,5 case avant le
        // passage, tomberait dedans), et le saut qui le passe retomberait au bord du nouveau tronçon.
        if (nearFoe(out, at * TILE)) continue;
        // Ni sur la place de l'escalier du cœur caché (`heart.ts`) : son sol doit rester tel quel.
        if (heart && at > col(heart.col - 3) && at <= col(heart.col + 12)) continue;
        try {
          const next = lengthen(out, [[at, [part]]], 9001 + k * 13, true);
          if (crowded(next, at * TILE, (at + w) * TILE)) continue;
          out = next;
          cuts.push([at, w]);
          placed = true;
          break;
        } catch { /* pas de raccord ici : la colonne suivante */ }
      }
    }
    if (placed) { added += w; misses = 0; } else { used.delete(signature(part[0], part[1])); misses++; }
  }
  // Un niveau fait d'un bloc se joue en entier par le robot : ses passages n'en font pas un niveau par morceaux.
  return { lv: hadSegments ? out : { ...out, segments: undefined }, col };
}
