// Contrôle des styles, lancé par `npm test` et la CI. Sur iPhone (Safari), un filtre CSS animé, ou posé sur un élément
// qui porte lui-même une animation, peut cesser d'être dessiné : en 0.54, le bouton de saut disparaissait quand il battait.
// Refusé ici :
// - `filter` dans un bloc @keyframes ;
// - `filter` dans une `transition` ;
// - une règle qui pose à la fois `filter` et `animation` (mettre le filtre sur un enfant, l'animation sur l'enveloppe).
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
  // Blocs @keyframes (accolades équilibrées).
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)) {
    let depth = 1, i = m.index + m[0].length;
    while (depth && i < css.length) { if (css[i] === '{') depth++; else if (css[i] === '}') depth--; i++; }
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
  }
}
if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  console.error(`\n${problems.length} problème(s) dans les styles.`);
  process.exit(1);
}
console.log(`✓ Styles : aucun filtre animé (${files.length} fichier${files.length > 1 ? 's' : ''}).`);
