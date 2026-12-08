// Icônes de l'application installée (`npm run icons`), à partir des deux images A03 du guide.
// Sorties dans public/ :
//   pwa-192.png, pwa-512.png, apple-touch-icon.png   l'icône du jeu
//   pwa-maskable-512.png                              la même, que le téléphone découpe en rond ou en carré arrondi
//   pwa-monochrome-512.png, push-badge.png            la silhouette blanche (icône à thème, barre d'état des notifications)
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const REF = fileURLToPath(new URL('../../../references/05-illustrations/', import.meta.url));
const OUT = fileURLToPath(new URL('../../public/', import.meta.url));
const ICON = REF + 'A03_icone-application_v2.png';
const SILHOUETTE = REF + 'A03_icone-notification_silhouette-blanche_v2.png';

const icon = (size, name) => sharp(ICON).resize(size, size).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(OUT + name);

/** Silhouette : blanc pur, bords nets (l'image d'origine a un léger voile), recadrée au plus près puis centrée avec une marge. */
async function silhouette(size, margin, name) {
  const { data, info } = await sharp(SILHOUETTE).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    const a = Math.max(0, Math.min(255, Math.round((data[i + 3] - 110) * 255 / 90)));
    data[i] = data[i + 1] = data[i + 2] = 255; data[i + 3] = a;
    if (a > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const inner = Math.round(size * (1 - 2 * margin));
  const cut = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .resize(inner, inner, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 0 } } })
    .composite([{ input: cut }]).png({ compressionLevel: 9 }).toFile(OUT + name);
}

await Promise.all([
  icon(192, 'pwa-192.png'),
  icon(512, 'pwa-512.png'),
  icon(512, 'pwa-maskable-512.png'),
  icon(180, 'apple-touch-icon.png'),
  silhouette(512, 0.12, 'pwa-monochrome-512.png'),
  silhouette(96, 0.04, 'push-badge.png'),
]);
console.log('Icônes écrites dans public/.');
