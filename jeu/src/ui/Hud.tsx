import { useEffect } from 'react';
import { commands, hud, useHud } from '../game/store';
import { Sprite } from './Sprite';
import { PAD_LABEL } from '../game/gamepad';

const base = import.meta.env.BASE_URL;
/** Image du bouton tactile (planche `ui_pad`) qui fait l'action de chaque touche affichée dans la consigne. */
const PAD_FRAME = { F: 5, E: 6, Espace: 2, '→': 1, '↓': 3 } as const;

/** Lotus de vigueur (D13) : une image par nombre de pétales, de 0 à 3. */
function Lotus({ vigour }: { vigour: number }) {
  const frame = Math.max(0, Math.min(3, vigour));
  return (
    <div
      className="lotus"
      role="img"
      aria-label={`Vigueur : ${frame} sur 3`}
      style={{ backgroundImage: `url(${base}assets/shared/ui/lotus.webp)`, backgroundPositionX: `calc(var(--u) * ${-frame * 96})` }}
    />
  );
}

/**
 * Lotus du niveau : un petit lotus par lotus, en couleur tant qu'il reste, grisé une fois perdu (comme les plumes des
 * planés). Le grand lotus à côté montre les pétales de celui en cours ; le dernier perdu, le niveau recommence.
 */
function Lives({ lotus, max }: { lotus: number; max: number }) {
  return (
    <div className={`lives${lotus <= 1 ? ' last' : ''}`} role="img" aria-label={`Lotus restants : ${lotus} sur ${max}. Le dernier perdu, le niveau recommence.`}
      title="Lotus restants : le dernier perdu, le niveau recommence">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < lotus ? 'life' : 'life spent'} style={{ backgroundImage: `url(${base}assets/shared/ui/lotus.webp)` }} />
      ))}
    </div>
  );
}

/** Message bref au départ du niveau. */
function Notice({ text }: { text: string }) {
  useEffect(() => {
    const t = setTimeout(() => { if (hud.get().notice === text) hud.set({ notice: null }); }, 3500);
    return () => clearTimeout(t);
  }, [text]);
  return <div className="hud-notice" role="status">{text}</div>;
}

export function Hud() {
  const vigour = useHud(s => s.vigour);
  const lotus = useHud(s => s.lotus);
  const lotusMax = useHud(s => s.lotusMax);
  const notice = useHud(s => s.notice);
  const fireflies = useHud(s => s.fireflies);
  const total = useHud(s => s.firefliesTotal);
  const fragments = useHud(s => s.fragments);
  const lantern = useHud(s => s.lanternReady);
  const glides = useHud(s => s.glides);
  const glidesMax = useHud(s => s.glidesMax);
  const boss = useHud(s => s.boss);
  const prompt = useHud(s => s.prompt);
  const promptKey = useHud(s => s.promptKey);
  const pad = useHud(s => s.gamepad);
  const ready = lantern >= 1;

  return (
    <div className="hud">
      {notice && <Notice text={notice} />}
      <div className="hud-left">
        <Lotus vigour={vigour} />
        {lotusMax > 0 && <Lives lotus={lotus} max={lotusMax} />}
        {!boss && (
          <div className="counter" aria-label={`Lucioles : ${fireflies} sur ${total}`}>
            <span className="firefly-icon" style={{ backgroundImage: `url(${base}assets/shared/objects/firefly.webp)` }} />
            <b>{fireflies}</b><small>/ {total}</small>
          </div>
        )}
        {!boss && (
          <div className="fragments" aria-label={`Fragments : ${fragments.filter(Boolean).length} sur 3`}>
            {fragments.map((got, i) => (
              <span key={i} className={got ? 'frag got' : 'frag'} style={{ backgroundImage: `url(${base}assets/shared/objects/fragment.webp)` }} />
            ))}
          </div>
        )}
        {/* Premiers niveaux : planés comptés. Une plume par plané, grisée une fois dépensée. */}
        {!boss && glidesMax > 0 && (
          <div className="glides" aria-label={`Planés : ${glides} sur ${glidesMax}`} title="Planés restants">
            {Array.from({ length: glidesMax }, (_, i) => (
              <Sprite key={i} sheet="ui_power" frames={6} frame={1} className={i < glides ? 'glide-pip' : 'glide-pip spent'} />
            ))}
          </div>
        )}
      </div>

      {boss && (
        <div className="boss" aria-label={`${boss.name} : ${boss.lit} ${boss.name === 'Prismal' || boss.name === 'Crabe-géode royal' ? 'prismes rallumés' : boss.name === 'Brindacier' ? 'rouages relancés' : boss.name === 'Nimbélis' ? 'courants calmés' : boss.name === 'Roncemère' || boss.name === 'Grand Poupon-poulie' || boss.name === 'Grande méduse de nuage' ? 'apaisements' : 'relais rallumés'} sur ${boss.total}`}>
          <b>{boss.name}</b>
          <span className="boss-pips">
            {Array.from({ length: boss.total }, (_, i) => <i key={i} className={i < boss.lit ? 'lit' : ''} />)}
          </span>
        </div>
      )}

      <div className="hud-right">
        <div
          className={`lantern-ring${ready ? ' ready' : ''}`}
          role="img"
          aria-label={ready ? 'Lanterne prête (E)' : 'Lanterne en recharge'}
          style={{ ['--p' as string]: Math.round(Math.max(0, Math.min(1, lantern)) * 100) }}
        >
          <Sprite sheet="ui_lantern" frames={3} frame={ready ? 1 : 2} />
        </div>
        <button className="hud-icon" onClick={e => { e.currentTarget.blur(); hud.set({ settings: true }); }} title="Réglages" aria-label="Réglages">
          <Sprite sheet="ui_set" frames={2} frame={0} />
        </button>
        <button className="hud-icon" onClick={e => { e.currentTarget.blur(); commands.send('pause'); }} title="Pause (Échap)" aria-label="Pause">
          <Sprite sheet="ui_nav" frames={7} frame={3} />
        </button>
      </div>

      {prompt && (
        <div className="prompt" role="status">
          {/* Manette : le nom de son bouton (A, B, X), dans une pastille ronde. */}
          {promptKey && <kbd className={pad ? 'pad-key' : undefined}>{pad ? PAD_LABEL[promptKey] : promptKey}</kbd>}
          {/* Écran tactile : pas de touche à lire, on montre le bouton à presser. */}
          {promptKey && <Sprite sheet="ui_pad" frames={7} frame={PAD_FRAME[promptKey]} className="prompt-pad" />}
          {/* Espaces insécables avant ; : ! ? : une ligne de la consigne ne commence jamais par l'un d'eux. */}
          {prompt.replace(/ ([;:!?])/g, '\u00a0$1')}
        </div>
      )}
    </div>
  );
}
