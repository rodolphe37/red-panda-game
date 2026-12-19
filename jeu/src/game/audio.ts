// Sons du jeu. Les effets passent par Web Audio (tampons décodés, sans latence) ; la musique est lue en flux
// par une balise <audio> branchée sur le même graphe, pour que le volume se règle aussi sur iOS.
// Les fichiers viennent de `npm run audio` (tools/audio/build.mjs). Rien ne joue avant le premier geste du joueur.
import { useSyncExternalStore } from 'react';
import { BONUS_LEVELS, LEVELS, levelInfo } from './level';
import { commands, hud } from './store';

const base = `${import.meta.env.BASE_URL}assets/audio/`;

/**
 * Mixage : volume propre à chaque effet (les fichiers sont tous à la même crête, mais pas au même volume perçu).
 * Revu le 9 déc. 2026 à l'oreille et au sonomètre (EBU R128, crête sur 400 ms) : les récompenses vers −16 LUFS, les
 * mécanismes et le choc vers −20 à −26, les gestes du panda vers −29, les pas vers −40.
 */
const SFX = {
  jump: 0.3, land: 0.3, land_heavy: 0.45, slide: 0.35, roll: 0.35, bounce: 0.5,
  step1: 0.14, step2: 0.14, step3: 0.14,
  firefly: 0.3, fragment: 0.55, checkpoint: 0.5,
  hurt: 0.9, fall: 0.45, splash: 0.5, respawn: 0.4, lantern: 0.5,
  lever: 0.7, door: 0.5, crack: 0.4, collapse: 0.45, wall: 0.55, secret: 0.8, lumi: 0.35,
  creak: 0.5, thud: 0.5, swipe: 0.45, gust: 0.5, twigs: 0.5, shelter: 0.45, appease: 0.55,
  chest: 0.5, victory: 0.6,
  ui_click: 0.35, ui_tap: 0.6, ui_back: 0.35, ui_open: 0.35, ui_start: 0.4,
} as const;
export type SfxId = keyof typeof SFX;

const MUSIC = { menu: 0.5, w01: 0.5, w01_dusk: 0.5, w02: 0.5, w02_dusk: 0.5, w03: 0.5, w03_dusk: 0.5, w04: 0.5, w04_dusk: 0.5, w05: 0.5, w05_dusk: 0.5, w06: 0.5, w06_dusk: 0.5, w07: 0.5, w07_dusk: 0.5, w08: 0.5, w08_dusk: 0.5, w09: 0.5, w09_dusk: 0.5, w10: 0.5, w10_dusk: 0.5, boss: 0.55, boss2: 0.55, boss3: 0.55, boss8: 0.55, mini8: 0.55, boss9: 0.55, mini9: 0.55, boss10: 0.55, mini10: 0.55,
  // Carte bonus : un morceau par niveau, choisi par le joueur le 15 déc. (`levelTrack`).
  b01: 0.5, b02: 0.5, b03: 0.5, b04: 0.5, b05: 0.5, b06: 0.5, b07: 0.5, b08: 0.5, b09: 0.5, b10: 0.5,
  // Scène de fin (`ui/finale`) : « A Mushroom », la musique d'accueil d'Orbia Mania (choisie par le joueur le 19 déc.).
  finale: 0.5 } as const;
export type Track = keyof typeof MUSIC;

// ── Réglages du joueur ──
/**
 * Comme dans Gemmora Blast : les sons et la musique s'allument chacun à part (`sfxOn`, `musicOn`), avec leur volume, plus les
 * vibrations (Android : iPhone et iPad ne savent pas vibrer depuis une page web).
 */
export type AudioSettings = { music: number; sfx: number; musicOn: boolean; sfxOn: boolean; haptics: boolean };
const KEY = 'panda-aventurier.audio.v1';
const clamp01 = (v: unknown, d: number) => (typeof v === 'number' && v >= 0 && v <= 1 ? v : d);

function readSettings(): AudioSettings {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
    // Réglage d'avant (0.38) : une seule case « Couper tous les sons ».
    const muted = s.muted === true;
    return {
      music: clamp01(s.music, 0.7), sfx: clamp01(s.sfx, 0.8),
      musicOn: typeof s.musicOn === 'boolean' ? s.musicOn : !muted, sfxOn: typeof s.sfxOn === 'boolean' ? s.sfxOn : !muted,
      haptics: s.haptics !== false,
    };
  } catch {
    return { music: 0.7, sfx: 0.8, musicOn: true, sfxOn: true, haptics: true };
  }
}

let settings = readSettings();
const settingsListeners = new Set<() => void>();

export function setAudioSettings(patch: Partial<AudioSettings>) {
  settings = { ...settings, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* stockage refusé : réglage gardé pour la session */ }
  applyVolumes();
  settingsListeners.forEach(l => l());
}

export function useAudioSettings(): AudioSettings {
  return useSyncExternalStore(l => { settingsListeners.add(l); return () => { settingsListeners.delete(l); }; }, () => settings);
}

// ── Graphe audio ──
let ctx: AudioContext | null = null;
let sfxGain: GainNode | null = null;
let musicGain: GainNode | null = null;
const buffers = new Map<SfxId, AudioBuffer>();
const lastPlayed = new Map<SfxId, number>();

type Player = { el: HTMLAudioElement; gain: GainNode; stop: number };
const players = new Map<Track, Player>();
let wanted: Track | null = null;
let current: Track | null = null;
let ducked = false;

const FADE = 0.6;

function applyVolumes() {
  if (!ctx || !sfxGain || !musicGain) return;
  const t = ctx.currentTime;
  sfxGain.gain.setTargetAtTime(settings.sfxOn ? settings.sfx : 0, t, 0.03);
  musicGain.gain.setTargetAtTime(settings.musicOn ? settings.music * (ducked ? 0.35 : 1) : 0, t, 0.12);
}

async function loadSfx(id: SfxId) {
  try {
    const data = await (await fetch(`${base}sfx/${id}.m4a`)).arrayBuffer();
    buffers.set(id, await ctx!.decodeAudioData(data));
  } catch { /* un son manquant ne doit jamais bloquer le jeu */ }
}

/** Au premier geste : crée le contexte audio, charge les effets, lance la musique attendue. */
function unlock() {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    sfxGain = ctx.createGain();
    musicGain = ctx.createGain();
    sfxGain.connect(ctx.destination);
    musicGain.connect(ctx.destination);
    applyVolumes();
    (Object.keys(SFX) as SfxId[]).forEach(loadSfx);
  }
  if (ctx.state === 'suspended' && !document.hidden) void ctx.resume().then(syncMusic);
  else syncMusic();
}

function player(track: Track): Player {
  let p = players.get(track);
  if (!p) {
    const el = new Audio(`${base}music/${track}.m4a`);
    el.loop = true;
    el.preload = 'auto';
    const gain = ctx!.createGain();
    gain.gain.value = 0;
    ctx!.createMediaElementSource(el).connect(gain).connect(musicGain!);
    p = { el, gain, stop: 0 };
    players.set(track, p);
  }
  return p;
}

/** Fondu enchaîné vers la piste attendue. */
function syncMusic() {
  if (!ctx || ctx.state !== 'running' || wanted === current) return;
  const t = ctx.currentTime;
  if (current) {
    const old = players.get(current)!;
    old.gain.gain.cancelScheduledValues(t);
    old.gain.gain.setTargetAtTime(0, t, FADE / 3);
    window.clearTimeout(old.stop);
    old.stop = window.setTimeout(() => old.el.pause(), FADE * 1500);
  }
  current = wanted;
  if (current) {
    const p = player(current);
    window.clearTimeout(p.stop);
    if (p.el.paused) p.el.currentTime = 0;
    p.gain.gain.cancelScheduledValues(t);
    p.gain.gain.setTargetAtTime(MUSIC[current], t, FADE / 3);
    void p.el.play().catch(() => { current = null; /* lecture refusée : nouvel essai au prochain geste */ });
  }
}

/** L'appareil sait-il vibrer depuis une page web ? Android oui ; iPhone et iPad non ; un ordinateur dit oui mais ne vibre pas. */
export const CAN_VIBRATE = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function' && window.matchMedia('(pointer: coarse)').matches;

/** Vibrations courtes qui accompagnent certains effets (en millisecondes), seulement si le joueur les a gardées. */
const BUZZ: Partial<Record<SfxId, number | number[]>> = {
  hurt: 60, fall: 40, land_heavy: 18, fragment: 25, chest: [20, 40, 20], victory: [30, 60, 30, 60, 60], crack: 15, collapse: 30,
};

/** Joue un effet (et sa vibration). `rate` change la hauteur (1 = normal), `vol` multiplie le volume de mixage. */
export function sfx(id: SfxId, opts: { rate?: number; vol?: number } = {}) {
  const buzz = BUZZ[id];
  if (buzz && settings.haptics && CAN_VIBRATE) { try { navigator.vibrate(buzz); } catch { /* refusé */ } }
  if (!ctx || ctx.state !== 'running' || !settings.sfxOn || settings.sfx <= 0) return;
  const buffer = buffers.get(id);
  if (!buffer) return;
  // Le même son ne se superpose pas à lui-même à moins de 45 ms.
  const now = performance.now();
  if (now - (lastPlayed.get(id) ?? -1000) < 45) return;
  lastPlayed.set(id, now);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = opts.rate ?? 1;
  const g = ctx.createGain();
  g.gain.value = SFX[id] * (opts.vol ?? 1);
  src.connect(g).connect(sfxGain!);
  src.start();
}

export function setMusic(track: Track | null) {
  wanted = track;
  syncMusic();
}

/** Musique d'un niveau : celle de son monde (chaque crépuscule a la sienne), ou le thème du gardien du monde
 *  pour les arènes, mini-gardiens compris. L'entraînement et les mondes sans musique propre gardent celle de la forêt. */
function levelTrack(id: string): Track {
  const info = levelInfo(id);
  const world = info?.world ?? 1;
  // Carte bonus : chaque niveau a son morceau (bonus-01 → b01).
  const bonus = /^bonus-(\d\d)$/.exec(id);
  if (bonus) return `b${bonus[1]}` as Track;
  // La lagune a les siens : « Haven » pour Corallène, « Crux » pour le crabe-ermite géant.
  if (info?.guardian && world === 8) return (info.chapter ?? 1) >= 2 ? 'mini8' : 'boss8';
  // Les forges aussi : « Creative Destruction » pour Braséole, « Girl in the Moon » pour le golem de lave froide.
  if (info?.guardian && world === 9) return (info.chapter ?? 1) >= 2 ? 'mini9' : 'boss9';
  // Et le sanctuaire : « Nonexistent » pour Lumaëlle, « Morning Bell » pour l'Écho des bois.
  if (info?.guardian && world === 10) return (info.chapter ?? 1) >= 2 ? 'mini10' : 'boss10';
  if (info?.guardian) return world === 2 ? 'boss2' : world === 3 ? 'boss3' : 'boss';
  const dusk = (info?.chapter ?? 1) >= 2;
  if (world === 2) return dusk ? 'w02_dusk' : 'w02';
  if (world === 3) return dusk ? 'w03_dusk' : 'w03';
  if (world === 4) return dusk ? 'w04_dusk' : 'w04';
  if (world === 5) return dusk ? 'w05_dusk' : 'w05';
  if (world === 6) return dusk ? 'w06_dusk' : 'w06';
  if (world === 7) return dusk ? 'w07_dusk' : 'w07';
  if (world === 8) return dusk ? 'w08_dusk' : 'w08';
  if (world === 9) return dusk ? 'w09_dusk' : 'w09';
  if (world === 10) return dusk ? 'w10_dusk' : 'w10';
  return dusk && world === 1 ? 'w01_dusk' : 'w01';
}

/** Adresse de la musique d'un niveau : son écran de chargement la fait venir. */
export function levelMusicUrl(id: string): string { return `${base}music/${levelTrack(id)}.m4a`; }

/** Adresses des musiques d'un monde (jour, crépuscule, gardiens) : l'écran de chargement de sa carte les fait venir. */
export function worldMusicUrls(world: number): string[] {
  const tracks = new Set([...LEVELS, ...BONUS_LEVELS].filter(l => l.world === world).map(l => levelTrack(l.id)));
  return [...tracks].map(t => `${base}music/${t}.m4a`);
}

// ── Chef d'orchestre : la musique suit l'écran, et baisse en pause ou sur les résultats ──
function follow() {
  const s = hud.get();
  const track: Track | null = !s.ready ? null : s.screen === 'finale' ? 'finale' : s.screen !== 'game' ? 'menu' : levelTrack(s.levelId);
  const duck = s.screen === 'game' && (s.paused || s.results !== null);
  if (duck !== ducked) { ducked = duck; applyVolumes(); }
  if (track !== wanted) setMusic(track);
}

let started = false;
/** À appeler une fois au démarrage de l'application. */
export function startAudio() {
  if (started) return;
  started = true;
  hud.subscribe(follow);
  follow();
  for (const type of ['pointerdown', 'keydown', 'touchend'] as const) window.addEventListener(type, unlock, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) {
      void ctx.suspend();
      players.forEach(p => p.el.pause());
    } else {
      current = null; // la piste est relancée par syncMusic
      void ctx.resume().then(syncMusic);
    }
  });
  // Tous les boutons de l'interface cliquent, sauf les commandes tactiles du jeu.
  document.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest?.('button');
    if (!b || b.closest('.touch')) return;
    sfx(b.dataset.sfx === 'back' ? 'ui_back' : 'ui_click');
  });
  commands.on(c => { if (c === 'start' || c === 'next') sfx('ui_start'); });
  if (import.meta.env.DEV) {
    (window as unknown as { __audio: unknown }).__audio = {
      state: () => ({
        ctx: ctx?.state ?? 'none', sfx: buffers.size, sfxTotal: Object.keys(SFX).length, wanted, current, ducked, settings,
        music: [...players].map(([k, p]) => ({ k, paused: p.el.paused, t: Math.round(p.el.currentTime * 10) / 10, gain: Math.round(p.gain.gain.value * 100) / 100 })),
      }),
    };
  }
}
