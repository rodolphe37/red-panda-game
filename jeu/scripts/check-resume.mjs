// Contrôle de la reprise (0.98.1), lancé par `npm test` et la CI : « Jouer » ouvre la carte sur le niveau après le dernier
// fini, pas sur le plus avancé des niveaux ouverts. Cas du joueur (19 déc.) : le jeu fini, il passe en Difficile, refait W01-01 et
// W01-02, ferme l'application ; au retour, « Jouer » le menait au bonus 10 au lieu de W01-03. On vérifie :
// 1. sans niveau en cours gardé (sauvegarde d'avant la 0.98.1), la carte s'ouvre sur le plus avancé (le bonus 10) ;
//    W10-20 fini (pas de suivant dans sa liste), la reprise va au bonus 1 ;
// 2. après W01-02 fini puis l'application rouverte, sur W01-03 (même s'il est déjà fait) ; après le bonus 10, le monde 1 ;
// 3. un niveau seulement touché sur la carte ne déplace pas la reprise ; un niveau lancé sans être fini, si ; en passant
//    d'un monde à l'autre par les flèches, le retour sur le monde du niveau en cours y ramène le panda ;
// 4. un niveau gardé qui n'est plus ouvert (autre progression chargée) est oublié : le plus avancé ;
// 5. la progression effacée, le niveau gardé est oublié : la carte repart du premier niveau ;
// 6. (0.99.0) la pastille du mode en haut à droite de l'accueil, qui ouvre Réglages → Jeu sur la section Difficulté,
//    et sa légende sur les boutons de ces réglages.
import { chromium } from 'playwright';
import { createServer } from 'vite';

const vite = await createServer({
  server: { port: 5193, strictPort: false, host: '127.0.0.1', hmr: false, watch: null },
  cacheDir: 'node_modules/.vite-screens', logLevel: process.env.VITE_LOG ?? 'error', clearScreen: false,
  optimizeDeps: { entries: ['index.html', 'src/**/*.{ts,tsx}'] },
});
vite.restart = async () => {};
await vite.listen();
const origin = vite.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const failures = [];
let checks = 0;
const ok = (cond, what) => { checks++; if (!cond) failures.push(what); console.log(`${cond ? '✓' : '✗'} ${what}`); };

const SAVE = 'panda-aventurier.save.v1', CURRENT = 'panda-aventurier.current.v1';

/** Page prête (accueil passé une fois, pas d'installation proposée) ; le stockage reste d'un chargement à l'autre. */
async function open() {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  context.setDefaultTimeout(90_000);
  // Pas de serveur du jeu pendant ce contrôle : les réglages demandent la version publiée (`/api/health`), on y répond
  // ici, comme check-screens, sans quoi Vite écrit une erreur de proxy dans le journal de la CI (0.99.1).
  await context.route('**/api/**', route => new URL(route.request().url()).pathname === '/api/health'
    ? route.fulfill({ json: { ok: true, version: 'test' } }) : route.fulfill({ status: 503, body: '' }));
  const page = await context.newPage();
  await page.addInitScript(() => {
    if (sessionStorage.getItem('prepared')) return;
    sessionStorage.setItem('prepared', '1');
    localStorage.clear();
    localStorage.setItem('panda-aventurier.save.v1', JSON.stringify({ levels: {}, intro: true, trained: true }));
    localStorage.setItem('panda-aventurier.welcome', 'done');
    localStorage.setItem('panda-aventurier.install-dismissed', '1');
  });
  await page.goto(origin + '/');
  await ready(page);
  return { page, context };
}
const ready = page => page.waitForFunction(() => document.querySelector('.stage') && !document.querySelector('.loading'));
/** Ferme l'application et la rouvre (le stockage reste). */
async function relaunch(page) { await page.reload(); await ready(page); }
/** « Jouer » de l'accueil, puis le niveau sur lequel la carte est ouverte. */
async function play(page) {
  await page.locator('.home-menu button', { hasText: 'Jouer' }).first().click();
  await page.waitForFunction(async () => (await import('/src/game/store.ts')).hud.get().screen === 'map');
  return page.evaluate(async () => (await import('/src/game/store.ts')).hud.get().levelId);
}

try {
  const { page, context } = await open();
  const { ids, bonus } = await page.evaluate(async () => {
    const { LEVELS, BONUS_LEVELS } = await import('/src/game/level/index.ts');
    return { ids: LEVELS.map(l => l.id), bonus: BONUS_LEVELS.map(l => l.id) };
  });
  const done = { done: true, fragments: [true, true, true], noHurt: true, bestTime: 60, bestFireflies: 10 };
  // Le jeu fini (200 niveaux et carte bonus), la fin vue, en mode Difficile.
  const finished = JSON.stringify({ levels: Object.fromEntries([...ids, ...bonus].map(id => [id, done])), intro: true, trained: true, finale: true, bonusOpen: true });
  await page.evaluate(([k, v, c]) => { localStorage.setItem(k, v); localStorage.removeItem(c); }, [SAVE, finished, CURRENT]);
  await relaunch(page);
  const first = await play(page);
  ok(first === bonus.at(-1), `1. rien de gardé : la carte s'ouvre sur le plus avancé, ${bonus.at(-1)} (${first})`);

  // 1 bis. W10-20 fini (pas de suivant dans les 200 niveaux) : la reprise va au bonus 1, que sa fin vient d'ouvrir.
  const w10 = JSON.stringify({ levels: Object.fromEntries(ids.map(id => [id, done])), intro: true, trained: true });
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [SAVE, w10]);
  await relaunch(page);
  await page.evaluate(async last => {
    const { hud } = await import('/src/game/store.ts');
    hud.set({ screen: 'game', levelId: last });
    hud.set({ results: { ...(hud.get().results ?? {}), levelId: last, next: null } });
  }, ids.at(-1));
  await relaunch(page);
  const after = await play(page);
  ok(after === bonus[0], `1 bis. W10-20 fini, application rouverte : ${bonus[0]} (${after})`);
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [SAVE, finished]);
  await relaunch(page);

  // 2. W01-01 et W01-02 refaits : la fenêtre « Niveau terminé » de W01-02 (son niveau suivant est W01-03), puis fermeture.
  await page.evaluate(async ([a, b]) => {
    const { hud } = await import('/src/game/store.ts');
    hud.set({ screen: 'game', levelId: a });
    hud.set({ levelId: b });
    hud.set({ results: { ...(hud.get().results ?? {}), levelId: b, next: 'w01-03' } });
  }, [ids[0], ids[1]]);
  await relaunch(page);
  const second = await play(page);
  ok(second === 'w01-03', `2. W01-02 fini, application rouverte : la carte s'ouvre sur W01-03 (${second})`);

  // 2 bis. Le bonus 10 fini (pas de suivant) : la reprise repart du monde 1.
  await page.evaluate(async last => {
    const { hud } = await import('/src/game/store.ts');
    hud.set({ screen: 'game', levelId: last });
    hud.set({ results: { ...(hud.get().results ?? {}), levelId: last, next: null } });
  }, bonus.at(-1));
  await relaunch(page);
  const looped = await play(page);
  ok(looped === ids[0], `2 bis. bonus 10 fini, application rouverte : ${ids[0]} (${looped})`);
  await page.evaluate(async () => {
    const { hud } = await import('/src/game/store.ts');
    hud.set({ screen: 'game', levelId: 'w01-02' });
    hud.set({ results: { ...(hud.get().results ?? {}), levelId: 'w01-02', next: 'w01-03' } });
  });

  // 3. Un niveau seulement touché sur la carte ne compte pas ; un niveau lancé sans être fini, si.
  await relaunch(page);
  await play(page);
  await page.evaluate(async () => (await import('/src/game/store.ts')).hud.set({ levelId: 'w05-02' }));
  await relaunch(page);
  const touched = await play(page);
  ok(touched === 'w01-03', `3. W05-02 touché sur la carte sans être joué : la reprise reste sur W01-03 (${touched})`);
  await page.evaluate(async () => (await import('/src/game/store.ts')).hud.set({ screen: 'game', levelId: 'w04-07' }));
  await relaunch(page);
  const third = await play(page);
  ok(third === 'w04-07', `3 bis. W04-07 lancé, application fermée avant la fin : W04-07 (${third})`);

  // 3 ter. (0.99.2) Le jeu fini, W01-04 refait : la carte s'ouvre sur W01-05 ; monde suivant par sa flèche, puis retour
  // au monde 1 : le panda revient sur W01-05 (il allait sur W01-01, tout étant déjà terminé).
  await page.evaluate(async () => {
    const { hud } = await import('/src/game/store.ts');
    hud.set({ screen: 'game', levelId: 'w01-04' });
    hud.set({ results: { ...(hud.get().results ?? {}), levelId: 'w01-04', next: 'w01-05' } });
  });
  await relaunch(page);
  const start = await play(page);
  const current = () => page.evaluate(async () => (await import('/src/game/store.ts')).hud.get().levelId);
  await page.locator('.map-world.next').click();
  const away = await current();
  await page.locator('.map-world.prev').click();
  const back = await current();
  ok(start === 'w01-05' && away.startsWith('w02') && back === 'w01-05', `3 ter. monde 2 par la flèche puis retour au monde 1 : le panda revient sur W01-05 (${start} → ${away} → ${back})`);

  // 4. Une progression où le niveau gardé n'est pas ouvert (seulement W01-01 et W01-02 finis).
  const early = JSON.stringify({ levels: { [ids[0]]: done, [ids[1]]: done }, intro: true, trained: true });
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [SAVE, early]);
  await relaunch(page);
  const fourth = await play(page);
  ok(fourth === 'w01-03', `4. niveau gardé fermé dans cette progression : le plus avancé, W01-03 (${fourth})`);

  // 5. Progression effacée : plus rien de gardé, la carte s'ouvre sur le premier niveau.
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [SAVE, finished]);
  await relaunch(page);
  await page.evaluate(async () => (await import('/src/game/save.ts')).resetSave());
  ok(await page.evaluate(k => localStorage.getItem(k), CURRENT) === null, '5. progression effacée : le niveau où reprendre est oublié');
  await relaunch(page);
  const fifth = await play(page);
  ok(fifth === ids[0], `5 bis. puis application rouverte : ${ids[0]} (${fifth})`);

  // 6. Pastille du mode sur l'accueil (0.99.0) : en haut à droite, la couleur du mode choisi, la même que sur son bouton
  //    dans Réglages → Jeu ; elle suit un changement de mode fait dans les réglages.
  const dot = () => page.evaluate(() => {
    const p = document.querySelector('.home-mode'), d = p?.querySelector('.mode-dot');
    if (!p || !d) return null;
    const r = p.getBoundingClientRect(), s = document.querySelector('.stage').getBoundingClientRect();
    return { text: p.textContent.trim(), cls: d.className, color: getComputedStyle(d).backgroundColor, topRight: r.right > s.left + s.width * .8 && r.top < s.top + s.height * .15 };
  });
  await page.evaluate(async () => (await import('/src/game/store.ts')).hud.set({ screen: 'home' }));
  const colors = { easy: 'rgb(95, 166, 90)', normal: 'rgb(233, 169, 58)', hard: 'rgb(200, 68, 43)' };
  for (const [m, name] of [['hard', 'Difficile'], ['easy', 'Facile'], ['normal', 'Normal']]) {
    await page.evaluate(async m => {
      const { hud } = await import('/src/game/store.ts');
      const { setMode } = await import('/src/game/difficulty.ts');
      hud.set({ settings: true });
      await new Promise(r => setTimeout(r, 300));
      setMode(m);
      hud.set({ settings: false });
      await new Promise(r => setTimeout(r, 300));
    }, m);
    const d = await dot();
    ok(!!d && d.text === name && d.cls.includes(m) && d.color === colors[m] && d.topRight, `6. accueil, mode ${name} : pastille ${colors[m]} en haut à droite (${JSON.stringify(d)})`);
  }
  // Toucher la pastille ouvre Réglages → Jeu, la section Difficulté en haut du contenu.
  await page.evaluate(async () => (await import('/src/game/store.ts')).hud.set({ settings: false }));
  await page.locator('.home-mode').click();
  await page.waitForSelector('.mode-choice');
  await page.waitForTimeout(300);
  const opened = await page.evaluate(() => {
    const tab = document.querySelector('[role="tab"][aria-selected="true"]')?.textContent.trim();
    const sec = document.querySelector('.mode-choice').closest('section'), box = sec.closest('.tab-pane');
    return { tab, top: Math.round(sec.getBoundingClientRect().top - box.getBoundingClientRect().top) };
  });
  ok(opened.tab === 'Jeu' && Math.abs(opened.top) <= 4, `6 ter. la pastille ouvre Réglages → Jeu sur la section Difficulté (${JSON.stringify(opened)})`);
  // Légende : chaque bouton de mode des réglages porte sa pastille, de la même couleur, non ternie.
  const legend = await page.evaluate(() => [...document.querySelectorAll('.mode-choice button')].map(b => {
    const d = b.querySelector('.mode-dot');
    return { name: b.textContent.trim(), color: d && getComputedStyle(d).backgroundColor, filter: getComputedStyle(b).filter };
  }));
  ok(legend.length === 3 && legend.every((b, i) => b.color === Object.values(colors)[i] && b.filter === 'none'),
    `6 bis. réglages : Facile, Normal, Difficile portent leur pastille, sans filtre qui la ternisse (${JSON.stringify(legend)})`);
  await context.close();
} catch (e) {
  failures.push(String(e?.stack ?? e));
  console.log(e);
} finally {
  await browser.close();
  await vite.close();
}

console.log(`\n${checks - failures.length}/${checks} contrôles de la reprise réussis`);
if (failures.length) { console.log('Échecs :\n- ' + failures.join('\n- ')); process.exit(1); }
