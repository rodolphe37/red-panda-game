import { loadRGBA, components, readingOrder } from './components.mjs';
const alphaMin = Number(process.env.ALPHA ?? 40), minArea = Number(process.env.MINAREA ?? 4000);
for (const f of process.argv.slice(2)) {
  const img = await loadRGBA(f);
  const h = new Array(8).fill(0);
  for (let i = 3; i < img.data.length; i += 4) h[img.data[i] >> 5]++;
  const { comps } = components(img, { alphaMin, minArea });
  const list = readingOrder(comps);
  console.log(f.split('/').pop(), img.width + 'x' + img.height, list.length, 'poses ; alpha% par 32 :', h.map(v => (v / (img.data.length / 4) * 100).toFixed(0)).join(' '));
  for (const c of list) console.log(`  [${c.x0},${c.y0}]-[${c.x1},${c.y1}] ${c.x1 - c.x0 + 1}x${c.y1 - c.y0 + 1} aire=${c.area}`);
}
