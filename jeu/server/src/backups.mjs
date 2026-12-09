// Sauvegardes en ligne chiffrées de bout en bout (reprises de Gemmora Blast).
//
// Le téléphone chiffre sa sauvegarde avec une clé tirée d'un code de récupération que seul le joueur
// connaît. Le serveur ne reçoit qu'un numéro (lui aussi tiré du code) et un paquet illisible : il n'a
// jamais ni le code ni la clé. Le numéro arrive dans un en-tête, pas dans l'adresse, pour ne pas figurer
// dans les journaux. Aucune adresse IP n'est enregistrée ici.
//
// Stockage : <dir>/<numéro>/<instant>.json, les `keep` dernières versions de chaque sauvegarde.

import { mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** 16 octets en base64url. */
const ID_RE = /^[A-Za-z0-9_-]{22}$/;
/** Vecteur d'initialisation AES-GCM de 12 octets en base64url. */
const IV_RE = /^[A-Za-z0-9_-]{16}$/;
const CT_RE = /^[A-Za-z0-9_-]+$/;
export const MAX_BACKUP_CT_LENGTH = 400_000;

export const validBackupId = (id) => typeof id === 'string' && ID_RE.test(id);

/** Paquet chiffré { v: 1, z: 0 | 1, iv, ct } (z : compressé avant chiffrement), rien d'autre. */
export function validBackupPayload(p) {
  return Boolean(
    p && typeof p === 'object' && !Array.isArray(p) && Object.keys(p).length === 4 && p.v === 1 && (p.z === 0 || p.z === 1) &&
    typeof p.iv === 'string' && IV_RE.test(p.iv) &&
    typeof p.ct === 'string' && p.ct.length >= 24 && p.ct.length <= MAX_BACKUP_CT_LENGTH && CT_RE.test(p.ct),
  );
}

export function createBackupStore(dir, { keep = 5, ttlMs = 365 * 86_400_000, maxIds = 20_000, now = Date.now } = {}) {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const folder = (id) => join(dir, id);
  const ids = () => readdirSync(dir).filter((f) => ID_RE.test(f));

  /** Versions d'une sauvegarde, de la plus récente à la plus ancienne. */
  function versions(id) {
    if (!validBackupId(id)) return [];
    try {
      return readdirSync(folder(id))
        .filter((f) => /^\d+\.json$/.test(f))
        .map((f) => ({ at: Number(f.slice(0, -5)), size: statSync(join(folder(id), f)).size }))
        .sort((a, b) => b.at - a.at);
    } catch {
      return [];
    }
  }

  function remove(id) {
    if (!validBackupId(id)) return false;
    try {
      rmSync(folder(id), { recursive: true, force: true });
      return true;
    } catch {
      return false;
    }
  }

  /** Efface les sauvegardes sans nouvel envoi depuis ttlMs. */
  function sweep() {
    let removed = 0;
    for (const id of ids()) {
      const last = versions(id)[0];
      if (!last || now() - last.at > ttlMs) {
        remove(id);
        removed++;
      }
    }
    return removed;
  }

  return {
    sweep,
    versions,
    remove,
    count: () => ids().length,
    /**
     * `base` : instant de la dernière version que l'appareil connaît. S'il n'est plus la dernière sur le
     * serveur, un autre appareil est passé entre-temps : rien n'est écrit. Sans `base`, l'envoi est accepté.
     */
    put(id, payload, base) {
      if (!validBackupId(id) || !validBackupPayload(payload)) return { status: 'invalid' };
      const existing = versions(id);
      if (base !== undefined && existing.length && existing[0].at !== base) return { status: 'conflict', at: existing[0].at };
      if (!existing.length && ids().length >= maxIds) {
        sweep();
        if (ids().length >= maxIds) return { status: 'full' };
      }
      mkdirSync(folder(id), { recursive: true, mode: 0o700 });
      // Instant strictement croissant, même pour deux envois dans la même milliseconde.
      const at = Math.max(now(), (existing[0]?.at ?? 0) + 1);
      const file = join(folder(id), `${at}.json`);
      writeFileSync(`${file}.tmp`, JSON.stringify({ v: 1, z: payload.z, iv: payload.iv, ct: payload.ct }), { mode: 0o600 });
      renameSync(`${file}.tmp`, file);
      for (const old of versions(id).slice(keep)) {
        try {
          unlinkSync(join(folder(id), `${old.at}.json`));
        } catch {
          // Déjà effacée.
        }
      }
      return { status: 'ok', at };
    },
    /** La version demandée, ou la plus récente. */
    get(id, at) {
      const list = versions(id);
      const v = at === undefined ? list[0] : list.find((x) => x.at === at);
      if (!v) return null;
      try {
        return { at: v.at, ...JSON.parse(readFileSync(join(folder(id), `${v.at}.json`), 'utf8')) };
      } catch {
        return null;
      }
    },
  };
}
