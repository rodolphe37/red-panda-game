// Planche de contrôle : première image de chaque animation, sur une ligne de sol commune.
import sharp from 'sharp';
import fs from 'node:fs/promises';
const m = JSON.parse(await fs.readFile('public/assets/manifest.json', 'utf8'));
const keys = process.argv.slice(3);
const out = process.argv[2];
const tiles = [];
let x = 0, H = 0;
for (const k of keys) {
  const [key, idx = 0] = k.split(':');
  const s = m.sprites[key];
  const f = await sharp('public/' + s.file).extract({ left: s.frameWidth * Number(idx), top: 0, width: s.frameWidth, height: s.frameHeight }).png().toBuffer();
  tiles.push({ input: f, left: x, top: 0 }); x += s.frameWidth; H = Math.max(H, s.frameHeight);
}
const line = Buffer.from(`<svg width="${x}" height="${H}"><line x1="0" y1="236" x2="${x}" y2="236" stroke="red" stroke-width="1"/></svg>`);
await sharp({ create: { width: x, height: H, channels: 4, background: '#5a6e8a' } }).composite([...tiles, { input: line, left: 0, top: 0 }]).png().toFile(out);
