// Prépare les sons du jeu : lit les sources de ../audio (hors du jeu), écrit des M4A/AAC dans public/assets/audio.
// Usage : npm run audio            (tout)
//         node tools/audio/build.mjs jump music_w01   (quelques identifiants)
// Les effets sont ramenés à la même crête (−3 dB), les musiques au même volume perçu (−18 LUFS) :
// le mixage fin se fait dans src/game/audio.ts.
// ⚠️ Licences : voir ../audio/CREDITS.md. Les crédits obligatoires sont repris dans l'écran Réglages → Crédits.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = path.resolve(root, '../audio');
const OUT = path.resolve(root, 'public/assets/audio');

const P = 'sfx/au05_panda/', C = 'sfx/au06_collecte/', R = 'sfx/au07_choc-reprise/', W = 'sfx/au08_pouvoirs/';
const M = 'sfx/au09_mecanismes/', E = 'sfx/au10_ennemis/', U = 'sfx/au11_ui/', J = 'sfx/au12_jingles/', B = 'sfx/au13_bonus/';

/** Effets : identifiant du jeu → fichier source. */
export const SFX = {
  jump: P + 'au05_saut.wav',
  land: P + 'au05_reception_legere.wav',
  land_heavy: P + 'au05_reception_lourde.wav',
  slide: P + 'au05_glissade.wav',
  roll: P + 'au05_roulade_entree.wav',
  bounce: P + 'au05_rebond_fleur.wav',
  step1: P + 'au05_pas_herbe_01.wav',
  step2: P + 'au05_pas_herbe_02.wav',
  step3: P + 'au05_pas_herbe_03.wav',
  firefly: C + 'au06_luciole_coin.wav',
  fragment: C + 'au06_fragment_kalimba.wav',
  checkpoint: R + 'au07_checkpoint.wav',
  hurt: R + 'au07_choc.wav',
  fall: R + 'au07_chute_vide.wav',
  splash: R + 'au07_plouf_eau.wav',
  respawn: R + 'au07_reprise.wav',
  lantern: W + 'au08_lanterne.wav',
  lever: M + 'au09_levier.wav',
  door: M + 'au09_porte_bois.wav',
  crack: M + 'au09_pont_craque.wav',
  collapse: M + 'au09_pont_cede.wav',
  wall: M + 'au09_mur_brise_terre.wav',
  secret: M + 'au09_porte-sceau.wav',
  creak: M + 'au09_bois_grince.wav',
  thud: M + 'au09_plateforme_tombe.wav',
  lumi: B + 'au13_activation.wav',
  twigs: E + 'au10_branchotin_brindilles.wav',
  shelter: E + 'au10_mise_abri.wav',
  appease: E + 'au10_apaisement.wav',
  swipe: P + 'au05_glissade-plane_swipe.wav',
  // Rafale des îles-nuages et tempête des dunes (0.76.0) : un souffle continu, à elles. Elles avaient le « swipe » de la
  // plumette d'orage, et le joueur croyait entendre une plumette invisible.
  gust: M + 'au09_courant_air_boucle.wav',
  chest: J + 'au12_coffre.wav',
  victory: J + 'au12_victoire.wav',
  ui_click: U + 'au11_clic-a.ogg',
  ui_tap: U + 'au11_tap-a.ogg',
  ui_back: U + 'au11_retour.wav',
  ui_open: U + 'au11_fenetre-ouverture.wav',
  ui_start: U + 'au11_transition.wav',
};

/** Musiques : lues en flux, jamais chargées au démarrage. */
export const MUSIC = {
  music_menu: 'musique/au01_menu_fantasy-loop.wav',
  music_w01: 'musique/au02_w01_forested.wav',
  // Crépuscules de la forêt et du village : deux morceaux calmes du pack « Sunset Evening » de MakiRose.
  music_w01_dusk: 'musique/au02_w01_alt_bright-days.wav',
  music_boss: 'musique/au03_w01_sylvandre.wav',
  // Grottes : « Sparkly » au chapitre 1, « Lac water » au crépuscule (chapitre 2) ; village : « Doo doo doo ».
  music_w02: 'musique/au02_w02_sparkly.wav',
  music_w02_dusk: 'musique/au02_w02_lac_water.wav',
  music_w03: 'musique/au02_w03_doo-doo-doo.wav',
  music_w03_dusk: 'musique/au02_w03_alt_afternoon.wav',
  music_boss2: 'musique/au03_w02_prismal.wav',
  music_boss3: 'musique/au03_w03_brindacier.wav',
  // Îles-nuages : « Unbound space » au chapitre 1, « The sun awoke » au crépuscule (chapitre 2).
  music_w04: 'musique/au02_w04_unbound-space.wav',
  music_w04_dusk: 'musique/au02_w04_alt_the-sun-awoke.wav',
  // Marais lunaire : « Moody » (Sara Garrard, crédit obligatoire) au chapitre 1. « Midnight drift », l'autre morceau
  // prévu, n'est qu'une nappe continue (volume qui ne varie que de 0,65 dB) : écarté.
  music_w05: 'musique/au02_w05_alt_moody.wav',
  // Son crépuscule (chapitre 2) : « Zen » (Sara Garrard, crédit obligatoire), un morceau calme et mélodique.
  music_w05_dusk: 'musique/au15_zen_alt_zen.wav',
  // Dunes chantantes : « Gently jolly » (pack « Sunset Evening » de MakiRose) au chapitre 1, « Verdant zen » (Sara
  // Garrard, crédit obligatoire) au crépuscule. « Dawn calm loop », l'autre morceau zen, n'est qu'une nappe continue
  // (volume qui ne varie que de 0,7 dB) : écarté.
  music_w06: 'musique/au02_w01_alt_gently-jolly.wav',
  music_w06_dusk: 'musique/au15_zen_verdant-zen.wav',
  // Cimes de givre : « Nostalgic music box » de megumi-ryu au chapitre 1 (licence non commerciale : le jeu est gratuit,
  // sans publicité ni achat, § 14.20.1 ; crédit dans Réglages), « Lac water », le morceau cristallin du soir des grottes,
  // au crépuscule (le dossier n'a plus d'autre morceau neuf).
  music_w07: 'musique/au01_menu_alt_music-box.mp3',
  music_w07_dusk: 'musique/au02_w02_lac_water.wav',
  // Lagune des coraux : « Endless Blue » de Nihilore (Creative Commons Attribution 4.0, crédit dans Réglages), pris dans
  // le dossier de morceaux libres ajouté par le joueur le 11 déc. ; la piste entière dure 4 min 10, la boucle en garde
  // 96 s (voir CUT).
  music_w08: 'musique/au02_w08_endless-blue.mp3',
  // Son crépuscule (chapitre 2) : « Facticity » de Nihilore (même licence, même crédit), choisi par le joueur le 12 déc. ;
  // la boucle en garde 86,9 s à partir de 68,85 s (voir START et CUT).
  music_w08_dusk: 'musique/au02_w08_alt_facticity.mp3',
  // Arènes de la lagune, choisies par le joueur le 12 déc. (Nihilore, même licence, même crédit) : « Haven » pour
  // Corallène (W08-10), « Crux » pour le crabe-ermite géant (W08-20) ; boucles prises au milieu des morceaux (START, CUT).
  music_boss8: 'musique/au03_w08_haven.mp3',
  music_mini8: 'musique/au03_w08_alt_crux.mp3',
  // Forges endormies, choisies par le joueur le 12 déc. (Nihilore, même licence, même crédit) : « Hedgehog's Dilemma »
  // (version instrumentale) au chapitre 1, « The Other Side » au crépuscule ; « Creative Destruction » pour Braséole
  // (W09-10), « Girl in the Moon » pour le golem de lave froide (W09-20). Boucles prises au milieu (START, CUT).
  music_w09: 'musique/au02_w09_hedgehogs-dilemma.mp3',
  music_w09_dusk: 'musique/au02_w09_alt_the-other-side.mp3',
  music_boss9: 'musique/au03_w09_creative-destruction.mp3',
  music_mini9: 'musique/au03_w09_alt_girl-in-the-moon.mp3',
  // Sanctuaire des lanternes, choisies par le joueur le 12 déc. (Nihilore, même licence, même crédit) : « Dilemma » au
  // chapitre 1, « Despair » au crépuscule ; « Nonexistent » pour Lumaëlle (W10-10), « Morning Bell » pour l'Écho des bois
  // (W10-20). Boucles prises au milieu (START, CUT).
  music_w10: 'musique/au02_w10_dilemma.mp3',
  music_w10_dusk: 'musique/au02_w10_alt_despair.mp3',
  music_boss10: 'musique/au03_w10_nonexistent.mp3',
  music_mini10: 'musique/au03_w10_alt_morning-bell.mp3',
  // Carte bonus, choisies par le joueur le 15 déc. (Nihilore, même licence, même crédit), un morceau par niveau :
  // bibliothèque, cuisine, jouets, train de nuit, rapides, marché flottant, arbre-monde, observatoire, théâtre d'ombres,
  // voyage de Nima. Boucles prises au milieu (START, CUT).
  music_b01: 'musique/au02_b01_authenticity.mp3',
  music_b02: 'musique/au02_b02_laissez-faire.mp3',
  music_b03: 'musique/au02_b03_tangled.mp3',
  music_b04: 'musique/au02_b04_a-different-world-by-night.mp3',
  music_b05: 'musique/au02_b05_the-water-and-the-well.mp3',
  music_b06: 'musique/au02_b06_bush-week.mp3',
  music_b07: 'musique/au02_b07_shapes-within-the-jade.mp3',
  music_b08: 'musique/au02_b08_aletheia.mp3',
  music_b09: 'musique/au02_b09_whispers-invoke-paranoia.mp3',
  music_b10: 'musique/au02_b10_hope-for-change.mp3',
  // Scène de fin (0.98.0) : « A Mushroom » (SunixMuz, CC BY 4.0), la musique d'accueil d'Orbia Mania, choisie par le joueur
  // le 19 déc. Prise dans le fichier d'Orbia (`public/music/mushroom-v4.m4a`) : 1 s de pré-lecture, puis la boucle de 61,44 s.
  music_finale: 'musique/au02_fin_a-mushroom_orbia-v4.m4a',
};

/** Musiques coupées avant leur fin (s) : la boîte à musique finit sur 3,3 s de silence, qui s'entendraient à chaque boucle. */
const CUT = { music_w07: 101.1, music_w08: 96.05, music_w08_dusk: 86.9, music_boss8: 104.05, music_mini8: 101.1,
  music_w09: 69.2, music_w09_dusk: 109.6, music_boss9: 99.05, music_mini9: 108.85,
  music_w10: 85.35, music_w10_dusk: 76.85, music_boss10: 55.4, music_mini10: 84.55,
  music_b01: 76.7, music_b02: 85.6, music_b03: 82.0, music_b04: 94.65, music_b05: 90.55, music_b06: 117.35, music_b07: 121.65, music_b08: 122.2, music_b09: 102.05, music_b10: 72.05, music_finale: 61.44,
  gust: 1.6 };
/** Sons coupés, fondus sur leur fin (s) : la rafale souffle 1,5 s, le courant d'air en dure 3. */
const FADE = { gust: 0.45 };
/**
 * Musiques prises au milieu d'un morceau entier (s) : la boucle part de là et dure CUT. Les deux bouts ont été cherchés
 * pour se ressembler (mêmes accords et même rythme sur 3 s : `node tools/audio/loop.mjs fichier`) ; un fondu de 15 ms
 * à chaque bout évite le claquement du raccord.
 */
const START = { music_w08: 150, music_w08_dusk: 68.85, music_boss8: 104.5, music_mini8: 71.3,
  music_w09: 73.9, music_w09_dusk: 80.05, music_boss9: 153.35, music_mini9: 83.4,
  music_w10: 66.4, music_w10_dusk: 62.15, music_boss10: 102.35, music_mini10: 48,
  music_b01: 120.45, music_b02: 76.3, music_b03: 63.35, music_b04: 36.05, music_b05: 24.95, music_b06: 29.25, music_b07: 118.75, music_b08: 85.4, music_b09: 98.25, music_b10: 73.75, music_finale: 1 };

const ff = (args) => spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...args], { encoding: 'utf8' });

function peak(file) {
  const r = ff(['-i', file, '-af', 'volumedetect', '-f', 'null', '-']);
  const m = /max_volume: (-?[\d.]+) dB/.exec(r.stderr);
  if (!m) throw new Error('Lecture impossible : ' + file + '\n' + r.stderr.slice(-400));
  return Number(m[1]);
}

function encode(id, rel, music) {
  const src = path.join(SRC, rel);
  if (!existsSync(src)) throw new Error(`Source absente pour « ${id} » : ${src}`);
  const out = path.join(OUT, music ? 'music' : 'sfx', id.replace(/^music_/, '') + '.m4a');
  mkdirSync(path.dirname(out), { recursive: true });
  const norm = music ? 'loudnorm=I=-18:TP=-1.5:LRA=11' : `volume=${(-3 - peak(src)).toFixed(1)}dB`;
  const filter = START[id] !== undefined ? `afade=t=in:d=0.015,afade=t=out:st=${(CUT[id] - 0.015).toFixed(3)}:d=0.015,${norm}`
    : FADE[id] ? `afade=t=in:d=0.08,afade=t=out:st=${(CUT[id] - FADE[id]).toFixed(3)}:d=${FADE[id]},${norm}` : norm;
  // Le saut au départ se fait avant la lecture (`-ss` devant `-i`) : l'horloge des filtres repart de 0, les fondus aussi.
  const args = ['-y', ...(START[id] !== undefined ? ['-ss', String(START[id])] : []), '-i', src, ...(CUT[id] ? ['-t', String(CUT[id])] : []), '-vn', '-af', filter, '-ar', '44100', '-ac', music ? '2' : '1',
    '-c:a', 'aac', '-b:a', music ? '112k' : '72k', '-movflags', '+faststart', out];
  const r = ff(args);
  if (r.status !== 0) throw new Error(`ffmpeg a échoué pour « ${id} »\n` + r.stderr.slice(-600));
  const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], { encoding: 'utf8' }));
  return { file: path.relative(path.join(root, 'public'), out), seconds: Math.round(dur * 100) / 100, bytes: statSync(out).size };
}

const only = process.argv.slice(2);
const report = { sfx: {}, music: {} };
let total = 0;
for (const [id, rel] of [...Object.entries(SFX), ...Object.entries(MUSIC)]) {
  if (only.length && !only.includes(id)) continue;
  const music = id in MUSIC;
  const r = encode(id, rel, music);
  report[music ? 'music' : 'sfx'][id.replace(/^music_/, '')] = { ...r, source: rel };
  total += r.bytes;
  console.log(`${id.padEnd(14)} ${String(r.seconds).padStart(7)} s ${String(Math.round(r.bytes / 1024)).padStart(6)} ko  ← ${rel}`);
}
if (!only.length) writeFileSync(path.join(OUT, 'sources.json'), JSON.stringify(report, null, 1) + '\n');
console.log(`Total : ${(total / 1048576).toFixed(2)} Mo`);
