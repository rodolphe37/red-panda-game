import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createBackupStore, validBackupPayload } from '../src/backups.mjs';
import { parseRange } from '../src/range.mjs';
import { localClock, reminderPayload, shouldSend, validReminder } from '../src/reminder.mjs';

const subscription = { endpoint: 'https://push.example/abc', keys: { p256dh: 'p', auth: 'a' } };

test('valide un rappel et refuse les valeurs fausses', () => {
  assert.equal(validReminder({ subscription, time: '18:00', timezone: 'Europe/Paris', playedDay: null, level: 4 }).ok, true);
  assert.equal(validReminder({ subscription, time: '25:00', timezone: 'Europe/Paris' }).ok, false);
  assert.equal(validReminder({ subscription, time: '18:00', timezone: 'Mars/Olympus' }).ok, false);
  assert.equal(validReminder({ subscription: { endpoint: 'http://x' }, time: '18:00', timezone: 'UTC' }).ok, false);
  assert.equal(validReminder({ subscription, time: '18:00', timezone: 'UTC', playedDay: 'hier' }).ok, false);
  assert.equal(validReminder({ subscription, time: '18:00', timezone: 'UTC', level: 0 }).ok, false);
});

test('envoie une seule fois par jour, après l’heure choisie, et pas si le joueur a déjà joué', () => {
  const entry = { time: '18:00', playedDay: null, sentDay: null, level: 7 };
  assert.equal(shouldSend(entry, '2026-12-09', 17 * 60 + 59), false);
  assert.equal(shouldSend(entry, '2026-12-09', 18 * 60), true);
  assert.equal(shouldSend(entry, '2026-12-09', 18 * 60 + 45), false);
  assert.equal(shouldSend({ ...entry, sentDay: '2026-12-09' }, '2026-12-09', 18 * 60 + 5), false);
  assert.equal(shouldSend({ ...entry, playedDay: '2026-12-09' }, '2026-12-09', 18 * 60 + 5), false);
  assert.equal(shouldSend({ ...entry, playedDay: '2026-12-08' }, '2026-12-09', 18 * 60 + 5), true);
  assert.match(reminderPayload(entry).body, /niveau 7/);
  assert.match(reminderPayload(entry, 'test').body, /rappel/);
});

test('lit le jour et l’heure dans le fuseau du joueur', () => {
  const clock = localClock('Europe/Paris', new Date('2026-12-09T17:30:00Z'));
  assert.deepEqual(clock, { day: '2026-12-09', minutes: 18 * 60 + 30 });
});

test('garde les dernières versions d’une sauvegarde et refuse un envoi parti d’une version dépassée', () => {
  const dir = mkdtempSync(join(tmpdir(), 'panda-backup-'));
  try {
    let clock = 1000;
    const store = createBackupStore(dir, { keep: 2, now: () => clock });
    const id = 'A'.repeat(22);
    const payload = { v: 1, z: 0, iv: 'B'.repeat(16), ct: 'C'.repeat(40) };
    assert.equal(validBackupPayload(payload), true);
    assert.equal(validBackupPayload({ ...payload, extra: 1 }), false);
    const first = store.put(id, payload);
    assert.equal(first.status, 'ok');
    clock = 2000;
    assert.equal(store.put(id, payload, first.at).status, 'ok');
    clock = 3000;
    assert.equal(store.put(id, payload, first.at).status, 'conflict');
    assert.equal(store.put(id, payload).status, 'ok');
    assert.equal(store.versions(id).length, 2);
    assert.equal(store.get(id).at, 3000);
    store.remove(id);
    assert.equal(store.count(), 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('lit les plages demandées par le lecteur de musique', () => {
  assert.equal(parseRange(undefined, 100), null);
  assert.deepEqual(parseRange('bytes=0-1', 100), { start: 0, end: 1 });
  assert.deepEqual(parseRange('bytes=-10', 100), { start: 90, end: 99 });
  assert.equal(parseRange('bytes=200-', 100), 'unsatisfiable');
});
