// Découpe et normalisation des planches (guide § 11.2).
// Usage : node tools/slice-sprites/slice.mjs [clé…]   (depuis le dossier jeu/ ; sans clé, tout est refait)
// Lit references/…, écrit public/assets/… et public/assets/manifest.json.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { loadRGBA, components, readingOrder } from './components.mjs';
import { SHEETS, IMAGES, REF_DIR, OUT_DIR } from './config.mjs';

const manifest = { sprites: {}, images: {} };
// Export du jeu en WebP (guide § 11.3) : environ cinq fois plus léger que le PNG, transparence gardée.
const WEBP = { quality: 88, alphaQuality: 100, effort: 5 };

/** Un pixel de la pose à deux pixels au plus de (x, y). */
function nearMember(img, labels, members, x, y) {
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= img.width || ny >= img.height) continue;
    if (members.has(labels[ny * img.width + nx])) return true;
  }
  return false;
}

/** Extrait une pose : seuls les pixels de ses composantes, nettoyés (alpha < 8 → 0). */
function extract(img, labels, comp) {
  const w = comp.x1 - comp.x0 + 1, h = comp.y1 - comp.y0 + 1;
  const out = Buffer.alloc(w * h * 4);
  const members = new Set(comp.members);
  let sx = 0, sy = 0, sw = 0, fx = 0, fw = 0, tx = 0, tw = 0;
  const footY = h * 0.88, headY = h * 0.1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = (comp.y0 + y) * img.width + comp.x0 + x;
    // Les pixels faiblement opaques n'ont pas de label : on les garde s'ils touchent la pose (anti-crénelage), à deux
    // pixels au plus d'un pixel de la pose ; plus loin, c'est le bord d'un dessin voisin, jamais gardé.
    const lab = labels[p];
    if (!comp.all && lab !== -1 && !members.has(lab)) continue;
    if (!comp.all && lab === -1 && !nearMember(img, labels, members, comp.x0 + x, comp.y0 + y)) continue;
    const a = img.data[p * 4 + 3];
    if (a < 8) continue;
    out.set(img.data.subarray(p * 4, p * 4 + 4), (y * w + x) * 4);
    sx += x * a; sy += y * a; sw += a;
    if (y >= footY) { fx += x * a; fw += a; }
    if (y < headY) { tx += x * a; tw += a; }
  }
  const cx = sw ? sx / sw : w / 2;
  return { buf: out, w, h, cx, cy: sw ? sy / sw : h / 2, feetX: fw ? fx / fw : cx, topX: tw ? tx / tw : cx };
}

/** Mode grille : chaque case régulière devient une pose, avec toutes les composantes dont le centre y tombe.
 *  Les cases vides sont gardées (pose vide) pour que les numéros d'image suivent la grille. */
function gridPoses(img, comps, [cols, rows], cellCut = false, owner = []) {
  const cw = img.width / cols, ch = img.height / rows, out = [];
  // Case d'une composante : celle de son centre, sauf si `owner` ([x, y, case]) la donne à une autre (éclat posé pile
  // sur la limite des cases, qui appartient au dessin d'à côté).
  const cellOf = k => {
    const o = owner.find(([x, y]) => x >= k.x0 && x <= k.x1 && y >= k.y0 && y <= k.y1);
    return o ? [o[2] % cols, Math.floor(o[2] / cols)] : [Math.floor((k.x0 + k.x1) / 2 / cw), Math.floor((k.y0 + k.y1) / 2 / ch)];
  };
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (cellCut) {
      // Case prise en entier (effets sur fond noir dont les lueurs se touchent d'une case à l'autre) : pas de composantes.
      const x0 = Math.round(c * cw), y0 = Math.round(r * ch), x1 = Math.round((c + 1) * cw) - 1, y1 = Math.round((r + 1) * ch) - 1;
      out.push({ cellX: c * cw, cellY: r * ch, cellW: cw, cellH: ch, x0, y0, x1, y1, area: 1, members: [], all: true });
      continue;
    }
    const inside = comps.filter(k => { const [kc, kr] = cellOf(k); return kc === c && kr === r; });
    const cell = { cellX: c * cw, cellY: r * ch, cellW: cw, cellH: ch };
    if (!inside.length) { out.push({ ...cell, empty: true, area: 0 }); continue; }
    out.push({
      ...cell,
      x0: Math.min(...inside.map(k => k.x0)), y0: Math.min(...inside.map(k => k.y0)),
      x1: Math.max(...inside.map(k => k.x1)), y1: Math.max(...inside.map(k => k.y1)),
      area: inside.reduce((a, k) => a + k.area, 0), members: inside.flatMap(k => k.members),
    });
  }
  return out;
}

/**
 * Cases données à la main (`cells : [[x, y, l, h], …]`, pixels de l'image recadrée) : pour les planches dont les poses ne
 * tombent pas sur une grille régulière et dont les halos se touchent. Toute la case est prise, comme `cellCut` ; hors du
 * mode grille, la pose est resserrée sur ce qui dépasse `trim` d'opacité, pour que les pieds et le centre soient justes.
 */
function rectPoses(img, cells, trim) {
  return cells.map(([x, y, w, h]) => {
    const cell = { cellX: x, cellY: y, cellW: w, cellH: h, area: 1, members: [], all: true };
    let x0 = x + w, y0 = y + h, x1 = x - 1, y1 = y - 1;
    if (!trim) return { ...cell, x0: x, y0: y, x1: x + w - 1, y1: y + h - 1 };
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) {
      if (img.data[(yy * img.width + xx) * 4 + 3] < trim) continue;
      if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy;
    }
    return x1 < x0 ? { ...cell, empty: true, area: 0 } : { ...cell, x0, y0, x1, y1 };
  });
}

/** Largeur maximale d'une texture sur mobile : au-delà, les images passent sur plusieurs lignes. */
const MAX_TEX = 4096;

/** Retouches de teinte (HSV) faites avant le découpage, pour les planches comme pour les images simples. */
function hsvRetouch(data, sheet) {
  if (!sheet.eraseHue && !sheet.recolor) return;
  const inHue = (h, [h0, h1]) => (h0 <= h1 ? h >= h0 && h <= h1 : h >= h0 || h <= h1);
  for (let k = 0; k < data.length; k += 4) {
    if (data[k + 3] === 0) continue;
    const r = data[k], g = data[k + 1], b = data[k + 2];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (!d) continue;
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
    const sat = d / mx, val = mx / 255;
    if (sheet.eraseHue && sat > 0.2 && inHue(h, sheet.eraseHue)) { data[k + 3] = 0; continue; }
    for (const rc of sheet.recolor ?? []) {
      if (!inHue(h, rc.hue) || sat < (rc.sat?.[0] ?? 0.2) || sat > (rc.sat?.[1] ?? 1) || val < (rc.val?.[0] ?? 0) || val > (rc.val?.[1] ?? 1)) continue;
      const s2 = Math.min(1, sat * (rc.satMul ?? 1)), v2 = Math.min(1, val * (rc.valMul ?? 1));
      const c = v2 * s2, hh = (rc.pull ? h + (rc.pull[0] - h) * rc.pull[1] : rc.shift !== undefined ? (h + rc.shift + 360) % 360 : rc.to) / 60, x = c * (1 - Math.abs(hh % 2 - 1)), m = v2 - c;
      const [r1, g1, b1] = hh < 1 ? [c, x, 0] : hh < 2 ? [x, c, 0] : hh < 3 ? [0, c, x] : hh < 4 ? [0, x, c] : hh < 5 ? [x, 0, c] : [c, 0, x];
      data[k] = Math.round((r1 + m) * 255); data[k + 1] = Math.round((g1 + m) * 255); data[k + 2] = Math.round((b1 + m) * 255);
      break;
    }
  }
}

/**
 * Corps d'un objet qui s'allume, case par case (`glow`) : 1 dans le corps, 0 dans le halo, entre les deux sur 2 px ; −1
 * hors des cases `frames` (elles gardent le traitement ordinaire). Forme prise sur la case `ref` : pixels plus clairs que
 * `level`, et tout ce que le fond (atteint depuis les bords de la case) n'atteint pas.
 */
function glowBody(img, grid, { ref, frames, level }) {
  const { width: w, height: h, data } = img;
  const cw = Math.floor(w / grid[0]);
  const m = new Uint8Array(cw * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < cw; x++) {
    const k = (y * w + ref * cw + x) * 4;
    m[y * cw + x] = Math.max(data[k], data[k + 1], data[k + 2]) > level ? 1 : 0;
  }
  const shape = new Uint8Array(cw * h).fill(1), stack = [];
  const push = i => { if (!m[i] && shape[i]) { shape[i] = 0; stack.push(i); } };
  for (let x = 0; x < cw; x++) { push(x); push((h - 1) * cw + x); }
  for (let y = 0; y < h; y++) { push(y * cw); push(y * cw + cw - 1); }
  while (stack.length) {
    const i = stack.pop(), x = i % cw, y = (i - x) / cw;
    if (x > 0) push(i - 1); if (x < cw - 1) push(i + 1); if (y > 0) push(i - cw); if (y < h - 1) push(i + cw);
  }
  const soft = soften(shape, cw, h, 2);
  const out = new Float32Array(w * h).fill(-1);
  // Chaque case est recalée sur la forme : le décalage (jusqu'à 14 px de côté, 6 en hauteur) qui met le plus de pixels
  // clairs de la case dans la forme. Le générateur ne dessine pas toujours l'objet au même endroit d'une case à l'autre.
  const bright = (f, x, y) => { const k = (y * w + f * cw + x) * 4; return Math.max(data[k], data[k + 1], data[k + 2]) > 150; };
  for (const f of frames) {
    let best = -1, bx = 0, by = 0;
    for (let dy = -6; dy <= 6; dy++) for (let dx = -14; dx <= 14; dx++) {
      let n = 0;
      for (let y = Math.max(0, dy); y < Math.min(h, h + dy); y += 2) for (let x = Math.max(0, dx); x < Math.min(cw, cw + dx); x += 2) {
        if (shape[(y - dy) * cw + x - dx]) n += bright(f, x, y) ? 1 : 0;
        else n -= bright(f, x, y) ? 1 : 0;
      }
      if (n > best) { best = n; bx = dx; by = dy; }
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < cw && f * cw + x < w; x++) {
      const sx = x - bx, sy = y - by;
      out[y * w + f * cw + x] = sx >= 0 && sx < cw && sy >= 0 && sy < h ? soft[sy * cw + sx] : 0;
    }
  }
  return out;
}

/** Masque adouci : moyenne sur un carré de 2 × `r` + 1 px (deux passes, en ligne puis en colonne), de 0 à 1. */
function soften(mask, w, h, r) {
  const a = new Float32Array(w * h), b = new Float32Array(w * h), n = 2 * r + 1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let t = 0;
    for (let d = -r; d <= r; d++) t += mask[y * w + Math.min(w - 1, Math.max(0, x + d))];
    a[y * w + x] = t / n;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let t = 0;
    for (let d = -r; d <= r; d++) t += a[Math.min(h - 1, Math.max(0, y + d)) * w + x];
    b[y * w + x] = t / n;
  }
  return b;
}

async function sliceSheet(sheet) {
  const file = path.join(REF_DIR, sheet.src);
  const img = await loadRGBA(file, sheet.crop);
  // Voile presque invisible laissé par le générateur autour des poses : effacé sous ce seuil d'opacité.
  if (sheet.alphaFloor) for (let k = 3; k < img.data.length; k += 4) if (img.data[k] < sheet.alphaFloor) img.data[k] = 0;
  // Planche sur fond noir : l'opacité suit la luminosité (au-dessus de `floor`, multipliée par `gain`), et les couleurs
  // sont rendues à leur intensité (division par l'opacité). Gain fort pour un objet plein, environ 1,6 pour une lueur.
  // `glow` { ref, frames, level, gain } : objet plein entouré d'un halo (plateformes lumineuses, qui s'allument de case en
  // case sans bouger). La forme du corps est prise sur la case `ref`, presque sans halo (pixels plus clairs que `level`,
  // trous bouchés), puis posée sur chaque case de `frames`, bord adouci sur 2 px : le corps y suit `gain`, le halo autour
  // `glow.gain`, bien plus faible. Sinon la lueur orangée, peu claire sur le noir, devenait une ombre brune presque opaque
  // (0.76.0). Un seuil sur la clarté ne suffit pas : le halo d'une case allumée est plus clair que le corps d'une éteinte.
  if (sheet.blackKey) {
    const { gain, floor = 0, glow } = sheet.blackKey;
    const body = glow ? glowBody(img, sheet.grid, glow) : null;
    for (let k = 0; k < img.data.length; k += 4) {
      const mx = Math.max(img.data[k], img.data[k + 1], img.data[k + 2]);
      const t = body ? body[k >> 2] : -1;
      const g = t < 0 ? gain : glow.gain + (gain - glow.gain) * t;
      const a = Math.max(0, Math.min(255, (mx - floor) * g));
      if (a <= 0) { img.data[k + 3] = 0; continue; }
      for (let c = 0; c < 3; c++) img.data[k + c] = Math.min(255, Math.round(img.data[k + c] * 255 / Math.max(a, mx)));
      img.data[k + 3] = Math.round(a);
    }
  }
  // Passage en blanc (`desaturate` : 1 = gris complet) : un effet que le jeu teinte selon le monde ; teinter une lueur
  // dorée en turquoise la rendrait verte.
  if (sheet.desaturate) {
    const d = sheet.desaturate;
    for (let k = 0; k < img.data.length; k += 4) {
      const y = 0.299 * img.data[k] + 0.587 * img.data[k + 1] + 0.114 * img.data[k + 2];
      for (let c = 0; c < 3; c++) img.data[k + c] = Math.round(img.data[k + c] * (1 - d) + y * d);
    }
  }
  // Fondu sur les bords de chaque case (`feather` px) : une lueur coupée par la case ne laisse pas de bord net.
  if (sheet.feather && sheet.grid) {
    const [gc, gr] = sheet.grid, cw = img.width / gc, ch = img.height / gr, F = sheet.feather;
    for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
      const dx = Math.min(x % cw, cw - 1 - (x % cw)), dy = Math.min(y % ch, ch - 1 - (y % ch));
      const t = Math.min(1, Math.min(dx, dy) / F);
      if (t < 1) img.data[(y * img.width + x) * 4 + 3] = Math.round(img.data[(y * img.width + x) * 4 + 3] * t * t * (3 - 2 * t));
    }
  }
  // Feuilles prises dans un effet à halo : seuls les pixels vifs (saturés et assez clairs) restent, le halo pâle part.
  if (sheet.satKey) {
    const [s0, s1, v0, v1] = sheet.satKey;
    const ss = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
    for (let k = 0; k < img.data.length; k += 4) {
      const mx = Math.max(img.data[k], img.data[k + 1], img.data[k + 2]), mn = Math.min(img.data[k], img.data[k + 1], img.data[k + 2]);
      img.data[k + 3] = Math.round(255 * ss(s0, s1, mx ? (mx - mn) / mx : 0) * ss(v0, v1, mx / 255));
    }
  }
  // Retouches de teinte (HSV) faites avant le découpage.
  // `eraseHue` [h0, h1] : efface les pixels de cette plage de teinte (la pointe framboise d'une stalactite, pour ne garder
  // que son morceau de plafond). `recolor` : fait tourner la teinte d'une plage vers `to`, en gardant clair et ombre
  // (cristal turquoise passé au framboise des dangers), avec saturation et clarté multipliées au besoin. Avec `shift` au
  // lieu de `to`, la teinte tourne de tant de degrés et garde ses nuances (une planche plus jaune remise au vert des autres).
  // Avec `pull` [teinte, part], chaque teinte se rapproche d'autant de celle-là : les nuances se resserrent sans saut.
  hsvRetouch(img.data, sheet);
  // Zones à effacer avant le découpage (signes peints par le générateur, ex. surprise de l'escargot).
  // Effacement des seuls pixels chauds (écorce, bois) d'une zone : les lianes vertes qui passent devant restent.
  for (const [x0, y0, x1, y1] of sheet.eraseWarm ?? []) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const k = (y * img.width + x) * 4;
      if (img.data[k] > img.data[k + 1] + 6) img.data[k + 3] = 0;
    }
  }
  // Effacement des seuls pixels d'une plage de teinte dans une zone (l'eau peinte au pied d'un arbre, pas l'arbre).
  for (const [x0, y0, x1, y1, h0, h1] of sheet.eraseHueIn ?? []) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const k = (y * img.width + x) * 4, r = img.data[k], g = img.data[k + 1], b = img.data[k + 2];
      const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b);
      if (!d) continue;
      const h = ((mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360;
      if (h >= h0 && h <= h1) img.data[k + 3] = 0;
    }
  }
  for (const [x0, y0, x1, y1] of sheet.erase ?? []) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) img.data[(y * img.width + x) * 4 + 3] = 0;
  }
  const { labels, comps } = components(img, { alphaMin: sheet.alphaMin ?? 40, minArea: sheet.minArea ?? 4000 });
  let poses = sheet.cells ? rectPoses(img, sheet.cells, sheet.anchor !== 'grid' ? sheet.alphaMin ?? 40 : 0)
    : sheet.grid ? gridPoses(img, comps, sheet.grid, sheet.cellCut, sheet.owner) : readingOrder(comps);
  if (sheet.grid && sheet.anchor !== 'grid') poses = poses.filter(p => !p.empty);
  if (sheet.pick) poses = sheet.pick.map(i => poses[i]);
  const [cw, ch] = sheet.cell;
  // Marges (`padX` de chaque côté, `padBottom` en bas) : la case de sortie s'agrandit sans toucher à l'échelle ni à la
  // place du dessin, pour qu'un dessin plus large que sa case ne soit jamais rogné.
  const padX = sheet.padX ?? 0, padB = sheet.padBottom ?? 0;
  const CW = cw + 2 * padX, CH = ch + padB;
  const full = poses.filter(p => !p.empty);
  const areas = full.map(p => p.area).sort((a, b) => a - b);
  const medArea = areas[areas.length >> 1];
  let scale;
  if (sheet.anchor === 'grid') {
    // La case d'origine est gardée telle quelle : l'effet ne bouge pas d'une image à l'autre.
    scale = sheet.scale ?? Math.min(cw / poses[0].cellW, ch / poses[0].cellH);
  } else if (sheet.scale) {
    scale = sheet.scale;
  } else if (sheet.panda) {
    // Échelle commune : l'aire de la silhouette varie peu d'une pose à l'autre ; référence = attente debout.
    scale = (196 / 434) * Math.sqrt(97000 / medArea) * (sheet.scaleMul ?? 1);
  } else {
    const maxW = Math.max(...full.map(p => p.x1 - p.x0 + 1)), maxH = Math.max(...full.map(p => p.y1 - p.y0 + 1));
    scale = Math.min((cw - 8) / maxW, (ch - 8) / maxH) * (sheet.scaleMul ?? 1);
  }
  const frames = [];
  let clipped = 0;
  const clippedList = [];
  // Alignement « left0 » : le dos de la première pose est centré, les bras tendus dépassent vers l'avant.
  const w0 = full.length ? (full[0].x1 - full[0].x0 + 1) * scale : 0;
  for (const pose of poses) {
    if (pose.empty) { frames.push(null); continue; }
    const e = extract(img, labels, pose);
    const sw = Math.max(1, Math.round(e.w * scale)), sh = Math.max(1, Math.round(e.h * scale));
    const resized = await sharp(e.buf, { raw: { width: e.w, height: e.h, channels: 4 } })
      .resize(sw, sh, { kernel: 'lanczos3' }).raw().toBuffer();
    // Pièces mises bout à bout (tronçons de liane) : le haut et/ou le bas s'effacent en dégradé, pour que deux pièces qui
    // se chevauchent se fondent l'une dans l'autre au lieu de montrer une coupe nette.
    const index = frames.length;
    for (const [edge, opt] of [['top', sheet.fadeTop], ['bottom', sheet.fadeBottom]]) {
      if (!opt || !opt.frames.includes(index)) continue;
      const span = Math.min(opt.px, sh);
      for (let i = 0; i < span; i++) {
        const t = i / span, a = t * t * (3 - 2 * t), y = edge === 'top' ? i : sh - 1 - i;
        for (let x = 0; x < sw; x++) resized[(y * sw + x) * 4 + 3] = Math.round(resized[(y * sw + x) * 4 + 3] * a);
      }
    }
    let left, top;
    if (sheet.anchor === 'grid') {
      left = Math.round((pose.x0 - pose.cellX) * scale + (cw - pose.cellW * scale) / 2);
      top = Math.round((pose.y0 - pose.cellY) * scale + (ch - pose.cellH * scale) / 2);
    } else if (sheet.anchor === 'top') {
      // Pièces suspendues (stalactites, guirlandes) : alignées par le haut. `alignX: 'top'` : centrées sur ce qui les
      // tient (le dixième du haut : les poulies d'un pantin), pas sur leur masse, qui bouge avec les bras.
      left = Math.round(cw / 2 - (sheet.alignX === 'top' ? e.topX : e.cx) * scale + (sheet.dx ?? 0));
      top = sheet.topY ?? 4;
    } else if (sheet.anchor === 'feet') {
      // « feet » : les pieds (bas de la pose) restent au milieu de la case, même quand la queue ou les bras s'étirent.
      const cx = sheet.alignX === 'feet' ? e.feetX : e.cx;
      left = sheet.alignX === 'left0' ? Math.round(cw / 2 - w0 / 2 + (sheet.dx ?? 0)) : Math.round(cw / 2 - cx * scale + (sheet.dx ?? 0));
      top = Math.round((sheet.groundY ?? ch - 20) - sh);
    } else if (sheet.anchor === 'mass') {
      // « mass » : le centre de masse du dessin au milieu de la case. Pour une créature qui vole, le corps pèse bien plus
      // que la queue et les nageoires : il reste immobile d'une image à l'autre et d'une planche à l'autre, même quand le
      // générateur a placé ses dessins un peu partout dans leurs cases.
      left = Math.round(cw / 2 - e.cx * scale + (sheet.dx ?? 0)); top = Math.round(ch / 2 - e.cy * scale + (sheet.dy ?? 0));
    } else {
      left = Math.round((cw - sw) / 2); top = Math.round((ch - sh) / 2);
    }
    // `cut` (0.96.1, tuyau de cuivre de la cuisine) : une part de l'image est retirée, en pixels de la case de sortie. Au-dessus
    // de la rangée `below`, tout ce qui est à droite (`side: 'right'`) ou à gauche (`'left'`) de la courbe `curve`
    // ([[rangée, x], …], x interpolé d'une rangée à l'autre) disparaît, avec un bord adouci sur `soft` px ; `'all'` : toute
    // la largeur.
    for (const c of sheet.cut ?? []) {
      if (c.frame !== index) continue;
      const at = fy => {
        const k = c.curve.findIndex(p => p[0] >= fy);
        if (k <= 0) return c.curve[k < 0 ? c.curve.length - 1 : 0][1];
        const [y0, x0] = c.curve[k - 1], [y1, x1] = c.curve[k];
        return x0 + (x1 - x0) * (fy - y0) / (y1 - y0);
      };
      for (let y = 0; y < sh && y + top < c.below; y++) {
        const bx = c.side === 'all' ? 0 : at(y + top), soft = c.soft ?? 2;
        for (let x = 0; x < sw; x++) {
          const d = c.side === 'right' ? bx - (x + left) : (x + left) - bx;
          const keep = c.side === 'all' ? 0 : Math.max(0, Math.min(1, d / soft + 0.5));
          if (keep < 1) resized[(y * sw + x) * 4 + 3] = Math.round(resized[(y * sw + x) * 4 + 3] * keep);
        }
      }
    }
    // `veil` (0.96.1, marchand-tortue) : ce qui est sous la rangée `row` de la case de sortie est dans l'eau. Sur `span`
    // rangées, le dessin devient translucide (jusqu'à `alpha`) et prend la couleur de l'eau (`tint`, part `mix`) : dessiné
    // devant l'eau, il la laisse voir à travers lui. Les poses sont calées par le haut : la ligne d'eau est à la même rangée
    // sur toutes.
    if (sheet.veil) {
      const { row, span, alpha, tint, mix } = sheet.veil;
      for (let y = Math.max(0, row - top); y < sh; y++) {
        const k = Math.min(1, (y + top - row) / span), a = 1 - (1 - alpha) * k, m = mix * k;
        for (let x = 0; x < sw; x++) {
          const i = (y * sw + x) * 4;
          for (let c = 0; c < 3; c++) resized[i + c] = Math.round(resized[i + c] * (1 - m) + tint[c] * m);
          resized[i + 3] = Math.round(resized[i + 3] * a);
        }
      }
    }
    left += padX;
    // Recadrage si la pose dépasse la cellule : signalé (une image rognée est un défaut), sauf bords voulus (`edges`).
    const cl = Math.max(0, -left), ct = Math.max(0, -top);
    const cr = Math.max(0, left + sw - CW), cb = Math.max(0, top + sh - CH);
    const allowed = sheet.edges ?? '';
    if ((cl && !allowed.includes('G')) || (cr && !allowed.includes('D')) || (ct && !allowed.includes('H')) || (cb && !allowed.includes('B'))) {
      clipped++;
      clippedList.push(`${index}:${cl ? 'G' + cl : ''}${cr ? 'D' + cr : ''}${ct ? 'H' + ct : ''}${cb ? 'B' + cb : ''}`);
    }
    if (sw - cl - cr < 1 || sh - ct - cb < 1) { frames.push(null); continue; }
    const piece = await sharp(resized, { raw: { width: sw, height: sh, channels: 4 } })
      .extract({ left: cl, top: ct, width: sw - cl - cr, height: sh - ct - cb }).png().toBuffer();
    frames.push({ input: piece, left: left + cl, top: top + ct });
  }
  const cols = Math.min(frames.length, Math.max(1, Math.floor(MAX_TEX / CW)));
  const rows = Math.ceil(frames.length / cols);
  const strip = frames.map((f, i) => f && ({ ...f, left: f.left + (i % cols) * CW, top: f.top + Math.floor(i / cols) * CH })).filter(Boolean);
  const outFile = path.join(OUT_DIR, sheet.out + '.webp');
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await sharp({ create: { width: CW * cols, height: CH * rows, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(strip).webp(WEBP).toFile(outFile);
  manifest.sprites[sheet.key] = {
    file: 'assets/' + sheet.out + '.webp', frameWidth: CW, frameHeight: CH, frames: frames.length,
    ...(sheet.pack ? { pack: sheet.pack } : {}), ...(sheet.meta ?? {}),
  };
  console.log(`${sheet.key.padEnd(22)} ${frames.length} images, échelle ${scale.toFixed(3)}${clipped ? `, ⚠ ${clipped} ROGNÉE(S) : ${clippedList.join(' ')}` : ''}`);
}

/** Rend une image raccordable horizontalement (et verticalement) par fondu des bords. */
/** Fondu de deux pixels en couleurs prémultipliées : un pixel transparent n'assombrit pas son voisin opaque. */
function mix(out, o, cur, b, a, t) {
  const ab = cur[b + 3] * (1 - t), aa = cur[a + 3] * t, al = ab + aa;
  for (let c = 0; c < 3; c++) out[o + c] = al > 0 ? Math.round((cur[b + c] * ab + cur[a + c] * aa) / al) : 0;
  out[o + 3] = Math.round(al);
}

async function makeTileable(buf, w, h, fadeX, fadeY) {
  const src = Buffer.from(buf);
  let W = w, H = h, cur = src;
  if (fadeX) {
    W = w - fadeX; const out = Buffer.alloc(W * H * 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4, a = (y * w + x) * 4;
      if (x < fadeX) {
        const b = (y * w + W + x) * 4, t = x / fadeX;
        mix(out, o, cur, b, a, t);
      } else cur.copy(out, o, a, a + 4);
    }
    cur = out; w = W;
  }
  if (fadeY) {
    H = h - fadeY; const out = Buffer.alloc(W * H * 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4, a = (y * W + x) * 4;
      if (y < fadeY) {
        const b = ((H + y) * W + x) * 4, t = y / fadeY;
        mix(out, o, cur, b, a, t);
      } else cur.copy(out, o, a, a + 4);
    }
    cur = out;
  }
  return { buf: cur, w: W, h: H };
}

/** Un disque effacé (voir `heal` dans `processImage`) : chaque ligne refaite d'un bord à l'autre, en fondu. */
function healDisk(data, w, h, { cx, cy, r, feather }) {
  const R = r + feather, healed = Buffer.from(data);
  const sample = (x, y) => {
    const out = [0, 0, 0];
    for (let d = -2; d <= 2; d++) {
      const k = (y * w + Math.min(w - 1, Math.max(0, x + d))) * 4;
      for (let c = 0; c < 3; c++) out[c] += data[k + c] / 5;
    }
    return out;
  };
  for (let y = Math.max(0, cy - R); y <= Math.min(h - 1, cy + R); y++) {
    const half = Math.sqrt(Math.max(0, R * R - (y - cy) ** 2));
    const xa = Math.round(cx - half - 3), xb = Math.round(cx + half + 3), A = sample(xa, y), B = sample(xb, y);
    for (let x = Math.max(0, xa); x <= Math.min(w - 1, xb); x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d > R) continue;
      const t = (x - xa) / (xb - xa), u = d <= r ? 1 : 1 - (d - r) / feather, k = (y * w + x) * 4;
      const wgt = u * u * (3 - 2 * u);
      for (let c = 0; c < 3; c++) healed[k + c] = Math.round(data[k + c] * (1 - wgt) + (A[c] * (1 - t) + B[c] * t) * wgt);
    }
  }
  return healed;
}

/**
 * `patch` (0.96.1, dernier tiroir de la cuisine) : un défaut de dessin de la planche est recouvert par le même détail pris,
 * propre, sur une pièce jumelle. `from` : [x, y, largeur, hauteur] du morceau propre dans la planche ; `dx`, `dy` : son
 * décalage jusqu'au défaut ; `feather` : [gauche, haut, droite, bas], px de fondu vers l'image d'origine à chaque bord ;
 * `tone` : [y0, y1], rangées (à l'arrivée) où les deux pièces ont le même dessin : l'écart de teinte y est mesuré colonne
 * par colonne et ajouté au morceau, pour qu'il prenne l'ombrage de la pièce qui le reçoit. La transparence ne change pas.
 */
function patchSheet(data, W, { from: [x0, y0, w, h], dx, dy, feather: [fl, ft, fr, fb], tone }) {
  const at = (x, y) => (y * W + x) * 4;
  const shift = [];
  for (let i = 0; i < w; i++) {
    const d = [0, 0, 0]; let n = 0;
    for (let y = tone[0]; y <= tone[1]; y++, n++) for (let c = 0; c < 3; c++) d[c] += data[at(x0 + dx + i, y) + c] - data[at(x0 + i, y - dy) + c];
    shift.push(d.map(v => v / n));
  }
  const smooth = shift.map((_, i) => [0, 1, 2].map(c => { let s = 0, n = 0; for (let k = Math.max(0, i - 3); k <= Math.min(w - 1, i + 3); k++, n++) s += shift[k][c]; return s / n; }));
  const src = Buffer.from(data);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = Math.min(1, fl ? (i + 0.5) / fl : 1, fr ? (w - i - 0.5) / fr : 1, ft ? (j + 0.5) / ft : 1, fb ? (h - j - 0.5) / fb : 1);
    const a = at(x0 + i, y0 + j), b = at(x0 + dx + i, y0 + dy + j);
    for (let c = 0; c < 3; c++) data[b + c] = Math.max(0, Math.min(255, Math.round(data[b + c] * (1 - k) + (src[a + c] + smooth[i][c]) * k)));
  }
}

async function processImage(im) {
  // `build` (0.96.1, tunnel du train) : l'image est assemblée par une fonction, à partir de planches qu'elle charge.
  let data, info;
  if (im.build) ({ data, info } = await im.build(f => sharp(path.join(REF_DIR, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true })));
  else {
    let pipe = sharp(path.join(REF_DIR, im.src)).ensureAlpha();
    if (im.patch) {
      const full = await pipe.raw().toBuffer({ resolveWithObject: true });
      for (const p of im.patch) patchSheet(full.data, full.info.width, p);
      pipe = sharp(full.data, { raw: { width: full.info.width, height: full.info.height, channels: 4 } });
    }
    if (im.crop) pipe = pipe.extract(im.crop);
    ({ data, info } = await pipe.raw().toBuffer({ resolveWithObject: true }));
  }
  if (im.alphaFloor) for (let i = 3; i < data.length; i += 4) {
    // Supprime le voile lumineux autour des pièces de terrain.
    if (data[i] < im.alphaFloor) data[i] = 0;
  }
  hsvRetouch(data, im);
  let w = info.width, h = info.height;
  // `joint` (0.96.1, flaque de confiture de la cuisine) : liste de `{ side, span, top, bottom }`. Le bord `side` de la
  // pièce est amené au profil commun du raccord (`top`..`bottom`, lignes du recadrage) : sur `span` colonnes, chaque
  // colonne est étirée en hauteur, de plus en plus vers le bord, pour que son dessin aille de `top` à `bottom` au bord
  // même. Deux pièces dessinées pour se suivre, mais dont les bords n'ont pas la même hauteur, se raccordent sans marche.
  for (const j of im.joint ?? []) {
    const out = Buffer.from(data);
    for (let i = 0; i < j.span; i++) {
      const x = j.side === 'left' ? i : w - 1 - i, t = 1 - i / j.span, ease = t * t * (3 - 2 * t);
      let y0 = 0, y1 = h - 1;
      while (y0 < h - 1 && data[(y0 * w + x) * 4 + 3] < 128) y0++;
      while (y1 > y0 && data[(y1 * w + x) * 4 + 3] < 128) y1--;
      if (y1 - y0 < 4) continue;
      const n0 = y0 + (j.top - y0) * ease, n1 = y1 + (j.bottom - y1) * ease;
      for (let y = 0; y < h; y++) {
        // Ligne d'origine de ce point : la même part du dessin, entre son haut et son bas ; au-delà, tel quel (bord adouci).
        const sy = y < n0 ? y0 - (n0 - y) : y > n1 ? y1 + (y - n1) : y0 + (y - n0) * (y1 - y0) / (n1 - n0);
        const a = Math.floor(sy), f = sy - a, o = (y * w + x) * 4;
        for (let c = 0; c < 4; c++) {
          const p = a >= 0 && a < h ? data[(a * w + x) * 4 + c] : 0, q = a + 1 >= 0 && a + 1 < h ? data[((a + 1) * w + x) * 4 + c] : 0;
          out[o + c] = Math.round(p * (1 - f) + q * f);
        }
      }
    }
    data = out;
  }
  // `heal` (0.72.0, ciel du marais) : un disque (la lune et son halo) est effacé du ciel, chaque ligne refaite d'un bord
  // à l'autre du disque, en fondu sur `feather` px ; le ciel se répète alors sans deux lunes. Avec `healDiff`, l'image
  // garde au contraire ce que la réparation a retiré (la lune seule, sur du noir), dans le carré du disque : le jeu la
  // pose une fois, en addition, sur le ciel réparé.
  // `heal` peut aussi être une liste de disques (0.74.0, rebords des dunes : les galets coupés par le bord du rebord sont
  // effacés, chaque disque refait à son tour) ; `healDiff` ne vaut que pour un disque seul.
  for (const disk of Array.isArray(im.heal) ? im.heal.slice(0, -1) : []) data = healDisk(data, w, h, disk);
  const lastHeal = Array.isArray(im.heal) ? im.heal[im.heal.length - 1] : im.heal;
  if (lastHeal) {
    const { cx, cy, r, feather } = lastHeal, R = r + feather, healed = Buffer.from(data);
    const sample = (x, y) => {
      const out = [0, 0, 0];
      for (let d = -2; d <= 2; d++) {
        const k = (y * w + Math.min(w - 1, Math.max(0, x + d))) * 4;
        for (let c = 0; c < 3; c++) out[c] += data[k + c] / 5;
      }
      return out;
    };
    for (let y = Math.max(0, cy - R); y <= Math.min(h - 1, cy + R); y++) {
      const half = Math.sqrt(Math.max(0, R * R - (y - cy) ** 2));
      const xa = Math.round(cx - half - 3), xb = Math.round(cx + half + 3), A = sample(xa, y), B = sample(xb, y);
      for (let x = Math.max(0, xa); x <= Math.min(w - 1, xb); x++) {
        const d = Math.hypot(x - cx, y - cy);
        if (d > R) continue;
        const t = (x - xa) / (xb - xa), u = d <= r ? 1 : 1 - (d - r) / feather, k = (y * w + x) * 4;
        const wgt = u * u * (3 - 2 * u);
        for (let c = 0; c < 3; c++) healed[k + c] = Math.round(data[k + c] * (1 - wgt) + (A[c] * (1 - t) + B[c] * t) * wgt);
      }
    }
    if (im.healDiff) {
      const x0 = cx - R, y0 = cy - R, side = 2 * R + 1, out = Buffer.alloc(side * side * 4);
      for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
        const sx = x0 + x, sy = y0 + y, o = (y * side + x) * 4;
        out[o + 3] = 255;
        if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue;
        const k = (sy * w + sx) * 4;
        for (let c = 0; c < 3; c++) out[o + c] = Math.max(0, data[k + c] - healed[k + c]);
      }
      data = out; w = side; h = side;
    } else data = healed;
  }
  // `narrow` (0.74.0) : après la réparation, seules `width` colonnes du côté `from` sont gardées (la réparation a eu besoin
  // de voir au-delà, le rebord n'en garde que sa bande).
  if (im.narrow) {
    const { from, width } = im.narrow, x0 = from === 'left' ? 0 : w - width, out = Buffer.alloc(width * h * 4);
    for (let y = 0; y < h; y++) data.copy(out, y * width * 4, (y * w + x0) * 4, (y * w + x0 + width) * 4);
    data = out; w = width;
  }
  // `flop` (0.76.0, lagune) : l'image retournée de gauche à droite. Le bout droit d'une plateforme fine est le bout gauche
  // retourné quand le bout droit dessiné porte un objet (un coquillage posé dessus) qu'on ne peut pas effacer proprement.
  if (im.flop) {
    const out = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.copy(out, (y * w + (w - 1 - x)) * 4, (y * w + x) * 4, (y * w + x) * 4 + 4);
    data = out;
  }
  // `trim` (opacité) : l'image est resserrée sur son dessin, à `trimPad` px près (4 par défaut) : un portrait posé contre
  // une fenêtre la touche, sans bande vide entre les deux.
  if (im.trim) {
    let x0 = w, x1 = -1, y0 = h, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] < im.trim) continue;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    const pad = im.trimPad ?? 4;
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
    const nw = x1 - x0 + 1, nh = y1 - y0 + 1, out = Buffer.alloc(nw * nh * 4);
    for (let y = 0; y < nh; y++) data.copy(out, y * nw * 4, ((y + y0) * w + x0) * 4, ((y + y0) * w + x0 + nw) * 4);
    data = out; w = nw; h = nh;
  }
  // Extrémité de sol : ni sa terre ni son herbe ne viennent du même endroit de la planche que le remplissage et la bande
  // d'herbe, posés dessous. Du côté qui recouvre le bloc, elle s'efface en dégradé (`width` : part de la largeur) pour
  // s'y fondre ; elle reste entière sur sa part qui dépasse du bloc, où rien n'est dessous.
  // Gris (`gray` : facteur de clarté) : la brume du fond des vides, sans sa teinte, pour un monde où elle devient fumée
  // (les cendres des forges) ; la teinte du thème la colore ensuite dans le jeu.
  if (im.gray) {
    for (let k = 0; k < w * h * 4; k += 4) {
      const l = Math.min(255, Math.round((0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2]) * im.gray));
      data[k] = data[k + 1] = data[k + 2] = l;
    }
  }
  if (im.fadeInner) {
    // `both` : les deux bords (la coulée de lave des forges, répétée en hauteur, aux bords adoucis).
    const { side, width } = im.fadeInner, span = Math.round(w * width);
    for (const sd of side === 'both' ? ['left', 'right'] : [side]) {
      for (let y = 0; y < h; y++) for (let x = 0; x < span; x++) {
        const px = sd === 'left' ? x : w - 1 - x, k = (y * w + px) * 4;
        const t = x / span, ease = t * t * (3 - 2 * t);
        data[k + 3] = Math.round(data[k + 3] * ease);
      }
    }
  }
  // Bande de sol posée sur le remplissage (`fadeBottom` : part de la hauteur) : son bas s'efface en dégradé, et la roche
  // du remplissage, dessinée dessous, prend le relais sans ligne de coupe (veines de glace des cimes).
  // Haut effacé (`fadeTop` : part de la hauteur) : une pièce posée au bout d'une autre qui se répète (le bout arrondi de
  // la coulée de lave des forges, sous la coulée) s'y fond sans ligne de coupe.
  if (im.fadeTop) {
    const span = Math.round(h * im.fadeTop);
    for (let i = 0; i < span; i++) {
      const t = i / span, ease = t * t * (3 - 2 * t);
      for (let x = 0; x < w; x++) data[(i * w + x) * 4 + 3] = Math.round(data[(i * w + x) * 4 + 3] * ease);
    }
  }
  if (im.fadeBottom) {
    // `{ clear, span }` (0.96.1) : le bas retiré sur `clear` (ce qui pend sous la bande, sa ligne d'eau), puis le fondu.
    const clear = Math.round(h * (im.fadeBottom.clear ?? 0)), span = Math.round(h * (im.fadeBottom.span ?? im.fadeBottom));
    for (let i = 0; i < clear + span; i++) {
      const t = Math.max(0, i - clear) / span, ease = t * t * (3 - 2 * t), y = h - 1 - i;
      for (let x = 0; x < w; x++) data[(y * w + x) * 4 + 3] = Math.round(data[(y * w + x) * 4 + 3] * ease);
    }
  }
  if (im.tileX || im.tileY) {
    // Raccord : part de la largeur (ou de la hauteur), ou nombre de px de la planche à partir de 1 (motif en grille, dont
    // la période est mesurée : le recadrage vaut alors une période plus le raccord).
    const span = (v, full) => !v ? 0 : v >= 1 ? v : Math.round(full * v);
    const t = await makeTileable(data, w, h, span(im.tileX, w), span(im.tileY, h));
    data = t.buf; w = t.w; h = t.h;
  }
  // `healEdges: { cols, rows, blend }` (0.96.1, bande de la bibliothèque) : sur les `rows` premières lignes (part de la
  // hauteur : la baguette du dessus, continue d'un bout à l'autre du sol), les `cols` colonnes de chaque bord (les coins
  // arrondis de la pièce, à demi transparents) sont refaites en miroir de celles d'à côté, puis les deux bords fondus l'un
  // vers l'autre sur `blend` colonnes : répétée, la baguette ne montre plus d'encoche à chaque raccord.
  if (im.healEdges) {
    const { cols, rows, blend } = im.healEdges, R = Math.round(h * rows), at = (x, y) => (y * w + x) * 4;
    for (let y = 0; y < R; y++) {
      for (let x = 0; x < cols; x++) {
        data.copy(data, at(x, y), at(2 * cols - 1 - x, y), at(2 * cols - 1 - x, y) + 4);
        data.copy(data, at(w - 1 - x, y), at(w - 2 * cols + x, y), at(w - 2 * cols + x, y) + 4);
      }
      for (let x = 0; x < blend; x++) {
        const t = (x + 0.5) / blend, l = at(x, y), r = at(w - 1 - x, y);
        for (let k = 0; k < 4; k++) {
          const m = (data[l + k] + data[r + k]) / 2, lv = data[l + k], rv = data[r + k];
          data[l + k] = Math.round(m + (lv - m) * t); data[r + k] = Math.round(m + (rv - m) * t);
        }
      }
    }
  }
  // `roll` (0.96.1, sols en grille des thèmes bonus) : le motif répétable décalé d'une part de sa largeur et de sa
  // hauteur, pour que ses joints tombent au bord de l'image, donc au bord des tuiles du niveau.
  if (im.roll) {
    const dx = Math.round(w * im.roll[0]), dy = Math.round(h * im.roll[1]), out = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.copy(out, (((y + dy) % h) * w + (x + dx) % w) * 4, (y * w + x) * 4, (y * w + x) * 4 + 4);
    data = out;
  }
  // `size` : taille exacte de l'image (un motif en grille mis à une part entière de la tuile) ; sinon `height` ou `width`.
  const outW = im.size ? im.size[0] : im.height ? Math.round(w * im.height / h) : im.width;
  const outH = im.size ? im.size[1] : im.height ?? Math.round(h * im.width / w);
  const outFile = path.join(OUT_DIR, im.out + '.webp');
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  let s = sharp(data, { raw: { width: w, height: h, channels: 4 } });
  // `under` : couleur posée sous l'image avant sa mise à l'échelle (le joint entre deux pièces aux bords arrondis).
  // `underInside` : seulement entre le premier et le dernier point opaque de chaque colonne (une bande dont le haut et le
  // bas restent découpés ; sinon la couleur du joint remplit ses marges et lui fait un liseré).
  if (im.under && im.underInside) {
    const c = [1, 3, 5].map(i => parseInt(im.under.slice(i, i + 2), 16));
    // Le bas : celui des colonnes voisines aussi (l'interstice entre deux pièces, à demi transparent sur toute sa hauteur).
    const last = Array.from({ length: w }, (_, x) => { let y = h - 1; while (y > 0 && data[(y * w + x) * 4 + 3] < 128) y--; return y; });
    // Au bord de l'image, le coin arrondi d'une pièce laissait une encoche à chaque raccord : sur 12 colonnes, la pièce est
    // prolongée jusqu'au bord (chaque point vide prend la couleur du premier point plein de sa ligne, vers l'intérieur),
    // les deux colonnes du bord gardant la couleur du joint : le raccord a le même trait fin que les joints de l'intérieur.
    const first = Array.from({ length: w }, (_, x) => { let y = 0; while (y < h - 1 && data[(y * w + x) * 4 + 3] < 128) y++; return y; });
    const flat = Math.min(...first.slice(12, w - 12));
    for (const edge of [0, 1]) for (let d = 11; d >= 0; d--) {
      const x = edge ? w - 1 - d : d, dir = edge ? -1 : 1;
      for (let y = flat; y < first[x]; y++) {
        let sx = x + dir;
        while (sx > 0 && sx < w - 1 && Math.abs(sx - x) < 24 && data[(y * w + sx) * 4 + 3] < 128) sx += dir;
        const o = (y * w + x) * 4, from = (y * w + sx) * 4, solid = data[from + 3] >= 128 && d > 1;
        for (let k = 0; k < 3; k++) data[o + k] = solid ? data[from + k] : c[k];
        data[o + 3] = 255;
      }
      first[x] = Math.min(first[x], flat);
    }
    for (let x = 0; x < w; x++) {
      let y0 = first[x], y1 = 0;
      for (let d = -8; d <= 8; d++) y1 = Math.max(y1, last[Math.min(w - 1, Math.max(0, x + d))]);
      for (let y = y0; y <= y1; y++) {
        const i = (y * w + x) * 4, al = data[i + 3] / 255;
        for (let k = 0; k < 3; k++) data[i + k] = Math.round(data[i + k] * al + c[k] * (1 - al));
        data[i + 3] = 255;
      }
    }
    s = sharp(data, { raw: { width: w, height: h, channels: 4 } });
  } else if (im.under) s = sharp(await s.flatten({ background: im.under }).ensureAlpha().png().toBuffer());
  s = s.resize(outW, outH, { kernel: 'lanczos3', fit: 'fill' });
  s = (im.jpg ? s.flatten({ background: '#000' }) : s).webp(WEBP);
  await s.toFile(outFile);
  manifest.images[im.key] = { file: 'assets/' + im.out + '.webp', width: outW, height: outH, ...(im.pack ? { pack: im.pack } : {}), ...(im.meta ?? {}) };
  console.log(`${im.key.padEnd(22)} ${outW}×${outH}`);
}

const only = process.argv.slice(2);
if (only.length) {
  // Découpe partielle : on repart du manifeste existant.
  Object.assign(manifest, JSON.parse(await fs.readFile(path.join(OUT_DIR, 'manifest.json'), 'utf8')));
}
for (const s of SHEETS) if (!only.length || only.includes(s.key)) await sliceSheet(s);
for (const im of IMAGES) if (!only.length || only.includes(im.key)) await processImage(im);
await fs.writeFile(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Manifeste écrit.');
