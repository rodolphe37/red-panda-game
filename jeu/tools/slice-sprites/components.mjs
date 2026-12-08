// Détection des poses par composantes connexes du canal alpha (guide § 11.2).
import sharp from 'sharp';

export async function loadRGBA(file, crop) {
  let img = sharp(file).ensureAlpha();
  if (crop) img = img.extract(crop);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

/** Composantes 8-connexes des pixels d'alpha > seuil. Retourne les bbox et les aires. */
export function components({ data, width, height }, { alphaMin = 40, minArea = 4000 } = {}) {
  const labels = new Int32Array(width * height).fill(-1);
  const comps = [];
  const stack = new Int32Array(width * height);
  for (let p = 0; p < width * height; p++) {
    if (labels[p] !== -1 || data[p * 4 + 3] <= alphaMin) continue;
    const id = comps.length;
    let sp = 0; stack[sp++] = p; labels[p] = id;
    let x0 = width, y0 = height, x1 = 0, y1 = 0, area = 0;
    while (sp) {
      const q = stack[--sp]; const x = q % width, y = (q / width) | 0;
      area++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const n = ny * width + nx;
        if (labels[n] === -1 && data[n * 4 + 3] > alphaMin) { labels[n] = id; stack[sp++] = n; }
      }
    }
    comps.push({ id, x0, y0, x1, y1, area });
  }
  const big = comps.filter(c => c.area >= minArea);
  const small = comps.filter(c => c.area < minArea && c.area >= 60);
  // Petits îlots (bout de queue, lanterne détachée) : fusionnés avec la grande pose dont la bbox est la plus proche.
  for (const s of small) {
    let best = null, bd = Infinity;
    for (const b of big) {
      const dx = Math.max(b.x0 - s.x1, 0, s.x0 - b.x1), dy = Math.max(b.y0 - s.y1, 0, s.y0 - b.y1);
      const d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = b; }
    }
    if (best && bd < 12) {
      best.x0 = Math.min(best.x0, s.x0); best.y0 = Math.min(best.y0, s.y0);
      best.x1 = Math.max(best.x1, s.x1); best.y1 = Math.max(best.y1, s.y1);
      (best.members ??= []).push(s.id);
    }
  }
  for (const b of big) b.members = [b.id, ...(b.members ?? [])];
  return { labels, comps: big };
}

/** Tri en lecture : lignes (par centre vertical), puis de gauche à droite. */
export function readingOrder(comps) {
  const sorted = [...comps].sort((a, b) => (a.y0 + a.y1) - (b.y0 + b.y1));
  const rows = [];
  for (const c of sorted) {
    const cy = (c.y0 + c.y1) / 2, h = c.y1 - c.y0;
    const row = rows.find(r => Math.abs(r.cy - cy) < Math.max(h, r.h) * 0.45);
    if (row) row.items.push(c); else rows.push({ cy, h, items: [c] });
  }
  rows.sort((a, b) => a.cy - b.cy);
  return rows.flatMap(r => r.items.sort((a, b) => a.x0 - b.x0));
}
