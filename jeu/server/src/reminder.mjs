// Rappel doux de Red Panda & the Lost Lanterns : une seule notification par jour, à l'heure choisie, et seulement si le
// joueur n'a pas encore joué ce jour-là. Le serveur ne connaît que l'abonnement push, l'heure, le fuseau horaire, le numéro
// du prochain niveau et le dernier jour joué : aucun nom, aucune progression.
// (Même modèle que Gemmora Blast, sans le coffre ni le défi du jour, que le panda n'a pas.)

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const DAY_RE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

export const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

export function validTimezone(timezone) {
  if (typeof timezone !== 'string' || timezone.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}

/** Abonnement push tel que le navigateur le fournit : une adresse https et deux clés. */
export function validSubscription(sub) {
  if (!sub || typeof sub !== 'object') return false;
  const { endpoint, keys } = sub;
  if (typeof endpoint !== 'string' || endpoint.length > 2000 || !/^https:\/\//.test(endpoint)) return false;
  return Boolean(
    keys && typeof keys === 'object' &&
    typeof keys.p256dh === 'string' && keys.p256dh.length <= 200 &&
    typeof keys.auth === 'string' && keys.auth.length <= 100,
  );
}

export const validDay = (day) => day === null || (typeof day === 'string' && DAY_RE.test(day));

/** Corps de PUT /api/reminder. */
export function validReminder(body) {
  const { subscription, time, timezone, playedDay = null, level = 1 } = body ?? {};
  if (!validSubscription(subscription)) return { ok: false, error: 'Abonnement invalide.' };
  if (typeof time !== 'string' || !TIME_RE.test(time)) return { ok: false, error: 'Heure invalide.' };
  if (!validTimezone(timezone)) return { ok: false, error: 'Fuseau horaire invalide.' };
  if (!validDay(playedDay)) return { ok: false, error: 'Jour invalide.' };
  if (!Number.isInteger(level) || level < 1 || level > 9999) return { ok: false, error: 'Niveau invalide.' };
  const { endpoint, keys } = subscription;
  return {
    ok: true,
    value: { subscription: { endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } }, time, timezone, playedDay, level },
  };
}

/** Jour (« AAAA-MM-JJ ») et minute de la journée, vus depuis un fuseau horaire. */
export function localClock(timezone, date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return { day: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

/** Envoyer maintenant ? Dans la fenêtre qui suit l'heure choisie, une seule fois par jour, et seulement si rien n'est joué. */
export function shouldSend(entry, day, minutes, windowMin = 30) {
  const late = minutes - toMinutes(entry.time);
  if (late < 0 || late > windowMin || entry.sentDay === day) return false;
  return entry.playedDay !== day;
}

/** Textes des notifications (le jeu n'existe qu'en français pour l'instant). */
export const PUSH = {
  daily: 'Les lanternes t’attendent 🏮 Le niveau {n} est prêt.',
  test: 'Voici à quoi ressemblera ton rappel 🏮',
};

export function reminderPayload(entry, kind = 'daily') {
  return {
    title: 'Red Panda & the Lost Lanterns',
    body: PUSH[kind].replace('{n}', String(entry.level)),
    tag: kind === 'test' ? 'panda-test' : 'panda-daily',
    url: '/',
  };
}
