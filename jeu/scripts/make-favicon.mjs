// Icône de l'onglet du navigateur (public/favicon.png) : le portrait du jeu (public/pwa-512.png) cadré sur la tête du
// panda, pour qu'elle reste lisible à 16–32 px, coins arrondis. Relancer après un changement d'icône :
// node scripts/make-favicon.mjs
import sharp from 'sharp';

const SIZE = 64;
// Tête du panda dans le portrait 512 × 512 (oreilles, lunettes et foulard compris).
const crop = { left: 56, top: 36, width: 400, height: 400 };
const r = Math.round(SIZE * 0.2);
const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}"><rect width="${SIZE}" height="${SIZE}" rx="${r}" fill="#fff"/></svg>`);

await sharp('public/pwa-512.png')
  .extract(crop)
  .resize(SIZE, SIZE, { kernel: 'lanczos3' })
  .composite([{ input: mask, blend: 'dest-in' }])
  .png({ compressionLevel: 9 })
  .toFile('public/favicon.png');
console.log(`public/favicon.png ${SIZE}×${SIZE}`);
