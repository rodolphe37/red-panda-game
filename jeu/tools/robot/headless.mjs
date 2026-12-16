// Le robot clavier (robot.js) sans fenêtre : le jeu est servi par Vite en développement et ouvert dans Chromium sans tête
// (Playwright), comme pour `scripts/check-screens.mjs`. Plusieurs pages jouent en même temps.
//
//   node tools/robot/headless.mjs w01-01 w02-12          # tous les styles, 3 retards × 5 départs (comme `campaign`)
//   node tools/robot/headless.mjs --tout                 # les 54 niveaux qui ne sont pas des arènes
//   node tools/robot/headless.mjs w01-03 --vite          # 3 styles, sans retard, un seul départ
//   options : --styles lanterne,sauteur  --delays 0,3  --waits 0,51  --pages 6  --why (détail des dégâts)
//             --pouvoirs : chaque partie avec tous les pouvoirs allumés (`game/powers.ts`) ; sinon, sans aucun
//             --difficile, --facile : le mode de difficulté (`game/difficulty.ts`) ; sinon, Normal
//             --parcours haut,bas : carte bonus, les étages joués (`level.routes`) ; sinon, les trois
//             --bonus : les dix niveaux de la carte bonus
//   Le bilan dit, pour chaque niveau qui cache un objet à pouvoir, combien de parties l'ont ramassé (détours).
//
// Un niveau fait main allongé (`level.segments`) se joue passage par passage : le robot part juste avant chacun et doit
// en sortir (le reste du niveau n'a pas de parcours écrit), plus la visite de sa pièce secrète si elle est hors des passages. Un niveau en tronçons se joue d'un bout à l'autre.
// Une partie réussie : finie, sans dégât ni retour à la balise. Code de sortie 1 s'il y en a une qui ne l'est pas.
import { chromium } from 'playwright';
import { createServer } from 'vite';

const argv = process.argv.slice(2);
const flag = name => argv.includes(name);
const opt = (name, def) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : def; };
const list = (name, def) => opt(name, def).split(',').filter(Boolean);
const quick = flag('--vite');
const styles = list('--styles', 'lanterne,sauteur,fonceur');
const delays = list('--delays', quick ? '0' : '0,3,11').map(Number);
const waits = list('--waits', quick ? '0' : '0,24,51,87,126').map(Number);
const pages = Number(opt('--pages', '6'));
const why = flag('--why');
// `--trace 30` : la position du panda tous les 30 pas, affichée pour une partie ratée.
const trace = Number(opt('--trace', '0'));
const powers = flag('--pouvoirs');
const mode = flag('--difficile') ? 'hard' : flag('--facile') ? 'easy' : 'normal';
const named = argv.filter((a, i) => !a.startsWith('--') && !['--styles', '--delays', '--waits', '--pages', '--parcours', '--trace'].includes(argv[i - 1]));
const parcours = opt('--parcours', '') ? list('--parcours', '') : null;

const vite = await createServer({
  server: { port: 5191, strictPort: false, host: '127.0.0.1', hmr: false, watch: null },
  cacheDir: 'node_modules/.vite-robot', logLevel: 'error', clearScreen: false,
  optimizeDeps: { entries: ['index.html', 'src/**/*.{ts,tsx}'] },
});
vite.restart = async () => {};
await vite.listen();
const origin = vite.resolvedUrls.local[0].replace(/\/$/, '');

let ids = named;
if (flag('--bonus')) {
  const { BONUS_LEVELS } = await vite.ssrLoadModule('/src/game/level/index.ts');
  ids = [...ids, ...BONUS_LEVELS.map(l => l.id)];
} else if (flag('--tout') || !ids.length) {
  const { LEVELS } = await vite.ssrLoadModule('/src/game/level/index.ts');
  ids = LEVELS.filter(l => !l.guardian).map(l => l.id);
}

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const context = await browser.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
await context.route('**/api/**', route => route.fulfill({ status: 404, body: '' }));

async function openPage() {
  const page = await context.newPage();
  await page.addInitScript(() => {
    localStorage.setItem('panda-aventurier.save.v1', JSON.stringify({ levels: {}, intro: true, trained: true }));
    localStorage.setItem('panda-aventurier.welcome', 'done');
    localStorage.setItem('panda-aventurier.install-dismissed', '1');
  });
  page.on('pageerror', e => console.error(`  erreur JavaScript : ${e.message}`));
  await page.goto(`${origin}/?niveau=${ids[0]}&tout=1`);
  await page.waitForFunction(() => window.__level?.player, null, { timeout: 120_000 });
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  return page;
}

// Les parties : chaque niveau (ou chaque passage d'un niveau allongé), chaque style, chaque retard, chaque départ.
const jobs = [];
{
  const page = await openPage();
  for (const id of ids) {
    const segs = await page.evaluate(async ({ id, mode }) => {
      const robot = await import('/tools/robot/robot.js');
      await robot.load(id, false, mode);
      const L = window.__level, m = L.level.room;
      if (!L.level.plan) return [];
      // Carte bonus : un parcours par étage, joué d'un bout à l'autre.
      if (L.level.routes) return Object.keys(L.level.routes).map(route => ({ route }));
      const segs = L.level.segments ?? [null];
      // Niveau fait main allongé dont la pièce secrète est hors des passages : sa visite se joue à part, de quatre cases
      // avant l'entrée à trois cases après.
      const hole = m ? (m.col + 0.5) * 48 : 0;
      if (m && segs[0] && !segs.some(sg => hole > sg.x0 && hole < sg.x1)) segs.push({ x0: hole - 4 * 48, x1: hole + 3 * 48 });
      return segs;
    }, { id, mode });
    if (!segs.length) { console.log(`${id} : pas de parcours écrit, rien à jouer`); continue; }
    for (const seg of segs) {
      if (seg?.route && parcours && !parcours.includes(seg.route)) continue;
      for (const style of styles) for (const delay of delays) for (const wait of waits) jobs.push({ id, seg, style, delay, wait });
    }
  }
  await page.close();
}
console.log(`${jobs.length} parties sur ${ids.length} niveau(x), ${pages} pages, ${powers ? 'tous les pouvoirs allumés' : 'sans aucun pouvoir'}, mode ${{ easy: 'Facile', normal: 'Normal', hard: 'Difficile' }[mode]}\n`);

const results = [];
let next = 0, done = 0;
const t0 = Date.now();
async function worker() {
  const page = await openPage();
  while (next < jobs.length) {
    const job = jobs[next++];
    const r = await page.evaluate(async ({ id, seg, style, delay, wait, why, trace, powers, mode }) => {
      const robot = await import('/tools/robot/robot.js');
      await robot.load(id, powers, mode);
      // Un étage de la carte bonus est deux fois plus long qu'un niveau : la partie a plus de temps.
      const res = await robot.run({ style, delay, wait, why, ...(trace ? { trace } : {}), ...(seg?.route ? { route: seg.route, max: 1500 } : seg ? { from: seg.x0, to: seg.x1 } : {}) });
      return { ...res, text: robot.line(res) };
    }, { ...job, why, trace, powers, mode });
    results.push(r);
    done++;
    const good = r.ok && !r.hurts && !r.deaths;
    if (!good) {
      console.log(`✗ ${r.text}`);
      if (why && r.why) for (const w of r.why) console.log(w.split('\n').map(l => `      ${l}`).join('\n'));
      if (r.trace) console.log(r.trace.map(l => `      ${l}`).join('\n'));
    }
    if (done % 25 === 0) console.log(`  … ${done}/${jobs.length} (${Math.round((Date.now() - t0) / 1000)} s)`);
  }
  await page.close();
}
try {
  await Promise.all(Array.from({ length: Math.min(pages, jobs.length) }, worker));
} finally {
  await browser.close();
  await vite.close();
}

// Bilan par niveau.
const by = new Map();
for (const r of results) {
  const k = r.level;
  const b = by.get(k) ?? { n: 0, ok: 0, clean: 0, times: [], frags: 0, power: 0 };
  b.n++; if (r.ok) b.ok++; if (r.ok && !r.hurts && !r.deaths) b.clean++; b.times.push(r.time);
  if (r.power) b.power++;
  // Fragments : le meilleur de chaque parcours joué (étage de la carte bonus, passage, ou niveau entier), additionnés.
  const part = r.route ?? (r.from != null ? `p${Math.round(r.from)}` : '');
  b.best ??= new Map();
  b.best.set(part, Math.max(b.best.get(part) ?? 0, r.fragments ?? 0));
  by.set(k, b);
}
console.log('');
let bad = 0;
for (const [id, b] of by) {
  const lo = Math.min(...b.times), hi = Math.max(...b.times);
  const frags = [...b.best.values()].reduce((a, v) => a + v, 0);
  console.log(`${b.clean === b.n ? '✓' : '✗'} ${id} : ${b.ok}/${b.n} finies, ${b.clean}/${b.n} sans dégât, ${lo} à ${hi} s, ${frags} fragment(s) au mieux${b.power ? `, objet à pouvoir ramassé ${b.power} fois` : ''}`);
  bad += b.n - b.clean;
}
console.log(`\n${results.length} parties, ${bad} avec un dégât, un retour à la balise ou pas finies (${Math.round((Date.now() - t0) / 1000)} s).`);
process.exit(bad ? 1 : 0);
