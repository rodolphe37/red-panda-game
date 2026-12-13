// Accès réservé (version de développement en ligne) : tant que ACCESS_PASSWORD est renseigné, le jeu et son API ne
// s'ouvrent qu'après le mot de passe. Une page de connexion le demande une fois ; un cookie signé, valable un an, le
// retient ensuite (navigateur comme jeu installé). Pas d'authentification HTTP « Basic » : un jeu installé sur iPhone la
// redemande sans cesse, et le navigateur va chercher le manifeste d'installation sans identifiants.
//
// Restent ouverts : la page de connexion, l'état du serveur (/api/health, lu par la CI après un déploiement), robots.txt,
// le manifeste et les icônes (rien du jeu lui-même).

import { createHmac, timingSafeEqual } from 'node:crypto';

export const ACCESS_COOKIE = 'panda_access';
const ONE_YEAR = 365 * 24 * 3600;

export const OPEN_PATHS = new Set([
  '/robots.txt',
  '/api/health',
  '/manifest.webmanifest',
  '/favicon.png',
  '/apple-touch-icon.png',
  '/pwa-192.png',
  '/pwa-512.png',
  '/pwa-maskable-512.png',
  '/pwa-monochrome-512.png',
  '/push-badge.png',
]);

/** Jeton du cookie : dérivé du mot de passe, il change (et déconnecte tout le monde) quand le mot de passe change. */
export function accessToken(password) {
  return createHmac('sha256', password).update('red-panda/acces/v1').digest('base64url');
}

export function readCookie(header, name) {
  for (const part of String(header ?? '').split(';')) {
    const at = part.indexOf('=');
    if (at > 0 && part.slice(0, at).trim() === name) return part.slice(at + 1).trim();
  }
  return null;
}

function same(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Adresse de retour après la connexion : un chemin de ce site seulement (jamais « //autre-site »). */
export function safeNext(value) {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) && value.length < 500 ? value : '/';
}

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function loginPage({ next = '/', error = false } = {}) {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#13231a">
<title>Nima &amp; the Lost Lanterns</title>
<link rel="icon" type="image/png" href="/favicon.png">
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; min-height: 100%; }
  body { min-height: 100dvh; display: grid; place-items: center; padding: 16px; font: 16px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif;
    background: radial-gradient(circle at 50% 30%, #2c5240, #13231a 70%); color: #3b2508; }
  form { width: min(380px, 100%); background: #fbeac0; border: 3px solid #c98a3c; border-radius: 18px; padding: 22px 22px 20px;
    box-shadow: 0 10px 30px rgb(0 0 0 / .4); text-align: center; }
  img { width: 72px; height: 72px; border-radius: 16px; }
  h1 { font-size: 20px; margin: 10px 0 2px; }
  p { margin: 0 0 16px; opacity: .8; font-size: 14px; }
  input { width: 100%; font: inherit; padding: 12px 14px; border-radius: 12px; border: 2px solid #c98a3c; background: #fffaf0; color: inherit; }
  input:focus { outline: 3px solid #f0b548; outline-offset: 1px; }
  button { margin-top: 14px; width: 100%; font: inherit; font-weight: 700; padding: 12px; border: 0; border-radius: 12px; cursor: pointer;
    background: linear-gradient(#f6c25b, #d98a2b); color: #3b2508; box-shadow: 0 3px 0 #9a5a1c; }
  .error { color: #a3261b; font-weight: 600; opacity: 1; margin: 12px 0 0; }
</style>
</head>
<body>
<form method="post" action="/login">
  <img src="/pwa-192.png" alt="">
  <h1>Nima &amp; the Lost Lanterns</h1>
  <p>Version de développement privée</p>
  <input type="hidden" name="next" value="${escape(safeNext(next))}">
  <input type="password" name="password" aria-label="Mot de passe" placeholder="Mot de passe" autocomplete="current-password" required autofocus>
  <button type="submit">Entrer</button>
  ${error ? '<p class="error" role="alert">Mot de passe incorrect.</p>' : ''}
</form>
</body>
</html>`;
}

/**
 * Le contrôle d'accès. `handle(req, res, url, ip)` répond lui-même (page de connexion, refus, redirection) et renvoie true,
 * ou renvoie false quand la requête peut continuer. `secure` : cookie réservé au https (derrière Traefik).
 */
export function createAccessGate({ password, secure = true, now = () => Date.now() }) {
  const token = accessToken(password);
  /** Essais de connexion par adresse : 10 par quart d'heure. */
  const tries = new Map();

  const allowed = (req) => same(readCookie(req.headers.cookie, ACCESS_COOKIE) ?? '', token);

  function tooMany(ip) {
    const slot = Math.floor(now() / (15 * 60_000));
    const entry = tries.get(ip);
    if (!entry || entry.slot !== slot) {
      if (tries.size > 5000) tries.clear();
      tries.set(ip, { slot, count: 1 });
      return false;
    }
    return ++entry.count > 10;
  }

  function page(res, status, html, extra = {}) {
    res.writeHead(status, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow',
      ...extra,
    });
    res.end(html);
  }

  function readForm(req) {
    return new Promise((done) => {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
        if (body.length > 4000) req.destroy();
      });
      req.on('end', () => done(new URLSearchParams(body)));
      req.on('error', () => done(new URLSearchParams()));
    });
  }

  async function login(req, res, ip) {
    const form = await readForm(req);
    const next = safeNext(form.get('next'));
    if (tooMany(ip)) return page(res, 429, loginPage({ next, error: true }), { 'Retry-After': '900' });
    if (!same(form.get('password') ?? '', password)) {
      // Une seconde d'attente à chaque erreur : essayer des mots de passe à la chaîne devient très lent.
      await new Promise((r) => setTimeout(r, 1000));
      return page(res, 401, loginPage({ next, error: true }));
    }
    const cookie = `${ACCESS_COOKIE}=${token}; Path=/; Max-Age=${ONE_YEAR}; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}`;
    res.writeHead(303, { Location: next, 'Set-Cookie': cookie, 'Cache-Control': 'no-store' });
    res.end();
  }

  return {
    allowed,
    async handle(req, res, url, ip) {
      if (url.pathname === '/login' && req.method === 'POST') {
        await login(req, res, ip);
        return true;
      }
      if (OPEN_PATHS.has(url.pathname) || allowed(req)) return false;
      if (url.pathname.startsWith('/api/')) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' });
        res.end(JSON.stringify({ error: 'Accès réservé.' }));
        return true;
      }
      page(res, 401, loginPage({ next: url.pathname === '/login' ? '/' : url.pathname + url.search }));
      return true;
    },
  };
}
