import { useEffect, useState } from 'react';
import { fullscreenForPlay } from '../game/fullscreen';
import { LEVELS, WORLDS } from '../game/level';
import { isUnlocked, levelSave } from '../game/save';
import { commands, hud, useHud } from '../game/store';
import { Distinctions, Sprite } from './Sprite';
import { formatTime, uiUrl } from './util';

const base = import.meta.env.BASE_URL;

/** Emplacements 1 à 10 de chaque monde, en pourcentage de l'image. Monde 1 : les clairières de la carte C06. */
const W01_SLOTS: [number, number][] = [
  [12.5, 30.2], [11.2, 48.9], [25.5, 59.1], [37.5, 42.3], [45.8, 58.4],
  [56.2, 44.1], [70, 29.9], [71, 51.6], [85.3, 59.6], [89.3, 37.7],
];
/** Mondes 2 et 3 : pas encore de carte dessinée, un sentier provisoire en vague sur l'image de fond. */
const WAVE_SLOTS: [number, number][] = Array.from({ length: 10 }, (_, i) => [15 + i * 7.8, 50 + (i % 2 ? 9 : -7)]);
const SLOTS: Record<number, [number, number][]> = { 1: W01_SLOTS, 2: WAVE_SLOTS, 3: WAVE_SLOTS };

/** Carte du monde : choisir un niveau débloqué, voir ses distinctions, jouer. */
export function MapScreen() {
  useHud(s => s.saveTick);
  const selected = useHud(s => s.levelId);
  const [focusPlay, setFocusPlay] = useState(0);
  /** Monde regardé sans y avoir de niveau ouvert ; sinon la carte suit le niveau choisi. */
  const [peek, setPeek] = useState<number | null>(null);
  const open = LEVELS.filter(l => isUnlocked(l.id));
  const info = LEVELS.find(l => l.id === selected) ?? LEVELS[0];
  const save = levelSave(info.id);
  const world = WORLDS.find(w => w.n === (peek ?? info.world)) ?? WORLDS[0];
  const here = info.world === world.n;
  const levels = LEVELS.filter(l => l.world === world.n);

  const choose = (id: string) => { hud.set({ levelId: id }); setPeek(null); setFocusPlay(n => n + 1); };
  const goWorld = (n: number) => {
    if (!WORLDS.some(w => w.n === n)) return;
    const first = [...LEVELS].reverse().find(l => l.world === n && isUnlocked(l.id) && !levelSave(l.id)?.done)
      ?? LEVELS.find(l => l.world === n && isUnlocked(l.id));
    if (first) choose(first.id); else setPeek(n);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const i = open.findIndex(l => l.id === selected);
      if (e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'KeyD') hud.set({ levelId: open[Math.min(open.length - 1, i + 1)].id });
      else if (e.code === 'ArrowLeft' || e.code === 'ArrowDown' || e.code === 'KeyA') hud.set({ levelId: open[Math.max(0, i - 1)].id });
      else return;
      setPeek(null);
      setFocusPlay(n => n + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, selected]);

  const got = save ? [save.done, save.fragments.every(Boolean), save.noHurt] : [false, false, false];
  return (
    <div className={`map w${world.n}`} style={{ backgroundImage: `url(${uiUrl(world.map)})` }}>
      <div className="map-tools">
        <button className="hud-icon" data-sfx="back" onClick={() => hud.set({ screen: 'home' })} title="Accueil" aria-label="Accueil">
          <Sprite sheet="ui_nav" frames={7} frame={0} />
        </button>
        <button className="hud-icon" onClick={() => hud.set({ settings: true })} title="Réglages" aria-label="Réglages">
          <Sprite sheet="ui_set" frames={2} frame={0} />
        </button>
      </div>
      <header className="map-title">
        <small>Monde {world.n}</small>
        <b>{world.name}</b>
      </header>
      {world.n > 1 && (
        <button className="hud-icon map-world prev" data-sfx="back" onClick={() => goWorld(world.n - 1)} title="Monde précédent" aria-label="Monde précédent">
          <Sprite sheet="ui_nav" frames={7} frame={2} />
        </button>
      )}
      {world.n < WORLDS.length && (
        <button className="hud-icon map-world next" onClick={() => goWorld(world.n + 1)} title="Monde suivant" aria-label="Monde suivant">
          <Sprite sheet="ui_nav" frames={7} frame={2} />
        </button>
      )}

      <div className="map-board">
      {SLOTS[world.n].map(([x, y], i) => {
        const level = levels.find(l => l.slot === i + 1);
        const unlocked = !!level && isUnlocked(level.id);
        const done = !!level && !!levelSave(level.id)?.done;
        const isSel = here && !!level && level.id === selected;
        const frame = !unlocked ? 0 : level!.guardian ? 4 : done ? 2 : 1;
        const label = !level ? `Niveau ${i + 1} : bientôt` : unlocked ? `${level.name}${done ? ', terminé' : ''}` : `${level.name}, verrouillé`;
        return (
          <button
            key={i}
            className={`node${isSel ? ' sel' : ''}${unlocked ? '' : ' locked'}${level ? '' : ' soon'}`}
            style={{ left: `${x}%`, top: `${y}%` }}
            disabled={!unlocked}
            aria-label={label}
            aria-pressed={isSel}
            title={label}
            onClick={() => choose(level!.id)}
          >
            {isSel && <Sprite sheet="ui_node" frames={5} frame={3} className="node-glow" />}
            <Sprite sheet="ui_node" frames={5} frame={frame} className="node-img" />
            {unlocked && !level!.guardian && !done && <span className="node-num">{i + 1}</span>}
            {isSel && (
              <span
                className="node-panda"
                style={{ backgroundImage: `url(${base}assets/characters/panda/panda_idle.webp)` }}
              />
            )}
          </button>
        );
      })}
      </div>

      {here ? (
        <section className="map-card" aria-live="polite">
          <div className="map-card-text">
            <small>{info.guardian ? 'Gardien' : `Niveau ${info.slot}`}</small>
            <b>{info.name}</b>
            <span className="map-card-meta">
              <Distinctions got={got} />
              {save?.done && <em><Sprite sheet="ui_modes" frames={5} frame={4} className="ico" />{formatTime(save.bestTime)}</em>}
            </span>
          </div>
          <button key={focusPlay} className="primary" autoFocus onClick={() => { fullscreenForPlay(); commands.send('start'); }}>Jouer</button>
        </section>
      ) : (
        <section className="map-card closed" aria-live="polite">
          <div className="map-card-text">
            <small>Monde fermé</small>
            <b>Termine le monde {world.n - 1} pour entrer ici</b>
          </div>
        </section>
      )}
      <span className="version">v{__APP_VERSION__}</span>
    </div>
  );
}
