/**
 * Accès au petit serveur du jeu (rappel push du jour et sauvegarde en ligne, dossier server/). Il est facultatif : sans lui,
 * le jeu fonctionne entièrement, seules ces deux options restent indisponibles. `VITE_API_BASE` permet de le placer sur une
 * autre adresse que celle du jeu. Repris de Gemmora Blast.
 */
const BASE = ((import.meta.env.VITE_API_BASE as string | undefined) ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function api<T = unknown>(path: string, init: RequestInit = {}): Promise<T | null> {
  let res: Response;
  try {
    res = await fetch(`${BASE}/api${path}`, init);
  } catch {
    throw new ApiError(0, 'Serveur injoignable. Vérifie ta connexion.');
  }
  if (res.status === 404) return null;
  if (!res.ok) throw new ApiError(res.status, res.status === 429 ? 'Trop d’essais : réessaie dans un moment.' : `Le serveur a répondu ${res.status}.`);
  if (res.status === 204) return null;
  // Un hébergement sans serveur renvoie la page du jeu à la place d'une réponse JSON.
  if (!(res.headers.get('content-type') ?? '').includes('json')) throw new ApiError(0, 'Le serveur du jeu n’est pas installé à cette adresse.');
  return (await res.json()) as T;
}

export const json = (method: string, body: unknown, headers: Record<string, string> = {}): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json', ...headers },
  body: JSON.stringify(body),
});

let health: Promise<boolean> | null = null;

/** Le serveur répond-il ? (réponse gardée le temps de la visite) */
export function serverAvailable(): Promise<boolean> {
  health ??= api<{ ok: boolean }>('/health').then(r => !!r?.ok).catch(() => false);
  return health;
}
