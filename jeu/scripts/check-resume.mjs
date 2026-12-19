// Contrôle de la reprise (0.98.1), lancé par `npm test` et la CI : « Jouer » ouvre la carte sur le niveau après le dernier
// fini, pas sur le plus avancé des niveaux ouverts. Cas du joueur (19 déc.) : le jeu fini, il passe en Difficile, refait W01-01 et
// W01-02, ferme l'application ; au retour, « Jouer » le menait au bonus 10 au lieu de W01-03. On vérifie :
// 1. sans niveau en cours gardé (sauvegarde d'avant la 0.98.1), la carte s'ouvre sur le plus avancé (le bonus 10) ;
//    W10-20 fini (pas de suivant dans sa liste), la reprise va au bonus 1 ;
// 2. après W01-02 fini puis l'application rouverte, sur W01-03 (même s'il est déjà fait) ; après le bonus 10, le monde 1 ;
// 3. un niveau seulement touché sur la carte ne déplace pas la reprise ; un niveau lancé sans être fini, si ;
// 4. un niveau gardé qui n'est plus ouvert (autre progression chargée) est oublié : le plus avancé ;
// 5. la progression effacée, le niveau gardé est oublié : la carte repart du premier niveau.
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

  // 4. Une progression où W04-07 n'est pas ouvert (seulement W01-01 et W01-02 finis).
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
