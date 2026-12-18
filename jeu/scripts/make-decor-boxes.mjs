// Encombrement dessiné de chaque décor posé au sol et des objets qu'un décor ne doit pas toucher (carte bonus, 0.96.1).
// Dans les niveaux bonus, les relais, les colonnes de vent et l'arche de sortie sont posés après le décor : des encriers,
// des lampes, des serre-livres se retrouvaient dans l'arche, dans une colonne de vent ou mêlés à un relais.
// `level/decorClear.ts` écarte ces décors ; il lui faut la largeur et la hauteur vraies de chaque dessin, mesurées ici sur
// les images découpées. Écrit `src/game/level/decorBoxes.ts` ; `--check` (dans `npm run test:sprites`) refuse un fichier
// qui ne correspond plus aux images : relancer `node scripts/make-decor-boxes.mjs` après avoir redécoupé une de ces
// planches ou changé une échelle de `FOOT`.
import sharp from 'sharp';
import fs from 'node:fs';

const OUT = 'src/game/level/decorBoxes.ts';
/** Pixels du canevas par unité de jeu (`RS` de LevelScene). */
const RS = 2;
const manifest = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));
const scene = fs.readFileSync('src/game/scenes/LevelScene.ts', 'utf8');

/** Échelle d'affichage de chaque planche de décor : la table `FOOT` de LevelScene, lue dans le texte. */
const footScale = new Map();
{
  const start = scene.indexOf('const FOOT');
  const body = scene.slice(start, scene.indexOf('\n};', start));
  for (const m of body.matchAll(/(\w+): \[[\d.\s/]+, ([\d.]+)\]/g)) footScale.set(m[1], Number(m[2]));
  const bonusItems = body.match(/\[([^\]]*)\]\.map\(n => \[`b\$\{n\}_item`/);
  if (!bonusItems) throw new Error('FOOT : la ligne des planches `bNN_item` est introuvable');
  for (const n of bonusItems[1].match(/\d\d/g)) footScale.set(`b${n}_item`, 1);
}
/** Échelles et repères des objets à garder dégagés, tels que LevelScene les dessine : à tenir alignés avec lui. */
const need = (re, what) => { if (!re.test(scene)) throw new Error(`LevelScene ne dessine plus ${what} comme prévu : revoir make-decor-boxes.mjs`); };
need(/cpOriginX = \(frameW: number\) => \(0\.42 \* 192 \+ \(frameW - 192\) \/ 2\) \/ frameW/, 'le relais (repère)');
need(/cpOriginX\(this\.textures\.getFrame\(key, 0\)\.width\), 252 \/ 256\)\.setScale\(0\.86\)/, 'le relais (échelle 0,86)');
need(/'chest', 0\)\.setOrigin\(0\.5, 196 \/ 200\)\.setScale\(0\.5\)/, 'le coffre (échelle 0,5)');
need(/portal\.frame\)\.setOrigin\(0\.5, 1\)\.setScale\(0\.78\)/, 'le cadre du portail (échelle 0,78)');
/** Les panneaux de la carte bonus sont posés à l'échelle 1,5 (`sign` de `level/bonus.ts`). */
if (!/add\('sign', X\(col\), 10 \* TILE, \{ frame: up \? 2 : 3, scale: 1\.5 \}\)/.test(fs.readFileSync('src/game/level/bonus.ts', 'utf8')))
  throw new Error('level/bonus.ts ne pose plus ses panneaux à l\'échelle 1,5 : revoir make-decor-boxes.mjs');

const cache = new Map();
async function pixels(file) {
  if (!cache.has(file)) cache.set(file, await sharp('public/' + file).ensureAlpha().raw().toBuffer({ resolveWithObject: true }));
  return cache.get(file);
}
/** Cadre du dessin (points opaques) de l'image `frame` d'une planche : [x0, x1, y0, y1] dans sa case, ou null si vide. */
async function bbox(key, frame) {
  const sp = manifest.sprites[key] ?? manifest.images[key];
  if (!sp) throw new Error(`${key} : absent du manifeste`);
  const { data, info } = await pixels(sp.file);
  const fw = sp.frameWidth ?? info.width, fh = sp.frameHeight ?? info.height, perRow = Math.floor(info.width / fw);
  const fx = (frame % perRow) * fw, fy = Math.floor(frame / perRow) * fh;
  let x0 = fw, x1 = -1, y0 = fh, y1 = -1;
  for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) if (data[((fy + y) * info.width + fx + x) * 4 + 3] > 128) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return x1 < 0 ? null : { x0, x1, y0, y1, fw, fh };
}
const framesOf = key => manifest.sprites[key]?.frames ?? 1;
const round = v => Math.round(v * 10) / 10;
/** Encombrement en u d'un ensemble d'images posées par le repère `ox` (part de la largeur), à l'échelle `scale`. */
async function box(list, ox, scale) {
  let l = 0, r = 0, h = 0;
  for (const [key, frame] of list) {
    const b = await bbox(key, frame);
    if (!b) continue;
    const mid = (typeof ox === 'function' ? ox(b.fw) : ox) * b.fw;
    l = Math.max(l, (mid - b.x0) * scale / RS); r = Math.max(r, (b.x1 + 1 - mid) * scale / RS); h = Math.max(h, (b.y1 - b.y0 + 1) * scale / RS);
  }
  return [round(l), round(r), round(h)];
}

/** Décors animés : toutes leurs images comptent (la coupole s'ouvre, le décor du théâtre tourne). */
const ANIMATED = new Set(['b08_dome', 'b09_panel']);
const decor = {};
for (const [key, scale] of [...footScale].sort(([a], [b]) => a.localeCompare(b))) {
  if (!manifest.sprites[key]?.frameWidth) continue;
  const n = framesOf(key), all = Array.from({ length: n }, (_, i) => [key, i]);
  decor[key] = [];
  for (let i = 0; i < n; i++) decor[key].push(await box(ANIMATED.has(key) ? all : [[key, i]], 0.5, scale));
}
const NN = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];
const cpOx = fw => (0.42 * 192 + (fw - 192) / 2) / fw;
const keep = {
  checkpoint: await box(NN.flatMap(n => Array.from({ length: framesOf(`checkpoint_b${n}`) }, (_, i) => [`checkpoint_b${n}`, i])), cpOx, 0.86),
  chest: await box(Array.from({ length: framesOf('chest') }, (_, i) => ['chest', i]), 0.5, 0.5),
  sign: await box(NN.flatMap(n => [[`b${n}_sign`, 2], [`b${n}_sign`, 3]]), 0.5, footScale.get('sign') * 1.5),
  exit: await box([['bx_portal_frame', 0]], 0.5, 0.78),
};

const line = (k, v) => `  ${/^\w+$/.test(k) ? k : `'${k}'`}: ${JSON.stringify(v).replace(/,/g, ', ')},`;
const text = `// Écrit par \`node scripts/make-decor-boxes.mjs\` : ne pas modifier à la main.

/**
 * Encombrement dessiné de chaque décor posé au sol, par planche puis par image : [gauche, droite, hauteur] en u depuis
 * son repère (milieu de la case, pied), à l'échelle 1 du niveau (\`scale\` de l'entité à appliquer). Mesuré sur les images.
 */
export const DECOR_BOX: Record<string, [number, number, number][]> = {
${Object.entries(decor).map(([k, v]) => line(k, v)).join('\n')}
};

/** Objets qu'un décor de la carte bonus ne doit pas toucher : [gauche, droite, hauteur] en u depuis leur repère. */
export const KEEP_BOX: Record<'checkpoint' | 'chest' | 'sign' | 'exit', [number, number, number]> = {
${Object.entries(keep).map(([k, v]) => line(k, v)).join('\n')}
};
`;
if (process.argv.includes('--check')) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== text) {
    console.error(`✗ ${OUT} ne correspond plus aux images du décor : relancer node scripts/make-decor-boxes.mjs`);
    process.exit(1);
  }
  console.log(`Encombrement des décors : ${Object.keys(decor).length} planches, relais, coffre, panneau et portail à jour`);
} else {
  fs.writeFileSync(OUT, text);
  console.log(`${OUT} écrit : ${Object.keys(decor).length} planches`);
}
