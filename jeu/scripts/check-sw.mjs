// Contrôle du service worker construit (lancé à la fin de `npm run build`, donc aussi par la CI).
// Il vérifie que ce que le jeu garde sur l'appareil se met bien à jour d'une version à l'autre :
//  1. un fichier sans numéro de révision n'est jamais remplacé sur un appareil qui l'a déjà : seuls les fichiers de Vite,
//     dont le nom change avec le contenu (index-AbCd1234.js), ont le droit de ne pas en avoir (bug du mur de la 0.53.0) ;
//  2. toute image et tout son du manifeste sont gardés (un fichier trop gros serait écarté sans bruit : introuvable hors ligne).
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const sw = readFileSync(path.join(dist, 'sw.js'), 'utf8');
const entries = [...sw.matchAll(/\{"revision":(null|"[^"]*"),"url":"([^"]+)"\}/g)].map(m => ({ revision: m[1], url: m[2] }));
const errors = [];
if (entries.length < 50) errors.push(`liste du service worker introuvable ou trop courte (${entries.length} fichiers)`);

const hashed = /^assets\/[\w-]+-[\w-]{8}\.(js|css)$/;
for (const e of entries) if (e.revision === 'null' && !hashed.test(e.url)) errors.push(`sans révision, jamais mis à jour : ${e.url}`);

const kept = new Set(entries.map(e => e.url));
const manifest = JSON.parse(readFileSync(path.join(dist, 'assets/manifest.json'), 'utf8'));
for (const e of [...Object.values(manifest.sprites), ...Object.values(manifest.images)]) {
  if (!existsSync(path.join(dist, e.file))) errors.push(`image du manifeste absente : ${e.file}`);
  else if (!kept.has(e.file)) errors.push(`image non gardée sur l'appareil : ${e.file}`);
}
const audio = JSON.parse(readFileSync(path.join(root, 'public/assets/audio/sources.json'), 'utf8'));
for (const e of [...Object.values(audio.sfx), ...Object.values(audio.music)]) {
  if (!kept.has(e.file)) errors.push(`son non gardé sur l'appareil : ${e.file}`);
}

if (errors.length) {
  console.error('Service worker : ' + errors.length + ' problème(s)\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log(`Service worker : ${entries.length} fichiers gardés, tous mis à jour d'une version à l'autre.`);
