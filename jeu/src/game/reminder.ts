/**
 * Rappel doux du jour (repris de Gemmora Blast) : une seule notification par jour, à l'heure choisie, et seulement si le
 * joueur n'a pas encore joué ce jour-là. Elle est envoyée par le serveur du jeu (server/), qui ne connaît que l'abonnement
 * push, l'heure, le fuseau horaire, le numéro du prochain niveau et le dernier jour joué.
 */
import { api, json } from './api';
import { LEVELS } from './level';
import { isIOS, launchedInstalled } from './platform';
import type { SaveData } from './save';

/** Réglage de cet appareil (jamais dans la sauvegarde) : l'heure du rappel. */
const KEY = 'panda-aventurier.reminder';
export const DEFAULT_TIME = '18:00';

/**
 * Seulement en développement : `?rappel` fait comme si les notifications étaient possibles (il n'y a pas de service worker
 * en développement), pour voir l'étape de l'accueil et la rubrique des réglages (contrôle des écrans). L'activation ne
 * demande alors aucune autorisation et n'envoie rien : seule l'heure est retenue.
 */
const preview = import.meta.env.DEV && new URLSearchParams(location.search).has('rappel');

export type ReminderStatus = 'unsupported' | 'needs-install' | 'no-worker' | 'denied' | 'off' | 'on';

/** Ce que le serveur doit savoir pour ne pas rappeler ce qui est déjà fait. */
export interface ReminderInfo {
  playedDay: string | null;
  /** Numéro du prochain niveau à jouer, dans l'ordre de la carte (1 pour le premier). */
  level: number;
}

/** Ce que la sauvegarde dit au serveur de rappels. */
export function reminderInfo(save: SaveData): ReminderInfo {
  const next = LEVELS.findIndex(l => !save.levels[l.id]?.done);
  return { playedDay: save.played ?? null, level: (next < 0 ? LEVELS.length : next) + 1 };
}

const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

async function registration(): Promise<ServiceWorkerRegistration | null> {
  if (!supported()) return null;
  return (await navigator.serviceWorker.getRegistration()) ?? null;
}

async function subscription(): Promise<PushSubscription | null> {
  return (await (await registration())?.pushManager.getSubscription()) ?? null;
}

export function getReminderTime(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

function setReminderTime(time: string | null) {
  try {
    if (time) localStorage.setItem(KEY, time);
    else localStorage.removeItem(KEY);
  } catch { /* stockage indisponible */ }
}

export async function getReminderStatus(): Promise<ReminderStatus> {
  if (preview) return getReminderTime() ? 'on' : 'off';
  if (!supported()) return isIOS() && !launchedInstalled ? 'needs-install' : 'unsupported';
  if (!(await registration())) return 'no-worker';
  if (Notification.permission === 'denied') return 'denied';
  return (await subscription()) && getReminderTime() ? 'on' : 'off';
}

const urlBase64ToUint8Array = (base64: string) => {
  const raw = atob((base64 + '='.repeat((4 - (base64.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
};

let lastSent = '';

async function push(sub: PushSubscription, time: string, info: ReminderInfo, force = false) {
  const body = {
    subscription: sub.toJSON(),
    time,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    playedDay: info.playedDay,
    level: info.level,
  };
  const key = JSON.stringify([sub.endpoint, time, body.timezone, info.playedDay, info.level]);
  if (!force && key === lastSent) return;
  await api('/reminder', json('PUT', body));
  lastSent = key;
}

/** Abonne ce navigateur (ou reprend son abonnement). L'autorisation doit déjà être donnée. */
async function subscribeNow(): Promise<PushSubscription> {
  const reg = await registration();
  if (!reg) throw new Error('Le rappel n’est disponible que dans la version installée du jeu.');
  const existing = await reg.pushManager.getSubscription();
  if (existing) return existing;
  const key = await api<{ publicKey: string }>('/vapid-public-key');
  if (!key) throw new Error('Le serveur de rappels est introuvable.');
  return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(key.publicKey) });
}

/** Demande l'autorisation, abonne l'appareil et prévient le serveur. À appeler depuis un toucher. */
export async function enableReminder(time: string, info: ReminderInfo): Promise<void> {
  if (preview) { setReminderTime(time); return; }
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') throw new Error('Les notifications ont été refusées. Tu peux les autoriser dans les réglages du navigateur.');
  await push(await subscribeNow(), time, info, true);
  setReminderTime(time);
}

export async function changeReminderTime(time: string, info: ReminderInfo): Promise<void> {
  if (preview) { setReminderTime(time); return; }
  const sub = await subscription();
  if (!sub) throw new Error('Le rappel n’est pas activé.');
  await push(sub, time, info, true);
  setReminderTime(time);
}

export async function disableReminder(): Promise<void> {
  if (preview) { setReminderTime(null); return; }
  const sub = await subscription();
  setReminderTime(null);
  if (!sub) return;
  await api('/reminder', json('DELETE', { endpoint: sub.endpoint })).catch(() => undefined);
  await sub.unsubscribe();
}

export async function sendTestReminder(): Promise<void> {
  if (preview) return;
  const sub = await subscription();
  if (!sub) throw new Error('Le rappel n’est pas activé.');
  await api('/reminder/test', json('POST', { endpoint: sub.endpoint }));
}

/**
 * Met le serveur à jour (partie jouée aujourd'hui, prochain niveau) si le rappel est activé. Si l'abonnement a été perdu alors
 * que l'autorisation est toujours là, on le refait sans rien demander.
 */
export async function syncReminder(info: ReminderInfo): Promise<void> {
  try {
    const time = getReminderTime();
    if (preview || !time || !supported()) return;
    let sub = await subscription();
    if (!sub && Notification.permission === 'granted') sub = await subscribeNow().catch(() => null);
    if (sub) await push(sub, time, info);
  } catch (error) {
    console.warn('Rappel : synchronisation impossible :', error);
  }
}
