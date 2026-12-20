import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type * as Phaser from 'phaser';
import { startAudio } from './game/audio';
import { getCloud, syncCloud } from './game/cloud';
import { reminderInfo, syncReminder } from './game/reminder';
import { getSave, introSeen, markPlayedToday, replaceSave } from './game/save';
import { initWelcome, useWelcomeOpen } from './game/welcome';
import { createGame } from './game/createGame';
import { commands, hud, useHud } from './game/store';
import { Card } from './ui/Card';
import { ConflictDialog } from './ui/ConflictDialog';
import { PadDetected } from './ui/PadGuide';
import { HomeScreen } from './ui/HomeScreen';
import { Hud } from './ui/Hud';
import { IntroScreen } from './ui/IntroScreen';
import { FinaleScene } from './ui/finale/FinaleScene';
import { MapScreen } from './ui/MapScreen';
import { Overlays } from './ui/Overlays';
import { RotateHint } from './ui/RotateHint';
import { SettingsPanel } from './ui/SettingsPanel';
import { readScreenProblem, subscribeScreen } from './ui/rotate';
import { uiUrl } from './ui/util';
import { TouchControls } from './ui/TouchControls';
import { FullscreenButton } from './ui/Install';
import { GameTitle } from './ui/GameTitle';
import { TuningPanel } from './ui/TuningPanel';
import { UpdateBanner } from './ui/UpdateBanner';
import { WelcomeScreen } from './ui/WelcomeScreen';

// Accueil des nouveaux joueurs : décidé une fois, au lancement (game/welcome.ts).
initWelcome(getSave());

/** Arènes (16:9) : leur illustration, floutée, remplit les marges d'un écran plus allongé. */
const ARENA_BG: Record<string, string> = { 'w01-10': 'assets/worlds/w01/bg_arena.webp' };

export default function App() {
  const host = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [tuningOpen, setTuningOpen] = useState(false);
  const ready = useHud(s => s.ready);
  const loading = useHud(s => s.loading);
  const screen = useHud(s => s.screen);
  const settings = useHud(s => s.settings);
  const paused = useHud(s => s.paused);
  const wide = useHud(s => s.wide);
  const levelId = useHud(s => s.levelId);
  const playing = ready && screen === 'game';

  const saveTick = useHud(s => s.saveTick);
  const welcome = useWelcomeOpen();

  useEffect(startAudio, []);
  // Tout premier lancement : l'histoire d'abord, dès la fin du chargement ; l'accueil des nouveaux joueurs (réglages rapides)
  // s'ouvre ensuite sur la carte du monde.
  const firstRun = useRef(welcome && !introSeen());
  useEffect(() => {
    if (!ready || !firstRun.current) return;
    firstRun.current = false;
    hud.set({ screen: 'intro' });
  }, [ready]);
  // En développement, « ?fin » ouvre directement la scène de fin.
  useEffect(() => {
    if (ready && import.meta.env.DEV && new URLSearchParams(window.location.search).has('fin')) hud.set({ screen: 'finale' });
  }, [ready]);
  // Une partie commence : le rappel du jour n'a plus à sonner aujourd'hui.
  useEffect(() => { if (screen === 'game') markPlayedToday(); }, [screen]);

  // Sauvegarde automatique en ligne (game/cloud.ts, comme Gemmora Blast) : envoyée peu après chaque changement, relue au
  // retour sur le jeu et au retour du réseau. Deux progressions différentes (cet appareil et la version en ligne) : la
  // fenêtre « Deux progressions » s'ouvre hors d'un niveau ; « Choisir plus tard » la ferme jusqu'au prochain lancement.
  const [conflict, setConflict] = useState(() => !!getCloud()?.conflict);
  const [conflictLater, setConflictLater] = useState(false);
  const sync = useCallback(async () => {
    const result = await syncCloud(getSave());
    if (result.status === 'received') replaceSave(result.save);
    setConflict(result.status === 'conflict');
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => void sync(), 4000);
    return () => clearTimeout(timer);
  }, [saveTick, sync]);
  useEffect(() => {
    const onVisible = () => { if (document.visibilityState === 'visible') void sync(); };
    const onOnline = () => void sync();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onOnline);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onOnline);
    };
  }, [sync]);
  // Choix fait depuis l'onglet « Sauvegarde » des réglages : relu à leur fermeture, pendant le rendu (un effet ferait
  // un second rendu pour rien).
  const [settingsBefore, setSettingsBefore] = useState(settings);
  if (settings !== settingsBefore) {
    setSettingsBefore(settings);
    if (!settings) setConflict(!!getCloud()?.conflict);
  }
  // Rappel du jour : le serveur apprend la partie du jour et le prochain niveau (seulement si le rappel est activé).
  useEffect(() => {
    const timer = setTimeout(() => void syncReminder(reminderInfo(getSave())), 3000);
    return () => clearTimeout(timer);
  }, [saveTick]);
  // Ouvrir les réglages en pleine partie met le jeu en pause.
  useEffect(() => { if (settings && playing && !paused) commands.send('pause'); }, [settings, playing, paused]);

  useEffect(() => {
    let game: Phaser.Game | null = null;
    let cancelled = false;
    createGame(host.current!)
      .then(g => { if (cancelled) g.destroy(true); else game = g; })
      .catch(e => setError(String(e.message ?? e)));
    return () => { cancelled = true; game?.destroy(true); };
  }, []);

  // Téléphone debout ou fenêtre trop petite : la partie se met en pause derrière un panneau (ui/RotateHint.tsx).
  // Le panneau n'arrive qu'après le chargement : d'abord l'écran de chargement, en plein écran quel que soit le sens
  // du téléphone, puis seulement la demande de le tourner.
  const shape = useSyncExternalStore(subscribeScreen, readScreenProblem, () => null);
  const problem = ready || error ? shape : null;
  useEffect(() => { if (problem && playing) commands.send('pause'); }, [problem, playing]);

  const loadingScreen = !ready && !error && (
    <div
      className={shape ? 'loading full' : 'loading'}
      style={{ backgroundImage: `url(${uiUrl(shape === 'rotate' ? 'home_9x16' : 'home_16x9')})` }}
    >{/* illustration A04, le panda à la lanterne au crépuscule, en largeur ou en hauteur (téléphone debout) ; le panneau
      « Tourne ton téléphone » qui suit garde l'illustration de l'accueil, A05 en hauteur (0.99.3, guide § 12.75) */}
      <GameTitle className="loading-title" />
      <div className="loading-box">
        <div className="bar" role="progressbar" aria-label="Chargement" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(loading * 100)}>
          <span style={{ width: `${Math.round(loading * 100)}%` }} />
        </div>
        <p>Chargement… <b className="loading-pct">{Math.round(loading * 100)} %</b></p>
      </div>
      <span className="version">v{__APP_VERSION__}{__APP_FLAVOR__ && ` ${__APP_FLAVOR__}`}</span>
    </div>
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.code === 'KeyT' && (e.target as HTMLElement).tagName !== 'INPUT') setTuningOpen(o => !o); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      className={playing && !wide && ARENA_BG[levelId] ? 'app arena' : 'app'}
      style={playing && !wide && ARENA_BG[levelId] ? { ['--arena' as string]: `url(${import.meta.env.BASE_URL}${ARENA_BG[levelId]})` } : undefined}
    >
      <div className={playing && !wide ? 'stage' : 'stage wide'} inert={problem !== null}>{/* seule l'arène du gardien reste en 16:9, sur ordinateur */}
        <div ref={host} className="game-host" />
        {playing && <Hud />}
        {playing && <TouchControls />}
        {playing && <Overlays />}
        {ready && screen === 'map' && <MapScreen />}
        {ready && screen === 'home' && <HomeScreen />}
        {ready && screen === 'intro' && <IntroScreen />}
        {ready && screen === 'finale' && <FinaleScene />}
        {/* Plein écran : proposé dès le premier écran (l'histoire, au tout premier lancement), pas seulement à l'accueil. */}
        {ready && screen !== 'game' && screen !== 'finale' && <FullscreenButton />}
        {ready && (screen === 'home' || screen === 'map') && welcome && !settings && <WelcomeScreen />}
        {ready && conflict && !conflictLater && screen !== 'game' && !settings && !welcome && (
          <ConflictDialog onClose={chosen => { if (chosen) setConflict(false); else setConflictLater(true); }} />
        )}
        {settings && <SettingsPanel onTuning={() => setTuningOpen(true)} />}
        {!shape && loadingScreen}
        {error && <div className="overlay"><Card title="Erreur"><p>{error}</p></Card></div>}
      </div>
      {/* Écran debout ou trop petit pendant le chargement : l'écran de chargement sort de la scène et couvre la page. */}
      {shape && loadingScreen}
      {problem && <RotateHint problem={problem} />}
      {tuningOpen && <TuningPanel onClose={() => setTuningOpen(false)} />}
      {/* Première manette branchée : son guide illustré, une fois (`ui/PadGuide.tsx`). */}
      <PadDetected />
      <UpdateBanner safe={screen !== 'game'} />
    </div>
  );
}
