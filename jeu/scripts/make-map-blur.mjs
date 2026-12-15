// Fonds de l'écran de chargement des cartes (ui/MapScreen.tsx, MapLoader) : chaque carte de monde réduite à 96 × 54 px
// et floutée, écrite dans src/ui/mapBlur.ts en données intégrées. Le fond s'affiche donc tout de suite, sans attendre le
// réseau, aux couleurs du monde qui se charge ; l'agrandissement par le navigateur finit de l'adoucir. Aucun filtre CSS
// (scripts/check-css.mjs). Relancer après un changement de carte : node scripts/make-map-blur.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const lines = [];
// Les dix mondes, puis la carte bonus (onzième carte, `BONUS_WORLD`).
for (let w = 1; w <= 11; w++) {
  const file = w === 11 ? 'map_bonus' : `map_w${String(w).padStart(2, '0')}`;
  const buf = await sharp(`public/assets/shared/ui/${file}.webp`).resize(96, 54).blur(1.2).webp({ quality: 60 }).toBuffer();
  lines.push(`  'data:image/webp;base64,${buf.toString('base64')}',`);
}
writeFileSync('src/ui/mapBlur.ts', `// Fait par scripts/make-map-blur.mjs : ne pas modifier à la main.
/** Carte de chaque monde (1 à 10) puis la carte bonus (11), minuscule et floutée : fond de l'écran de chargement des cartes. */
export const MAP_BLUR: readonly string[] = [
${lines.join('\n')}
];
`);
console.log('src/ui/mapBlur.ts', lines.reduce((n, l) => n + l.length, 0), 'caractères');
