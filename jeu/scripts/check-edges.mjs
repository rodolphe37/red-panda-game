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
  const row = src.slice(kitStart + m.index, src.indexOf('\n', kitStart + m.index));
  specs.push({ name: `bonus ${m[1]}`, body: '', soft: true, butt: +(row.match(/\bbutt: (\d+)/)?.[1] ?? 0), capL: [b + 'ground_cap_l', 0, 0], capR: [b + 'ground_cap_r', +m[3], 0], top: b + 'ground_top', lift: Math.round(2 * +m[2]), inset: [+m[4], +m[5]], cut: +m[6] });
}
const bonusChecked = specs.filter(t => t.name.startsWith('bonus')).length;
if (bonusChecked !== 10) failures.push(`carte bonus : ${bonusChecked} kits lus dans BONUS_KIT au lieu de 10`);
for (const { name, body, capL, capR, top, lift, inset, cut, dirt, soft, butt } of specs) {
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
    if (butt) {
      // Motif en grille, bout à bout (0.96.1) : l'embout finit là où la bande commence (`inset` = sa largeur), la bande
      // a ses joints à un pas qui divise la tuile (`butt`, px : ils tombent toujours au bord des tuiles), et la dernière colonne de
      // l'embout a la silhouette de la bande (pleine là où elle est pleine) : ni trou ni marche au raccord.
      if (cap.im.w !== inset) out.push(`embout ${label} : large de ${cap.im.w} px, la bande commence à ${inset} px (bout à bout attendu)`);
      if (T % butt || band.w % butt || inset % butt) out.push(`bande du dessus : joints tous les ${butt} px, mais tuile de ${T} px, bande de ${band.w} px, embout de ${inset} px`);
      let gap = 0;
      for (let y = 2; y < band.h - 2; y++) {
        const c = cap.im.a(side === 'L' ? cap.im.w - 1 : 0, y - cap.dy) > SEEN, b = band.a(side === 'L' ? 0 : band.w - 1, y) > SEEN;
        if (c !== b) gap++;
      }
      if (gap) out.push(`embout ${label} : sa colonne de raccord n'a pas la silhouette de la bande (${gap} lignes)`);
    } else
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
// Carte bonus (0.96.1) : pas de démarcation sous le dessus du sol, et un tunnel où l'on passe vraiment.
// a. Le remplissage de chaque kit se répète sans marche : d'un bord à l'autre de son image, l'écart de couleur ne dépasse
//    pas celui de deux lignes (ou colonnes) voisines à l'intérieur de l'image.
// b. Chaque kit a ses deux flancs (`ground_side_l`, `ground_side_r`), aussi hauts que le remplissage : leurs motifs
//    tombent en face des siens.
// c. Un kit marqué `deep` dans BONUS_KIT (bande dont le bas pendait en ligne nette sur le remplissage : rapides, marché,
//    arbre, voyage) a sa bande et ses embouts « _deep », de la taille des autres, dont le bas se fond dans le remplissage
//    (dernière ligne transparente) ; et un kit qui a ces images est bien marqué `deep`.
// d. Le tunnel du train tient en deux images de même taille : le fond (intérieur sombre, derrière le panda) et le devant
//    (les deux entrées et le linteau, devant lui), percé là où l'on passe.
// e. Un kit marqué `whole` (bande qui tient toute la tuile, sans trou : bibliothèque, cuisine, jouets) dessine ses blocs
//    d'une tuile d'épaisseur sans remplissage derrière : sa bande est bien opaque sur toute la tuile, et LevelScene ne
//    pose ni remplissage ni flanc sous elle (`bandWhole`). Un kit dont la bande couvre ainsi la tuile est marqué `whole`.
// f. Le tuyau de cuivre de la cuisine passe sous un meuble d'une tuile d'épaisseur aux bouts arrondis : rien de son dessus
//    ne reste derrière le meuble (image du milieu vide au-dessus de son rebord), et ses anneaux restent entiers.
async function rgba(key) {
  const def = manifest.images[key];
  if (!def) return null;
  const { data, info } = await sharp('public/' + def.file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { w: info.width, h: info.height, px: (x, y) => { const i = (y * info.width + x) * 4; return [data[i], data[i + 1], data[i + 2], data[i + 3]]; } };
}
for (const m of src.slice(kitStart).matchAll(/^ {2}'(\d\d)': \{ topH:/gm)) {
  const n = m[1], b = `b${n}_`, name = `bonus ${n}`;
  const row = src.slice(kitStart + m.index, src.indexOf('\n', kitStart + m.index)), deep = /\bdeep: true\b/.test(row);
  const fill = await rgba(b + 'ground_fill'), sides = [await rgba(b + 'ground_side_l'), await rgba(b + 'ground_side_r')];
  if (!fill) { failures.push(`${name} : remplissage absent du manifeste`); continue; }
  const diff = (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]);
  const rowGap = (y0, y1) => { let t = 0; for (let x = 0; x < fill.w; x++) t += diff(fill.px(x, y0), fill.px(x, y1)); return t / fill.w; };
  const colGap = (x0, x1) => { let t = 0; for (let y = 0; y < fill.h; y++) t += diff(fill.px(x0, y), fill.px(x1, y)); return t / fill.h; };
  let inRow = 0, inCol = 0;
  for (let y = 1; y < fill.h; y++) inRow = Math.max(inRow, rowGap(y - 1, y));
  for (let x = 1; x < fill.w; x++) inCol = Math.max(inCol, colGap(x - 1, x));
  // Motif en grille (`butt` : pièces entières posées sur la couleur de leur joint) : le bord de l'image peut aussi être un
  // joint, comme ceux de l'intérieur (ligne sombre, moins de 70 % de la clarté moyenne de l'image). 0.96.1 : la
  // bibliothèque passait d'un livre bleu à un livre rouge sans joint, d'une tuile à celle du dessous.
  const lum = p => p[0] + p[1] + p[2];
  let mean = 0;
  for (let y = 0; y < fill.h; y++) for (let x = 0; x < fill.w; x++) mean += lum(fill.px(x, y));
  mean /= fill.w * fill.h;
  const rowLum = y => { let t = 0; for (let x = 0; x < fill.w; x++) t += lum(fill.px(x, y)); return t / fill.w; };
  const colLum = x => { let t = 0; for (let y = 0; y < fill.h; y++) t += lum(fill.px(x, y)); return t / fill.h; };
  const grid = /\bbutt: \d+/.test(row);
  const jointRow = grid && Math.min(rowLum(0), rowLum(fill.h - 1)) < mean * 0.7, jointCol = grid && Math.min(colLum(0), colLum(fill.w - 1)) < mean * 0.7;
  if (!jointRow && rowGap(fill.h - 1, 0) > inRow * 1.15 + 2) failures.push(`${name} : le remplissage ne se répète pas en hauteur sans marche (écart ${rowGap(fill.h - 1, 0).toFixed(1)} d'un bord à l'autre, ${inRow.toFixed(1)} au plus à l'intérieur${grid ? ', et pas de joint au bord' : ''})`);
  if (!jointCol && colGap(fill.w - 1, 0) > inCol * 1.15 + 2) failures.push(`${name} : le remplissage ne se répète pas en largeur sans marche (écart ${colGap(fill.w - 1, 0).toFixed(1)} d'un bord à l'autre, ${inCol.toFixed(1)} au plus à l'intérieur${grid ? ', et pas de joint au bord' : ''})`);
  sides.forEach((sd, i) => {
    const which = i ? 'droit' : 'gauche';
    if (!sd) failures.push(`${name} : flanc ${which} absent du manifeste`);
    else if (sd.h !== fill.h) failures.push(`${name} : flanc ${which} haut de ${sd.h} px, remplissage de ${fill.h} px (leurs motifs ne tombent plus en face)`);
  });
  for (const part of ['ground_top', 'ground_cap_l', 'ground_cap_r']) {
    const base = await rgba(b + part), dp = await rgba(b + part + '_deep');
    if (!deep) { if (dp) failures.push(`${name} : image « ${b + part}_deep » découpée, mais le kit n'est pas marqué deep dans BONUS_KIT`); continue; }
    if (!dp) { failures.push(`${name} : marqué deep, mais « ${b + part}_deep » manque au manifeste`); continue; }
    if (dp.w !== base.w || dp.h !== base.h) failures.push(`${name} : « ${b + part}_deep » fait ${dp.w}×${dp.h}, « ${b + part} » ${base.w}×${base.h}`);
    let low = 0;
    for (let x = 0; x < dp.w; x++) low = Math.max(low, dp.px(x, dp.h - 1)[3]);
    if (low > 40) failures.push(`${name} : le bas de « ${b + part}_deep » ne se fond pas dans le remplissage (opacité ${low} sur sa dernière ligne)`);
  }
}
{
  const back = await rgba('b04_tunnel_back'), front = await rgba('b04_tunnel_front');
  if (!back || !front) failures.push('tunnel du train : fond ou devant absent du manifeste (b04_tunnel_back, b04_tunnel_front)');
  else {
    if (back.w !== front.w || back.h !== front.h) failures.push(`tunnel du train : fond ${back.w}×${back.h}, devant ${front.w}×${front.h}`);
    const floor = +(src.match(/const TUNNEL_FLOOR = (\d+)/)?.[1] ?? 0);
    if (!floor) failures.push('tunnel du train : TUNNEL_FLOOR introuvable dans LevelScene.ts');
    // Le passage : une case de panda (jusqu'à 60 px au-dessus du sol du tunnel), sur la moitié du milieu de l'image.
    let hole = 0, dark = 0, n = 0;
    for (let y = floor - 120; y < floor - 4; y += 4) for (let x = back.w >> 2; x < back.w - (back.w >> 2); x += 4) { n++; if (front.px(x, y)[3] < 20) hole++; if (back.px(x, y)[3] > 235) dark++; }
    if (hole < n) failures.push(`tunnel du train : le devant recouvre le passage (${n - hole} points sur ${n})`);
    if (dark < n) failures.push(`tunnel du train : le fond n'est pas plein derrière le passage (${n - dark} points sur ${n})`);
    // Les deux entrées sont devant le panda : au ras du sol, chaque bord de l'image du devant est plein.
    for (const [x, side] of [[Math.round(back.w * 0.09), 'gauche'], [Math.round(back.w * 0.91), 'droite']]) {
      let seen = 0;
      for (let y = floor - 120; y < floor - 4; y += 4) if (front.px(x, y)[3] > 200) seen++;
      if (seen < 20) failures.push(`tunnel du train : l'entrée ${side} n'est pas sur l'image du devant (le panda passerait devant elle)`);
    }
  }
  // e. Bandes qui tiennent toute la tuile.
  for (const m of src.slice(kitStart).matchAll(/^ {2}'(\d\d)': \{ topH: \d+, lift: ([\d.]+),/gm)) {
    const row = src.slice(kitStart + m.index, src.indexOf('\n', kitStart + m.index)), whole = /\bwhole: true\b/.test(row);
    const band = await rgba(`b${m[1]}_ground_top`);
    if (!band) continue;
    // Colonne par colonne : opaque du haut du dessin (8 premières rangées au plus) à l'avant-dernière rangée de la tuile.
    const last = Math.min(band.h - 1, Math.floor(95 + 2 * +m[2]) - 1);
    let open = 0;
    for (let x = 0; x < band.w; x++) for (let y = 8; y <= last; y++) if (band.px(x, y)[3] < 250) open++;
    const covers = last >= 94 && open <= 4;
    if (whole && !covers) failures.push(`bonus ${m[1]} : marqué « whole », mais sa bande ne couvre pas toute la tuile (${open} points à jour jusqu'à la rangée ${last})`);
    if (!whole && covers) failures.push(`bonus ${m[1]} : sa bande couvre toute la tuile, sans trou : le marquer « whole » dans BONUS_KIT (pas de remplissage derrière un bloc d'une tuile d'épaisseur)`);
  }
  if (!/const thin = \(c: number, r: number\) => !!art\.bandWhole/.test(src) || !/if \(art\.bandWhole\) for [^\n]*if \(thin\(c, r\)\) done\[/.test(src) || (src.match(/&& !thin\(c, r\)/g) ?? []).length < 2)
    failures.push('bande « whole » : LevelScene.ts ne retire plus le remplissage et les flancs des blocs d\'une tuile d\'épaisseur (bandWhole, thin)');
  // f. Tuyau de cuivre : le dessous du meuble est à 2 tuiles (192 px) du plancher du tuyau.
  const pipeDef = manifest.sprites.b02_pipe, pipeFloor = +(src.match(/PIPE_FLOOR = (\d+)/)?.[1] ?? 0);
  if (!pipeDef || !pipeFloor) failures.push('tuyau de cuivre : b02_pipe ou PIPE_FLOOR introuvable');
  else {
    const { data, info } = await sharp('public/' + pipeDef.file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const fw = pipeDef.frameWidth, under = pipeFloor - 192, A = (x, y) => data[(y * info.width + x) * 4 + 3];
    let left = 0, rim = 0;
    for (let y = 0; y < under - 4; y++) for (let x = 0; x < fw; x++) if (A(fw + x, y) > 20) left++;
    for (let x = 0; x < fw; x++) if (A(fw + x, under - 1) > 200) rim++;
    if (left) failures.push(`tuyau de cuivre : ${left} points de son dessus restent derrière le meuble (image du milieu, au-dessus de la rangée ${under - 4})`);
    if (rim < fw) failures.push(`tuyau de cuivre : son rebord ne tient plus sous le meuble (rangée ${under - 1} : ${rim} points sur ${fw})`);
    // Anneaux entiers : leur bord extérieur, à mi-hauteur du meuble, est plein.
    for (const [f, x0, x1] of [[0, 150, 190], [2, 258, 298]]) {
      let n = 0;
      for (let x = x0; x < x1; x++) if (A(f * fw + x, under - 40) > 200) n++;
      if (n < 30) failures.push(`tuyau de cuivre : l'anneau de l'image ${f} est entamé (${n} points sur ${x1 - x0} à la rangée ${under - 40})`);
    }
  }
  // g. Marchand-tortue : on marche sur le toit de son étal. Ses quatre poses ont le toit à la même place (calées par le
  // haut, pas par les nageoires), et ce qui est sous la ligne d'eau est translucide (dessiné devant l'eau).
  const turtleDef = manifest.sprites.b06_turtle, soloM = src.match(/sheet: 'b06_turtle', frame: 0, oy: (\d+) \/ (\d+), w: (\d+), scale: ([\d.]+)[^\n]*solo: \{ half: (\d+) \}/);
  if (!turtleDef || !soloM) failures.push('marchand-tortue : b06_turtle ou sa taille propre (solo) introuvable');
  else {
    const { data, info } = await sharp('public/' + turtleDef.file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const fw = turtleDef.frameWidth, fh = turtleDef.frameHeight, A = (f, x, y) => data[(y * info.width + f * fw + x) * 4 + 3];
    const [oyN, oyD, w, scale, half] = soloM.slice(1).map(Number), frames = Math.round(info.width / fw);
    if (oyD !== fh) failures.push(`marchand-tortue : origine écrite sur ${oyD} px, case de ${fh} px`);
    const roofs = [];
    for (let f = 0; f < frames; f++) {
      let a = -1, z = -1;
      for (let x = 0; x < fw; x++) if (A(f, x, oyN) > 200) { if (a < 0) a = x; z = x; }
      roofs.push([a, z]);
    }
    const [a0, z0] = roofs[0];
    if (roofs.some(([a, z]) => a < 0 || Math.abs(a - a0) > 2 || Math.abs(z - z0) > 2)) failures.push(`marchand-tortue : le toit bouge d'une pose à l'autre (rangée ${oyN} : ${roofs.map(r => r.join('–')).join(', ')})`);
    // Le plancher (u) tient sur le toit, centré ; le dessin ne dépasse pas `half` du milieu.
    const u = scale / 2, mid = fw / 2;
    if (a0 >= 0 && (mid - w / 2 / u < a0 - 3 || mid + w / 2 / u > z0 + 3)) failures.push(`marchand-tortue : plancher de ${w} u plus large que le toit (${((z0 - a0 + 1) * u).toFixed(0)} u)`);
    let far = 0, wet = 0, wetN = 0;
    const lift = +(fs.readFileSync('src/game/level/bonus.ts', 'utf8').match(/TURTLE_DROP = (\d+)/)?.[1] ?? NaN);
    const line = Math.round(oyN + (lift + 10) / u);
    for (let f = 0; f < frames; f++) for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
      const al = A(f, x, y);
      if (al > 128) far = Math.max(far, Math.abs(x - mid) * u);
      if (y > line + 12 && al > 20) { wetN++; if (al > 160) wet++; }
    }
    if (far > half + 1) failures.push(`marchand-tortue : dessin jusqu'à ${far.toFixed(0)} u du milieu, ${half} u déclarés (half)`);
    if (!wetN || wet / wetN > 0.02) failures.push(`marchand-tortue : sous la ligne d'eau (rangée ${line}), ${wet} points opaques sur ${wetN} (le dessin doit laisser voir l'eau)`);
  }
  if (!/'b04_tunnel_front'\)[^\n]*setDepth\(Z\.top\)/.test(src) || !/'b04_tunnel_back'\)[^\n]*setDepth\(Z\.decor\)/.test(src))
    failures.push('tunnel du train : LevelScene.ts ne pose plus le fond derrière le panda (Z.decor) et le devant devant lui (Z.top)');
}
for (const n of notes) console.log('· ' + n);
if (!themes.forge || checked === 0) failures.push('aucun thème à flancs contrôlé (lecture de LevelScene.ts à revoir)');
if (failures.length) {
  console.error(`Bords des blocs : ${failures.length} problème(s)\n` + failures.map(f => '  - ' + f).join('\n'));
  process.exit(1);
}
console.log(`Bords des blocs : ${checked - bonusChecked} thèmes à flancs et ${bonusChecked} kits bonus contrôlés, ${Object.keys(PENDING).length} à reprendre.`);
