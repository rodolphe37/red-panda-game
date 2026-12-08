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
/** Monde 2 : les dalles rondes de la carte C07 ; la dixième est au cœur de la géode. Même tracé que C06. */
const W02_SLOTS: [number, number][] = [
  [11.1, 27.1], [13.6, 43.8], [25.5, 54.3], [37.1, 39.8], [46.4, 53.6],
  [56.6, 41.7], [69.9, 30.1], [71.3, 50.3], [85.9, 56.5], [89.5, 31.2],
];
/** Monde 3 : les neuf plateformes rondes de la carte C08, puis le balcon de l'atelier du gardien. */
const W03_SLOTS: [number, number][] = [
  [14.6, 45.9], [24.3, 54.4], [33.1, 40.3], [41.3, 51.1], [50.3, 41.5],
  [58.5, 50.4], [65.3, 38.2], [74.4, 46.2], [79.8, 31.9], [89.6, 29.6],
];
/** Mondes 4 à 6 : cartes C09 à C11, faites avec des positions d'emplacements imposées (proches de celles de C08). */
const W04_SLOTS: [number, number][] = [
  [12.1, 44.2], [22.3, 53.9], [31.6, 40.3], [40.5, 51.1], [49.4, 40.0],
  [57.8, 49.3], [65.5, 38.3], [74.1, 45.8], [80.1, 32.4], [90.6, 26.4],
];
const W05_SLOTS: [number, number][] = [
  [11.6, 44.4], [22.3, 53.5], [31.6, 41.0], [40.8, 51.7], [49.6, 41.9],
  [58.4, 50.0], [65.1, 37.8], [74.1, 45.1], [79.5, 32.2], [90.2, 24.7],
];
const W06_SLOTS: [number, number][] = [
  [13.9, 44.7], [23.8, 53.1], [32.2, 38.3], [41.8, 50.3], [49.8, 38.6],
  [58.6, 49.3], [65.4, 35.8], [74.4, 45.8], [79.7, 34.0], [89.8, 22.9],
];
const SLOTS: Record<number, [number, number][]> = { 1: W01_SLOTS, 2: W02_SLOTS, 3: W03_SLOTS, 4: W04_SLOTS, 5: W05_SLOTS, 6: W06_SLOTS };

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
            <b>{levels.length ? `Termine le monde ${world.n - 1} pour entrer ici` : 'Ses niveaux arrivent bientôt'}</b>
          </div>
        </section>
      )}
      <span className="version">v{__APP_VERSION__}</span>
    </div>
  );
}
