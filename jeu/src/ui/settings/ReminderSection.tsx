import type { ReminderStatus } from '../../game/reminder';
import { Notice, Section, Toggle } from '../Controls';
import { useReminder } from '../useReminder';

const BLOCKED: Partial<Record<ReminderStatus, string>> = {
  unsupported: 'Ce navigateur ne sait pas afficher de notifications.',
  'needs-install': 'Sur iPhone, installe d’abord le jeu : bouton Partager, puis « Sur l’écran d’accueil ». Le rappel se règle ensuite ici.',
  'no-worker': 'Le rappel fonctionne dans la version installée du jeu (pas dans cette version de développement).',
  denied: 'Les notifications sont bloquées pour ce site. Autorise-les dans les réglages du navigateur, puis reviens ici.',
};

/** Ce que fait le rappel, dit pareil dans les réglages et dans l'accueil. */
export const REMINDER_ABOUT =
  'Une seule notification par jour, à l’heure que tu choisis, et seulement si tu n’as pas encore joué ce jour-là. Pas de pression.';

/** Champ « Heure du rappel ». */
export function ReminderTime({ time, disabled, onChange }: { time: string; disabled: boolean; onChange: (value: string) => void }) {
  return (
    <label className="field">
      <span>Heure du rappel</span>
      <input type="time" value={time} disabled={disabled} onChange={e => onChange(e.target.value)} />
    </label>
  );
}

/** Rubrique « Rappel du jour » (reprise de Gemmora Blast) : notifications push, heure, notification d'essai. */
export function ReminderSection({ toast }: { toast: (text: string) => void }) {
  const r = useReminder(toast);
  const blocked = r.status !== 'loading' ? BLOCKED[r.status] : undefined;

  return (
    <Section title="Rappel du jour">
      <p className="set-text">{REMINDER_ABOUT}</p>
      {blocked ? (
        <Notice>{blocked}</Notice>
      ) : !r.server ? (
        <Notice>Le serveur de rappels n’est pas joignable pour l’instant. Le jeu fonctionne normalement sans lui.</Notice>
      ) : (
        <>
          <Toggle
            label="Me rappeler chaque jour"
            hint={r.on ? `Rappel à ${r.time}.` : 'Une autorisation te sera demandée.'}
            on={r.on}
            disabled={r.busy || r.status === 'loading'}
            onChange={next => void r.setOn(next)}
          />
          <ReminderTime time={r.time} disabled={r.busy} onChange={r.changeTime} />
          {r.on && (
            <div className="row">
              <button type="button" className="small" disabled={r.busy} onClick={() => void r.sendTest()}>Envoyer un test</button>
            </div>
          )}
        </>
      )}
    </Section>
  );
}
