import type { CSSProperties } from 'react';
import { uiUrl } from './util';

/** Une image d'une planche horizontale de l'interface. La taille vient du CSS ; `frames` est le nombre d'images de la planche. */
export function Sprite({ sheet, frames, frame, className, style }: {
  sheet: string; frames: number; frame: number; className?: string; style?: CSSProperties;
}) {
  return (
    <span
      className={`spr${className ? ' ' + className : ''}`}
      aria-hidden
      style={{
        backgroundImage: `url(${uiUrl(sheet)})`,
        backgroundSize: `${frames * 100}% 100%`,
        backgroundPosition: `${frames > 1 ? (frame / (frames - 1)) * 100 : 0}% 0`,
        ...style,
      }}
    />
  );
}

/** Les trois distinctions d'un niveau : fanion, fragments, médaille. Grises tant qu'elles ne sont pas obtenues. */
export function Distinctions({ got, className }: { got: boolean[]; className?: string }) {
  return (
    <span className={`dists${className ? ' ' + className : ''}`}>
      {[0, 1, 2].map(i => <Sprite key={i} sheet="ui_dist" frames={6} frame={i * 2 + (got[i] ? 0 : 1)} className="dist" />)}
    </span>
  );
}

