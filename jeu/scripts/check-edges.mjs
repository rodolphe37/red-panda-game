// Contrôle des bords des blocs à flancs de pierre (`side` dans les thèmes de `src/game/scenes/LevelScene.ts`), lancé par
// `npm test`. Mesuré sur les images, à la place où le jeu les pose (0.86.3 : dans les forges, l'embout de pavés dépassait
// de 10 px à gauche et de 18 px à droite du pilier, ses pierres pendaient au-dessus de la lave, et le bout carré de la
// bande de pavés se voyait au-dessus des embouts). Pour chaque thème contrôlé :
// - aucun embout ne dépasse du flanc du bloc : sa pierre la plus large tombe sur le flanc, pas au-delà ;
// - le bout carré de la bande du dessus est caché sous l'embout, quelle que soit la place du motif de la bande ;
// - le coin carré de la terre et le haut du flanc, qui reprennent à `capInsetH` sous le haut du bloc, sont sous la pierre
//   la plus large de l'embout (à 3 px au plus du flanc) : ils ne dépassent pas de son contour arrondi ;
// - sous un bloc d'une tuile d'épaisseur, l'embout tassé (`capDirt`) finit avec le bloc ;
// - la tête d'un bloc d'une tuile de large (`capOne`) a la largeur de la tuile, et cache le haut de sa terre.
// Les thèmes de la liste PENDING ont encore des embouts qui dépassent (à reprendre) : ils sont signalés, sans échec.
// Carte bonus (0.93.1, `BONUS_KIT` et `bonusArt`) : ses dix kits n'ont pas de flanc de pierre, mais des embouts arrondis
// en haut et en bas ; mêmes contrôles (la bande et le coin du sol ne dépassent pas de l'embout), le bloc mince en moins
// (l'embout tassé couvre toute la tuile). Leur bande et leurs embouts ont un bord adouci différent sur leurs deux lignes
// du haut et du bas (moins d'une ligne de pixel à l'écran) : pour eux, un pixel de la bande ne compte que hors de
// l'embout (alpha de l'embout sous SEEN), et ces lignes de bord ne comptent pas.
import sharp from 'sharp';
import fs from 'node:fs';

const PENDING = {
  marsh: 'marais (W05) : embouts à rentrer comme ceux des forges',
  dunes: 'dunes (W06) : embouts à rentrer comme ceux des forges',
  peaks: 'cimes (W07) : embouts à rentrer comme ceux des forges',
  lagoon: 'lagune (W08) : embouts à rentrer comme ceux des forges',
  sanctuary: 'sanctuaire (W10) : embouts à rentrer comme ceux des forges',
};
/** Opaque : au-delà de ce seuil d'alpha, un pixel se voit. */
const SEEN = 40;
const T = 96; // une tuile, en px du canevas (48 u × 2)

const src = fs.readFileSync('src/game/scenes/LevelScene.ts', 'utf8');
const manifest = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));
const start = src.indexOf('const THEMES: Record<ThemeKey, ThemeArt> = {');
if (start < 0) throw new Error('table THEMES introuvable dans LevelScene.ts');
const themes = {};
for (const m of src.slice(start).matchAll(/^ {2}(\w+): \{\n([\s\S]*?)^ {2}\},$/gm)) {
  themes[m[1]] = m[2];
  if (m[1] === 'sanctuary') break;
}

const cache = new Map();
async function image(key, frame) {
  const id = key + '#' + (frame ?? '');
  if (cache.has(id)) return cache.get(id);
  const def = manifest.images[key] ?? manifest.sprites[key];
  if (!def) throw new Error(`image ${key} absente du manifeste`);
  let s = sharp('public/' + def.file).ensureAlpha();
  if (frame !== undefined) {
    const meta = await sharp('public/' + def.file).metadata(), per = Math.floor(meta.width / def.frameWidth);
    s = s.extract({ left: (frame % per) * def.frameWidth, top: Math.floor(frame / per) * def.frameHeight, width: def.frameWidth, height: def.frameHeight });
  }
  const { data, info } = await s.raw().toBuffer({ resolveWithObject: true });
  const im = { w: info.width, h: info.height, a: (x, y) => (x < 0 || y < 0 || x >= info.width || y >= info.height) ? 0 : data[(y * info.width + x) * 4 + 3] };
  cache.set(id, im);
  return im;
}
const num = s => (s === undefined ? 0 : Number(s));

const failures = [], notes = [];
let checked = 0;
/** Thèmes à contrôler : ceux à flancs de pierre de `THEMES`, puis les dix kits de la carte bonus. */
const specs = [];
for (const [name, body] of Object.entries(themes)) {
  if (!/\bside: \[/.test(body)) continue;
  const capL = body.match(/capL: \['(\w+)', (-?\d+)(?:, (-?\d+))?\]/), capR = body.match(/capR: \['(\w+)', (-?\d+)(?:, (-?\d+))?\]/);
  const top = body.match(/\btop: '(\w+)', topH: \d+, lift: (\d+)/);
  const insetM = body.match(/capInset: (?:(\d+)|\[(\d+), (\d+)\])/);
  if (!capL || !capR || !top || !insetM) { failures.push(`${name} : embouts, bande ou retrait introuvables`); continue; }
  specs.push({
    name, body, capL: [capL[1], +capL[2], num(capL[3])], capR: [capR[1], +capR[2], num(capR[3])], top: top[1], lift: 2 * +top[2],
    inset: insetM[1] ? [+insetM[1], +insetM[1]] : [+insetM[2], +insetM[3]], cut: num(body.match(/capInsetH: (\d+)/)?.[1] ?? 40),
    dirt: body.match(/capDirt: (\d+)/)?.[1],
  });
}
const kitStart = src.indexOf('const BONUS_KIT');
if (kitStart < 0) failures.push('table BONUS_KIT introuvable dans LevelScene.ts');
for (const m of src.slice(kitStart).matchAll(/^ {2}'(\d\d)': \{ topH: \d+, lift: ([\d.]+), capR: (-?\d+), inset: \[(\d+), (\d+)\], cut: (\d+),/gm)) {
  const b = `b${m[1]}_`;
  specs.push({ name: `bonus ${m[1]}`, body: '', soft: true, capL: [b + 'ground_cap_l', 0, 0], capR: [b + 'ground_cap_r', +m[3], 0], top: b + 'ground_top', lift: Math.round(2 * +m[2]), inset: [+m[4], +m[5]], cut: +m[6] });
}
const bonusChecked = specs.filter(t => t.name.startsWith('bonus')).length;
if (bonusChecked !== 10) failures.push(`carte bonus : ${bonusChecked} kits lus dans BONUS_KIT au lieu de 10`);
for (const { name, body, capL, capR, top, lift, inset, cut, dirt, soft } of specs) {
  const [insetL, insetR] = inset;
  const L = { im: await image(capL[0]), dx: capL[1], dy: capL[2] }, R = { im: await image(capR[0]), dx: capR[1], dy: capR[2] };
  const band = await image(top);
  const out = [];
  // Contour extérieur de chaque embout, ligne par ligne, dans le repère du flanc (x : px vers l'extérieur du bloc).
  const outer = (cap, side) => {
    const rows = [];
    for (let y = 0; y < cap.im.h; y++) {
      let o = null;
      if (side === 'L') { for (let x = 0; x < cap.im.w; x++) if (cap.im.a(x, y) > SEEN) { o = -(cap.dx + x); break; } }
      else for (let x = cap.im.w - 1; x >= 0; x--) if (cap.im.a(x, y) > SEEN) { o = cap.dx + x + 1; break; }
      rows.push(o);
    }
    return rows;
  };
  for (const [side, cap, inset] of [['L', L, insetL], ['R', R, insetR]]) {
    const label = side === 'L' ? 'gauche' : 'droit';
    const rows = outer(cap, side), widest = Math.max(...rows.filter(o => o !== null));
    // 1. Débord.
    if (widest > 0) out.push(`embout ${label} : dépasse de ${widest} px du flanc du bloc`);
    // 2. Bout de la bande caché (8 colonnes du bout, toutes les places du motif).
    let leak = 0;
    for (let phase = 0; phase < band.w; phase++) {
      let n = 0;
      for (let y = soft ? 2 : 0; y < band.h - (soft ? 2 : 0); y++) for (let k = 0; k < 8; k++) {
        const b = band.a(((phase + (side === 'L' ? k : -k)) % band.w + band.w) % band.w, y);
        if (b <= SEEN) continue;
        const x = side === 'L' ? inset + k : -inset - 1 - k; // depuis le flanc, vers l'intérieur
        const c = cap.im.a(x - cap.dx, y - cap.dy);
        if (soft ? c <= SEEN : (1 - c / 255) * b > 25) n++;
      }
      leak = Math.max(leak, n);
    }
    if (leak) out.push(`bande du dessus : son bout ${side === 'L' ? 'gauche' : 'droit'} se voit au-dessus de l'embout (${leak} px)`);
    // 3. Coin de la terre et haut du flanc sous la pierre la plus large : de `cut` jusqu'à la ligne la plus large.
    const from = cut + lift - cap.dy, low = rows.lastIndexOf(widest);
    for (let y = from; y <= low; y++) {
      const o = rows[y];
      if (o === null || o < -3) { out.push(`embout ${label} : le coin du bloc se voit à ${y - lift + cap.dy} px sous son haut (contour à ${o === null ? '—' : -o} px du flanc)`); break; }
    }
    // 4. Bloc d'une tuile d'épaisseur : l'embout tassé finit avec le bloc.
    if (dirt) {
      let last = -1;
      for (let y = 0; y < cap.im.h; y++) for (let x = 0; x < cap.im.w; x++) if (cap.im.a(x, y) > SEEN) last = y;
      if (last >= +dirt) out.push(`embout ${label} : sa pierre finit à la ligne ${last}, sous capDirt (${dirt}) : il déborde sous un bloc mince`);
    }
  }
  // 5. Tête d'un bloc d'une tuile de large.
  const one = body.match(/capOne: \{ sheet: '(\w+)', frame: (\d+), x: (\d+), w: (\d+), top: (\d+), lift: (\d+), cut: (\d+) \}/);
  if (one) {
    const [, sheet, frame, x, w, topRow, oneLift, oneCut] = one.map((v, i) => (i < 2 ? v : +v));
    const im = await image(sheet, frame), k = T / w;
    let x0 = Infinity, x1 = -1, y0 = Infinity;
    for (let y = 0; y < im.h; y++) for (let xx = 0; xx < im.w; xx++) if (im.a(xx, y) > SEEN) { x0 = Math.min(x0, xx); x1 = Math.max(x1, xx); y0 = Math.min(y0, y); }
    if (x0 !== x || x1 !== x + w - 1) out.push(`tête d'une tuile : part opaque ${x0}..${x1}, attendue ${x}..${x + w - 1}`);
    if (y0 !== topRow) out.push(`tête d'une tuile : haut à la ligne ${y0}, attendu ${topRow}`);
    // La terre et les flancs reprennent à `cut` sous la ligne de marche : la tête y est pleine sur toute sa largeur (hors
    // la colonne adoucie de chaque bord, qui tombe sur le flanc lui-même).
    const row = Math.round(topRow + (oneCut + oneLift) / k);
    for (let xx = x + 1; xx < x + w - 1; xx++) if (im.a(xx, row) <= 200) { out.push(`tête d'une tuile : pas pleine à la colonne ${xx}, ligne ${row}, où le bloc reprend`); break; }
  }
  checked++;
  if (PENDING[name]) { if (out.length) notes.push(`${name} (à reprendre : ${PENDING[name]}) : ${out.join(' ; ')}`); else failures.push(`${name} : plus rien à reprendre, le retirer de PENDING`); }
  else failures.push(...out.map(o => `${name} : ${o}`));
}
for (const n of notes) console.log('· ' + n);
if (!themes.forge || checked === 0) failures.push('aucun thème à flancs contrôlé (lecture de LevelScene.ts à revoir)');
if (failures.length) {
  console.error(`Bords des blocs : ${failures.length} problème(s)\n` + failures.map(f => '  - ' + f).join('\n'));
  process.exit(1);
}
console.log(`Bords des blocs : ${checked - bonusChecked} thèmes à flancs et ${bonusChecked} kits bonus contrôlés, ${Object.keys(PENDING).length} à reprendre.`);
