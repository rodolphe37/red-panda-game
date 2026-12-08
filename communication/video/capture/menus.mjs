// Capture des écrans de menu (chargement, accueil, carte) en FR puis en EN (libellés remplacés à la capture).
import fs from 'node:fs';
import { JEU, connect } from './cdp.mjs';
const c = await connect();
const OUT = new URL('../public/menus/', import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const EN = {
  'Chargement… ': 'Loading… ', 'Chargement…': 'Loading…', 'Jouer': 'Play', 'Histoire': 'Story', 'Réglages': 'Settings',
  'Monde ': 'World ', 'Forêt des lucioles': 'Firefly Forest', 'La forêt des lucioles': 'The Firefly Forest',
  'Niveau 1': 'Level 1', 'Sentier des lucioles': 'Firefly Trail', 'Le sentier des lucioles': 'The Firefly Trail',
};
const CSS = `.install, .fs-btn, .version, .prompt, .tuning, .debug { display: none !important; } * { caret-color: transparent; } :focus-visible { outline: none !important; }`;
await c.send('Page.navigate', { url: JEU + '/' });
await c.sleep(6000);
await c.ev(`(async () => {
  const st = document.createElement('style'); st.textContent = ${JSON.stringify(CSS)}; document.head.append(st);
  const m = await import('/src/game/store.ts'); window.__hud = m.hud;
  window.__tr = (map) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const seen = []; let n; while ((n = w.nextNode())) { const t = n.nodeValue; if (map && map[t] != null) n.nodeValue = map[t]; else if (t.trim()) seen.push(t); } return seen; };
  return Object.keys(window.__hud.get()).length;
})()`);
for (const lang of ['fr', 'en']) {
  const tr = lang === 'en' ? JSON.stringify(EN) : 'null';
  // Chargement : 0 → 100 %, une image par pas.
  for (let i = 0; i <= 60; i++) {
    const p = Math.min(1, (i / 56) ** 0.8);
    await c.ev(`window.__hud.set({ ready: false, loading: ${p} }); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
    if (i === 0) console.log(lang, 'loading', JSON.stringify(await c.ev(`window.__tr(${tr})`)));
    await c.shot(`${OUT}load_${lang}_${String(i).padStart(3, '0')}.jpg`);
  }
  await c.ev(`window.__hud.set({ ready: true, loading: 1, screen: 'home' }); new Promise(r => setTimeout(r, 600))`);
  console.log(lang, 'home', JSON.stringify(await c.ev(`window.__tr(${tr})`)));
  await c.sleep(200);
  await c.shot(`${OUT}home_${lang}.jpg`);
  await c.ev(`window.__hud.set({ screen: 'map', levelId: 'w01-01' }); new Promise(r => setTimeout(r, 900))`);
  console.log(lang, 'map', JSON.stringify(await c.ev(`window.__tr(${tr})`)));
  await c.sleep(200);
  await c.shot(`${OUT}map_${lang}.jpg`);
}
c.close();
