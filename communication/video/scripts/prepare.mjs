// Copie dans public/ ce que la vidéo reprend du jeu : illustrations, ruban, sprites, musique du menu et bruitages.
import fs from 'node:fs';

const JEU = new URL('../../../jeu/public/assets/', import.meta.url).pathname;
const PUB = new URL('../public/', import.meta.url).pathname;
const copie = (de, vers) => { fs.mkdirSync(PUB + vers.split('/').slice(0, -1).join('/'), { recursive: true }); fs.copyFileSync(JEU + de, PUB + vers); };

for (const i of [1, 2, 3, 4]) copie(`shared/ui/intro_${i}.webp`, `ui/intro_${i}.webp`);
copie('shared/ui/loading_16x9.webp', 'ui/accueil.webp');
copie('shared/ui/ribbon.webp', 'ui/ruban.webp');
copie('shared/ui/panda_success.webp', 'sprites/panda_success.webp');
copie('shared/objects/firefly.webp', 'sprites/firefly.webp');
copie('characters/panda/panda_run.webp', 'sprites/panda_run.webp');
copie('audio/music/menu.m4a', 'musique/menu.m4a');
for (const f of fs.readdirSync(JEU + 'audio/sfx')) if (f.endsWith('.m4a')) copie(`audio/sfx/${f}`, `sons/${f}`);
console.log('public/ est prêt (hors images filmées : npm run capture).');
