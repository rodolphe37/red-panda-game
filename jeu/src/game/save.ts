// Progression gardée dans le navigateur : niveaux terminés et meilleures distinctions.
import { LEVELS } from './level';
import { hud } from './store';

export type LevelSave = {
  done: boolean;
  /** Fragments trouvés, toutes parties confondues. */
  fragments: boolean[];
  /** Niveau terminé au moins une fois sans dégât. */
  noHurt: boolean;
  bestTime: number;
  bestFireflies: number;
};
type Save = { levels: Record<string, LevelSave>; /** L'introduction a déjà été montrée. */ intro?: boolean; /** Le joueur a déjà plané : on ne lui explique plus. */ glide?: boolean };

const KEY = 'panda-aventurier.save.v1';
/** En développement, « ?tout=1 » ouvre tous les niveaux pour les essayer sans refaire la chaîne. */
const ALL_OPEN = import.meta.env.DEV && new URLSearchParams(window.location.search).has('tout');

function read(): Save {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { levels: s && typeof s.levels === 'object' && s.levels ? s.levels : {}, intro: s?.intro === true, glide: s?.glide === true };
  } catch {
    return { levels: {} };
  }
}

let save = read();

function write() {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* stockage refusé : la partie continue sans sauvegarde */ }
  hud.set({ saveTick: hud.get().saveTick + 1 });
}

export function levelSave(id: string): LevelSave | undefined { return save.levels[id]; }

/**
 * Un niveau s'ouvre quand le précédent de la chaîne est terminé.
 * Le premier niveau de chaque monde est ouvert d'emblée : provisoire, tant que les mondes sont en construction
 * (un seul niveau dans les grottes et au village), pour pouvoir les essayer sans finir le monde d'avant.
 */
export function isUnlocked(id: string): boolean {
  const i = LEVELS.findIndex(l => l.id === id);
  if (i < 0) return false;
  if (ALL_OPEN || LEVELS[i].slot === 1) return true;
  return !!save.levels[LEVELS[i - 1].id]?.done;
}

export function recordResult(id: string, r: { time: number; fireflies: number; fragments: boolean[]; hurts: number }) {
  const old = save.levels[id];
  save.levels[id] = {
    done: true,
    fragments: [0, 1, 2].map(i => !!r.fragments[i] || !!old?.fragments?.[i]),
    noHurt: r.hurts === 0 || !!old?.noHurt,
    bestTime: old?.done ? Math.min(old.bestTime, r.time) : r.time,
    bestFireflies: Math.max(old?.bestFireflies ?? 0, r.fireflies),
  };
  write();
}

export function introSeen(): boolean { return save.intro === true; }
export function markIntroSeen() {
  if (save.intro) return;
  save.intro = true;
  write();
}

export function glideKnown(): boolean { return save.glide === true; }
export function markGlideKnown() {
  if (save.glide) return;
  save.glide = true;
  write();
}

export function resetSave() {
  save = { levels: {} };
  hud.set({ levelId: LEVELS[0].id });
  write();
}
