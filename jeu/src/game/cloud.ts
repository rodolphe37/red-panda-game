/**
 * Sauvegarde de la progression (reprise de Gemmora Blast).
 *  - Un fichier (export / import), pour garder une copie où l'on veut.
 *  - Une copie chiffrée de bout en bout sur le serveur du jeu, synchronisée entre appareils et
 *    retrouvée avec un code de récupération de 16 caractères : le serveur ne voit qu'un numéro
 *    et un paquet illisible, jamais le code ni la progression.
 */
import { ApiError, api, json } from './api';
import { parseSave, type SaveData } from './save';

/** Le jeu n'existe qu'en français pour l'instant : les textes passent par ici, prêts pour une traduction. */
const t = (text: string) => text;

// ------------------------------------------------------------ outils

const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

const fromBase64Url = (text: string) => {
  const raw = atob((text + '='.repeat((4 - (text.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
};

/** Sans 0, 1, I, L, O : rien qui se confonde à la lecture ou à l'écriture. */
const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
export const CODE_LENGTH = 16;
const PBKDF2_ITERATIONS = 600_000;
const SALT = new TextEncoder().encode('red-panda-lost-lanterns/sauvegarde/v1');

export function generateCode(): string {
  let code = '';
  while (code.length < CODE_LENGTH) {
    for (const b of crypto.getRandomValues(new Uint8Array(32))) {
      // Rejet des octets au-delà du dernier multiple de 31 : tirage uniforme.
      if (b < 248 && code.length < CODE_LENGTH) code += CODE_ALPHABET[b % CODE_ALPHABET.length];
    }
  }
  return code;
}

/** Code saisi → 16 caractères valides en majuscules, ou null. Tirets, espaces et minuscules acceptés. */
export function normalizeCode(input: string): string | null {
  const code = input.toUpperCase().replace(/[\s-]/g, '');
  return code.length === CODE_LENGTH && [...code].every((ch) => CODE_ALPHABET.includes(ch)) ? code : null;
}

export const formatCode = (code: string) => code.match(/.{1,4}/g)!.join('-');

/** Du code, on tire la clé de chiffrement et le numéro de la sauvegarde sur le serveur. */
async function deriveSecrets(code: string): Promise<{ id: string; key: string }> {
  const password = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const master = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: SALT, iterations: PBKDF2_ITERATIONS },
    password,
    256,
  );
  const hkdf = await crypto.subtle.importKey('raw', master, 'HKDF', false, ['deriveBits']);
  const expand = (info: string, bits: number) =>
    crypto.subtle.deriveBits(
      { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: new TextEncoder().encode(info) },
      hkdf,
      bits,
    );
  const [key, id] = await Promise.all([expand('cle', 256), expand('numero', 128)]);
  return { key: toBase64Url(new Uint8Array(key)), id: toBase64Url(new Uint8Array(id)) };
}

interface Envelope {
  at?: number;
  v: 1;
  /** 1 : compressé (gzip) avant chiffrement. */
  z: 0 | 1;
  iv: string;
  ct: string;
}

async function pipe(data: Uint8Array<ArrayBuffer>, stream: CompressionStream | DecompressionStream) {
  const out = new Blob([data]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

const aesKey = (key: string, usage: KeyUsage) =>
  crypto.subtle.importKey('raw', fromBase64Url(key), 'AES-GCM', false, [usage]);

async function encrypt(key: string, payload: unknown): Promise<Envelope> {
  const plain = new TextEncoder().encode(JSON.stringify(payload));
  const z = typeof CompressionStream === 'function' ? 1 : 0;
  const data = z ? await pipe(plain, new CompressionStream('gzip')) : plain;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aesKey(key, 'encrypt'), data);
  return { v: 1, z, iv: toBase64Url(iv), ct: toBase64Url(new Uint8Array(ct)) };
}

async function decrypt<T>(key: string, env: Envelope): Promise<T> {
  const data = new Uint8Array(
    await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromBase64Url(env.iv) }, await aesKey(key, 'decrypt'), fromBase64Url(env.ct)),
  );
  const plain = env.z ? await pipe(data, new DecompressionStream('gzip')) : data;
  return JSON.parse(new TextDecoder().decode(plain)) as T;
}

// ------------------------------------------------------------ contenu

export interface BackupPayload {
  app: 'red-panda';
  version: 1;
  exportedAt: string;
  data: SaveData;
}

export const buildPayload = (save: SaveData): BackupPayload => ({
  app: 'red-panda',
  version: 1,
  exportedAt: new Date().toISOString(),
  data: save,
});

/** Lit une sauvegarde reçue. Les réglages de l'appareil (sons, vibrations) n'en font pas partie : ils restent ceux d'ici. */
export function readPayload(payload: unknown, _current?: SaveData): SaveData {
  const candidate = payload as Partial<BackupPayload> | null;
  const save = candidate?.app === 'red-panda' ? parseSave(candidate.data) : null;
  if (!save) throw new Error(t('Ce n’est pas une sauvegarde de Nima & the Lost Lanterns.'));
  return save;
}

/** Empreinte de la progression : on n'envoie que si elle change. Le dernier jour joué n'en fait pas partie (il change chaque jour). */
async function saveHash(save: SaveData): Promise<string> {
  const { played: _played, ...progress } = save;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(progress)));
  return toBase64Url(new Uint8Array(digest));
}

// ------------------------------------------------------------ fichier

/** Partage le fichier si possible, sinon le télécharge. Renvoie false si la personne a annulé. */
export async function exportFile(save: SaveData): Promise<boolean> {
  const payload = buildPayload(save);
  // Certains navigateurs refusent de partager un .json : le même contenu part en .txt, que l'import accepte aussi.
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const name = `sauvegarde-red-panda-${payload.exportedAt.slice(0, 10)}.${ios ? 'json' : 'txt'}`;
  const file = new File([JSON.stringify(payload)], name, { type: ios ? 'application/json' : 'text/plain' });
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: t('Sauvegarde Nima & the Lost Lanterns') });
      return true;
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return false;
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  return true;
}

export async function importFile(file: File, current: SaveData): Promise<SaveData> {
  let payload: unknown;
  try {
    payload = JSON.parse(await file.text());
  } catch {
    throw new Error(t('Ce fichier n’est pas une sauvegarde lisible.'));
  }
  return readPayload(payload, current);
}

// ------------------------------------------------------------ copie en ligne

/** Propre à cet appareil : jamais exportée. */
export interface CloudConfig {
  code: string;
  id: string;
  key: string;
  lastUploadAt: number | null;
  lastHash: string | null;
  /** Instant, donné par le serveur, de la dernière version envoyée ou reçue par cet appareil. */
  serverAt: number | null;
  /** Instant où la copie en ligne a été activée sur cet appareil (inscrit sur la carte du code). */
  enabledAt?: number;
  /** Un autre appareil a envoyé une version alors que celui-ci avait aussi changé : à la personne de choisir. */
  conflict?: boolean;
  /**
   * Empreinte de la version en cours d'envoi. Si la réponse du serveur se perd (jeu mis en arrière-plan, réseau coupé)
   * alors que l'envoi est arrivé, la version trouvée ensuite sur le serveur porte cette empreinte : c'est la nôtre, pas
   * celle d'un autre appareil.
   */
  pendingHash?: string;
}

const CLOUD_KEY = 'panda-aventurier.cloud';

export function getCloud(): CloudConfig | null {
  try {
    const raw = localStorage.getItem(CLOUD_KEY);
    return raw ? (JSON.parse(raw) as CloudConfig) : null;
  } catch {
    return null;
  }
}

function saveCloud(config: CloudConfig | null) {
  try {
    if (config) localStorage.setItem(CLOUD_KEY, JSON.stringify(config));
    else localStorage.removeItem(CLOUD_KEY);
  } catch {
    /* stockage indisponible */
  }
}

const backupApi = <T>(path: string, id: string, init: RequestInit = {}) =>
  api<T>(`/backup${path}`, { ...init, headers: { ...(init.headers as Record<string, string> | undefined), 'X-Backup-Id': id } });

/** Envoie la version de cet appareil. `null` : le serveur l'a refusée, un autre envoi est passé depuis `base`. */
async function upload(config: CloudConfig, save: SaveData, base: number | null): Promise<CloudConfig | null> {
  const envelope = await encrypt(config.key, buildPayload(save));
  const hash = await saveHash(save);
  saveCloud({ ...config, pendingHash: hash });
  try {
    const result = await backupApi<{ at: number }>('', config.id, json('PUT', { payload: envelope, ...(base ? { base } : {}) }));
    const { pendingHash: _sent, ...rest } = config;
    const next = { ...rest, lastUploadAt: Date.now(), lastHash: hash, serverAt: result?.at ?? null, conflict: false };
    saveCloud(next);
    return next;
  } catch (error) {
    if (error instanceof ApiError && error.status === 409) return null;
    throw error;
  }
}

/** Active la copie en ligne : crée le code de récupération et envoie une première version. */
export async function enableCloud(save: SaveData): Promise<CloudConfig> {
  const code = generateCode();
  const secrets = await deriveSecrets(code);
  const config = await upload({ code, ...secrets, lastUploadAt: null, lastHash: null, serverAt: null, enabledAt: Date.now() }, save, null);
  // Sans `base`, le serveur ne refuse jamais.
  return config ?? getCloud()!;
}

export type SyncResult =
  | { status: 'off' | 'unchanged' | 'sent' | 'conflict' | 'error' }
  | { status: 'received'; save: SaveData };

/** Synchronisation en cours, et celle qui la suivra (une seule, avec la progression la plus récente). */
let running: Promise<SyncResult> | null = null;
let queued: { save: SaveData; result: Promise<SyncResult> } | null = null;

/**
 * Synchronise avec le serveur : récupère la version d'un autre appareil si celui-ci n'a rien changé
 * depuis, envoie la sienne si elle a changé, et signale un conflit si les deux ont avancé.
 *
 * Une seule à la fois : deux envois partis ensemble avec la même version de départ feraient
 * croire au serveur qu'un autre appareil a avancé (faux conflit). Une demande qui arrive
 * pendant une synchronisation attend sa fin, puis repart avec la progression la plus récente ;
 * les demandes suivantes se joignent à elle. Le jeu ouvert deux fois sur le même appareil
 * (deux onglets, le navigateur et l'appli installée) partage aussi un verrou.
 */
export function syncCloud(save: SaveData): Promise<SyncResult> {
  if (!running) {
    running = exclusive(() => syncOnce(save)).finally(() => {
      running = null;
    });
    return running;
  }
  if (queued) {
    queued.save = save;
    return queued.result;
  }
  const settled = running.then(
    () => undefined,
    () => undefined,
  );
  const next: { save: SaveData; result: Promise<SyncResult> } = {
    save,
    result: settled.then(() => {
      queued = null;
      return syncCloud(next.save);
    }),
  };
  queued = next;
  return next.result;
}

/** Verrou partagé par toutes les fenêtres du jeu sur cet appareil (sans lui, quand le navigateur ne le connaît pas). */
function exclusive<T>(task: () => Promise<T>): Promise<T> {
  const locks = typeof navigator === 'undefined' ? undefined : navigator.locks;
  return locks ? locks.request('panda-aventurier.cloud.sync', task) : task();
}

async function syncOnce(save: SaveData): Promise<SyncResult> {
  if (!getCloud()) return { status: 'off' };
  try {
    const hash = await saveHash(save);
    // Un envoi refusé (un autre est passé juste avant) : on regarde une seconde fois ce qu'il y a sur le serveur.
    for (let attempt = 0; attempt < 2; attempt++) {
      const config = getCloud();
      if (!config) return { status: 'off' };
      if (config.conflict) return { status: 'conflict' };
      const versions = (await backupApi<{ at: number }[]>('/versions', config.id)) ?? [];
      const remoteAt = versions[0]?.at ?? null;
      let base = config.serverAt;
      let known = config.lastHash;
      if (remoteAt !== null && remoteAt !== config.serverAt) {
        const remote = await fetchRemote(config, save);
        const remoteHash = await saveHash(remote.save);
        if (remoteHash === hash) {
          // Le serveur a déjà exactement cette progression (notre envoi dont la réponse s'est perdue, ou la même ailleurs).
          saveCloud({ ...without(config), lastHash: hash, serverAt: remote.at, conflict: false });
          return { status: 'unchanged' };
        }
        if (remoteHash === config.pendingHash) {
          // Notre propre envoi, arrivé sans que la réponse revienne ; on a avancé depuis : on envoie la suite.
          base = remote.at;
          known = remoteHash;
        } else if (hash === config.lastHash) {
          // Rien n'a changé ici depuis la dernière fois : on prend la version de l'autre appareil.
          saveCloud({ ...without(config), lastUploadAt: Date.now(), lastHash: remoteHash, serverAt: remote.at, conflict: false });
          return { status: 'received', save: remote.save };
        } else if (remoteHash === config.lastHash) {
          // L'autre appareil a renvoyé la même progression que celle qu'on connaissait : la nôtre la suit.
          base = remote.at;
        } else {
          saveCloud({ ...config, conflict: true });
          return { status: 'conflict' };
        }
      }
      if (hash === known) return { status: 'unchanged' };
      const next = await upload(config, save, base);
      if (next) return { status: 'sent' };
    }
    return { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}

/** La configuration sans l'envoi en attente (il est arrivé, ou il est dépassé). */
const without = ({ pendingHash: _pending, ...config }: CloudConfig): CloudConfig => config;

/** Version en ligne, lue sans rien changer ici. */
async function fetchRemote(config: CloudConfig, current: SaveData): Promise<{ save: SaveData; at: number | null }> {
  const envelope = await backupApi<Envelope>('', config.id);
  if (!envelope) throw new Error(t('Aucune sauvegarde ne correspond à ce code.'));
  return { save: readPayload(await decrypt<unknown>(config.key, envelope), current), at: envelope.at ?? null };
}

async function downloadWith(config: CloudConfig, current: SaveData): Promise<SaveData> {
  const { save, at } = await fetchRemote(config, current);
  saveCloud({ ...without(config), lastUploadAt: Date.now(), lastHash: await saveHash(save), serverAt: at, conflict: false });
  return save;
}

/** Conflit : la version en ligne et l'instant où elle a été envoyée, pour les montrer avant de choisir. */
export async function peekRemote(current: SaveData): Promise<{ save: SaveData; at: number | null }> {
  const config = getCloud();
  if (!config) throw new Error(t('La sauvegarde en ligne n’est pas activée.'));
  return fetchRemote(config, current);
}

/** Conflit : on garde cet appareil (sa version remplace celle du serveur). */
export async function keepThisDevice(save: SaveData): Promise<void> {
  const config = getCloud();
  if (config) await upload({ ...config, conflict: false }, save, null);
}

/** Conflit : on prend la version envoyée par l'autre appareil. */
export async function takeRemote(current: SaveData): Promise<SaveData> {
  const config = getCloud();
  if (!config) throw new Error(t('La sauvegarde en ligne n’est pas activée.'));
  return downloadWith(config, current);
}

/** Retrouve une progression avec un code de récupération (nouvel appareil, réinstallation). */
export async function restoreWithCode(input: string, current: SaveData): Promise<SaveData> {
  const code = normalizeCode(input);
  if (!code) throw new Error(t('Ce code n’est pas valide : il compte 16 caractères.'));
  const secrets = await deriveSecrets(code);
  // Pour cet appareil, la sauvegarde en ligne commence maintenant (date inscrite sur sa carte du code).
  return downloadWith({ code, ...secrets, lastUploadAt: null, lastHash: null, serverAt: null, enabledAt: Date.now() }, current);
}

/** Désactive la copie en ligne ; `erase` efface aussi la copie du serveur. */
export async function disableCloud(erase: boolean): Promise<void> {
  const config = getCloud();
  saveCloud(null);
  if (config && erase) await backupApi('', config.id, { method: 'DELETE' });
}
