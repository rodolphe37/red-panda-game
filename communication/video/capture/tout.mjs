// Refait tout le tournage : les écrans de menu (FR et EN), puis les quatre extraits de jeu avec le relevé de leurs bruitages.
// Avant : le jeu en mode développement (cd ../../jeu && npm run dev) et un Chrome sans fenêtre (voir README.md).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const ici = new URL('.', import.meta.url).pathname;
const node = (...args) => execFileSync('node', args, { stdio: 'inherit', cwd: ici });

node('menus.mjs');
const EXTRAITS = [
  ['l1', 'w01-01', ['--steps', '1260']],
  ['l2a', 'w01-02', ['--start', '1776,528', '--steps', '300']],
  ['l2b', 'w01-02', ['--start', '3523,288', '--steps', '480']],
  ['gardien', 'w01-10', ['--zoom', 'none', '--steps', '620']],
];
for (const [nom, niveau, options] of EXTRAITS) {
  const dossier = `../public/${nom}`;
  node('jouer.mjs', niveau, `parcours/${nom}.json`, '--shots', dossier, ...options);
  let sons = JSON.parse(fs.readFileSync(`${ici}${dossier}/sfx.json`, 'utf8'));
  // Deux sons de même durée ne se distinguent pas au relevé : dans l'arène, ce sont le coup du gardien et son apaisement.
  if (nom === 'gardien') sons = sons.map(e => ({ ...e, id: e.id === 'splash' ? 'thud' : e.id === 'door' ? 'appease' : e.id }));
  fs.writeFileSync(`${ici}../src/sons/${nom}.json`, JSON.stringify(sons));
}
console.log('Tournage terminé. Les extraits ne tombent pas toujours aux mêmes images : voir public/<extrait>/trace.txt, puis régler SCENES dans src/Annonce.tsx.');
