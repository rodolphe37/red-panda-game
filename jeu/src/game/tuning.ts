// Valeurs de réglage (guide § 5). Modifiables en direct dans le panneau de réglage, gardées dans le navigateur.

export const DEFAULT_TUNING = {
  maxSpeed: 220,
  groundAccel: 1800,
  groundDecel: 2000,
  airAccel: 1200,
  gravity: 1500,
  releaseGravityMul: 2.2,
  jumpSpeed: 540,
  terminalSpeed: 650,
  coyoteMs: 100,
  jumpBufferMs: 120,
  glideFallSpeed: 100,
  glideDuration: 1.5,
  slideSpeed: 300,
  slideDuration: 0.45,
  slideCooldown: 0.6,
  rollMaxSpeed: 380,
  rollFlatFriction: 120,
  rollBrake: 900,
  rollMinSpeed: 120,
  rollBreakSpeed: 260,
  rollShelterSpeed: 200,
  rollJumpSpeed: 500,
  rollCooldown: 0.3,
  lanternRadius: 120,
  lanternCooldown: 1.5,
  flowerBounce: 780,
  // Saut tenu au moment de toucher la fleur : rebond appuyé, environ 6 tuiles au lieu de 4.
  flowerBounceHigh: 960,
  hurtKnockX: 160,
  hurtKnockY: 220,
  invulnerability: 1.2,
  // Lotus par niveau : chaque lotus a 3 pétales ; le dernier perdu, le niveau recommence (pas en mode assisté).
  // 2 depuis la 0.80.0 (décision du 12 déc. 2026 : 2 en Normal ; 3 en Facile et 1 en Difficile, prévus avec la difficulté).
  lives: 2,
  // Options du prototype
  // Plané ouvert dès le premier niveau (décision du 8 déc. 2026) ; le guide le prévoyait au niveau 6.
  glideUnlocked: true,
  showHitboxes: false,
  assisted: false,
  // Mode Difficile (`difficulty.ts`, 0.88.0) ; Facile est `assisted`.
  hard: false,
};

export type Tuning = typeof DEFAULT_TUNING;
export type NumericKey = { [K in keyof Tuning]: Tuning[K] extends number ? K : never }[keyof Tuning];
export type BoolKey = { [K in keyof Tuning]: Tuning[K] extends boolean ? K : never }[keyof Tuning];

const STORAGE_KEY = 'panda-aventurier.tuning.v1';

function load(): Tuning {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return { ...DEFAULT_TUNING, ...saved };
  } catch {
    return { ...DEFAULT_TUNING };
  }
}

/** Objet unique lu par la simulation à chaque pas : une modification s'applique immédiatement. */
export const tuning: Tuning = load();

/**
 * Mode assisté accordé pour un seul niveau (coup de pouce, `assist.ts`) : il s'applique, mais n'est pas enregistré ;
 * `saved` garde le choix du joueur pendant ce temps.
 */
let temp: { saved: boolean } | null = null;
export function setTempAssist(on: boolean | null) {
  if (on === true) { if (!temp) temp = { saved: tuning.assisted }; tuning.assisted = true; }
  else if (on === false) { if (temp) { tuning.assisted = temp.saved; temp = null; } }
  else temp = null; // le joueur a choisi lui-même : son réglage reste
}
/** Mode assisté choisi par le joueur, sans le coup de pouce en cours. */
export const assistedChoice = () => temp ? temp.saved : tuning.assisted;

export function saveTuning() {
  const diff: Partial<Record<keyof Tuning, unknown>> = {};
  for (const k of Object.keys(DEFAULT_TUNING) as (keyof Tuning)[]) if (tuning[k] !== DEFAULT_TUNING[k]) diff[k] = tuning[k];
  if (temp) { if (temp.saved) diff.assisted = true; else delete diff.assisted; }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(diff));
}

/** Remet la physique d'origine ; le mode de difficulté, choix du joueur dans Réglages → Jeu, reste tel quel. */
export function resetTuning() {
  const { assisted, hard } = tuning;
  Object.assign(tuning, DEFAULT_TUNING, { assisted, hard });
  localStorage.removeItem(STORAGE_KEY);
}

/** Écran tactile : pas de relief sous le pouce et un peu plus de latence, d'où des tolérances de saut plus larges. */
const TOUCH = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

/** Mode assisté (guide § 6.3) : seuil de casse plus bas, invulnérabilité et plané plus longs. */
export const eff = {
  breakSpeed: () => (tuning.assisted ? Math.min(200, tuning.rollBreakSpeed) : tuning.rollBreakSpeed),
  invulnerability: () => tuning.invulnerability * (tuning.assisted ? 1.6 : 1),
  glideDuration: () => tuning.glideDuration * (tuning.assisted ? 1.6 : 1),
  coyote: () => (tuning.coyoteMs + (tuning.assisted ? 60 : 0) + (TOUCH ? 50 : 0)) / 1000,
  jumpBuffer: () => (tuning.jumpBufferMs + (TOUCH ? 70 : 0)) / 1000,
};

/** Bornes et pas des curseurs du panneau. */
export const SLIDERS: { key: NumericKey; label: string; min: number; max: number; step: number; group: string }[] = [
  { key: 'maxSpeed', label: 'Vitesse max', min: 100, max: 400, step: 5, group: 'Course' },
  { key: 'groundAccel', label: 'Accélération sol', min: 400, max: 4000, step: 50, group: 'Course' },
  { key: 'groundDecel', label: 'Décélération sol', min: 400, max: 4000, step: 50, group: 'Course' },
  { key: 'airAccel', label: 'Contrôle aérien', min: 200, max: 3000, step: 50, group: 'Course' },
  { key: 'jumpSpeed', label: 'Impulsion de saut', min: 300, max: 800, step: 5, group: 'Saut' },
  { key: 'gravity', label: 'Gravité', min: 600, max: 3000, step: 25, group: 'Saut' },
  { key: 'releaseGravityMul', label: 'Gravité si relâché', min: 1, max: 4, step: 0.1, group: 'Saut' },
  { key: 'terminalSpeed', label: 'Vitesse terminale', min: 300, max: 1200, step: 10, group: 'Saut' },
  { key: 'coyoteMs', label: 'Coyote time (ms)', min: 0, max: 250, step: 5, group: 'Saut' },
  { key: 'jumpBufferMs', label: 'Mémoire d’appui (ms)', min: 0, max: 300, step: 5, group: 'Saut' },
  { key: 'glideFallSpeed', label: 'Chute en plané', min: 30, max: 300, step: 5, group: 'Plané' },
  { key: 'glideDuration', label: 'Durée du plané (s)', min: 0.3, max: 8, step: 0.1, group: 'Plané' },
  { key: 'slideSpeed', label: 'Vitesse de glissade', min: 150, max: 500, step: 5, group: 'Glissade et roulade' },
  { key: 'slideDuration', label: 'Durée de glissade (s)', min: 0.1, max: 1.2, step: 0.05, group: 'Glissade et roulade' },
  { key: 'rollMaxSpeed', label: 'Roulade : vitesse max', min: 200, max: 600, step: 5, group: 'Glissade et roulade' },
  { key: 'rollFlatFriction', label: 'Roulade : freinage à plat', min: 0, max: 1500, step: 10, group: 'Glissade et roulade' },
  { key: 'rollMinSpeed', label: 'Roulade : vitesse min', min: 40, max: 250, step: 5, group: 'Glissade et roulade' },
  { key: 'rollBreakSpeed', label: 'Roulade : seuil de casse', min: 100, max: 400, step: 5, group: 'Glissade et roulade' },
  { key: 'flowerBounce', label: 'Rebond sur fleur', min: 400, max: 1100, step: 10, group: 'Divers' },
  { key: 'flowerBounceHigh', label: 'Rebond appuyé', min: 500, max: 1300, step: 10, group: 'Divers' },
  { key: 'lanternRadius', label: 'Rayon de lanterne', min: 48, max: 300, step: 4, group: 'Divers' },
  { key: 'lanternCooldown', label: 'Recharge lanterne (s)', min: 0.2, max: 4, step: 0.1, group: 'Divers' },
  { key: 'invulnerability', label: 'Invulnérabilité (s)', min: 0.2, max: 3, step: 0.1, group: 'Divers' },
  { key: 'lives', label: 'Lotus par niveau', min: 1, max: 9, step: 1, group: 'Divers' },
];

export const TOGGLES: { key: BoolKey; label: string }[] = [
  { key: 'glideUnlocked', label: 'Plané débloqué' },
  { key: 'showHitboxes', label: 'Afficher les hitbox' },
];
