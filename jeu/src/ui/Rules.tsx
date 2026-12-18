// Règles du jeu (Réglages → Jeu) : ce que montre le HUD et ce qui compte dans un niveau, chaque règle avec son image.
import type { CSSProperties, ReactNode } from 'react';
import type { Box } from '../game/bestiaryBoxes';
import { lotusPerLevel } from '../game/save';
import { PadGuide } from './PadGuide';

const base = import.meta.env.BASE_URL;

/** Une image d'une planche du jeu : `frames` images côte à côte, on montre la `frame`-ième. */
export function Pic({ file, frames = 1, frame = 0, style, className = '' }: { file: string; frames?: number; frame?: number; style?: CSSProperties; className?: string }) {
  return (
    <span
      className={className ? 'rule-pic ' + className : 'rule-pic'}
      aria-hidden
      style={{
        backgroundImage: `url(${base}assets/${file}.webp)`,
        backgroundSize: `${frames * 100}% 100%`,
        backgroundPosition: `${frames > 1 ? (frame / (frames - 1)) * 100 : 0}% 0`,
        ...style,
      }}
    />
  );
}

/** Le dessin seul d'une image de planche, cadré par sa boîte (`game/bestiaryBoxes.ts`), à ses proportions : son plus grand
 *  côté prend toute la vignette qui le contient. Carnet des rencontres et inventaire (0.95.1 : la case entière, forcée
 *  dans un carré, écrasait toute image plus large que haute). */
export function CutPic({ file, box: [x, y, w, h, sheetW, sheetH], className = '' }: { file: string; box: Box; className?: string }) {
  const side = Math.max(w, h), at = (start: number, size: number, sheet: number) => sheet > size ? (start / (sheet - size)) * 100 : 0;
  return <Pic file={file} className={className ? 'cut ' + className : 'cut'} style={{
    width: `${(w / side) * 100}%`, height: `${(h / side) * 100}%`,
    backgroundSize: `${(sheetW / w) * 100}% ${(sheetH / h) * 100}%`,
    backgroundPosition: `${at(x, w, sheetW)}% ${at(y, h, sheetH)}%`,
  }} />;
}

function Rule({ pic, title, children }: { pic: ReactNode; title: string; children: ReactNode }) {
  return (
    <li>
      {pic}
      <span><b>{title}</b> {children}</span>
    </li>
  );
}

export function Rules() {
  // Avec la lanterne-étoile (pièce secrète du monde 10) allumée, un lotus de plus : le compte que le joueur a vraiment.
  const lives = lotusPerLevel();
  return (
    <ul className="rules">
      <Rule pic={<Pic file="shared/objects/portal_frame" style={{ aspectRatio: '411 / 360' }} />} title="Le but.">
        Traverser le niveau jusqu’au portail. Chaque niveau terminé ouvre le suivant sur la carte.
      </Rule>
      <Rule pic={<Pic file="shared/ui/lotus" frames={10} frame={3} style={{ aspectRatio: '192 / 160' }} />} title="Le lotus de vigueur.">
        Ses 3 pétales sont la santé du panda : un coup en retire un, une chute dans le vide aussi.
      </Rule>
      <Rule pic={<span className="rule-lives">{Array.from({ length: lives }, (_, i) => <Pic key={i} file="shared/ui/lotus" frames={10} frame={3} style={{ aspectRatio: '192 / 160' }} />)}</span>}
        title="Les lotus du niveau.">
        Chaque niveau en donne {lives} (les petits lotus du haut de l’écran). Quand le grand lotus n’a plus de pétale, un
        lotus est perdu et le panda repart de la dernière balise. Le dernier perdu, le niveau recommence depuis le début.
        En mode assisté, pas de limite.
      </Rule>
      <Rule pic={<Pic file="shared/objects/heart" style={{ aspectRatio: '129 / 112' }} />} title="Les cœurs cachés.">
        Un par monde, en haut d’un escalier de planches à l’écart du chemin ; un panneau fléché vers le haut le signale.
        Trouvé, il donne un lotus de plus dans tous les niveaux de son monde.
      </Rule>
      <Rule pic={<Pic file="shared/objects/checkpoint" frames={9} frame={8} style={{ aspectRatio: '192 / 256' }} />} title="Les balises.">
        Le panda les allume en passant : c’est de là qu’il repart après un lotus perdu ou une chute.
      </Rule>
      <Rule pic={<Pic file="shared/objects/firefly" frames={12} />} title="Les lucioles.">
        À ramasser tout le long du chemin ; la carte garde le meilleur score de chaque niveau.
      </Rule>
      <Rule pic={<Pic file="shared/objects/fragment" frames={18} />} title="Les fragments de lanterne.">
        Trois par niveau, souvent hors du chemin : en haut d’une liane, au bout d’un détour, dans un coffre ou derrière un
        passage secret.
      </Rule>
      <Rule pic={<Pic file="shared/objects/chest" frames={9} style={{ aspectRatio: '192 / 200' }} />} title="Les passages secrets.">
        Un mur fissuré s’effrite à l’onde de la lanterne ; la terre fissurée se brise en roulade, quand la boule est dorée.
      </Rule>
      <Rule pic={<Pic file="shared/ui/ui_lantern" frames={3} frame={1} />} title="La lanterne.">
        Son onde calme les ennemis proches quelques secondes, actionne les leviers et les relais, effrite les murs
        fissurés. Elle se recharge entre deux ondes (l’anneau autour de son bouton).
      </Rule>
      <Rule pic={<Pic file="shared/ui/ui_power" frames={6} frame={1} />} title="Les planés.">
        Saut tenu en descendant : le panda plane. Dans les premiers niveaux, les planés sont comptés (les plumes du haut).
      </Rule>
      <Rule pic={<Pic file="shared/ui/sylv_portrait" style={{ aspectRatio: '454 / 420' }} />} title="Les ennemis et les gardiens.">
        On ne détruit jamais personne : on évite les ennemis, on les calme à la lanterne ou en roulade rapide. Une consigne
        s’affiche la première fois qu’on en croise un. Se baisser aide souvent : on passe sous ceux qui volent, et le
        souffle d’un ballotin de vent ne pousse pas un panda accroupi. Les gardiens et mini-gardiens s’apaisent : esquiver leurs gestes,
        puis la lanterne au bon moment.
      </Rule>
      <Rule pic={<Pic file="worlds/w03/cart" style={{ aspectRatio: '179 / 98' }} />} title="Les mécanismes.">
        Leviers et relais mettent en marche plateformes, nacelles et chariots : tant qu’ils dorment, il faut d’abord
        trouver ce qui les réveille (le levier à côté, ou l’onde de la lanterne sur chaque relais).
      </Rule>
      <Rule pic={<Pic file="worlds/w03/tilt" style={{ aspectRatio: '318 / 123' }} />} title="Ce qui cède sous le poids.">
        Ponts de corde, dalles qui craquent, dalles basculantes : ils lâchent ou basculent peu après que le panda s’y pose,
        puis reviennent. On les traverse sans s’arrêter.
      </Rule>
      <Rule pic={<span className="rule-lives">{[0, 2, 4].map(f => <Pic key={f} file="shared/ui/ui_dist" frames={6} frame={f} style={{ aspectRatio: '110 / 120' }} />)}</span>}
        title="Les distinctions.">
        Trois par niveau : le terminer, trouver ses 3 fragments, et le défi de le finir sans un dégât. Pour un gardien :
        l’apaiser, au plus un dégât, et sans dégât.
      </Rule>
      {/* La manette (0.89.0) : son guide illustré, pour tous, qu'une manette soit branchée ou non. */}
      <li className="rules-pad">
        <span><b>À la manette.</b> Sur ordinateur, une manette branchée (Xbox, PlayStation, Switch Pro…) se joue
          d’elle-même ; on peut la couper dans Réglages → Jeu → Manette.</span>
        <PadGuide />
      </li>
    </ul>
  );
}
