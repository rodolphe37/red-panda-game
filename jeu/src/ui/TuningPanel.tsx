import { useReducer, useState } from 'react';
import { resetSave } from '../game/save';
import { DEFAULT_TUNING, resetTuning, saveTuning, SLIDERS, TOGGLES, tuning } from '../game/tuning';

/** Panneau de réglage en direct : les valeurs sont lues par la simulation à chaque pas. */
export function TuningPanel({ onClose }: { onClose: () => void }) {
  const [, refresh] = useReducer((n: number) => n + 1, 0);
  const groups = [...new Set(SLIDERS.map(s => s.group))];
  // Effacer la progression demande un second appui.
  const [confirmErase, setConfirmErase] = useState(false);

  // Conséquences du réglage (guide § 5) : hauteur, durée et portée du saut complet.
  const height = (tuning.jumpSpeed ** 2) / (2 * tuning.gravity);
  const airTime = (2 * tuning.jumpSpeed) / tuning.gravity;
  const reach = airTime * tuning.maxSpeed;

  return (
    <aside className="tuning">
      <header>
        <h2>Réglages de la physique</h2>
        <button onClick={onClose} aria-label="Fermer">×</button>
      </header>
      <p className="summary">
        Saut complet : <b>{height.toFixed(0)} u</b> de haut ({(height / 48).toFixed(1)} tuiles), <b>{airTime.toFixed(2)} s</b>,
        portée <b>{reach.toFixed(0)} u</b> ({(reach / 48).toFixed(1)} tuiles).
      </p>
      <div className="toggles">
        {TOGGLES.map(t => (
          <label key={t.key}>
            <input type="checkbox" checked={tuning[t.key]} onChange={e => { tuning[t.key] = e.target.checked; saveTuning(); refresh(); }} />
            {t.label}
          </label>
        ))}
      </div>
      {groups.map(g => (
        <section key={g}>
          <h3>{g}</h3>
          {SLIDERS.filter(s => s.group === g).map(s => {
            const changed = tuning[s.key] !== DEFAULT_TUNING[s.key];
            return (
              <label key={s.key} className={changed ? 'row changed' : 'row'}>
                <span>{s.label}</span>
                <input
                  type="range" min={s.min} max={s.max} step={s.step} value={tuning[s.key]}
                  onChange={e => { tuning[s.key] = Number(e.target.value); saveTuning(); refresh(); }}
                />
                <output title={`Valeur du guide : ${DEFAULT_TUNING[s.key]}`}>{tuning[s.key]}</output>
              </label>
            );
          })}
        </section>
      ))}
      <footer>
        <button onClick={() => { resetTuning(); refresh(); }}>Revenir aux valeurs du guide</button>
        <button onClick={() => navigator.clipboard?.writeText(JSON.stringify(tuning, null, 2))}>Copier les valeurs</button>
        <button onClick={() => { if (confirmErase) resetSave(); setConfirmErase(!confirmErase); }}>
          {confirmErase ? 'Confirmer : effacer la progression' : 'Effacer la progression de la carte'}
        </button>
      </footer>
    </aside>
  );
}
