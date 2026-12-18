// Sélecteur de monde (0.94.0), ouvert par la plaque du titre de la carte : une vignette par carte (les dix mondes, puis
// la carte bonus une fois le jeu fini), pour aller droit à l'une d'elles. Avec les seules flèches « Monde précédent /
// suivant », passer du monde 10 au monde 1 ouvrait les huit cartes entre les deux, chacune avec son écran de chargement.
// Les vignettes viennent d'une seule image légère (`scripts/make-map-thumbs.mjs`), posée sur le fond flou déjà dans le
// code (`mapBlur.ts`) : chaque vignette a ses couleurs tout de suite, le dessin net arrive par-dessus.
// Le monde où l'on est porte le panda, comme le niveau choisi sur la carte, et un cadre sobre (0.95.2, demande du joueur
// pour cette fenêtre : double filet brun, `.world-tile.on` dans index.css). Aucun contour de sélection ailleurs : au doigt
// et à la souris, rien ne prend la main ; seuls le clavier et la manette déplacent une sélection (la vignette grandit).
import { useEffect, useRef } from 'react';
import { moveFocus } from '../game/gamepad';
import { Card } from './Card';
import { MAP_BLUR } from './mapBlur';
import { Sprite } from './Sprite';
import { uiUrl } from './util';

export type WorldTile = {
  n: number;
  /** Ce qu'on lit dans la pastille : le numéro du monde, « Bonus » pour la carte bonus. */
  badge: string;
  /** « Monde 3 », « Carte bonus » : dit aux lecteurs d'écran. */
  label: string;
  name: string;
  done: number;
  total: number;
  /** Aucun niveau ouvert : la carte se regarde, on n'y joue pas encore. */
  locked: boolean;
};

/** Image des vignettes : les onze cartes côte à côte. */
export const MAP_THUMBS = 'map_thumbs';

const ARROWS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' } as const;
const panda = `${import.meta.env.BASE_URL}assets/characters/panda/panda_idle.webp`;

/**
 * `keys` : ouvert au clavier ou à la manette (la vignette du monde en cours prend alors la main). `onPick` et `onClose`
 * disent de même si le choix vient du clavier ou de la manette : la carte ne rend la main à un bouton que dans ce cas.
 */
export function WorldPicker({ worlds, current, keys, onPick, onClose }: {
  worlds: WorldTile[]; current: number; keys: boolean; onPick: (n: number, keys: boolean) => void; onClose: (keys: boolean) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Échap (et le bouton B de la manette, qui l'envoie) ferme ; les flèches passent d'une vignette à l'autre. Écoute
    // posée avant celles de la carte, qui changeraient de niveau derrière la fenêtre.
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') { e.stopImmediatePropagation(); onClose(true); return; }
      const dir = ARROWS[e.code as keyof typeof ARROWS];
      if (!dir) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      // Ouvert au doigt ou à la souris, puis une flèche : la sélection part du monde en cours.
      if (!box.current?.contains(document.activeElement)) box.current?.querySelector<HTMLElement>('.world-tile.on')?.focus({ preventScroll: true });
      else moveFocus(dir);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return (
    // Un appui à côté de la fenêtre la ferme aussi.
    <div ref={box} className="overlay worlds" role="dialog" aria-modal="true" aria-label="Choisir un monde"
      onPointerDown={e => { if (e.target === e.currentTarget) onClose(false); }}>
      <Card
        title="Choisir un monde"
        corner={<button type="button" className="card-close" aria-label="Fermer" title="Fermer" data-sfx="back" onClick={e => onClose(e.detail === 0)}>×</button>}
      >
        {/* Deux rangées égales : cinq et cinq pour les dix mondes, six et cinq avec la carte bonus. */}
        <div className="world-grid" style={{ ['--cols' as string]: Math.ceil(worlds.length / 2) }}>
          {worlds.map(w => {
            // Place de la carte dans l'image des vignettes et dans les fonds flous : son numéro, pas son rang dans la liste.
            const i = w.n - 1, count = MAP_BLUR.length;
            const here = w.n === current, full = w.total > 0 && w.done === w.total;
            const state = w.locked ? 'fermé' : `${w.done} niveaux finis sur ${w.total}`;
            return (
              <button
                key={w.n} type="button" autoFocus={here && keys}
                className={`world-tile${here ? ' on' : ''}${w.locked ? ' locked' : ''}`}
                aria-current={here ? 'true' : undefined}
                aria-label={`${w.label}, ${w.name} : ${state}`}
                onClick={e => onPick(w.n, e.detail === 0)}
              >
                <span
                  className="world-thumb"
                  style={{
                    backgroundImage: `url(${uiUrl(MAP_THUMBS)}), url(${MAP_BLUR[i]})`,
                    backgroundPosition: `${(i / (count - 1)) * 100}% 0, center`,
                    backgroundSize: `${count * 100}% 100%, cover`,
                  }}
                >
                  <i className="world-n">{w.badge}</i>
                  {w.locked
                    ? <Sprite sheet="ui_node" frames={5} frame={0} className="world-lock" />
                    : <em className={`world-done${full ? ' full' : ''}`}>{w.done}/{w.total}</em>}
                  {here && <span className="world-here" style={{ backgroundImage: `url(${panda})` }} />}
                </span>
                <b>{w.name}</b>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
