// Accès réservé : le vrai serveur, lancé avec un mot de passe, un jeu factice et des données jetables.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { ACCESS_COOKIE, accessToken, readCookie, safeNext } from '../src/access.mjs';

const PASSWORD = 'mot-de-passe-de-test';
const PORT = 18000 + Math.floor(Math.random() * 2000);
const base = `http://127.0.0.1:${PORT}`;
let dir;
let child;

before(async () => {
  dir = mkdtempSync(join(tmpdir(), 'panda-access-'));
  const game = join(dir, 'game');
  mkdirSync(game);
  writeFileSync(join(game, 'index.html'), '<!doctype html><title>jeu</title>LE-JEU');
  writeFileSync(join(game, 'manifest.webmanifest'), '{"name":"Red Panda"}');
  child = spawn(process.execPath, [fileURLToPath(new URL('../src/index.mjs', import.meta.url))], {
    env: { ...process.env, PORT: String(PORT), DATA_DIR: join(dir, 'data'), STATIC_DIR: game, ACCESS_PASSWORD: PASSWORD, COOKIE_SECURE: '0' },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  await new Promise((done, fail) => {
    child.stdout.on('data', (chunk) => { if (String(chunk).includes('port')) done(); });
    child.once('exit', (code) => fail(new Error(`serveur arrêté (${code})`)));
  });
});

after(() => {
  child?.kill();
  rmSync(dir, { recursive: true, force: true });
});

const login = (password, next = '/') =>
  fetch(`${base}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ password, next }),
    redirect: 'manual',
  });

test('sans mot de passe : page de connexion à la place du jeu, API refusée, rien d’indexable', async () => {
  const page = await fetch(`${base}/carte?x=1`);
  assert.equal(page.status, 401);
  assert.equal(page.headers.get('x-robots-tag'), 'noindex, nofollow');
  const html = await page.text();
  assert.match(html, /type="password"/);
  assert.match(html, /value="\/carte\?x=1"/);
  assert.doesNotMatch(html, /LE-JEU/);

  const api = await fetch(`${base}/api/vapid-public-key`);
  assert.equal(api.status, 401);

  const robots = await fetch(`${base}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Disallow: \//);
});

test('restent ouverts : l’état du serveur (pour la CI) et le manifeste d’installation', async () => {
  const health = await fetch(`${base}/api/health`);
  assert.equal(health.status, 200);
  assert.equal((await health.json()).ok, true);
  const manifest = await fetch(`${base}/manifest.webmanifest`);
  assert.equal(manifest.status, 200);
});

test('mauvais mot de passe : refusé, sans cookie', async () => {
  const res = await login('pas-le-bon');
  assert.equal(res.status, 401);
  assert.equal(res.headers.get('set-cookie'), null);
  assert.match(await res.text(), /Mot de passe incorrect/);
});

test('bon mot de passe : cookie d’un an, retour à la page demandée, puis le jeu et l’API s’ouvrent', async () => {
  const res = await login(PASSWORD, '/carte');
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/carte');
  const cookie = res.headers.get('set-cookie');
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /Max-Age=31536000/);
  const value = readCookie(cookie.split(';')[0], ACCESS_COOKIE);
  assert.equal(value, accessToken(PASSWORD));

  const headers = { Cookie: `${ACCESS_COOKIE}=${value}` };
  const game = await fetch(`${base}/`, { headers });
  assert.equal(game.status, 200);
  assert.match(await game.text(), /LE-JEU/);
  const api = await fetch(`${base}/api/vapid-public-key`, { headers });
  assert.equal(api.status, 200);

  const forged = await fetch(`${base}/`, { headers: { Cookie: `${ACCESS_COOKIE}=${accessToken('autre')}` } });
  assert.equal(forged.status, 401);
});

test('le retour après connexion reste sur ce site', () => {
  assert.equal(safeNext('/carte?x=1'), '/carte?x=1');
  assert.equal(safeNext('//autre-site.example'), '/');
  assert.equal(safeNext('/\\autre-site.example'), '/');
  assert.equal(safeNext('https://autre-site.example'), '/');
  assert.equal(safeNext(undefined), '/');
});
