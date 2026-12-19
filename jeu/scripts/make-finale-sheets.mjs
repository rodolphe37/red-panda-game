// Planches des personnages de la scène de fin (`src/ui/finale/`) : pour chacune, la taille de ses cases, son nombre
// d'images et la boîte de ce qui est dessiné (toutes images confondues), en fractions de la case. La scène s'en sert pour
// poser chaque personnage par les pieds sur le sol du décor et lui donner la taille voulue, quelle que soit la marge de sa
// planche. Lancer après une nouvelle découpe : `node scripts/make-finale-sheets.mjs` ; `--check` vérifie que le fichier
// écrit est à jour (npm test).
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(path.join(root, 'public/assets/manifest.json'), 'utf8')).sprites;
const outFile = path.join(root, 'src/ui/finale/sheets.json');
/** Les planches que la scène fait jouer (`src/ui/finale/script.ts` n'accepte que celles-ci, par leur clé). */
const FINALE_SHEETS = [
  // Nima
  'panda_joy', 'panda_walk_free', 'panda_run_free', 'panda_walk_lantern', 'panda_lift',
  // Les dix gardiens, apaisés
  'sylv_appease', 'prism_appease', 'brind_appease', 'nimb_appease', 'selu_appease', 'duna_appease', 'givre_appease',
  'coral_appease', 'bras_appease', 'luma_appease',
  // Leur arrivée (marche, vol, nage) et leur attente animée
  'sylv_walk', 'prism_walk', 'prism_idle', 'brind_fly', 'brind_idle', 'nimb_fly', 'nimb_idle', 'selu_walk', 'duna_walk', 'givre_fly',
  'coral_swim', 'coral_idle', 'bras_walk', 'bras_idle', 'luma_walk', 'luma_idle',
  // Des mini-gardiens : apaisés, leur arrivée, leur attente
  'mg01_appease', 'mg10_appease', 'mg13_appease', 'mg19_appease', 'mg28_appease',
  'mg01_roll', 'mg13_jump', 'mg19_charge', 'mg28_charge', 'mg01_idle', 'mg10_idle', 'mg19_idle', 'mg28_idle',
  // Des créatures des mondes et de la carte bonus : leur course, leur attente
  'penguin_move', 'fennec_move', 'cub_move', 'jerboa_hop', 'mouse_move', 'teapot_move', 'robot_move', 'umbrellafrog_hop',
  'raccoon_move', 'frog_hop',
  'penguin_idle', 'fennec_idle', 'cub_idle', 'jerboa_idle', 'mouse_idle', 'teapot_idle', 'robot_idle', 'umbrellafrog_idle',
  'raccoon_idle', 'frog_idle',
  // Dans le ciel de la fête
  'paperbird_move', 'skyfish_move', 'moth_move',
];
/** Un pixel compte s'il est assez opaque (même seuil que le découpeur pour les voiles). */
const ALPHA = 40;

const out = {};
for (const key of FINALE_SHEETS) {
  const s = manifest[key];
  if (!s) throw new Error(`planche absente du manifeste : ${key}`);
  const { data, info } = await sharp(path.join(root, 'public', s.file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const frames = s.frames ?? Math.round(info.width / s.frameWidth);
  // Certaines planches sont des grilles (deux lignes) : images rangées de gauche à droite, puis ligne suivante.
  const cols = Math.round(info.width / s.frameWidth), rows = Math.round(info.height / s.frameHeight);
  let top = s.frameHeight, bottom = 0, left = s.frameWidth, right = 0;
  for (let f = 0; f < frames; f++) {
    for (let y = 0; y < s.frameHeight; y++) {
      for (let x = 0; x < s.frameWidth; x++) {
        const ox = (f % cols) * s.frameWidth, oy = Math.floor(f / cols) * s.frameHeight;
        if (data[((oy + y) * info.width + ox + x) * 4 + 3] < ALPHA) continue;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
        if (x < left) left = x;
        if (x > right) right = x;
      }
    }
  }
  const r = (v) => Math.round(v * 1000) / 1000;
  out[key] = {
    file: s.file, w: s.frameWidth, h: s.frameHeight, frames, cols, rows, fps: s.fps ?? 8,
    top: r(top / s.frameHeight), bottom: r((bottom + 1) / s.frameHeight), left: r(left / s.frameWidth), right: r((right + 1) / s.frameWidth),
    // Point d'appui horizontal du jeu (origine x des planches qui en ont une), pour que deux planches d'un même gardien se raccordent.
    ox: s.ox ?? 0.5,
  };
}
const text = JSON.stringify(out, null, 1) + '\n';
if (process.argv.includes('--check')) {
  let old = '';
  try { old = readFileSync(outFile, 'utf8'); } catch { /* absent */ }
  if (old !== text) {
    console.error('Scène de fin : src/ui/finale/sheets.json n’est pas à jour (node scripts/make-finale-sheets.mjs).');
    process.exit(1);
  }
  console.log(`Scène de fin : ${FINALE_SHEETS.length} planches à jour.`);
} else {
  writeFileSync(outFile, text);
  console.log(`Scène de fin : ${FINALE_SHEETS.length} planches mesurées.`);
}
