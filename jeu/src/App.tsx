import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type * as Phaser from 'phaser';
import { startAudio } from './game/audio';
import { createGame } from './game/createGame';
import { commands, useHud } from './game/store';
import { Card } from './ui/Card';
import { HomeScreen } from './ui/HomeScreen';
import { Hud } from './ui/Hud';
import { IntroScreen } from './ui/IntroScreen';
import { MapScreen } from './ui/MapScreen';
import { Overlays } from './ui/Overlays';
import { RotateHint } from './ui/RotateHint';
import { SettingsPanel } from './ui/SettingsPanel';
import { readScreenProblem, subscribeScreen } from './ui/rotate';
import { uiUrl } from './ui/util';
import { TouchControls } from './ui/TouchControls';
import { TuningPanel } from './ui/TuningPanel';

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

  useEffect(startAudio, []);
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
      style={{ backgroundImage: `url(${uiUrl(shape === 'rotate' ? 'loading_9x16' : 'home_16x9')})` }}
    >{/* illustration A04 ; téléphone debout : A05 en hauteur, la même que le panneau « Tourne ton téléphone » qui suit */}
      <h1 className="loading-title">Red Panda <small>&amp; the Lost Lanterns</small></h1>
      <div className="loading-box">
        <div className="bar" role="progressbar" aria-label="Chargement" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(loading * 100)}>
          <span style={{ width: `${Math.round(loading * 100)}%` }} />
        </div>
        <p>Chargement… <b className="loading-pct">{Math.round(loading * 100)} %</b></p>
      </div>
      <span className="version">v{__APP_VERSION__}</span>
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
      <div className={playing && !wide ? 'stage' : 'stage wide'} inert={problem !== null}>{/* seule l'arène du gardien reste en 16:9 */}
        <div ref={host} className="game-host" />
        {playing && <Hud />}
        {playing && <TouchControls />}
        {playing && <Overlays />}
        {ready && screen === 'map' && <MapScreen />}
        {ready && screen === 'home' && <HomeScreen />}
        {ready && screen === 'intro' && <IntroScreen />}
        {settings && <SettingsPanel onTuning={() => setTuningOpen(true)} />}
        {!shape && loadingScreen}
        {error && <div className="overlay"><Card title="Erreur"><p>{error}</p></Card></div>}
      </div>
      {/* Écran debout ou trop petit pendant le chargement : l'écran de chargement sort de la scène et couvre la page. */}
      {shape && loadingScreen}
      {problem && <RotateHint problem={problem} />}
      {tuningOpen && <TuningPanel onClose={() => setTuningOpen(false)} />}
    </div>
  );
}
