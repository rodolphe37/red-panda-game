import { useCallback, useEffect, useState } from 'react';
import { markIntroSeen } from '../game/save';
import { hud } from '../game/store';
import { uiUrl } from './util';

/** L'histoire en quatre images (illustrations A19). */
const SLIDES = [
  'Autrefois, de grandes lanternes veillaient sur la forêt des lucioles.',
  'Une nuit, elles se sont éteintes une à une. Les lucioles ont fui, et la forêt s’est assombrie.',
  'Au creux d’une racine, un petit panda roux a trouvé une lanterne encore allumée.',
  'Sa lumière à la sacoche, il part rallumer les lanternes perdues.',
];

export function IntroScreen() {
  const [i, setI] = useState(0);
  const finish = useCallback(() => { markIntroSeen(); hud.set({ screen: 'map' }); }, []);
  const next = useCallback(() => { if (i >= SLIDES.length - 1) finish(); else setI(i + 1); }, [i, finish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') finish();
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') next();
      else if (e.code === 'ArrowLeft' || e.code === 'KeyA') setI(n => Math.max(0, n - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, finish]);

  // Les images suivantes se chargent pendant la lecture de la première.
  useEffect(() => { SLIDES.forEach((_, k) => { new Image().src = uiUrl(`intro_${k + 1}`); }); }, []);

  const last = i === SLIDES.length - 1;
  return (
    <div className="intro">
      {SLIDES.map((_, k) => (
        <div key={k} className={`intro-img${k === i ? ' on' : ''}`} style={{ backgroundImage: `url(${uiUrl(`intro_${k + 1}`)})` }} />
      ))}
      {!last && <button className="intro-skip" data-sfx="back" onClick={finish}>Passer</button>}
      <div className="intro-box">
        <p key={i} aria-live="polite">{SLIDES[i]}</p>
        <div className="intro-nav">
          <span className="intro-dots" aria-label={`Image ${i + 1} sur ${SLIDES.length}`}>
            {SLIDES.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}
          </span>
          <button key={i} className="primary" autoFocus onClick={next}>{last ? 'En route !' : 'Suivant'}</button>
        </div>
      </div>
    </div>
  );
}
