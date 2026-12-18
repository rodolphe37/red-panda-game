// Vignettes du sélecteur de monde (ui/WorldPicker.tsx) : chaque carte de monde réduite à 320 × 180 px, les onze côte à
// côte dans une seule image (public/assets/shared/ui/map_thumbs.webp : les dix mondes, puis la carte bonus). Le
// sélecteur n'a ainsi qu'un fichier léger à faire venir, pas les onze cartes entières (2 à 6 fois son poids chacune).
// Relancer après un changement de carte : node scripts/make-map-thumbs.mjs
import sharp from 'sharp';

const W = 320, H = 180, N = 11;
const tiles = [];
for (let w = 1; w <= N; w++) {
  const file = w === N ? 'map_bonus' : `map_w${String(w).padStart(2, '0')}`;
  tiles.push({ input: await sharp(`public/assets/shared/ui/${file}.webp`).resize(W, H, { fit: 'cover' }).toBuffer(), left: (w - 1) * W, top: 0 });
}
const out = 'public/assets/shared/ui/map_thumbs.webp';
const info = await sharp({ create: { width: W * N, height: H, channels: 3, background: '#16241d' } })
  .composite(tiles).webp({ quality: 74, effort: 6 }).toFile(out);
console.log(out, `${info.width} × ${info.height}`, Math.round(info.size / 1024), 'ko');
