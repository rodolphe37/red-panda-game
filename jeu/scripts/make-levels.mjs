// Générateur de niveaux (guide § 10.11), lancé par `npm run niveaux`. Il assemble les niveaux des places 2 à 4 et
// 6 à 8 d'un chapitre à partir des tronçons faits main (src/game/level/chunks), et écrit
// src/game/level/generated/wXX.ts : pour chaque niveau, la liste figée de ses tronçons et de leurs réglages.
//
// Tirage : graine `mulberry32(n × 7919 + essai × 104729)`, n = rang du niveau dans les 500. Même graine, même niveau.
// L'essai d'un niveau se change dans la table CHAPITRES quand le robot clavier (tools/robot/robot.js, dans l'aperçu)
// ne finit pas le niveau ou le trouve trop long : le robot ne tourne pas encore sans navigateur.
//
// `npm run niveaux -- --brouillon w02-19` écrit à l'écran le tirage d'un niveau à retoucher (place 9) : il se copie
// dans un fichier à lui, puis se modifie à la main.
import { writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'vite';

/** Réglages possibles d'un tronçon, et ce qu'ils ajoutent à sa difficulté. */
const VARIANTS = {
  limaces: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
  falaise: [{ o: {}, d: 0 }],
  taupes: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
  taupeLumi: [{ o: {}, d: 0 }],
  pilons: [{ o: {}, d: 0 }, { o: { foe: 'slug' }, d: 1 }, { o: { n: 3 }, d: 1 }, { o: { n: 3, foe: 'top', hard: true }, d: 2 }],
  pontPrisme: [{ o: {}, d: 0 }, { o: { hard: true }, d: 1 }],
  relais: [{ o: {}, d: 0 }],
  lumis: [{ o: {}, d: 0 }],
  lac: [{ o: {}, d: 0 }],
  courant: [{ o: {}, d: 0 }],
  stalactites: [{ o: {}, d: 0 }, { o: { n: 3 }, d: 1 }, { o: { foe: 'crab' }, d: 1 }, { o: { n: 3, foe: 'crab' }, d: 2 }],
  salleSecrete: [{ o: {}, d: 0 }],
  toupies: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
  ombres: [{ o: {}, d: 0 }],
  crabes: [{ o: {}, d: 0 }],
  eclats: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
  dalles: [{ o: {}, d: 0 }],
};

/**
 * Déroulé du chapitre (guide § 8.4). `rank` : rang du niveau dans les 500 ; `trials` : nombre d'épreuves ; `cap` :
 * difficulté la plus haute permise ; `must` : tronçons imposés (la nouveauté du chapitre, l'élément connu de la place) ;
 * `pool` : les autres tronçons possibles ; `essai` : tirage retenu.
 */
const CHAPITRES = [
  {
    file: 'w02', world: 2, chapter: 2, mood: 'dusk',
    levels: [
      { id: 'w02-12', rank: 62, name: 'Les galeries creusées', trials: 6, cap: 3, essai: 0,
        must: ['limaces', 'taupes'], pool: ['falaise', 'stalactites', 'toupies', 'dalles', 'lac', 'pontPrisme', 'eclats'] },
      { id: 'w02-13', rank: 63, name: 'Le lac au crépuscule', trials: 7, cap: 3, essai: 0,
        must: ['lac', 'limaces', 'taupes'], pool: ['dalles', 'lumis', 'pontPrisme', 'ombres', 'falaise', 'crabes', 'toupies'] },
      { id: 'w02-14', rank: 64, name: 'Les corniches de gelée', trials: 7, cap: 4, essai: 0,
        must: ['falaise', 'falaise', 'taupes'], pool: ['limaces', 'courant', 'toupies', 'pilons', 'stalactites', 'ombres', 'lumis', 'eclats'] },
      { id: 'w02-16', rank: 66, name: 'La veine endormie', trials: 7, cap: 4, essai: 0,
        must: ['relais', 'limaces', 'taupes', 'pontPrisme'], pool: ['crabes', 'falaise', 'pilons', 'lumis', 'ombres', 'stalactites', 'toupies'] },
      { id: 'w02-17', rank: 67, name: 'Les pilons du soir', trials: 8, cap: 5, essai: 0,
        must: ['pilons', 'pilons', 'falaise', 'taupes'], pool: ['dalles', 'ombres', 'stalactites', 'limaces', 'eclats', 'crabes', 'pontPrisme'] },
      { id: 'w02-18', rank: 68, name: 'La faille aux taupes', trials: 8, cap: 5, essai: 0,
        must: ['courant', 'taupes', 'taupes', 'limaces'], pool: ['lac', 'eclats', 'lumis', 'falaise', 'toupies', 'pilons', 'relais', 'crabes', 'stalactites'] },
      { id: 'w02-19', rank: 69, name: 'Le dernier écho', trials: 8, cap: 5, essai: 0, draft: true,
        must: ['pilons', 'falaise', 'taupes', 'relais', 'ombres', 'crabes', 'eclats'], pool: ['toupies', 'pontPrisme', 'courant', 'stalactites', 'limaces'] },
    ],
  },
];

/** Tronçons qui portent un fragment quand `frag` est demandé ; `taupeLumi` et `salleSecrete` en portent toujours un. */
const WITH_FRAGMENT = ['limaces', 'falaise', 'pilons', 'pontPrisme', 'relais', 'lumis', 'courant', 'stalactites', 'dalles'];

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tire un niveau. Rend la liste de ses tronçons (`[id, réglages]`), ou `null` si ce tirage ne tient pas les règles. */
function draw(level, chunks) {
  const rnd = mulberry32(level.rank * 7919 + level.essai * 104729);
  const pick = list => list[Math.floor(rnd() * list.length)];
  const diff = (id, v) => Math.min(5, chunks[id].fiche.difficulty + v.d);

  // 1. Les épreuves : les tronçons imposés, un secret, puis le reste tiré dans le lot (deux fois le même au plus).
  const ids = [...level.must, 'salleSecrete'];
  const pool = [...level.pool];
  while (ids.length < level.trials && pool.length) {
    const id = pool.splice(Math.floor(rnd() * pool.length), 1)[0];
    ids.push(id);
  }
  // 2. Réglages : le plus dur permis par le plafond du niveau, une fois sur deux ; sinon un tirage parmi les permis.
  // Un tronçon pris deux fois l'est sous deux réglages différents, quand il en a plusieurs.
  const taken = new Set();
  const trials = ids.map(id => {
    const permitted = VARIANTS[id].filter(v => diff(id, v) <= level.cap);
    const fresh = permitted.filter(v => !taken.has(id + JSON.stringify(v.o)));
    const allowed = fresh.length ? fresh : permitted;
    const top = Math.max(...allowed.map(v => diff(id, v)));
    const v = rnd() < 0.5 ? pick(allowed.filter(x => diff(id, x) === top)) : pick(allowed);
    taken.add(id + JSON.stringify(v.o));
    return { id, o: { ...v.o }, d: diff(id, v) };
  });
  // 3. Fragments : trois, dont celui du secret. `taupeLumi` porte toujours le sien ; les autres sont tirés.
  let frags = trials.filter(t => t.id === 'salleSecrete' || t.id === 'taupeLumi').length;
  const able = trials.filter(t => WITH_FRAGMENT.includes(t.id));
  while (frags < 3 && able.length) {
    able.splice(Math.floor(rnd() * able.length), 1)[0].o.frag = true;
    frags++;
  }
  if (frags !== 3) return null;
  // 4. Ordre (guide § 8.3) : du plus doux au plus dur, avec un peu de hasard ; la séquence la plus dure en dernier.
  // La salle secrète est un répit : elle se place n'importe où avant la dernière épreuve.
  trials.forEach(t => { t.key = t.id === 'salleSecrete' ? 2 + rnd() * 4 : t.d + rnd() * 1.5; });
  trials.sort((a, b) => a.key - b.key);
  const last = trials.length - 1;
  if (trials[last].id === 'salleSecrete') [trials[last], trials[last - 1]] = [trials[last - 1], trials[last]];
  for (let i = 1; i < trials.length; i++) {
    if (trials[i].id !== trials[i - 1].id) continue;
    const j = trials.findIndex((t, k) => k > i && t.id !== trials[i].id);
    if (j < 0) return null;
    [trials[i], trials[j]] = [trials[j], trials[i]];
  }
  // 5. Entrée, puis une balise entre deux épreuves, puis le portail.
  const parts = [['entree', {}]];
  trials.forEach((t, i) => { if (i) parts.push(['balise', {}]); parts.push([t.id, t.o]); });
  parts.push(['sortie', {}]);
  const cols = parts.reduce((n, [id, o]) => n + chunks[id].width(o), 0);
  if (cols < 130 || cols > 204) return null;
  return { parts, cols, difficulty: trials.reduce((n, t) => n + t.d, 0) };
}

const lit = o => {
  const keys = Object.keys(o);
  return keys.length ? `{ ${keys.map(k => `${k}: ${JSON.stringify(o[k]).replaceAll('"', '\'')}`).join(', ')} }` : '';
};
const fn = id => `build${id.replace('-', '').toUpperCase()}`;

const brouillon = process.argv.includes('--brouillon') ? process.argv[process.argv.indexOf('--brouillon') + 1] : null;
// Cache à part et aucune préparation de dépendances : le script ne dérange pas un serveur de développement en marche.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error',
  cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { CAVE_CHUNKS } = await vite.ssrLoadModule('/src/game/level/chunks/caves.ts');
  const { assemble } = await vite.ssrLoadModule('/src/game/level/chunks/kit.ts');
  const chunks = Object.fromEntries(CAVE_CHUNKS.map(c => [c.id, c]));
  for (const chap of CHAPITRES) {
    const used = new Set();
    const blocks = [];
    for (const level of chap.levels) {
      // Un tirage qui ne tient pas les règles passe à l'essai suivant, jusqu'à 30 (guide § 10.11).
      let res = null;
      const first = level.essai;
      for (; level.essai < first + 30 && !res; level.essai++) res = draw(level, chunks);
      if (!res) throw new Error(`${level.id} : aucun tirage valable en 30 essais`);
      const essai = level.essai - 1;
      const seed = 20000 + (level.rank % 50) + 200 * chap.world;
      // Le niveau doit se construire (trois fragments, largeur) avant d'être écrit.
      assemble(level.id, level.name, seed, res.parts.map(([id, o]) => [chunks[id], o]), chap.mood);
      const body = res.parts.map(([id, o]) => `  [${id}${lit(o) ? `, ${lit(o)}` : ''}],`).join('\n');
      const text = `/** ${level.id.toUpperCase()} « ${level.name} » : rang ${level.rank}, essai ${essai}, ${res.cols} colonnes, difficulté ${res.difficulty}. */\n`
        + `export const ${fn(level.id)} = () => assemble('${level.id}', '${level.name.replaceAll('\'', '\\\'')}', ${seed}, [\n${body}\n], '${chap.mood}');\n`;
      console.log(`${level.draft ? '✎' : '✓'} ${level.id} ${level.name} : essai ${essai}, ${res.cols} colonnes, difficulté ${res.difficulty}`);
      console.log(`    ${res.parts.map(([id, o]) => id + (lit(o) ? ` ${lit(o)}` : '')).join(' → ')}`);
      if (level.draft) { if (brouillon === level.id) console.log(`\n${text}`); continue; }
      res.parts.forEach(([id]) => used.add(id));
      blocks.push(text);
    }
    const head = `// Généré par \`npm run niveaux\` (scripts/make-levels.mjs) — ne pas modifier à la main.\n`
      + `// Monde ${chap.world}, chapitre ${chap.chapter} : les niveaux des places 2 à 4 et 6 à 8, assemblés à partir des tronçons faits main\n`
      + `// (guide § 8.4 et § 10.11). Le tirage est figé ici : la liste des tronçons de chaque niveau et leurs réglages.\n`
      + `import { ${[...used].sort().join(', ')} } from '../chunks/caves';\n`
      + `import { assemble } from '../chunks/kit';\n\n`;
    mkdirSync('src/game/level/generated', { recursive: true });
    writeFileSync(`src/game/level/generated/${chap.file}.ts`, head + blocks.join('\n'));
    console.log(`\nÉcrit : src/game/level/generated/${chap.file}.ts`);
  }
} finally {
  await vite.close();
}
