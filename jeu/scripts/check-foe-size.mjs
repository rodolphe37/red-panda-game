// Taille des ennemis (0.96.1, dans `npm run test:sprites`). Le joueur a trouvé ceux du monde 10 et de la carte bonus
// « beaucoup trop petits » : leurs planches avaient été dessinées de plus en plus petit dans leur case (31 × 30 u contre
// 44 × 38 dans les premiers mondes). `FOE_GROW` (LevelScene) agrandit chaque espèce trop petite à l'affichage. Ce contrôle
// mesure le dessin de chaque ennemi du carnet (`bestiaryBoxes.ts`), l'agrandit comme le jeu, et refuse :
// - un ennemi des mondes 6 et suivants dont le dessin reste plus petit que ceux des mondes 1 à 5 (côté moyen sous 90 % de
//   leur médiane), sauf s'il est déjà long de 48 u (les espèces allongées) ou si c'est une coquille haute de 32 u (on
//   rebondit dessus : elle ne dépasse pas 34 u), ou s'il est déjà agrandi au plafond de 1,5 ;
// - un agrandissement de plus de 1,5, ou pour une espèce inconnue du carnet.
// Un nouvel ennemi dessiné petit fait donc échouer `npm test` tant que `FOE_GROW` ne lui donne pas sa taille.
import fs from 'node:fs';

/** Pixels de planche par unité de jeu, à l'échelle 0,5 des ennemis (`FOE_SCALE`) et 2 px de canevas par unité (`RS`). */
const PX_PER_U = 4;
/** Espèces affichées à une autre échelle que 0,5 (`CROW_SCALE`, `KITE_SCALE` de LevelScene). */
const OTHER_SCALE = { crow: 0.44, gull: 0.44, kite: 0.44 * 1.3, dragonfly: 0.44 * 1.3 };
/** Coquilles sur lesquelles le panda rebondit (`SNAIL_SHELL`). */
const SHELLS = new Set(['snail', 'louse', 'turtle', 'hermit', 'lavasnail']);

const scene = fs.readFileSync('src/game/scenes/LevelScene.ts', 'utf8');
const table = scene.match(/const FOE_GROW: [^=]+= \{([\s\S]*?)\n\};/);
if (!table) { console.error('✗ FOE_GROW introuvable dans LevelScene.ts'); process.exit(1); }
const grow = Object.fromEntries([...table[1].replace(/\/\/[^\n]*/g, '').matchAll(/(\w+): ([\d.]+)/g)].map(m => [m[1], Number(m[2])]));
for (const [k, v] of Object.entries(OTHER_SCALE)) {
  const name = k === 'kite' || k === 'dragonfly' ? 'KITE_SCALE = CROW_SCALE * 1.3' : 'CROW_SCALE = 0.44';
  if (!scene.includes(name)) { console.error(`✗ ${name} a changé dans LevelScene.ts : revoir check-foe-size.mjs`); process.exit(1); }
  OTHER_SCALE[k] = v;
}
if (!/^const FOE_SCALE = 0\.5;/m.test(scene)) { console.error('✗ FOE_SCALE n\'est plus 0,5 : revoir check-foe-size.mjs'); process.exit(1); }

const bestiary = fs.readFileSync('src/game/bestiary.ts', 'utf8'), boxes = fs.readFileSync('src/game/bestiaryBoxes.ts', 'utf8');
const foes = [];
for (const m of bestiary.matchAll(/\{ id: '([^']+)', name: '((?:[^'\\]|\\.)*)', world: (\d+), chapter: \d(, guardian: true|, warden: true)?/g)) {
  if (m[4]) continue;
  const b = boxes.match(new RegExp(`\\b${m[1]}: \\[\\d+, \\d+, (\\d+), (\\d+)`));
  if (!b) { console.error(`✗ ${m[1]} : pas de cadre dans bestiaryBoxes.ts`); process.exit(1); }
  const k = (OTHER_SCALE[m[1]] ?? 0.5) / 0.5 / PX_PER_U, g = grow[m[1]] ?? 1;
  foes.push({ id: m[1], name: m[2].replace(/\\'/g, '\''), world: Number(m[3]), g, w: b[1] * k * g, h: b[2] * k * g });
}
const side = f => Math.sqrt(f.w * f.h);
const ref = foes.filter(f => f.world <= 5).map(side).sort((a, b) => a - b), median = ref[ref.length >> 1];
const problems = [];
for (const id of Object.keys(grow)) if (!foes.some(f => f.id === id)) problems.push(`FOE_GROW agrandit « ${id} », qui n'est pas un ennemi du carnet`);
for (const f of foes) {
  if (f.g > 1.5 || f.g < 1) problems.push(`${f.id} (${f.name}) : agrandissement de ${f.g}, hors de 1 à 1,5`);
  if (f.world <= 5) { if (f.g !== 1) problems.push(`${f.id} (${f.name}) : un ennemi des mondes 1 à 5 est la référence, il ne s'agrandit pas`); continue; }
  const ok = side(f) >= median * 0.9 || Math.max(f.w, f.h) >= 48 || (SHELLS.has(f.id) && f.h >= 32) || f.g === 1.5;
  if (!ok) problems.push(`${f.id} (${f.name}, monde ${f.world}) : dessin de ${f.w.toFixed(0)} × ${f.h.toFixed(0)} u, plus petit que ceux des mondes 1 à 5 (côté moyen ${side(f).toFixed(0)} u pour ${median.toFixed(0)}) : lui donner sa taille dans FOE_GROW`);
  if (SHELLS.has(f.id) && f.h > 34.5) problems.push(`${f.id} (${f.name}) : coquille haute de ${f.h.toFixed(0)} u, le panda y rebondit à 30 u`);
}
if (problems.length) {
  console.error(`Taille des ennemis : ${problems.length} défaut(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
const later = foes.filter(f => f.world > 5).map(side);
console.log(`Taille des ennemis : ${foes.length} espèces, celles des mondes 6 à 10 et de la carte bonus à la taille des mondes 1 à 5 (côté moyen ${(later.reduce((a, b) => a + b) / later.length).toFixed(0)} u pour une médiane de ${median.toFixed(0)})`);
