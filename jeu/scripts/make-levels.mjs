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

/**
 * Jeux de tronçons, un par monde : le module qui les exporte, le décor des niveaux, la salle secrète (toujours posée, elle
 * porte un fragment), les tronçons qui portent toujours le leur, ceux qui en portent un quand `frag` est demandé, et les
 * réglages possibles de chaque tronçon avec ce qu'ils ajoutent à sa difficulté.
 */
const CAVES = {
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
  pointes: [{ o: {}, d: 0 }],
  // Gardien de passage (0.58.0) : la grande luciole d'ombre, imposée en W02-17 (la chauve-souris est dans les niveaux faits main).
  gardien: [{ o: { warden: 'mg06' }, d: 0 }],
};
const SETS = {
  caves: {
    module: 'caves', list: 'CAVE_CHUNKS', theme: 'caves', secret: 'salleSecrete', always: ['salleSecrete', 'taupeLumi'],
    withFragment: ['limaces', 'falaise', 'pilons', 'pontPrisme', 'relais', 'lumis', 'courant', 'stalactites', 'dalles'],
    variants: CAVES,
  },
  forest: {
    module: 'forest', list: 'FOREST_CHUNKS', theme: 'forest', secret: 'terrier', always: ['terrier'],
    withFragment: ['lumis', 'courant', 'rondins', 'trouees', 'planches'],
    variants: {
      herissons: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      corbeaux: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      corbeauVide: [{ o: {}, d: 0 }],
      garde: [{ o: {}, d: 0 }],
      branchotins: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      lumis: [{ o: {}, d: 0 }],
      courant: [{ o: {}, d: 0 }],
      rondins: [{ o: {}, d: 0 }],
      trouees: [{ o: {}, d: 0 }],
      planches: [{ o: {}, d: 0 }],
      radeau: [{ o: {}, d: 0 }],
      terrier: [{ o: {}, d: 0 }],
      roncebulles: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      escargots: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      buttes: [{ o: {}, d: 0 }],
      fleur: [{ o: {}, d: 0 }],
      // Gardien de passage (0.58.0) : la phalène des fougères, imposée en W01-17.
      gardien: [{ o: { warden: 'mg03' }, d: 0 }],
    },
  },
  village: {
    module: 'village', list: 'VILLAGE_CHUNKS', theme: 'village', secret: 'grenier', always: ['grenier'],
    withFragment: ['lumis', 'trouees', 'planches', 'pontsCordes'],
    variants: {
      ecureuils: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      araignees: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      ecureuilEtroit: [{ o: {}, d: 0 }],
      araigneeTrouee: [{ o: {}, d: 0 }],
      garde: [{ o: {}, d: 0 }],
      branchotins: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      pontsCordes: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      trouees: [{ o: {}, d: 0 }],
      planches: [{ o: {}, d: 0 }],
      lumis: [{ o: {}, d: 0 }],
      nacelle: [{ o: {}, d: 0 }],
      grenier: [{ o: {}, d: 0 }],
      scarabees: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      poupons: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      oiseaux: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      ballotins: [{ o: {}, d: 0 }, { o: { n: 2 }, d: 1 }],
      // Gardien de passage (0.58.0) : l'araignée tisseuse, imposée en W03-17.
      gardien: [{ o: { warden: 'mg09' }, d: 0 }],
    },
  },
};

/**
 * Déroulé du chapitre (guide § 8.4). `rank` : rang du niveau dans les 500 ; `trials` : nombre d'épreuves ; `cap` :
 * difficulté la plus haute permise ; `must` : tronçons imposés (la nouveauté du chapitre, l'élément connu de la place) ;
 * `pool` : les autres tronçons possibles ; `essai` : tirage retenu.
 */
const CHAPITRES = [
  {
    file: 'w01', world: 1, chapter: 2, mood: 'dusk', set: 'forest',
    levels: [
      { id: 'w01-12', rank: 12, name: 'Les châtaigniers du soir', trials: 12, cap: 3, essai: 0,
        must: ['herissons', 'corbeaux'], pool: ['rondins', 'trouees', 'lumis', 'planches', 'branchotins', 'radeau', 'roncebulles', 'buttes'] },
      { id: 'w01-13', rank: 13, name: 'La mare aux corbeaux', trials: 14, cap: 3, essai: 0,
        must: ['corbeaux', 'radeau', 'herissons'], pool: ['rondins', 'lumis', 'trouees', 'corbeauVide', 'planches', 'branchotins', 'escargots', 'fleur'] },
      { id: 'w01-14', rank: 14, name: 'Les buttes hérissées', trials: 14, cap: 4, essai: 0,
        must: ['herissons', 'herissons', 'corbeauVide'], pool: ['trouees', 'courant', 'planches', 'lumis', 'branchotins', 'rondins', 'roncebulles', 'fleur'] },
      { id: 'w01-16', rank: 16, name: 'Le vent des souches', trials: 14, cap: 4, essai: 0,
        must: ['courant', 'corbeaux', 'herissons'], pool: ['trouees', 'lumis', 'rondins', 'radeau', 'corbeauVide', 'branchotins', 'planches', 'escargots', 'buttes'] },
      { id: 'w01-17', rank: 17, name: 'Le gué des lucioles', trials: 16, cap: 5, essai: 0,
        must: ['lumis', 'garde', 'corbeauVide', 'gardien'], pool: ['rondins', 'radeau', 'herissons', 'courant', 'trouees', 'branchotins', 'corbeaux', 'fleur', 'roncebulles'] },
      { id: 'w01-18', rank: 18, name: 'Le bois des sentinelles', trials: 16, cap: 5, essai: 0,
        must: ['garde', 'herissons', 'corbeaux', 'branchotins'], pool: ['courant', 'lumis', 'trouees', 'rondins', 'corbeauVide', 'planches', 'escargots', 'fleur'] },
      { id: 'w01-19', rank: 19, name: 'La dernière clairière', trials: 16, cap: 5, essai: 0, draft: true,
        must: ['garde', 'corbeauVide', 'herissons', 'courant', 'lumis', 'corbeaux'], pool: ['branchotins', 'trouees', 'rondins', 'radeau', 'roncebulles', 'fleur'] },
    ],
  },
  {
    file: 'w02', world: 2, chapter: 2, mood: 'dusk', set: 'caves',
    levels: [
      { id: 'w02-12', rank: 62, name: 'Les galeries creusées', trials: 12, cap: 3, essai: 0,
        must: ['limaces', 'taupes'], pool: ['falaise', 'stalactites', 'toupies', 'dalles', 'lac', 'pontPrisme', 'eclats', 'pointes'] },
      { id: 'w02-13', rank: 63, name: 'Le lac au crépuscule', trials: 14, cap: 3, essai: 0,
        must: ['lac', 'limaces', 'taupes'], pool: ['dalles', 'lumis', 'pontPrisme', 'ombres', 'falaise', 'crabes', 'toupies', 'pointes'] },
      { id: 'w02-14', rank: 64, name: 'Les corniches de gelée', trials: 14, cap: 4, essai: 0,
        must: ['falaise', 'falaise', 'taupes'], pool: ['limaces', 'courant', 'toupies', 'pilons', 'stalactites', 'ombres', 'lumis', 'eclats', 'pointes'] },
      { id: 'w02-16', rank: 66, name: 'La veine endormie', trials: 14, cap: 4, essai: 0,
        must: ['relais', 'limaces', 'taupes', 'pontPrisme'], pool: ['crabes', 'falaise', 'pilons', 'lumis', 'ombres', 'stalactites', 'toupies', 'pointes'] },
      { id: 'w02-17', rank: 67, name: 'Les pilons du soir', trials: 16, cap: 5, essai: 0,
        must: ['pilons', 'pilons', 'falaise', 'taupes', 'gardien'], pool: ['dalles', 'ombres', 'stalactites', 'limaces', 'eclats', 'crabes', 'pontPrisme', 'pointes'] },
      { id: 'w02-18', rank: 68, name: 'La faille aux taupes', trials: 16, cap: 5, essai: 0,
        must: ['courant', 'taupes', 'taupes', 'limaces'], pool: ['lac', 'eclats', 'lumis', 'falaise', 'toupies', 'pilons', 'relais', 'crabes', 'stalactites', 'pointes'] },
      { id: 'w02-19', rank: 69, name: 'Le dernier écho', trials: 16, cap: 5, essai: 0, draft: true,
        must: ['pilons', 'falaise', 'taupes', 'relais', 'ombres', 'crabes', 'eclats'], pool: ['toupies', 'pontPrisme', 'courant', 'stalactites', 'limaces', 'pointes'] },
    ],
  },
  {
    file: 'w03', world: 3, chapter: 2, mood: 'dusk', set: 'village',
    levels: [
      { id: 'w03-12', rank: 112, name: 'Les ressorts du soir', trials: 12, cap: 3, essai: 0,
        must: ['ecureuils', 'araignees'], pool: ['trouees', 'pontsCordes', 'planches', 'nacelle', 'lumis', 'branchotins', 'scarabees', 'oiseaux'] },
      { id: 'w03-13', rank: 113, name: 'Les nacelles du couchant', trials: 14, cap: 3, essai: 0,
        must: ['nacelle', 'araignees', 'ecureuils'], pool: ['pontsCordes', 'trouees', 'lumis', 'araigneeTrouee', 'planches', 'branchotins', 'poupons', 'ballotins'] },
      { id: 'w03-14', rank: 114, name: 'Les ponts aux araignées', trials: 14, cap: 4, essai: 0,
        must: ['pontsCordes', 'araigneeTrouee', 'araignees'], pool: ['ecureuils', 'trouees', 'nacelle', 'planches', 'lumis', 'branchotins', 'scarabees', 'ballotins'] },
      { id: 'w03-16', rank: 116, name: 'Les greniers à ressorts', trials: 14, cap: 4, essai: 0,
        must: ['ecureuilEtroit', 'ecureuils', 'lumis'], pool: ['pontsCordes', 'araignees', 'trouees', 'nacelle', 'araigneeTrouee', 'planches', 'oiseaux', 'poupons'] },
      { id: 'w03-17', rank: 117, name: 'Les poutres de l\'horloger', trials: 16, cap: 5, essai: 0,
        must: ['garde', 'araigneeTrouee', 'pontsCordes', 'gardien'], pool: ['ecureuilEtroit', 'nacelle', 'lumis', 'trouees', 'ecureuils', 'branchotins', 'ballotins', 'scarabees'] },
      { id: 'w03-18', rank: 118, name: 'Le guet des toits', trials: 16, cap: 5, essai: 0,
        must: ['garde', 'ecureuilEtroit', 'araignees', 'branchotins'], pool: ['pontsCordes', 'lumis', 'trouees', 'nacelle', 'araigneeTrouee', 'planches', 'poupons', 'oiseaux'] },
    ],
  },
];


function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tire un niveau. Rend la liste de ses tronçons (`[id, réglages]`), ou `null` si ce tirage ne tient pas les règles. */
function draw(level, chunks, set) {
  const VARIANTS = set.variants;
  const rnd = mulberry32(level.rank * 7919 + level.essai * 104729);
  const pick = list => list[Math.floor(rnd() * list.length)];
  const diff = (id, v) => Math.min(5, chunks[id].fiche.difficulty + v.d);

  // 1. Les épreuves : les tronçons imposés, un secret, puis le reste tiré dans le lot (deux fois le même au plus).
  // Depuis la 0.58.0 (niveaux deux fois plus longs), chaque tronçon du lot peut être tiré deux fois.
  const ids = [...level.must, set.secret];
  const pool = [...level.pool, ...level.pool];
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
  // 3. Fragments : trois, dont celui du secret (et de ceux qui portent toujours le leur) ; les autres sont tirés.
  let frags = trials.filter(t => set.always.includes(t.id)).length;
  const able = trials.filter(t => set.withFragment.includes(t.id));
  while (frags < 3 && able.length) {
    able.splice(Math.floor(rnd() * able.length), 1)[0].o.frag = true;
    frags++;
  }
  if (frags !== 3) return null;
  // 4. Ordre (guide § 8.3) : du plus doux au plus dur, avec un peu de hasard ; la séquence la plus dure en dernier.
  // La salle secrète est un répit : elle se place n'importe où avant la dernière épreuve.
  trials.forEach(t => { t.key = t.id === set.secret ? 2 + rnd() * 4 : t.d + rnd() * 1.5; });
  trials.sort((a, b) => a.key - b.key);
  const last = trials.length - 1;
  if (trials[last].id === set.secret) [trials[last], trials[last - 1]] = [trials[last - 1], trials[last]];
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
  if (cols < 260 || cols > 420) return null;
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
  const { assemble } = await vite.ssrLoadModule('/src/game/level/chunks/kit.ts');
  for (const chap of CHAPITRES) {
    const set = SETS[chap.set];
    const mod = await vite.ssrLoadModule(`/src/game/level/chunks/${set.module}.ts`);
    const chunks = Object.fromEntries(mod[set.list].map(c => [c.id, c]));
    const used = new Set();
    const blocks = [];
    for (const level of chap.levels) {
      // Un tirage qui ne tient pas les règles passe à l'essai suivant, jusqu'à 30 (guide § 10.11).
      let res = null;
      const first = level.essai;
      for (; level.essai < first + 30 && !res; level.essai++) res = draw(level, chunks, set);
      if (!res) throw new Error(`${level.id} : aucun tirage valable en 30 essais`);
      const essai = level.essai - 1;
      const seed = 20000 + (level.rank % 50) + 200 * chap.world;
      // Le niveau doit se construire (trois fragments, largeur) avant d'être écrit.
      assemble(level.id, level.name, seed, res.parts.map(([id, o]) => [chunks[id], o]), chap.mood, set.theme);
      const body = res.parts.map(([id, o]) => `  [${id}${lit(o) ? `, ${lit(o)}` : ''}],`).join('\n');
      const text = `/** ${level.id.toUpperCase()} « ${level.name} » : rang ${level.rank}, essai ${essai}, ${res.cols} colonnes, difficulté ${res.difficulty}. */\n`
        + `export const ${fn(level.id)} = () => assemble('${level.id}', '${level.name.replaceAll('\'', '\\\'')}', ${seed}, [\n${body}\n], '${chap.mood}'${set.theme === 'caves' ? '' : `, '${set.theme}'`});\n`;
      console.log(`${level.draft ? '✎' : '✓'} ${level.id} ${level.name} : essai ${essai}, ${res.cols} colonnes, difficulté ${res.difficulty}`);
      console.log(`    ${res.parts.map(([id, o]) => id + (lit(o) ? ` ${lit(o)}` : '')).join(' → ')}`);
      if (level.draft) { if (brouillon === level.id) console.log(`\n${text}`); continue; }
      res.parts.forEach(([id]) => used.add(id));
      blocks.push(text);
    }
    const head = `// Généré par \`npm run niveaux\` (scripts/make-levels.mjs) — ne pas modifier à la main.\n`
      + `// Monde ${chap.world}, chapitre ${chap.chapter} : les niveaux des places 2 à 4 et 6 à 8, assemblés à partir des tronçons faits main\n`
      + `// (guide § 8.4 et § 10.11). Le tirage est figé ici : la liste des tronçons de chaque niveau et leurs réglages.\n`
      + `import { ${[...used].sort().join(', ')} } from '../chunks/${set.module}';\n`
      + `import { assemble } from '../chunks/kit';\n\n`;
    mkdirSync('src/game/level/generated', { recursive: true });
    writeFileSync(`src/game/level/generated/${chap.file}.ts`, head + blocks.join('\n'));
    console.log(`\nÉcrit : src/game/level/generated/${chap.file}.ts`);
  }
} finally {
  await vite.close();
}
