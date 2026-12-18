// Cadre du dessin de chaque image du carnet des rencontres (`src/game/bestiary.ts`) et de l'inventaire des pouvoirs
// (`src/game/powers.ts`) : la case d'une planche est bien plus grande que le dessin (un ennemi de la carte bonus fait
// 117 × 128 dans une case de 260 × 150). Les deux listes montrent le dessin seul, à ses proportions (0.95.1 : montrée
// en entier dans un carré, toute image plus large que haute était écrasée). Écrit `src/game/bestiaryBoxes.ts` ;
// `--check` (dans `npm run test:sprites`) refuse un fichier qui ne correspond plus aux images : relancer
// `node scripts/make-bestiary-boxes.mjs` après avoir redécoupé une de ces planches ou changé une entrée.
import sharp from 'sharp';
import fs from 'node:fs';

const OUT = 'src/game/bestiaryBoxes.ts';

/** Cadre du dessin de l'image `frame` d'une planche de `frames` images sur une rangée : x et y dans la planche entière,
 *  largeur et hauteur du dessin, taille de la planche. */
async function box(id, file, frames, frame) {
  const { data, info } = await sharp(`public/assets/${file}.webp`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const fw = info.width / frames, ox = fw * frame;
  if (!Number.isInteger(fw)) throw new Error(`${id} : ${file} fait ${info.width} px de large, pas ${frames} images égales`);
  let x0 = fw, x1 = -1, y0 = info.height, y1 = -1;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < fw; x++) if (data[(y * info.width + ox + x) * 4 + 3] > 8) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) throw new Error(`${id} : image ${frame} de ${file} vide`);
  return [ox + x0, y0, x1 - x0 + 1, y1 - y0 + 1, info.width, info.height];
}

/** Lit les entrées d'une liste (`export const NOM … = [`) : une par ligne `  { id: '…', …`, toutes doivent être lues. */
async function read(path, name, re, pic) {
  const src = fs.readFileSync(path, 'utf8'), list = src.slice(src.indexOf('export const ' + name)), boxes = {};
  let m;
  while ((m = re.exec(list))) {
    if (boxes[m[1]]) throw new Error(`${m[1]} : deux fois dans ${name}`);
    boxes[m[1]] = await box(m[1], ...pic(m));
  }
  const entries = (list.match(/^  \{ id: '/gm) ?? []).length;
  if (Object.keys(boxes).length !== entries) throw new Error(`${name} : ${entries} entrées, ${Object.keys(boxes).length} images lues`);
  return boxes;
}

const foes = await read('src/game/bestiary.ts', 'BESTIARY', /\{ id: '([^']+)',[^\n]*?pic: (foe|portrait)\('([^']+)'((?:, \d+)*)\)/g, ([, , kind, name, rest]) => {
  const n = rest.split(', ').slice(1).map(Number);
  return kind === 'foe' ? ['characters/enemies/' + name, n[0], n[1] ?? 0] : ['shared/ui/' + name, 1, 0];
});
const powers = await read('src/game/powers.ts', 'POWERS', /\{ id: '([^']+)',[^\n]*?sheet: '([^']+)', frame: (\d+), frames: (\d+)/g,
  ([, , sheet, frame, frames]) => ['shared/objects/' + sheet, +frames, +frame]);

const table = (name, boxes) => `export const ${name}: Readonly<Record<string, Box>> = {
${Object.entries(boxes).map(([id, b]) => `  ${id}: [${b.join(', ')}],`).join('\n')}
};
`;
const text = `// Écrit par \`node scripts/make-bestiary-boxes.mjs\` : ne pas modifier à la main.
/** x et y du dessin dans sa planche, sa largeur et sa hauteur, puis la largeur et la hauteur de la planche. */
export type Box = readonly [number, number, number, number, number, number];
/** Créatures du carnet des rencontres (\`bestiary.ts\`), par identifiant. */
${table('BESTIARY_BOXES', foes)}/** Objets à pouvoir de l'inventaire (\`powers.ts\`), par identifiant. */
${table('POWER_BOXES', powers)}`;
const count = `${Object.keys(foes).length} créatures et ${Object.keys(powers).length} objets`;
if (process.argv.includes('--check')) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== text) {
    console.error(`✗ ${OUT} ne correspond plus aux images du carnet : relancer node scripts/make-bestiary-boxes.mjs`);
    process.exit(1);
  }
  console.log(`Carnet et inventaire : ${count}, chaque image cadrée sur son dessin`);
} else {
  fs.writeFileSync(OUT, text);
  console.log(`${OUT} écrit : ${count}`);
}
