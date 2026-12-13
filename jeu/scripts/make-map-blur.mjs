// Fonds de l'écran de chargement des cartes (ui/MapScreen.tsx, MapLoader) : chaque carte de monde réduite à 96 × 54 px
// et floutée, écrite dans src/ui/mapBlur.ts en données intégrées. Le fond s'affiche donc tout de suite, sans attendre le
// réseau, aux couleurs du monde qui se charge ; l'agrandissement par le navigateur finit de l'adoucir. Aucun filtre CSS
// (scripts/check-css.mjs). Relancer après un changement de carte : node scripts/make-map-blur.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const lines = [];
for (let w = 1; w <= 10; w++) {
  const id = String(w).padStart(2, '0');
  const buf = await sharp(`public/assets/shared/ui/map_w${id}.webp`).resize(96, 54).blur(1.2).webp({ quality: 60 }).toBuffer();
  lines.push(`  'data:image/webp;base64,${buf.toString('base64')}',`);
}
writeFileSync('src/ui/mapBlur.ts', `// Fait par scripts/make-map-blur.mjs : ne pas modifier à la main.
/** Carte de chaque monde (1 à 10), minuscule et floutée : fond de l'écran de chargement des cartes. */
export const MAP_BLUR: readonly string[] = [
${lines.join('\n')}
];
`);
console.log('src/ui/mapBlur.ts', lines.reduce((n, l) => n + l.length, 0), 'caractères');
