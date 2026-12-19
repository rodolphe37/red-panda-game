import { useCallback, useEffect, useRef, useState } from 'react';
import { fullscreenForPlay } from '../game/fullscreen';
import { BONUS_LEVELS, BONUS_WORLD, CHAPTERS, LEVELS, WORLDS, levelNumber } from '../game/level';
import { isUnlocked, levelSave, resumeLevelId } from '../game/save';
import { commands, hud, useHud } from '../game/store';
import { openCarnet } from './settings/openCarnet';
import { Distinctions, Sprite } from './Sprite';
import { formatTime, uiUrl } from './util';
import { mapFirstOpen, markMapOpened } from '../game/save';
import { loadManifest } from '../game/assets';
import { worldMusicUrls } from '../game/audio';
import { MAP_BLUR } from './mapBlur';
import { MAP_THUMBS, WorldPicker, type WorldTile } from './WorldPicker';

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
/** Mondes 7 à 10 : cartes C13 à C16, mêmes positions imposées que C09 à C11. */
const W07_SLOTS: [number, number][] = [
  [14.7, 44.7], [24.2, 53.2], [33.3, 38.6], [41.5, 49.7], [50.4, 39.3],
  [58.4, 47.6], [65.3, 36.1], [73.5, 44.2], [79.8, 31.0], [90.2, 20.8],
];
const W08_SLOTS: [number, number][] = [
  [12.3, 43.9], [23.0, 54.2], [31.6, 40.0], [41.4, 51.4], [49.6, 40.6],
  [58.2, 50.4], [64.8, 37.8], [74.2, 46.9], [79.7, 31.9], [90.6, 27.1],
];
const W09_SLOTS: [number, number][] = [
  [14.5, 45.8], [24.1, 54.6], [32.8, 40.3], [41.4, 51.1], [49.8, 40.7],
  [58.3, 50.4], [65.7, 36.8], [74.5, 44.9], [77.5, 31.7], [90.2, 22.9],
];
const W10_SLOTS: [number, number][] = [
  [11.9, 42.4], [22.9, 53.1], [32.6, 39.6], [41.6, 50.4], [50.0, 39.6],
  [58.3, 48.2], [65.3, 37.2], [74.2, 45.6], [79.7, 31.7], [90.6, 20.8],
];
/** Carte bonus (C17) : neuf emplacements le long du sentier, chacun près du repère de son thème, puis la grande place. */
const BONUS_SLOTS: [number, number][] = [
  [9.9, 42.0], [19.9, 49.4], [29.2, 39.1], [38.3, 47.8], [46.4, 39.9],
  [53.6, 46.8], [61.6, 37.4], [69.4, 44.6], [75.4, 37.4], [87.3, 26.0],
];
const SLOTS: Record<number, [number, number][]> = {
  1: W01_SLOTS, 2: W02_SLOTS, 3: W03_SLOTS, 4: W04_SLOTS, 5: W05_SLOTS,
  6: W06_SLOTS, 7: W07_SLOTS, 8: W08_SLOTS, 9: W09_SLOTS, 10: W10_SLOTS, [BONUS_WORLD]: BONUS_SLOTS,
};
/** Les cartes : les dix mondes, puis la carte bonus (ouverte quand les 200 niveaux sont finis). */
const MAPS = [...WORLDS, { n: BONUS_WORLD, name: 'Les mondes bonus', map: 'map_bonus' }];
const MAP_LEVELS = [...LEVELS, ...BONUS_LEVELS];
/** Ce qu'on lit au-dessus du nom d'une carte. */
const mapLabel = (n: number) => n === BONUS_WORLD ? 'Carte bonus' : `Monde ${n}`;

/** Carte du monde : choisir un niveau débloqué, voir ses distinctions, jouer. */
export function MapScreen() {
  useHud(s => s.saveTick);
  const selected = useHud(s => s.levelId);
  const [focusPlay, setFocusPlay] = useState(0);
  /** Monde regardé sans y avoir de niveau ouvert ; sinon la carte suit le niveau choisi. */
  const [peek, setPeek] = useState<number | null>(null);
  /** Chapitre regardé sans y avoir de niveau ouvert (même règle). */
  const [peekChapter, setPeekChapter] = useState<number | null>(null);
  /** Sélecteur de monde ouvert (plaque du titre) ; `keys` : ouvert au clavier ou à la manette. */
  const [picker, setPicker] = useState<{ keys: boolean } | null>(null);
  const titleBtn = useRef<HTMLButtonElement>(null);
  const open = MAP_LEVELS.filter(l => isUnlocked(l.id));
  const info = MAP_LEVELS.find(l => l.id === selected) ?? LEVELS[0];
  const save = levelSave(info.id);
  const world = MAPS.find(w => w.n === (peek ?? info.world)) ?? MAPS[0];
  const inWorld = MAP_LEVELS.filter(l => l.world === world.n);
  /** Chapitres du monde qui ont des niveaux : la carte en montre un à la fois, sur les mêmes dix emplacements. */
  const chapters = [...new Set(inWorld.map(l => l.chapter ?? 1))].sort((a, b) => a - b);
  const chapter = info.world !== world.n ? peekChapter ?? 1 : peekChapter ?? info.chapter ?? 1;
  const here = info.world === world.n && (info.chapter ?? 1) === chapter;
  const levels = inWorld.filter(l => (l.chapter ?? 1) === chapter);

  const choose = (id: string) => { hud.set({ levelId: id }); setPeek(null); setPeekChapter(null); setFocusPlay(n => n + 1); };
  /**
   * Le niveau où se placer dans un monde ou un chapitre : le niveau en cours s'il y est (celui après le dernier fini,
   * 0.99.2 : le jeu fini, tout est terminé, et revenir au monde 1 posait le panda sur son premier niveau), sinon le plus
   * avancé des niveaux ouverts qui restent à finir.
   */
  const entry = (pool: typeof LEVELS) => {
    const current = resumeLevelId();
    return pool.find(l => l.id === current) ?? [...pool].reverse().find(l => isUnlocked(l.id) && !levelSave(l.id)?.done) ?? pool.find(l => isUnlocked(l.id));
  };
  const goWorld = (n: number) => {
    if (!MAPS.some(w => w.n === n)) return;
    const first = entry(MAP_LEVELS.filter(l => l.world === n));
    if (first) choose(first.id); else { setPeek(n); setPeekChapter(null); }
  };
  // Sélecteur de monde : une vignette par carte, avec ses niveaux finis ; une carte sans niveau ouvert se regarde
  // seulement. La carte bonus n'y vient qu'une fois ouverte (les 200 niveaux finis).
  const tiles: WorldTile[] = MAPS.filter(w => w.n !== BONUS_WORLD || BONUS_LEVELS.some(l => isUnlocked(l.id))).map(w => {
    const pool = MAP_LEVELS.filter(l => l.world === w.n);
    return {
      n: w.n, badge: w.n === BONUS_WORLD ? 'Bonus' : String(w.n), label: mapLabel(w.n), name: w.name,
      done: pool.filter(l => levelSave(l.id)?.done).length, total: pool.length, locked: !pool.some(l => isUnlocked(l.id)),
    };
  });
  /** Ferme le sélecteur. Fermé au clavier ou à la manette, la plaque reprend la main ; au doigt ou à la souris, rien. */
  const closePicker = useCallback((keys: boolean) => {
    setPicker(null);
    if (keys) titleBtn.current?.focus({ preventScroll: true }); else titleBtn.current?.blur();
  }, []);
  const pickWorld = (n: number, keys: boolean) => {
    closePicker(keys);
    if (n !== world.n) goWorld(n);
  };
  // Les vignettes du sélecteur viennent pendant qu'on regarde la carte : elles sont là quand il s'ouvre.
  useEffect(() => { new Image().src = uiUrl(MAP_THUMBS); }, []);
  const goChapter = (c: number) => {
    const first = entry(inWorld.filter(l => (l.chapter ?? 1) === c));
    if (first) choose(first.id); else setPeekChapter(c);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Sélecteur de monde ouvert : les touches sont à lui.
      if (picker) return;
      const i = open.findIndex(l => l.id === selected);
      if (e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'KeyD') hud.set({ levelId: open[Math.min(open.length - 1, i + 1)].id });
      else if (e.code === 'ArrowLeft' || e.code === 'ArrowDown' || e.code === 'KeyA') hud.set({ levelId: open[Math.max(0, i - 1)].id });
      else return;
      setPeek(null);
      setPeekChapter(null);
      setFocusPlay(n => n + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, selected, picker]);

  const got = save ? [save.done, save.fragments.every(Boolean), save.noHurt] : [false, false, false];
  // Pastilles de chapitre. À la souris, elles tiennent dans la plaque du titre. Au doigt, la plaque agrandie recouvrirait
  // la première clairière : elles passent dans la bande du bas, entre la flèche et la fiche, où aucune carte n'en a
  // (la feuille de style n'affiche que l'une des deux).
  const chapterNav = (place: 'in-title' | 'in-band') => chapters.length > 1 && (
    <nav className={`map-chapters ${place}`} aria-label="Chapitres">
      {chapters.map(c => (
        <button key={c} className={c === chapter ? 'on' : ''} aria-pressed={c === chapter} onClick={() => goChapter(c)}>
          <span className="map-chapter-n">{c} · </span>{CHAPTERS[c - 1] ?? `Chapitre ${c}`}
        </button>
      ))}
    </nav>
  );
  return (
    <div className={`map w${world.n} ch${chapter}`} style={{ backgroundImage: `url(${uiUrl(world.map)})` }}>
      <MapLoader key={world.n} n={world.n} name={world.name} src={uiUrl(world.map)} />
      <div className="map-tools">
        <button className="hud-icon" onClick={openCarnet} title="Carnet des rencontres" aria-label="Carnet des rencontres">
          <Sprite sheet="ui_carnet" frames={3} frame={0} />
        </button>
        <button className="hud-icon" data-sfx="back" onClick={() => hud.set({ screen: 'home' })} title="Accueil" aria-label="Accueil">
          <Sprite sheet="ui_nav" frames={7} frame={0} />
        </button>
        <button className="hud-icon" onClick={() => hud.set({ settings: true })} title="Réglages" aria-label="Réglages">
          <Sprite sheet="ui_set" frames={2} frame={0} />
        </button>
      </div>
      <header className="map-title">
        {/* La plaque entière est un bouton : elle ouvre le sélecteur de monde (le chevron le dit). */}
        <button
          ref={titleBtn} type="button" className="map-title-btn" aria-haspopup="dialog" title="Choisir un monde"
          aria-label={`${mapLabel(world.n)}, ${world.name}. Choisir un monde`} onClick={e => setPicker({ keys: e.detail === 0 })}
        >
          <small>{mapLabel(world.n)}<span className="map-title-caret" aria-hidden /></small>
          <b>{world.name}</b>
        </button>
        {chapterNav('in-title')}
      </header>
      {chapterNav('in-band')}
      {world.n > 1 && (
        <button className="hud-icon map-world prev" data-sfx="back" onClick={() => goWorld(world.n - 1)} title="Monde précédent" aria-label="Monde précédent">
          <Sprite sheet="ui_nav" frames={7} frame={2} />
        </button>
      )}
      {world.n < MAPS[MAPS.length - 1].n && (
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
        const num = (chapter - 1) * 10 + i + 1;
        const label = !level ? `Niveau ${num} : bientôt` : unlocked ? `${level.name}${done ? ', terminé' : ''}` : `${level.name}, verrouillé`;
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
            {unlocked && !level!.guardian && !done && <span className={`node-num${num > 9 ? ' two' : ''}`}>{num}</span>}
            {isSel && (
              // Le panda sautille (enveloppe), son image porte l'ombre : filtre et animation séparés (iPhone).
              <span className="node-panda">
                <span style={{ backgroundImage: `url(${base}assets/characters/panda/panda_idle.webp)` }} />
              </span>
            )}
          </button>
        );
      })}
      </div>

      {here ? (
        <section className="map-card" aria-live="polite">
          <div className="map-card-text">
            <small>{info.guardian ? ((info.chapter ?? 1) > 1 ? 'Mini-gardien' : 'Gardien') : info.world === BONUS_WORLD ? `Niveau bonus ${info.slot}` : `Niveau ${levelNumber(info)}`}</small>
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
            <small>{info.world === world.n ? 'Chapitre fermé' : 'Monde fermé'}</small>
            <b>{info.world === world.n ? `Termine le chapitre ${chapter - 1} pour entrer ici` : world.n === BONUS_WORLD ? 'Termine les 200 niveaux pour entrer ici' : levels.length ? `Termine le monde ${world.n - 1} pour entrer ici` : 'Ses niveaux arrivent bientôt'}</b>
          </div>
        </section>
      )}
      <span className="version">v{__APP_VERSION__}{__APP_FLAVOR__ && ` ${__APP_FLAVOR__}`}</span>
      {picker && <WorldPicker worlds={tiles} current={world.n} keys={picker.keys} onPick={pickWorld} onClose={closePicker} />}
    </div>
  );
}

/** Durée minimale de l'écran de chargement d'une carte : la barre ne va jamais plus vite qu'elle ne remplirait en ce temps. */
const MAP_MIN = 2600;

type Step = { text: string; urls: string[] };

/** Ce que la première ouverture d'un monde fait venir, dans l'ordre : la carte, les décors et les habitants propres au
 *  monde, ses gardiens, sa musique. Les étapes vides (monde sans images à part) sont sautées. */
async function worldSteps(n: number, map: string): Promise<Step[]> {
  const base = import.meta.env.BASE_URL;
  const levels = MAP_LEVELS.filter(l => l.world === n);
  const packs = new Set(levels.flatMap(l => l.packs ?? []));
  const extra = new Set(levels.flatMap(l => l.extra ?? []));
  const decor: string[] = [], guardians: string[] = [];
  try {
    const manifest = await loadManifest();
    for (const [key, a] of [...Object.entries(manifest.sprites), ...Object.entries(manifest.images)]) {
      const pack = a.pack as string | undefined;
      if (!(pack && packs.has(pack as never)) && !extra.has(key)) continue;
      (pack && /^(w\d|b\d|bx)/.test(pack) ? decor : guardians).push(base + a.file);
    }
  } catch { /* manifeste absent (hors ligne) : la carte seule */ }
  return [
    { text: 'Nima déplie la carte du monde…', urls: [map] },
    { text: 'Les décors et les habitants du monde arrivent…', urls: decor },
    { text: 'Les gardiens du monde se réveillent…', urls: guardians },
    { text: 'La musique du monde s’accorde…', urls: worldMusicUrls(n) },
  ].filter(s => s.urls.length);
}

/**
 * Écran de chargement d'une carte de monde, à sa première ouverture depuis le démarrage du jeu : le panda court sur le sentier, sa lanterne
 * allumée, pendant que le monde arrive pour de bon (carte, images de ses niveaux, gardiens, musique, gardés ensuite sur
 * l'appareil). La barre suit les fichiers reçus, sans dépasser le rythme de MAP_MIN ; le texte dit l'étape en cours.
 */
function MapLoader({ n, name, src }: { n: number; name: string; src: string }) {
  // Décidé une fois pour ce monde (la carte est remontée à chaque changement de monde, `key`).
  const [show, setShow] = useState(() => mapFirstOpen(n));
  const [view, setView] = useState({ pct: 0, text: 'Nima déplie la carte du monde…' });
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (!show) return;
    markMapOpened(n);
    let alive = true, real = 0, text = 'Nima déplie la carte du monde…', marks: { at: number; text: string }[] = [];
    const t0 = performance.now();
    // Affichage : ce qui est vraiment reçu, au plus au rythme de MAP_MIN, et le texte de l'étape atteinte par la barre.
    const tick = window.setInterval(() => {
      const shown = Math.min(real, (performance.now() - t0) / MAP_MIN);
      for (const m of marks) if (shown >= m.at) text = m.text;
      setView({ pct: Math.round(shown * 100), text: shown >= 1 ? 'Tout est prêt : bonne route !' : text });
      // Contrôle des écrans (jeu en développement) : l'écran reste là jusqu'à `window.__holdMapLoading = false`, le temps de
      // le vérifier, quelle que soit la lenteur de la machine.
      if (shown >= 1 && !(import.meta.env.DEV && (window as { __holdMapLoading?: boolean }).__holdMapLoading)) {
        window.clearInterval(tick);
        window.setTimeout(() => { if (alive) setLeaving(true); }, 500);
        window.setTimeout(() => { if (alive) setShow(false); }, 900);
      }
    }, 50);
    (async () => {
      // Chaque étape a sa part égale de la barre ; dans une étape, ses fichiers se partagent cette part.
      const steps = await worldSteps(n, src);
      const share = 1 / Math.max(1, steps.length);
      marks = steps.map((s, i) => ({ at: i * share, text: s.text }));
      for (const [i, step] of steps.entries()) {
        const total = step.urls.length;
        let done = 0;
        for (const url of step.urls) {
          if (!alive) return;
          try {
            const res = await fetch(url);
            const size = Number(res.headers.get('content-length')) || 0;
            if (res.body && size) {
              const reader = res.body.getReader();
              let got = 0;
              for (;;) {
                const { done: end, value } = await reader.read();
                if (end) break;
                got += value.length;
                real = (i + (done + Math.min(1, got / size)) / total) * share;
              }
            } else await res.blob();
          } catch { /* hors ligne : le fichier viendra plus tard, à l'entrée du niveau */ }
          done++;
          real = (i + done / total) * share;
        }
      }
      // L'image de la carte décodée avant de la montrer : pas d'apparition par morceaux.
      try { const img = new Image(); img.src = src; await img.decode(); } catch { /* la carte s'affichera quand même */ }
      real = 1;
    })();
    return () => { alive = false; window.clearInterval(tick); };
  }, [show, n, src]);
  if (!show) return null;
  const run = `${import.meta.env.BASE_URL}assets/characters/panda/panda_run.webp`;
  return (
    <div
      className={`map-loading${leaving ? ' leaving' : ''}`} role="status" aria-live="polite"
      // Fond : la carte du monde, sous un voile sombre qui garde le texte lisible. D'abord sa version minuscule et floutée
      // (intégrée au code, donc là tout de suite), recouverte par la vraie carte dès qu'elle est arrivée.
      style={{ backgroundImage: `radial-gradient(ellipse at 50% 46%, rgb(16 24 19 / .7) 0%, rgb(12 18 14 / .8) 60%, rgb(8 12 10 / .9) 100%), url(${src})${MAP_BLUR[n - 1] ? `, url(${MAP_BLUR[n - 1]})` : ''}` }}
    >
      <small>{mapLabel(n)}</small>
      <b>{name}</b>
      <div className="ml-stage" aria-hidden>
        <span className="ml-glow" />
        {[0, 1, 2, 3, 4].map(i => <span key={i} className={`ml-firefly f${i}`} />)}
        <span className="ml-path" />
        {/* Cadre qui sautille, image de course qui défile dedans : deux éléments, chacun une seule animation de
            transformation. Une même image animée par son fond et par une transformation ne s'affichait pas sur iPhone. */}
        <span className="ml-panda"><img className="ml-run" src={run} alt="" draggable={false} /></span>
      </div>
      <div className="bar ml-bar" role="progressbar" aria-label="Chargement du monde" aria-valuemin={0} aria-valuemax={100} aria-valuenow={view.pct}>
        <span style={{ width: `${view.pct}%` }} />
      </div>
      <p className="ml-pct">{view.pct} %</p>
      <p>{view.text}</p>
    </div>
  );
}
