// Contrôle des écrans, lancé par `npm test` et la CI. Le jeu est ouvert dans Chromium sans tête (Playwright), servi par
// Vite en développement (les raccourcis `?niveau`, `?tout`, `?accueil`, `?installer`, `?rappel` n'existent qu'en développement), à
// quatre tailles : iPhone 12 et Android couchés, un petit téléphone couché, un ordinateur. Sur chaque écran et chaque
// fenêtre on vérifie :
// 1. ni la page, ni #root, ni .app, ni .stage n'ont défilé (0.52.0 à 0.55.1 : le carnet faisait remonter la scène de
//    42 px, haut des fenêtres coupé et bande noire en bas) ;
// 2. la scène remplit l'écran d'un téléphone couché, et reste centrée ailleurs ;
// 3. chaque fenêtre (.card) et son bandeau de titre sont entiers dans la scène, et chaque bouton visible est dans l'écran
//    (sauf dans un contenu qui défile) ;
// 4. chaque croix de fermeture est posée sur le coin haut droit de son cadre, son centre dedans (0.55.1 : la croix de la
//    fenêtre d'installation était sortie du cadre) ;
// 5. dans un niveau, les boutons tactiles sont visibles et rien ne les recouvre, y compris quand l'un d'eux bat.
// Et les dix niveaux bonus n'affichent aucune image manquante (0.93.1).
// Et l'accueil des nouveaux joueurs se déroule étape par étape, rappel du jour compris (`?rappel` fait comme si les
// notifications étaient possibles : pas de service worker en développement).
// Le serveur de sauvegarde est simulé dans le navigateur : ses fenêtres s'ouvrent sans lui.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const SIZES = [
  { name: 'iPhone 12 couché', width: 844, height: 390, phone: true },
  { name: 'Android couché', width: 915, height: 412, phone: true },
  { name: 'petit téléphone couché', width: 760, height: 342, phone: true },
  { name: 'ordinateur', width: 1280, height: 800, phone: false },
];
/** Écart toléré, en pixels CSS (arrondis du navigateur). */
const EPS = 1.5;
/** Distance maximale entre le centre d'une croix et le coin haut droit de son cadre. */
const CORNER = 30;

const SAVE_KEY = 'panda-aventurier.save.v1';
const WELCOME_KEY = 'panda-aventurier.welcome';
const INSTALL_KEY = 'panda-aventurier.install-dismissed';
const REMINDER_KEY = 'panda-aventurier.reminder';

// Cache à part : le script ne dérange pas un serveur de développement en marche.
const vite = await createServer({
  server: { port: 5190, strictPort: false, host: '127.0.0.1', hmr: false, watch: null },
  cacheDir: 'node_modules/.vite-screens', logLevel: process.env.VITE_LOG ?? 'error', clearScreen: false,
  // Toutes les dépendances préparées dès le départ : une dépendance découverte en cours de route fait recharger la page.
  optimizeDeps: { entries: ['index.html', 'src/**/*.{ts,tsx}'] },
});
// vite.config.ts relance le serveur quand package.json change (pour relire le numéro de version) : pendant le contrôle, une
// version montée ailleurs rechargerait les pages en pleine vérification. Le serveur du contrôle ne se relance donc jamais.
vite.restart = async () => {};
await vite.listen();
const origin = vite.resolvedUrls.local[0].replace(/\/$/, '');

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const failures = [];
let checks = 0;

/** Mesures prises dans la page ; renvoie la liste des problèmes. */
function measure({ phone, eps, corner }) {
  const out = [];
  const vw = window.innerWidth, vh = window.innerHeight;
  const r = el => el.getBoundingClientRect();
  const fmt = n => Math.round(n * 10) / 10;
  const visible = el => {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const b = r(el);
    return b.width > 0 && b.height > 0;
  };
  const name = el => {
    const label = el.getAttribute('aria-label') || el.textContent.trim().slice(0, 30);
    return `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}${label ? ` « ${label} »` : ''}`;
  };

  // 1. Rien ne défile hors des contenus prévus pour.
  if (window.scrollX || window.scrollY) out.push(`la page a défilé de ${window.scrollX}, ${window.scrollY} px`);
  for (const sel of ['#root', '.app', '.stage']) {
    const el = document.querySelector(sel);
    if (el && (el.scrollTop || el.scrollLeft)) out.push(`${sel} a défilé de ${el.scrollLeft}, ${el.scrollTop} px`);
  }

  for (const shift of window.__shifts?.splice(0) ?? []) out.push(`${shift} (puis remis en place)`);

  // 2. La scène : dans l'écran, pleine hauteur sur un téléphone couché, centrée ailleurs.
  const stage = document.querySelector('.stage');
  if (!stage) return [...out, 'pas de scène (.stage)'];
  const s = r(stage);
  if (s.top < -eps || s.left < -eps || s.bottom > vh + eps || s.right > vw + eps) {
    out.push(`scène hors de l'écran : ${fmt(s.left)}, ${fmt(s.top)} → ${fmt(s.right)}, ${fmt(s.bottom)} pour ${vw} × ${vh}`);
  }
  if (phone && stage.classList.contains('wide') && (Math.abs(s.top) > eps || Math.abs(s.bottom - vh) > eps)) {
    out.push(`la scène ne remplit pas la hauteur de l'écran : de ${fmt(s.top)} à ${fmt(s.bottom)} px sur ${vh}`);
  }
  if (Math.abs(s.top - (vh - s.bottom)) > eps + 1) out.push(`scène décentrée : ${fmt(s.top)} px au-dessus, ${fmt(vh - s.bottom)} px en dessous`);
  const inStage = b => b.top >= s.top - eps && b.left >= s.left - eps && b.bottom <= s.bottom + eps && b.right <= s.right + eps;
  const inScreen = b => b.top >= -eps && b.left >= -eps && b.bottom <= vh + eps && b.right <= vw + eps;

  // 3. Fenêtres entières, bandeau compris ; boutons dans l'écran.
  for (const card of document.querySelectorAll('.card')) {
    if (!visible(card)) continue;
    const title = card.querySelector(':scope > .card-title')?.textContent.trim() ?? '';
    for (const el of [card, card.querySelector(':scope > .card-title')]) {
      if (!el || !visible(el)) continue;
      const b = r(el);
      if (!inStage(b)) out.push(`fenêtre « ${title} » coupée (${el === card ? 'cadre' : 'bandeau'}) : ${fmt(b.top)} → ${fmt(b.bottom)} px, scène ${fmt(s.top)} → ${fmt(s.bottom)}`);
    }
  }
  for (const el of document.querySelectorAll('.install-panel, .prompt, .hud-notice')) {
    if (visible(el) && !inStage(r(el))) out.push(`${name(el)} sort de la scène`);
  }
  const scrolls = el => {
    for (let p = el.parentElement; p && p !== stage; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return true;
    }
    return false;
  };
  for (const b of document.querySelectorAll('button')) {
    if (!visible(b) || scrolls(b) || b.closest('.tuning')) continue;
    if (!inScreen(r(b))) { const x = r(b); out.push(`bouton hors de l'écran : ${name(b)} (${fmt(x.left)}, ${fmt(x.top)} → ${fmt(x.right)}, ${fmt(x.bottom)})`); }
  }

  // 4. Croix sur le coin de leur cadre : centre dans le cadre (bordure dessinée comprise), près du coin haut droit.
  for (const [btn, frame] of [['.card-close', '.card'], ['.install-close', '.install-panel']]) {
    for (const x of document.querySelectorAll(btn)) {
      if (!visible(x)) continue;
      const f = x.closest(frame) ?? x.parentElement.querySelector(frame);
      if (!f) { out.push(`${btn} sans son cadre ${frame}`); continue; }
      const b = r(x), c = r(f);
      const cx = (b.left + b.right) / 2, cy = (b.top + b.bottom) / 2;
      const d = Math.hypot(cx - c.right, cy - c.top);
      const border = Math.max(parseFloat(getComputedStyle(f).borderTopWidth) || 0, parseFloat(getComputedStyle(f).borderRightWidth) || 0);
      if (cx > c.right + eps || cy < c.top - eps || d > border + corner) {
        out.push(`croix ${btn} hors du coin de son cadre : centre à ${fmt(cx - c.right)}, ${fmt(cy - c.top)} px du coin haut droit`);
      }
    }
  }

  // 5. Boutons tactiles : visibles, opaques, dans l'écran, rien par-dessus (hors pause et résultats, dont la fenêtre les
  //    couvre exprès).
  const covered = [...document.querySelectorAll('.overlay')].some(visible);
  for (const pad of document.querySelectorAll('.pad')) {
    const b = r(pad);
    const label = pad.getAttribute('aria-label') || pad.querySelector('[data-dir]')?.dataset.dir || 'bouton';
    if (!pad.checkVisibility({ visibilityProperty: true }) || b.width < 20 || b.height < 20) { out.push(`bouton tactile « ${label} » invisible`); continue; }
    if (Number(getComputedStyle(pad).opacity) < 0.5) out.push(`bouton tactile « ${label} » presque transparent`);
    if (!inScreen(b)) out.push(`bouton tactile « ${label} » hors de l'écran`);
    const top = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2);
    if (!covered && top && !pad.contains(top) && !top.closest('.touch-left') && !top.closest('.tuto-hand')) out.push(`bouton tactile « ${label} » recouvert par ${name(top)}`);
  }
  return out;
}

/** Un navigateur à une taille ; ses pages partagent le cache (les images ne sont chargées qu'une fois). */
async function device(size) {
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1,
    isMobile: size.phone, hasTouch: size.phone, locale: 'fr-FR',
  });
  // Les attentes mesurent la mise en page, pas la vitesse : deux pages en rendu logiciel, sur une machine déjà occupée
  // (la CI, ou un poste où tournent l'aperçu et le robot), mettaient parfois plus de 30 s (le délai de Playwright) à
  // montrer un écran, et le parcours de l'ordinateur échouait sans rien de cassé (0.86.6). Un écran vraiment absent
  // échoue toujours, au bout de 90 s.
  context.setDefaultTimeout(90_000);
  // Serveur de sauvegarde simulé : il répond présent et accepte les envois.
  await context.route('**/api/**', route => {
    const url = new URL(route.request().url());
    if (url.pathname === '/api/health') return route.fulfill({ json: { ok: true, version: 'test' } });
    if (url.pathname.startsWith('/api/backup') && route.request().method() === 'PUT') return route.fulfill({ json: { at: Date.now() } });
    return route.fulfill({ status: 404, body: '' });
  });
  return context;
}

/** Une page neuve, avec une progression donnée (posée avant le premier script de la page, une seule fois). */
async function open(context, { path = '/', save = { levels: {}, intro: true, trained: true }, welcome = 'done', install = true, holdEntry = false, holdMap = false } = {}) {
  const page = await context.newPage();
  // `holdEntry` : la carte d'entrée du niveau reste affichée jusqu'à `window.__holdEntry = false` (jeu en développement).
  // Sans cela, sur la machine de la CI, la page peut être si lente que la carte (3 s) est passée avant qu'on la cherche.
  if (holdEntry) await page.addInitScript(() => { window.__holdEntry = true; });
  // `holdMap` : l'écran de chargement de la carte reste affiché jusqu'à `window.__holdMapLoading = false` (0.87.1 : sur la
  // CI lente, il pouvait être passé avant que le contrôle le cherche).
  if (holdMap) await page.addInitScript(() => { window.__holdMapLoading = true; });
  await page.addInitScript(([saveKey, save, welcomeKey, welcome, installKey, install]) => {
    if (sessionStorage.getItem('__screens')) return;
    sessionStorage.setItem('__screens', '1');
    localStorage.clear();
    localStorage.setItem(saveKey, JSON.stringify(save));
    if (welcome) localStorage.setItem(welcomeKey, welcome);
    if (install) localStorage.setItem(installKey, '1');
  }, [SAVE_KEY, save, WELCOME_KEY, welcome, INSTALL_KEY, install]);
  // Relevé de tout défilement de la page ou de la scène, posé avant les scripts du jeu : game/pinPage.ts remet tout à zéro
  // dans la même image, la mesure seule ne verrait plus rien, alors que le joueur, lui, voit le jeu sauter.
  await page.addInitScript(() => {
    window.__shifts = [];
    document.addEventListener('scroll', e => {
      const t = e.target === document ? document.scrollingElement : e.target;
      if (!(t instanceof Element) || !t.matches('html, body, #root, .app, .stage')) return;
      if (t.scrollTop || t.scrollLeft) window.__shifts.push(`${t.matches('html, body') ? 'la page' : t.id ? '#' + t.id : '.' + t.className.split(' ')[0]} a défilé de ${t.scrollLeft}, ${t.scrollTop} px`);
    }, { capture: true });
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  pageErrors.set(page, errors);
  await page.goto(origin + path);
  await page.waitForFunction(() => document.querySelector('.stage') && !document.querySelector('.loading'), null, { timeout: 90_000 });
  // Une fois le jeu chargé, la page ne doit plus jamais se recharger d'elle-même.
  page.on('framenavigated', frame => { if (frame === page.mainFrame()) errors.push('la page s\'est rechargée toute seule'); });
  // Une page sans tête ne reçoit jamais le focus, et Phaser ralentit alors son horloge (une image de 16 ms au plus) : les
  // minuteries du jeu, comme l'écran de fin de niveau, mettraient des dizaines de secondes. Un joueur a la fenêtre au premier
  // plan : on le lui dit.
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  return { page, errors };
}

/** Erreurs JavaScript et rechargements de chaque page, signalés à la vérification suivante. */
const pageErrors = new WeakMap();

async function check(page, size, label) {
  checks++;
  const problems = await page.evaluate(measure, { phone: size.phone, eps: EPS, corner: CORNER });
  problems.push(...(pageErrors.get(page) ?? []).splice(0).map(e => e.startsWith('la page') ? e : `erreur JavaScript : ${e}`));
  if (problems.length) failures.push({ where: `${size.name} · ${label}`, problems });
  return problems;
}

/** Laisse l'écran se poser : un court délai (rendu React, sons), puis la fin de toutes les animations CSS qui ne bouclent pas. */
async function settle(page, ms = 400) {
  await page.waitForTimeout(ms);
  await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || a.effect?.getComputedTiming().iterations === Infinity), null, { timeout: 30_000 });
}
const button = (page, name) => page.getByRole('button', { name, exact: true });
async function click(page, name) {
  await button(page, name).first().click();
  await settle(page);
}

async function runSize(size) {
  const context = await device(size);
  try { await runScreens(size, context); } finally { await context.close(); }
}

async function runScreens(size, context) {
  // Accueil, histoire, carte, réglages, carnet, fenêtres de sauvegarde.
  {
    // `?rappel` : la rubrique « Rappel du jour » de l'onglet Jeu montre ses commandes.
    const { page, errors } = await open(context, { path: '/?rappel', holdMap: true });
    await check(page, size, 'écran d\'accueil');
    await click(page, 'Histoire');
    await check(page, size, 'histoire');
    for (let i = 0; i < 8 && await button(page, 'Suivant').count(); i++) { await click(page, 'Suivant'); await check(page, size, `histoire, image ${i + 2}`); }
    await click(page, 'En route !');
    await page.waitForSelector('.map');
    // Première ouverture de la carte du monde : l'écran de chargement animé (le panda court), puis la carte.
    await page.waitForSelector('.map-loading');
    await check(page, size, 'chargement de la carte');
    await page.evaluate(() => { window.__holdMapLoading = false; });
    await page.waitForFunction(() => !document.querySelector('.map-loading'), null, { timeout: 60_000 });
    await check(page, size, 'carte');

    // Sélecteur de monde (0.94.0) : la plaque du titre l'ouvre, ses dix vignettes (la carte bonus n'y vient qu'une fois le
    // jeu fini) tiennent dans la fenêtre, sa croix le ferme.
    await page.locator('.map-title-btn').click();
    await page.waitForSelector('.overlay.worlds');
    await settle(page);
    const tiles = await page.locator('.world-tile').count();
    if (tiles !== 10) failures.push({ where: `${size.name} · sélecteur de monde`, problems: [`${tiles} vignettes au lieu de 10`] });
    // Le monde où l'on est se distingue des autres (0.95.2) : une seule vignette, à son cadre, entier dans la fenêtre.
    const here = await page.evaluate(() => {
      const on = [...document.querySelectorAll('.world-tile.on .world-thumb')], other = document.querySelector('.world-tile:not(.on) .world-thumb');
      if (on.length !== 1 || !other) return { n: on.length };
      const a = getComputedStyle(on[0]), b = getComputedStyle(other), r = on[0].getBoundingClientRect(), body = document.querySelector('.overlay.worlds .card-body').getBoundingClientRect();
      const ring = Math.max(0, ...[...a.boxShadow.matchAll(/0px 0px 0px (\d+(?:\.\d+)?)px/g)].map(m => +m[1]));
      return { n: 1, framed: a.boxShadow !== b.boxShadow && a.borderTopColor !== b.borderTopColor, ring,
        inside: r.left - ring >= body.left && r.right + ring <= body.right && r.top - ring >= body.top && r.bottom + ring <= body.bottom };
    });
    const hereProblems = here.n !== 1 ? [`${here.n} vignette(s) marquée(s) comme le monde en cours au lieu d'une`]
      : [...(here.framed && here.ring > 0 ? [] : ['la vignette du monde en cours n\'a pas de cadre qui la distingue']), ...(here.inside ? [] : ['le cadre du monde en cours sort de la fenêtre'])];
    if (hereProblems.length) failures.push({ where: `${size.name} · sélecteur de monde`, problems: hereProblems });
    await check(page, size, 'sélecteur de monde');
    await page.locator('.worlds .card-close').click();
    await settle(page);
    if (await page.locator('.overlay.worlds').count()) failures.push({ where: `${size.name} · sélecteur de monde`, problems: ['la croix ne le ferme pas'] });

    await click(page, 'Réglages');
    for (const tab of ['Son', 'Jeu', 'Aventure', 'Sauvegarde', 'À propos']) {
      await page.getByRole('tab', { name: tab }).click();
      await settle(page);
      await check(page, size, `réglages, onglet ${tab}`);
    }
    await page.getByRole('tab', { name: 'Sauvegarde' }).click();
    await settle(page);
    await click(page, 'J’entre mon code');
    await check(page, size, 'fenêtre « Ton code de récupération »');
    await page.locator('.overlay.dialog .card-close').click();
    await settle(page);
    await click(page, 'Activer');
    await page.waitForSelector('.overlay.dialog');
    await settle(page);
    await check(page, size, 'fenêtre « Ton code »');
    await click(page, 'J’ai noté mon code');
    await page.locator('.settings .card-close').click();
    await settle(page);

    await click(page, 'Carnet des rencontres');
    await check(page, size, 'carnet ouvert depuis la carte');
    // Images du carnet et de l'inventaire (0.95.1) : aucune n'est déformée (même échelle en largeur et en hauteur, à 2 %
    // près), chacune tient dans sa vignette. Jusqu'à la 0.95.0, toute image plus large que haute y était écrasée.
    const pics = await page.evaluate(async () => {
      const bad = [], all = [...document.querySelectorAll('.bestiary-pic .rule-pic')];
      for (const p of all) {
        const r = p.getBoundingClientRect(), box = p.parentElement.getBoundingClientRect(), cs = getComputedStyle(p);
        const img = new Image();
        img.src = cs.backgroundImage.slice(5, -2);
        await img.decode();
        const [bw, bh] = cs.backgroundSize.split(' ').map(parseFloat);
        const sx = r.width * bw / 100 / img.naturalWidth, sy = r.height * bh / 100 / img.naturalHeight;
        const name = p.closest('li').innerText.slice(0, 30).replace(/\n/g, ' ');
        if (!(Math.abs(sx / sy - 1) <= 0.02)) bad.push(`image déformée (largeur × ${sx.toFixed(2)}, hauteur × ${sy.toFixed(2)}) : « ${name} »`);
        if (r.left < box.left - 0.5 || r.right > box.right + 0.5 || r.top < box.top - 0.5 || r.bottom > box.bottom + 0.5) bad.push(`image qui sort de sa vignette : « ${name} »`);
      }
      return { n: all.length, bad };
    });
    if (pics.n < 100) pics.bad.push(`${pics.n} images seulement dans le carnet et l'inventaire`);
    if (pics.bad.length) failures.push({ where: `${size.name} · carnet des rencontres`, problems: pics.bad });
    await page.locator('.settings .card-close').click();
    await settle(page);
    await check(page, size, 'carte, après le carnet');
    if (errors.length) failures.push({ where: `${size.name} · accueil et réglages`, problems: errors.map(e => `erreur JavaScript : ${e}`) });
    await page.close();
  }

  // Accueil des nouveaux joueurs, étape par étape, installation et rappel du jour compris. « Pas maintenant » est essayé à
  // chaque étape qui le propose, puis « Suivant ».
  const welcomeTitle = page => page.evaluate(() => document.querySelector('.welcome .card-title')?.textContent.trim());
  {
    const { page, errors } = await open(context, { path: '/?accueil&rappel&installer=android', welcome: null });
    await page.waitForSelector('.welcome .card');
    const seen = [];
    for (let i = 0; i < 12; i++) {
      await settle(page);
      const title = await welcomeTitle(page);
      if (seen.at(-1) !== title) seen.push(title);
      await check(page, size, `accueil des nouveaux joueurs, étape ${seen.length} (${title})`);
      if (await button(page, 'M’entraîner').count()) break;
      const next = ['Je n’ai pas de code', 'Pas maintenant', 'C’est parti', 'Suivant', 'Code à l’abri'];
      let moved = false;
      for (const n of next) if (await button(page, n).count()) { await button(page, n).first().click(); moved = true; break; }
      if (!moved) break;
    }
    const expected = ['Bienvenue !', 'Ton aventure', 'Ta langue', 'Sons et musique', 'Installer le jeu', 'Rappel du jour', 'Ta sauvegarde', 'Prêt à jouer ?'];
    if (seen.join(' → ') !== expected.join(' → ')) {
      failures.push({ where: `${size.name} · accueil des nouveaux joueurs`, problems: [`étapes : ${seen.join(' → ')} ; attendu : ${expected.join(' → ')}`] });
    }
    if (errors.length) failures.push({ where: `${size.name} · accueil des nouveaux joueurs`, problems: errors.map(e => `erreur JavaScript : ${e}`) });
    await page.close();
  }

  // Rappel du jour activé depuis l'accueil, repris à cette étape (l'étape est retenue par son nom).
  {
    const { page, errors } = await open(context, { path: '/?accueil&rappel', welcome: 'reminder' });
    await page.waitForSelector('.welcome .card');
    await settle(page);
    const problems = [];
    if (await welcomeTitle(page) !== 'Rappel du jour') problems.push(`reprise sur « ${await welcomeTitle(page)} » au lieu du rappel`);
    else {
      await click(page, 'Activer');
      await check(page, size, 'accueil, rappel du jour activé');
      if (!await page.getByText('Rappel activé', { exact: false }).count()) problems.push('pas de « Rappel activé » après « Activer »');
      if (await page.evaluate(key => localStorage.getItem(key), REMINDER_KEY) !== '18:00') problems.push('heure du rappel non retenue');
      await click(page, 'Suivant');
      if (await welcomeTitle(page) !== 'Ta sauvegarde') problems.push(`après le rappel : « ${await welcomeTitle(page)} »`);
    }
    problems.push(...errors.map(e => `erreur JavaScript : ${e}`));
    if (problems.length) failures.push({ where: `${size.name} · accueil, rappel activé`, problems });
    await page.close();
  }

  // Sans notifications possibles (ici : pas de service worker en développement ; sur iPhone, le jeu pas encore installé),
  // pas d'étape de rappel. Et le jeu installé pendant l'accueil (Android, ordinateur) : l'étape d'installation disparaît,
  // le joueur passe à la suivante sans en sauter une.
  if (size === SIZES[0]) {
    const problems = [];
    {
      const { page } = await open(context, { path: '/?accueil', welcome: 'install' });
      await page.waitForSelector('.welcome .card');
      await settle(page);
      if (await welcomeTitle(page) !== 'Ta sauvegarde') problems.push(`sans notifications, après l'installation : « ${await welcomeTitle(page)} » au lieu de la sauvegarde`);
      if (await page.locator('.welcome-dot').count() !== 6) problems.push(`sans notifications : ${await page.locator('.welcome-dot').count()} étapes au lieu de 6`);
      await page.close();
    }
    {
      const { page } = await open(context, { path: '/?accueil&rappel&installer=android', welcome: 'install' });
      await page.waitForSelector('.welcome .card');
      await settle(page);
      if (await welcomeTitle(page) !== 'Installer le jeu') problems.push(`reprise sur « ${await welcomeTitle(page)} » au lieu de l'installation`);
      await page.evaluate(() => window.dispatchEvent(new Event('appinstalled')));
      await settle(page);
      if (await welcomeTitle(page) !== 'Rappel du jour') problems.push(`jeu installé pendant l'accueil : « ${await welcomeTitle(page)} » au lieu du rappel`);
      await page.close();
    }
    // « J'ai un code » (0.67.0) : la page de saisie du code de récupération, comptée dans les étapes.
    {
      const { page } = await open(context, { path: '/?accueil', welcome: null });
      await page.waitForSelector('.welcome .card');
      await settle(page);
      await click(page, 'J’ai un code');
      await settle(page);
      if (await welcomeTitle(page) !== 'Ton code de récupération') problems.push(`« J’ai un code » : « ${await welcomeTitle(page)} » au lieu de la saisie du code`);
      if (!await page.locator('.welcome input.text-input').count()) problems.push('« J’ai un code » : pas de champ pour le code');
      if (await page.locator('.welcome-dot').count() !== 7) problems.push(`avec un code : ${await page.locator('.welcome-dot').count()} étapes au lieu de 7`);
      await check(page, size, 'accueil, saisie du code de récupération');
      await page.close();
    }
    if (problems.length) failures.push({ where: 'accueil, étapes selon l\'appareil', problems });
  }

  // Fenêtre d'installation, iPhone puis Android.
  for (const kind of ['ios', 'android']) {
    const { page } = await open(context, { path: `/?installer=${kind}`, install: false });
    await page.waitForSelector('.install-panel');
    await settle(page);
    await check(page, size, `fenêtre d'installation (${kind === 'ios' ? 'iPhone' : 'Android'})`);
    await page.close();
  }

  // Un niveau : boutons tactiles, consigne qui fait battre un bouton, pause, résultats.
  {
    const { page, errors } = await open(context, { path: '/?niveau=w01-03&tout=1', holdEntry: true });
    // Première ouverture du niveau : son écran de chargement (titre du monde, étapes), gardé le temps de la vérification,
    // puis le niveau. La barre doit avoir atteint 100 % (« Tout est prêt ») : le niveau n'attend plus que nous.
    await page.waitForSelector('.overlay .pack-bar', { timeout: 60_000 });
    await page.waitForFunction(() => document.querySelector('.overlay .pack-bar')?.getAttribute('aria-valuenow') === '100', null, { timeout: 60_000 });
    await check(page, size, 'chargement du niveau');
    await page.evaluate(() => { window.__holdEntry = false; });
    await page.waitForFunction(() => window.__level?.player && !document.querySelector('.overlay'), null, { timeout: 60_000 });
    await settle(page, 1200);
    await check(page, size, 'niveau W01-03');
    // Près de l'escargot : la consigne demande de sauter, le bouton de saut bat.
    await page.evaluate(() => { const p = window.__level.player; p.x = 20 * 48; p.y = 11 * 48 - p.h - 1; p.vx = 0; p.vy = 0; });
    await settle(page, 900);
    const called = await page.evaluate(() => document.querySelectorAll('.pad.call').length);
    if (size.phone && !called) failures.push({ where: `${size.name} · niveau W01-03`, problems: ['aucun bouton tactile ne bat près de l\'escargot'] });
    await check(page, size, 'niveau W01-03, consigne près de l\'escargot');
    await page.keyboard.press('Escape');
    await settle(page);
    await check(page, size, 'pause');
    await click(page, 'Reprendre');
    await page.waitForFunction(() => !document.querySelector('.overlay'), null, { timeout: 30_000 });
    await settle(page, 600);
    // L'écran de fin vient 1,9 s après la victoire (minuterie Phaser). Le rendu logiciel du navigateur sans tête tombe à
    // quelques images par seconde avec les confettis, et Phaser plafonne alors chaque image à 16 ms : on avance son horloge
    // de 2,5 s d'un coup. C'est la mise en page de l'écran qu'on vérifie ici, pas sa minuterie.
    await page.evaluate(() => { const L = window.__level; if (!L) throw new Error(`plus de niveau après la pause (écran : ${document.querySelector('.stage')?.innerText.slice(0, 60)})`); L.win(); L.time.preUpdate(L.time.now, 0); L.time.update(L.time.now, 2500); });
    await page.waitForSelector('.overlay .card', { timeout: 60_000 }).catch(async e => {
      const state = await page.evaluate(() => ({ paused: window.__level.scene.isPaused(), finished: window.__level.finished, now: window.__level.time.now }));
      throw new Error(`${e.message.split('\n')[0]} ; état du niveau : ${JSON.stringify(state)}`);
    });
    await settle(page, 1200);
    await check(page, size, 'niveau terminé');
    if (errors.length) failures.push({ where: `${size.name} · niveau`, problems: errors.map(e => `erreur JavaScript : ${e}`) });
    await page.close();
  }

  // Après la pause, le panda marche encore (0.56.1). La pause fige les animations de tout le jeu ; « Recommencer » et
  // « Carte » depuis la pause ne passaient pas par la reprise, et le niveau suivant démarrait figé : le panda glissait sans
  // faire un pas. Une seule taille suffit, ce n'est pas une affaire de mise en page.
  if (size === SIZES[0]) {
    const { page, errors } = await open(context, { path: '/?niveau=w01-01&tout=1' });
    const level = () => page.waitForFunction(() => window.__level?.player && !document.querySelector('.overlay'), null, { timeout: 60_000 });
    /**
     * Fait marcher le panda et vérifie que son image change. L'animation est avancée de 0,4 s de temps de jeu, d'un coup :
     * sur la machine de la CI, le rendu logiciel tombe à quelques images par seconde et 0,4 s réelle ne suffit pas toujours
     * à changer de pas. Une animation figée par la pause, elle, refuse d'avancer.
     */
    const walks = async label => {
      await page.keyboard.down('ArrowRight');
      await page.waitForTimeout(500);
      const { a, b } = await page.evaluate(() => {
        const s = window.__level.pandaSprite;
        const a = { key: s.anims.currentAnim?.key, frame: s.frame.name, paused: window.__level.anims.paused };
        s.anims.update(0, 400);
        return { a, b: s.frame.name };
      });
      await page.keyboard.up('ArrowRight');
      const problems = [];
      if (a.paused) problems.push('animations du jeu restées en pause');
      if (!/panda_(walk|run)/.test(a.key ?? '')) problems.push(`le panda n'a pas l'animation de marche (${a.key})`);
      else if (a.frame === b) problems.push(`le panda glisse sans faire un pas (image ${a.frame} figée)`);
      if (problems.length) failures.push({ where: `animations · ${label}`, problems });
    };
    await level();
    await walks('début du niveau');
    await page.keyboard.press('Escape');
    await click(page, 'Recommencer');
    await page.waitForTimeout(300);
    await level();
    await walks('pause puis « Recommencer »');
    await page.keyboard.press('Escape');
    await click(page, 'Carte');
    await page.waitForSelector('.map');
    await page.waitForFunction(() => !document.querySelector('.map-loading'), null, { timeout: 60_000 });
    await click(page, 'Jouer');
    await level();
    await walks('pause, « Carte » puis « Jouer »');
    if (errors.length) failures.push({ where: 'animations après la pause', problems: errors.map(e => `erreur JavaScript : ${e}`) });
    await page.close();
  }

  // Carte bonus : aucune image manquante (0.93.1 : la balise du monde 11, `checkpoint_w11`, n'existait pas ; Phaser posait
  // son carré noir barré de vert à la place de chaque relais). Chaque niveau bonus est ouvert et tout ce qu'il affiche est
  // passé en revue : aucun objet n'a la texture manquante de Phaser. Une seule taille suffit.
  // Relais (0.95.0, les dix en 0.96.0) : chaque niveau bonus a sa balise découpée (`checkpoint_bNN` dans le manifeste) et
  // la montre à chacun de ses relais, pas celle de la forêt, posée au même point que l'O05 (pied à 42 % d'une case de
  // 192 px).
  if (size === SIZES[0]) {
    const sprites = JSON.parse(readFileSync(new URL('../public/assets/manifest.json', import.meta.url), 'utf8')).sprites;
    for (let n = 1; n <= 10; n++) {
      const id = 'bonus-' + String(n).padStart(2, '0');
      const wantCp = 'checkpoint_b' + String(n).padStart(2, '0');
      const { page, errors } = await open(context, { path: `/?niveau=${id}&tout=1` });
      await page.waitForFunction(() => window.__level?.player, null, { timeout: 120_000 });
      const missing = await page.evaluate(() => {
        const out = new Map();
        const visit = o => {
          const key = o.texture?.key;
          if (key === '__MISSING' || (key && !o.scene.textures.exists(key))) out.set(o.type + ' ' + (o.name || key), (out.get(o.type + ' ' + (o.name || key)) ?? 0) + 1);
          for (const c of o.list ?? []) visit(c);
        };
        for (const o of window.__level.children.list) visit(o);
        return [...out].map(([k, v]) => `${k} ×${v}`);
      });
      const relais = await page.evaluate(() => window.__level.checkpoints.map(c => ({ key: c.sprite.texture.key, foot: c.sprite.originX * c.sprite.frame.width - (c.sprite.frame.width - 192) / 2 })));
      const badCp = [...new Set(relais.filter(r => r.key !== wantCp).map(r => r.key))];
      const badFoot = relais.filter(r => Math.abs(r.foot - 0.42 * 192) > 0.01).length;
      // Posé au sol (0.96.1) : décors, panneaux, coffres, relais, tremplins et portail des niveaux bonus sont posés par leur
      // pied (`stand`, LevelScene.ts). Le pied de chacun est remesuré ici sur son image (dernière ligne où trois points au
      // moins sont opaques) : il est de 0 à 6 px sous le dessus d'une case pleine ou d'une plateforme (derrière le bord du
      // sol, ou dans son herbe), jamais au-dessus (objet qui flotte) ni plus bas (objet enfoncé). Avant : 5 px enfoncés
      // derrière les sols au dessus plat, 3 px au-dessus de l'herbe des rapides.
      const posed = await page.evaluate(() => {
        const L = window.__level, T = 96, cache = new Map(), bad = [];
        const foot = (key, frame) => {
          const id = key + '#' + frame;
          if (cache.has(id)) return cache.get(id);
          const f = L.textures.getFrame(key, frame), w = f.cutWidth, h = f.cutHeight;
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(f.source.image, f.cutX, f.cutY, w, h, 0, 0, w, h);
          const d = g.getImageData(0, 0, w, h).data;
          let row = h - 1;
          for (; row > 0; row--) { let n = 0; for (let x = 0; x < w && n < 3; x++) if (d[(row * w + x) * 4 + 3] >= 128) n++; if (n >= 3) break; }
          cache.set(id, row); return row;
        };
        const kinds = new Map();
        let n = 0;
        for (const o of L.children.list) {
          if (o.name !== 'posé') continue;
          n++;
          const key = o.texture.key, rows = o.getData('feet').map(f => foot(key, f)), h = o.frame.realHeight;
          const y = o.y + (Math.max(...rows) + 1 - o.originY * h) * Math.abs(o.scaleY), col = Math.floor(o.x / T);
          let best = Infinity;
          for (let r = Math.floor(y / T) - 1; r <= Math.floor(y / T) + 1; r++)
            if (L.world.solid(col, r) && !L.world.solid(col, r - 1) && Math.abs(y - r * T) < Math.abs(best)) best = y - r * T;
          for (const p of L.world.platforms) if (o.x / 2 >= p.x && o.x / 2 <= p.x + p.w && Math.abs(y - p.y * 2) < Math.abs(best)) best = y - p.y * 2;
          kinds.set(key, (kinds.get(key) ?? 0) + 1);
          // Le coffre, dessiné en perspective, est posé 3 px plus bas que les autres (`stand(…, 3)`) : dans les rapides, où
          // l'herbe dépasse de 4 px (`sink`), son pied est à 7 px.
          const max = Math.max(6, (L.art.sink ?? 1) + (key === 'chest' ? 3 : 0) + 1);
          if (!(best >= -0.01 && best <= max + 0.01)) bad.push(`${key} (image ${o.frame.name}) en x = ${Math.round(o.x / 2)} u : pied à ${Number.isFinite(best) ? best.toFixed(1) + ' px du sol' : 'aucun sol'}`);
        }
        const tracked = [...L.checkpoints.map(c => c.sprite), ...L.chests.map(c => c.sprite), L.exit?.sprite].filter(Boolean);
        return { n, bad, kinds: [...kinds.keys()], loose: tracked.filter(o => o.name !== 'posé').map(o => o.texture.key) };
      });
      // Roues (0.96.1) : le wagonnet des jouets et la draisine du train ont des roues qui tournent de l'angle de la distance
      // parcourue (rayon `spinR`), et s'arrêtent avec eux.
      const wheels = n === 3 || n === 4 ? await page.evaluate(async () => {
        const L = window.__level, ms = L.movers.filter(m => m.spin);
        if (!ms.length) return ['aucune monture à roues'];
        const snap = () => ms.map(m => ({ x: m.spin[0].img.x, rot: m.spin[0].img.rotation }));
        // Les montures attendent aux bouts de leur trajet, et la carte d'entrée du niveau les retient au départ : la mesure
        // est reprise (jusqu'à 15 s) tant qu'aucune n'a avancé.
        const out = [];
        let moved = 0;
        for (let k = 0; k < 60 && !moved; k++) {
          const a = snap();
          await new Promise(r => setTimeout(r, 250));
          const b = snap();
          ms.forEach((m, i) => {
            const dx = b[i].x - a[i].x, want = dx / m.spinR, got = Math.atan2(Math.sin(b[i].rot - a[i].rot - want), Math.cos(b[i].rot - a[i].rot - want));
            if (Math.abs(dx) > 2) moved++;
            if (Math.abs(got) > 0.05) out.push(`monture ${i} : avancée de ${dx.toFixed(1)} px, roues tournées de ${(b[i].rot - a[i].rot).toFixed(2)} rad au lieu de ${want.toFixed(2)}`);
          });
        }
        if (!moved) out.push('aucune monture à roues en mouvement pendant la mesure (15 s)');
        return [...new Set(out)].slice(0, 4);
      }) : [];
      // Marchand-tortue (0.96.1) : à sa taille (pas étiré à la largeur de la plateforme d'origine), devant l'eau, le toit
      // de l'étal au ras des berges ; aux deux bouts de son trajet, son dessin tient entre les berges, au-dessus de l'eau
      // de son bassin, plus basse de `TURTLE_DROP` (bonus.ts).
      const turtleDrop = +(readFileSync('src/game/level/bonus.ts', 'utf8').match(/TURTLE_DROP = (\d+)/)?.[1] ?? NaN);
      const turtles = n === 6 ? await page.evaluate(drop => {
        const L = window.__level, T = 48, out = [];
        const kind = L.art.movers?.find(k => k.solo), solo = kind?.solo, ms = L.movers.filter(m => m.sprite.texture.key === 'b06_turtle');
        if (!solo) return ['la tortue n\'a plus de taille propre (MoverKind.solo)'];
        if (ms.length < 5) out.push(`${ms.length} tortues dans le niveau, 5 attendues au moins`);
        for (const m of ms) {
          const at = `tortue @${Math.round(m.def.x)}`;
          if (Math.abs(Math.abs(m.sprite.scaleX) - kind.scale) > 0.001 || Math.abs(m.w - kind.w) > 0.01) out.push(`${at} : étirée (échelle ${m.sprite.scaleX.toFixed(2)}, toit de ${m.w} u)`);
          const water = L.waters.find(w => w.def.x <= m.def.x && w.def.x + (w.def.w ?? T) >= m.def.x && Math.abs(w.def.y - (m.def.y + drop + 10)) <= 2);
          if (!water) { out.push(`${at} : pas d'eau ${drop + 10} u sous son toit`); continue; }
          if (m.sprite.depth <= water.top.depth) out.push(`${at} : dessinée derrière l'eau`);
          const row = Math.floor(m.def.y / T);
          if (!L.world.solid(Math.floor((water.def.x - 1) / T), row)) out.push(`${at} : son toit n'est pas au ras de la berge`);
          for (const x of [m.def.x, m.def.x + (m.def.dx ?? 0)])
            for (const e of [x - solo.half + 1, x + solo.half - 1])
              if (L.world.solid(Math.floor(e / T), row) || e < water.def.x || e > water.def.x + (water.def.w ?? T)) out.push(`${at} : au bout de son trajet (x = ${Math.round(x)}), son dessin entre dans la berge`);
        }
        return [...new Set(out)].slice(0, 5);
      }, turtleDrop) : [];
      const wantPosed = ['chest', wantCp, 'bx_portal_frame', `b${String(n).padStart(2, '0')}_sign`];
      const problems = [...missing.map(m => `image manquante : ${m}`), ...errors.map(e => `erreur JavaScript : ${e}`),
        ...(posed.n >= 40 ? [] : [`${posed.n} objets posés par leur pied, 40 attendus au moins`]),
        ...wantPosed.filter(k => !posed.kinds.includes(k)).map(k => `« ${k} » n'est pas posé par son pied`),
        ...posed.loose.map(k => `« ${k} » : un relais, un coffre ou le portail n'est pas posé par son pied`),
        ...posed.bad.slice(0, 6), ...(posed.bad.length > 6 ? [`… et ${posed.bad.length - 6} autres objets mal posés`] : []),
        ...wheels.map(w => `roues : ${w}`), ...turtles,
        ...(relais.length ? [] : ['aucun relais dans le niveau']),
        ...(sprites[wantCp] ? [] : [`la planche « ${wantCp} » manque au manifeste`]),
        ...badCp.map(k => `relais dessiné avec « ${k} » au lieu de « ${wantCp} »`),
        ...(badFoot ? [`${badFoot} relais dont le pied n'est pas au point d'ancrage de la balise de la forêt`] : [])];
      if (problems.length) failures.push({ where: `carte bonus · ${id}`, problems });
      await page.close();
    }
  }

  // Jeu fini, carte bonus entamée (0.94.0) : la carte s'ouvre sur le niveau bonus en cours, plus sur le dernier niveau du
  // monde 10 ; et le sélecteur mène droit de la carte bonus au monde 1, sans ouvrir une seule carte entre les deux.
  // Une seule taille suffit.
  if (size === SIZES[0]) {
    const done = { done: true, fragments: [false, false, false], noHurt: false, bestTime: 60, bestFireflies: 0 };
    const levels = { 'bonus-01': done };
    for (let w = 1; w <= 10; w++) for (let n = 1; n <= 20; n++) levels[`w${String(w).padStart(2, '0')}-${String(n).padStart(2, '0')}`] = done;
    const { page, errors } = await open(context, { save: { levels, intro: true, trained: true, bonusOpen: true } });
    const problems = [];
    await click(page, 'Jouer');
    await page.waitForSelector('.map');
    await page.waitForFunction(() => !document.querySelector('.map-loading'), null, { timeout: 60_000 });
    const opened = await page.evaluate(() => `${document.querySelector('.map-title b')?.textContent} · ${document.querySelector('.map-card small')?.textContent}`);
    if (opened !== 'Les mondes bonus · Niveau bonus 2') problems.push(`la carte s'ouvre sur « ${opened} » au lieu de « Les mondes bonus · Niveau bonus 2 »`);
    // Toutes les cartes affichées à partir d'ici, dans l'ordre.
    await page.evaluate(() => {
      const name = () => document.querySelector('.map-title b')?.textContent;
      window.__maps = [name()];
      new MutationObserver(() => { if (window.__maps.at(-1) !== name()) window.__maps.push(name()); })
        .observe(document.querySelector('.map'), { subtree: true, childList: true, characterData: true });
    });
    await page.locator('.map-title-btn').click();
    await page.waitForSelector('.overlay.worlds');
    await settle(page);
    const all = await page.locator('.world-tile').count();
    if (all !== 11) problems.push(`jeu fini : ${all} vignettes au lieu de 11 (dix mondes et la carte bonus)`);
    problems.push(...await check(page, size, 'sélecteur de monde, jeu fini'));
    await page.locator('.world-tile').first().click();
    await page.waitForFunction(() => !document.querySelector('.overlay.worlds') && !document.querySelector('.map-loading'), null, { timeout: 60_000 });
    await settle(page);
    const maps = (await page.evaluate(() => window.__maps)).join(' → ');
    if (maps !== 'Les mondes bonus → Forêt des lucioles') problems.push(`cartes ouvertes : ${maps} (attendu : Les mondes bonus → Forêt des lucioles)`);
    problems.push(...await check(page, size, 'monde 1 ouvert par le sélecteur'), ...errors.map(e => `erreur JavaScript : ${e}`));
    if (problems.length) failures.push({ where: 'carte bonus en cours et sélecteur de monde', problems });
    await page.close();
  }

  // L'entraînement : la main qui montre le bouton.
  {
    const { page } = await open(context, { path: '/?niveau=entrainement' });
    await page.waitForFunction(() => window.__level?.player, null, { timeout: 60_000 });
    await settle(page, 1200);
    await check(page, size, 'entraînement');
    await page.close();
  }
}

/** Ligne de ce script où le parcours s'est arrêté : une attente qui expire ne dit pas laquelle. */
const where = e => {
  const line = e.stack?.split('\n').find(l => l.includes('check-screens.mjs'))?.match(/:(\d+):\d+\)?$/)?.[1];
  return line ? ` (check-screens.mjs, ligne ${line})` : '';
};

const started = Date.now();
try {
  // Échauffement : Vite prépare ses dépendances au premier chargement, et peut alors recharger la page. Une page jetable
  // l'essuie, les vraies vérifications partent ensuite d'un serveur prêt.
  {
    const context = await device(SIZES[0]);
    const page = await context.newPage();
    await page.goto(origin + '/?niveau=entrainement');
    await page.waitForFunction(() => window.__level?.player, null, { timeout: 120_000 });
    await context.close();
  }
  // `TAILLE=844` : une seule taille, pour aller vite pendant une correction.
  // Deux tailles à la fois : le rendu logiciel de Chromium occupe un cœur par page.
  const queue = SIZES.filter(z => !process.env.TAILLE || String(z.width) === process.env.TAILLE);
  const worker = async () => {
    for (let size = queue.shift(); size; size = queue.shift()) {
      const before = failures.filter(f => f.where.startsWith(size.name)).length;
      await runSize(size).catch(e => failures.push({ where: `${size.name} · parcours`, problems: [`${e.message.split('\n')[0]}${where(e)}`] }));
      const after = failures.filter(f => f.where.startsWith(size.name)).length;
      console.log(`${after === before ? '✓' : '✗'} ${size.name} (${size.width} × ${size.height})`);
    }
  };
  await Promise.all(Array.from({ length: Number(process.env.EN_PARALLELE ?? 2) }, worker));
} catch (error) {
  failures.push({ where: 'parcours', problems: [error.message.split('\n')[0]] });
} finally {
  await browser.close();
  await vite.close();
}
if (failures.length) {
  for (const f of failures) {
    console.error(`✗ ${f.where}`);
    for (const p of f.problems) console.error(`    ${p}`);
  }
  console.error(`\n${failures.reduce((n, f) => n + f.problems.length, 0)} problème(s) sur les écrans.`);
  process.exit(1);
}
console.log(`\nÉcrans : ${checks} vérifications, tout est en place (${Math.round((Date.now() - started) / 1000)} s).`);
