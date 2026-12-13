// Icônes de la version de développement (panda-dev) : celles du jeu avec un bandeau orange « DEV », pour la distinguer
// de la version des joueurs une fois installée (même nom et même icône sinon). Écrites dans dev-icons/ (versionné) ;
// la construction avec APP_FLAVOR=dev les met à la place des icônes du jeu (vite.config.ts, devFlavor).
// Relancer après un changement d'icône : node scripts/make-dev-icons.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const ICONS = [
  { file: 'apple-touch-icon.png' },
  { file: 'pwa-192.png' },
  { file: 'pwa-512.png' },
  // Masquable : le bandeau reste dans la zone sûre (cercle central de 80 %), le lanceur peut rogner le reste.
  { file: 'pwa-maskable-512.png', safe: true },
  // Monochrome : seule la forme compte (le système la teinte) ; les lettres sont découpées dans le bandeau.
  { file: 'pwa-monochrome-512.png', mono: true },
];

mkdirSync('dev-icons', { recursive: true });
for (const icon of ICONS) {
  const src = sharp(`public/${icon.file}`);
  const { width: w, height: h } = await src.metadata();
  // Sous le museau du panda (sa bouche est vers 62 % de la hauteur) ; masquable : coins du bandeau à 39 % du centre.
  const bw = Math.round(w * (icon.safe ? 0.44 : 0.62)), bh = Math.round(h * (icon.safe ? 0.13 : 0.19));
  const x = Math.round((w - bw) / 2), y = Math.round(h * (icon.safe ? 0.76 : 0.85) - bh / 2);
  const r = Math.round(bh * 0.28), fs = Math.round(bh * 0.72), sw = Math.max(2, Math.round(bh * 0.07));
  const text = `<text x="${w / 2}" y="${y + bh / 2}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${fs}" text-anchor="middle" dominant-baseline="central" letter-spacing="${Math.round(fs * 0.06)}"`;
  const svg = icon.mono
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><mask id="m"><rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${r}" fill="#fff"/>${text} fill="#000">DEV</text></mask><rect width="${w}" height="${h}" fill="#fff" mask="url(#m)"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${r}" fill="#ff7a1a" stroke="#3a1d06" stroke-width="${sw}"/>${text} fill="#fff8ea">DEV</text></svg>`;
  // Monochrome : on enlève d'abord la place du bandeau, puis on y pose le bandeau aux lettres découpées.
  const layers = icon.mono
    ? [{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="${x - sw * 2}" y="${y - sw * 2}" width="${bw + sw * 4}" height="${bh + sw * 4}" rx="${r + sw * 2}" fill="#000"/></svg>`), blend: 'dest-out' }, { input: Buffer.from(svg) }]
    : [{ input: Buffer.from(svg) }];
  await src.composite(layers).png().toFile(`dev-icons/${icon.file}`);
  console.log(icon.file, `${w}×${h}`);
}
