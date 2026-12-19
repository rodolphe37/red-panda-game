// Contrôle des styles, lancé par `npm test` et la CI. Sur iPhone (Safari), un filtre CSS animé, ou posé sur un élément
// qui porte lui-même une animation, peut cesser d'être dessiné : en 0.54, le bouton de saut disparaissait quand il battait.
// Refusé ici :
// - `filter` dans un bloc @keyframes ;
// - `filter` dans une `transition` ;
// - une règle qui pose à la fois `filter` et `animation` (mettre le filtre sur un enfant, l'animation sur l'enveloppe) ;
// - une règle dont les animations bougent à la fois `transform` et `background-position` (0.70.0 : le panda de l'écran de
//   chargement de la carte, qui courait par son fond et sautillait par une transformation, n'apparaissait pas sur iPhone ;
//   séparer en deux éléments, et faire défiler une image par une transformation).
// - tout contour de sélection (0.94.0, demande du joueur : « aucun contour de selected, focus ou autre dans tout le
//   jeu ») : un `outline` autre que `none`, et, dans une règle de sélection au clavier ou à la manette (`:focus`,
//   `.pad-focus`), un anneau ou un halo (`box-shadow`, `drop-shadow`), et partout un anneau `box-shadow: 0 0 0 Npx`.
//   Ce qui est choisi grandit (voir index.css).
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
const walk = dir => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) walk(join(dir, e.name));
    else if (e.name.endsWith('.css')) files.push(join(dir, e.name));
  }
};
walk('src');

const problems = [];
for (const file of files) {
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
  const line = i => css.slice(0, i).split('\n').length;
  // Blocs @keyframes (accolades équilibrées), avec ce que chacun anime.
  const moves = new Map();
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)) {
    let depth = 1, i = m.index + m[0].length;
    while (depth && i < css.length) { if (css[i] === '{') depth++; else if (css[i] === '}') depth--; i++; }
    const block = css.slice(m.index + m[0].length, i);
    moves.set(m[1], { transform: /(^|[\s;{])transform\s*:/.test(block), background: /(^|[\s;{])background-position\s*:/.test(block) });
    if (/(^|[\s;{])(-webkit-)?filter\s*:/.test(css.slice(m.index + m[0].length, i))) {
      problems.push(`${file}:${line(m.index)} : @keyframes ${m[1]} anime un filtre`);
    }
  }
  // Règles simples : sélecteur { déclarations } sans accolade intérieure.
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const [, sel, body] = m;
    if (sel.trim().startsWith('@') || /^\s*(from|to|\d+%)/.test(sel.trim().split(',').pop())) continue;
    const hasFilter = /(^|;)\s*(-webkit-)?filter\s*:\s*(?!none)/.test(body);
    if (/(^|;)\s*transition\s*:[^;]*\bfilter\b/.test(body)) problems.push(`${file}:${line(m.index)} : transition sur un filtre (${sel.trim()})`);
    if (hasFilter && /(^|;)\s*animation\s*:\s*(?!none)/.test(body)) problems.push(`${file}:${line(m.index)} : filtre et animation sur la même règle (${sel.trim()})`);
    const outline = body.match(/(^|;)\s*outline\s*:\s*([^;]*)/);
    if (outline && !/^(none|0)\b/.test(outline[2].trim())) problems.push(`${file}:${line(m.index)} : contour de sélection (${sel.trim()})`);
    if (/:focus|\.pad-focus/.test(sel) && /box-shadow\s*:|drop-shadow\(/.test(body)) problems.push(`${file}:${line(m.index)} : anneau ou halo de sélection (${sel.trim()})`);
    // Anneau posé en ombre (`box-shadow: 0 0 0 Npx`, hors `inset`) : il suit la boîte rectangulaire de l'élément, pas son
    // dessin (0.98.0 : rectangle ambré autour du mode de difficulté choisi). Seule exception : le cadre sobre du monde en
    // cours dans le sélecteur des mondes (0.95.2, demandé par le joueur).
    const shadow = body.match(/(^|;)\s*box-shadow\s*:([^;]*)/);
    if (shadow && sel.trim() !== '.world-tile.on .world-thumb' && shadow[2].split(/,(?![^(]*\))/).some(x => !/\binset\b/.test(x) && /^\s*0(px)?\s+0(px)?\s+0(px)?\s+[1-9]/.test(x))) {
      problems.push(`${file}:${line(m.index)} : anneau autour de l'élément (${sel.trim()})`);
    }
    const anim = body.match(/(^|;)\s*animation(-name)?\s*:([^;]*)/);
    if (anim) {
      const used = anim[3].split(',').map(a => a.trim().split(/\s+/).find(w => moves.has(w))).filter(Boolean).map(n => moves.get(n));
      if (used.some(u => u.transform) && used.some(u => u.background)) {
        problems.push(`${file}:${line(m.index)} : animations de transformation et de position du fond sur la même règle (${sel.trim()})`);
      }
    }
  }
}
if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  console.error(`\n${problems.length} problème(s) dans les styles.`);
  process.exit(1);
}
console.log(`✓ Styles : aucun filtre animé, aucun contour de sélection (${files.length} fichier${files.length > 1 ? 's' : ''}).`);
