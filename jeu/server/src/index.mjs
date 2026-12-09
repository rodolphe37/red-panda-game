// Petit serveur de Red Panda & the Lost Lanterns : rappel push du jour et sauvegarde en ligne chiffrée de bout en bout, sur le
// modèle de celui de Gemmora Blast. Il est facultatif (le jeu fonctionne sans lui) et ne dépend que de `web-push`.
//
//   PORT          port d'écoute (8788)
//   DATA_DIR      dossier des données (./data)
//   VAPID_SUBJECT contact donné aux services de notification (mailto:…)
//   STATIC_DIR    si renseigné, le serveur sert aussi le jeu compilé (../dist)
//   ALLOW_ORIGIN  adresse du jeu s'il est hébergé ailleurs que ce serveur
//   ACCESS_PASSWORD  si renseigné, accès réservé : page de connexion, puis cookie signé (access.mjs) ; le site n'est
//                 alors pas indexé (en-tête X-Robots-Tag, robots.txt qui interdit tout)
//   NOINDEX       1 : pas d'indexation, même sans mot de passe
//   TRUST_PROXY   1 : derrière Traefik, l'adresse du joueur est la dernière de X-Forwarded-For
//   COOKIE_SECURE 0 : cookie d'accès aussi en http (essais en local) ; 1 par défaut

import { createReadStream, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as webpush from 'web-push';
import { createAccessGate } from './access.mjs';
import { createBackupStore, validBackupId } from './backups.mjs';
import { parseRange } from './range.mjs';
import { localClock, reminderPayload, shouldSend, validReminder } from './reminder.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const VERSION = JSON.parse(readFileSync(join(here, '../package.json'), 'utf8')).version;
const PORT = Number(process.env.PORT ?? 8788);
const DATA_DIR = resolve(process.env.DATA_DIR ?? join(here, '../data'));
const STATIC_DIR = process.env.STATIC_DIR ? resolve(process.env.STATIC_DIR) : null;
const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN ?? '';
const gate = process.env.ACCESS_PASSWORD ? createAccessGate({ password: process.env.ACCESS_PASSWORD, secure: process.env.COOKIE_SECURE !== '0' }) : null;
const NOINDEX = !!gate || process.env.NOINDEX === '1';
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const TICK_MS = 60_000;

mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });

// ---------- Clés VAPID ----------

function loadVapid() {
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
    return { publicKey: process.env.VAPID_PUBLIC_KEY, privateKey: process.env.VAPID_PRIVATE_KEY };
  }
  const file = join(DATA_DIR, 'vapid.json');
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
  const keys = webpush.generateVAPIDKeys();
  writeFileSync(file, JSON.stringify(keys), { mode: 0o600 });
  console.log(`Clés VAPID générées dans ${file}. Conservez ce fichier : s'il est perdu, chaque appareil devra réactiver son rappel.`);
  return keys;
}
const vapid = loadVapid();
webpush.setVapidDetails(process.env.VAPID_SUBJECT ?? 'mailto:admin@example.com', vapid.publicKey, vapid.privateKey);

// ---------- Rappels ----------

const remindersFile = join(DATA_DIR, 'reminders.json');
/** Par adresse d'abonnement : { subscription, time, timezone, playedDay, level, sentDay }. */
const reminders = new Map(existsSync(remindersFile) ? Object.entries(JSON.parse(readFileSync(remindersFile, 'utf8'))) : []);

function saveReminders() {
  writeFileSync(`${remindersFile}.tmp`, JSON.stringify(Object.fromEntries(reminders)), { mode: 0o600 });
  renameSync(`${remindersFile}.tmp`, remindersFile);
}

/** Envoie une notification. Renvoie false si l'abonnement n'existe plus (il est alors retiré). */
async function send(entry, payload) {
  try {
    await webpush.sendNotification(entry.subscription, JSON.stringify(payload), { TTL: 6 * 3600, urgency: 'normal' });
    return true;
  } catch (error) {
    if (error?.statusCode === 404 || error?.statusCode === 410) {
      reminders.delete(entry.subscription.endpoint);
      saveReminders();
      return false;
    }
    console.error('Envoi impossible :', error?.statusCode ?? error?.message ?? error);
    return true;
  }
}

async function tick(now = new Date()) {
  let changed = false;
  for (const entry of [...reminders.values()]) {
    const { day, minutes } = localClock(entry.timezone, now);
    if (!shouldSend(entry, day, minutes)) continue;
    entry.sentDay = day;
    changed = true;
    await send(entry, reminderPayload(entry));
  }
  if (changed) saveReminders();
}
setInterval(() => tick().catch((e) => console.error(e)), TICK_MS).unref();

// ---------- Sauvegardes ----------

const backups = createBackupStore(join(DATA_DIR, 'backups'));
setInterval(() => backups.sweep(), 24 * 3600_000).unref();

// ---------- HTTP ----------

/** Adresse du joueur. Derrière Traefik, la connexion vient de Traefik : il ajoute l'adresse réelle en fin de X-Forwarded-For. */
function clientIp(req) {
  if (TRUST_PROXY) {
    const last = String(req.headers['x-forwarded-for'] ?? '').split(',').pop()?.trim();
    if (last) return last;
  }
  return req.socket.remoteAddress ?? '';
}

const hits = new Map();
/** Limite simple : 120 requêtes par minute et par adresse. */
function limited(ip) {
  const minute = Math.floor(Date.now() / 60_000);
  const entry = hits.get(ip);
  if (!entry || entry.minute !== minute) {
    hits.set(ip, { minute, count: 1 });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  return ++entry.count > 120;
}

function reply(res, status, body) {
  const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  if (ALLOW_ORIGIN) {
    headers['Access-Control-Allow-Origin'] = ALLOW_ORIGIN;
    headers['Access-Control-Allow-Headers'] = 'Content-Type, X-Backup-Id';
    headers['Access-Control-Allow-Methods'] = 'GET, PUT, POST, DELETE, OPTIONS';
  }
  if (body === undefined) {
    res.writeHead(status, headers);
    return res.end();
  }
  res.writeHead(status, { ...headers, 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function readJson(req, limit) {
  return new Promise((done, fail) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        fail(Object.assign(new Error('Trop volumineux.'), { status: 413 }));
        req.destroy();
      } else {
        chunks.push(chunk);
      }
    });
    req.on('end', () => {
      if (!chunks.length) return done(null);
      try {
        done(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        fail(Object.assign(new Error('JSON invalide.'), { status: 400 }));
      }
    });
    req.on('error', fail);
  });
}

async function handleApi(req, res, url) {
  const route = `${req.method} ${url.pathname}`;
  if (req.method === 'OPTIONS') return reply(res, 204);
  if (limited(clientIp(req))) return reply(res, 429, { error: 'Trop de requêtes.' });

  if (route === 'GET /api/health') {
    return reply(res, 200, { ok: true, version: VERSION, reminders: reminders.size, backups: backups.count() });
  }
  if (route === 'GET /api/vapid-public-key') return reply(res, 200, { publicKey: vapid.publicKey });

  if (route === 'PUT /api/reminder') {
    const check = validReminder(await readJson(req, 16_000));
    if (!check.ok) return reply(res, 400, { error: check.error });
    const previous = reminders.get(check.value.subscription.endpoint);
    reminders.set(check.value.subscription.endpoint, { ...check.value, sentDay: previous?.sentDay ?? null });
    saveReminders();
    return reply(res, 204);
  }
  if (route === 'DELETE /api/reminder') {
    const body = await readJson(req, 16_000);
    if (typeof body?.endpoint === 'string' && reminders.delete(body.endpoint)) saveReminders();
    return reply(res, 204);
  }
  if (route === 'POST /api/reminder/test') {
    const body = await readJson(req, 16_000);
    const entry = typeof body?.endpoint === 'string' ? reminders.get(body.endpoint) : undefined;
    if (!entry) return reply(res, 404, { error: 'Rappel inconnu.' });
    const ok = await send(entry, reminderPayload(entry, 'test'));
    return ok ? reply(res, 204) : reply(res, 410, { error: 'Abonnement expiré.' });
  }

  // Le numéro de la sauvegarde passe dans un en-tête, jamais dans l'adresse (elle finit dans les journaux).
  if (url.pathname === '/api/backup' || url.pathname === '/api/backup/versions') {
    const id = req.headers['x-backup-id'];
    if (!validBackupId(id)) return reply(res, 400, { error: 'Numéro de sauvegarde invalide.' });
    if (route === 'GET /api/backup/versions') return reply(res, 200, backups.versions(id));
    if (route === 'GET /api/backup') {
      const at = url.searchParams.has('at') ? Number(url.searchParams.get('at')) : undefined;
      const found = backups.get(id, at);
      return found ? reply(res, 200, found) : reply(res, 404, { error: 'Aucune sauvegarde.' });
    }
    if (route === 'PUT /api/backup') {
      const body = await readJson(req, 600_000);
      const result = backups.put(id, body?.payload, typeof body?.base === 'number' ? body.base : undefined);
      if (result.status === 'ok') return reply(res, 200, { at: result.at });
      if (result.status === 'conflict') return reply(res, 409, { at: result.at });
      return reply(res, result.status === 'full' ? 507 : 400, { error: 'Sauvegarde refusée.' });
    }
    if (route === 'DELETE /api/backup') {
      backups.remove(id);
      return reply(res, 204);
    }
  }
  return reply(res, 404, { error: 'Introuvable.' });
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

/**
 * Sert le jeu compilé ; toute adresse inconnue renvoie la page du jeu. Répond aux requêtes par plages (les musiques sont lues
 * morceau par morceau), et sans corps à une requête HEAD.
 */
function serveStatic(req, res, url) {
  const safe = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(STATIC_DIR, safe);
  if (!file.startsWith(STATIC_DIR) || !existsSync(file) || statSync(file).isDirectory()) file = join(STATIC_DIR, 'index.html');
  // Les fichiers de Vite portent une empreinte dans leur nom : gardés un an. Le reste (page, service worker, images) est revérifié.
  const hashed = /[/\\]assets[/\\][^/\\]+-[A-Za-z0-9_-]{8}\.(js|css)$/.test(file);
  const size = statSync(file).size;
  const range = parseRange(req.headers.range, size);
  const headers = {
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    'Cache-Control': hashed ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
  };
  if (range === 'unsatisfiable') {
    res.writeHead(416, { ...headers, 'Content-Range': `bytes */${size}` });
    return res.end();
  }
  const { start, end } = range ?? { start: 0, end: size - 1 };
  res.writeHead(range ? 206 : 200, {
    ...headers,
    'Content-Length': end - start + 1,
    ...(range ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
  });
  if (req.method === 'HEAD' || size === 0) return res.end();
  createReadStream(file, { start, end }).pipe(res);
}

async function route(req, res) {
  const url = new URL(req.url ?? '/', 'http://localhost');
  if (NOINDEX) res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (gate && (await gate.handle(req, res, url, clientIp(req)))) return;
  if (NOINDEX && url.pathname === '/robots.txt') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end('User-agent: *\nDisallow: /\n');
  }
  if (url.pathname.startsWith('/api/')) {
    handleApi(req, res, url).catch((error) => reply(res, error?.status ?? 500, { error: error?.status ? error.message : 'Erreur du serveur.' }));
  } else if (STATIC_DIR && (req.method === 'GET' || req.method === 'HEAD')) {
    serveStatic(req, res, url);
  } else {
    reply(res, 404, { error: 'Introuvable.' });
  }
}

const server = createServer((req, res) => {
  route(req, res).catch((error) => {
    console.error(error);
    if (!res.headersSent) reply(res, 500, { error: 'Erreur du serveur.' });
    else res.end();
  });
});

server.listen(PORT, () => {
  console.log(`Serveur du panda ${VERSION} sur le port ${PORT}${STATIC_DIR ? `, jeu servi depuis ${STATIC_DIR}` : ''}${gate ? ', accès réservé' : ''}.`);
});
