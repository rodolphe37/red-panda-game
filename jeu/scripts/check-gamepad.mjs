// Contrôle de la manette (`src/game/gamepad.ts`), lancé par `npm test` et la CI. Faute de vraie manette, la page reçoit une
// manette simulée (disposition standard) : `navigator.getGamepads` rend `window.__pad`, dont le script appuie les boutons
// et incline le stick. On vérifie :
// 1. à sa première connexion, le guide illustré s'ouvre une fois, et A le referme ;
// 2. dans les menus, la croix déplace la sélection (classe `pad-focus`), A appuie sur le bouton choisi ;
// 3. dans un niveau, le stick et la croix font marcher le panda, A le fait sauter, Start met en pause, B reprend ;
// 4. la manette coupée dans les réglages (`panda-aventurier.pad.v1`), elle ne fait plus rien.
import { chromium } from 'playwright';
import { createServer } from 'vite';

const vite = await createServer({
  server: { port: 5192, strictPort: false, host: '127.0.0.1', hmr: false, watch: null },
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

/** Page neuve, progression posée, manette simulée branchée avant le premier script du jeu. */
async function open(path, pad = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  context.setDefaultTimeout(90_000);
  const page = await context.newPage();
  await page.addInitScript(([pad]) => {
    localStorage.clear();
    localStorage.setItem('panda-aventurier.save.v1', JSON.stringify({ levels: {}, intro: true, trained: true }));
    localStorage.setItem('panda-aventurier.welcome', 'done');
    localStorage.setItem('panda-aventurier.install-dismissed', '1');
    localStorage.setItem('panda-aventurier.pad.v1', JSON.stringify(pad));
    window.__pad = {
      id: 'Manette d’essai (STANDARD GAMEPAD)', index: 0, connected: true, mapping: 'standard', timestamp: 0,
      axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })),
    };
    navigator.getGamepads = () => [window.__pad, null, null, null];
  }, [pad]);
  await page.goto(origin + path);
  await page.waitForFunction(() => document.querySelector('.stage') && !document.querySelector('.loading'));
  return { page, context };
}

const button = (page, i, down) => page.evaluate(([i, down]) => { window.__pad.buttons[i] = { pressed: down, touched: down, value: down ? 1 : 0 }; }, [i, down]);
const stick = (page, x) => page.evaluate(x => { window.__pad.axes[0] = x; }, x);
const wait = ms => new Promise(r => setTimeout(r, ms));
async function tap(page, i) { await button(page, i, true); await wait(150); await button(page, i, false); await wait(300); }
const A = 0, B = 1, START = 9, DOWN = 13, RIGHT = 15;

try {
  // 1 et 2 : accueil.
  {
    const { page, context } = await open('/');
    await page.evaluate(() => window.dispatchEvent(new Event('gamepadconnected')));
    await page.waitForSelector('.overlay.dialog .pad-guide', { timeout: 10_000 }).catch(() => {});
    ok(await page.locator('.overlay.dialog', { hasText: 'Manette détectée' }).count() === 1, 'première manette : le guide illustré s’ouvre');
    await tap(page, A);
    ok(await page.locator('.overlay.dialog').count() === 0, 'A referme le guide');
    await page.evaluate(() => window.dispatchEvent(new Event('gamepadconnected')));
    await wait(400);
    ok(await page.locator('.overlay.dialog').count() === 0, 'le guide ne se rouvre pas à la connexion suivante');
    const sel = () => page.evaluate(() => document.querySelector('.pad-focus')?.textContent?.trim() ?? '');
    await tap(page, DOWN);
    const first = await sel();
    await tap(page, DOWN);
    const second = await sel();
    ok(!!first && !!second && first !== second, `la croix déplace la sélection (${first || 'rien'} → ${second || 'rien'})`);
    ok(await page.evaluate(() => document.documentElement.classList.contains('gamepad-on')), 'la page sait que la manette a la main');
    // Réglages : A ouvre la fenêtre, B la referme.
    await page.evaluate(() => { const b = [...document.querySelectorAll('.home-menu button')].find(x => /Réglages/.test(x.textContent)); b?.focus(); b?.classList.add('pad-focus'); });
    await tap(page, A);
    ok(await page.locator('.overlay.settings').count() === 1, 'A appuie sur le bouton choisi (Réglages s’ouvre)');
    await tap(page, B);
    ok(await page.locator('.overlay.settings').count() === 0, 'B referme les réglages');
    await context.close();
  }

  // 3 : dans un niveau.
  {
    const { page, context } = await open('/?niveau=w01-01&tout', { guideSeen: true });
    await page.waitForFunction(() => window.__level?.player && window.__level.elapsed > 1 && !window.__level.paused);
    const x = () => page.evaluate(() => window.__level.player.x);
    // Temps de jeu, pas temps réel : sur la CI lente, 0,7 s d'horloge ne font parfois que quelques images.
    const play = async s => {
      const t0 = await page.evaluate(() => window.__level.elapsed);
      await page.waitForFunction(end => window.__level.elapsed >= end, t0 + s, { timeout: 20_000 }).catch(() => {});
    };
    let x0 = await x();
    await stick(page, 1); await play(0.7); await stick(page, 0); await wait(200);
    ok(await x() - x0 > 60, 'le stick fait marcher le panda');
    x0 = await x();
    await button(page, RIGHT, true); await play(0.7); await button(page, RIGHT, false); await wait(200);
    ok(await x() - x0 > 60, 'la croix fait marcher le panda');
    await wait(600);
    await button(page, A, true); await wait(120);
    ok(await page.evaluate(() => window.__level.player.vy < 0), 'A fait sauter le panda');
    await button(page, A, false); await wait(900);
    await tap(page, START);
    ok(await page.evaluate(() => window.__level.paused), 'Start met la partie en pause');
    await tap(page, B);
    ok(await page.evaluate(() => !window.__level.paused), 'B reprend la partie');
    await context.close();
  }

  // 4 : manette coupée.
  {
    const { page, context } = await open('/?niveau=w01-01&tout', { guideSeen: true, off: true });
    await page.waitForFunction(() => window.__level?.player && window.__level.elapsed > 1);
    const x0 = await page.evaluate(() => window.__level.player.x);
    await stick(page, 1); await wait(700); await stick(page, 0); await wait(200);
    ok(Math.abs(await page.evaluate(() => window.__level.player.x) - x0) < 2, 'manette coupée dans les réglages : elle ne fait plus rien');
    await context.close();
  }
} catch (e) {
  failures.push(`arrêt : ${e.message.split('\n')[0]}`);
  console.log(`✗ ${e.message.split('\n')[0]}`);
}

await browser.close();
await vite.close();
console.log(`\nManette : ${checks} vérifications, ${failures.length ? `${failures.length} problème(s).` : 'tout marche.'}`);
process.exit(failures.length ? 1 : 0);
