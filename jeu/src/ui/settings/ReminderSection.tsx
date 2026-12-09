import { useEffect, useState } from 'react';
import { serverAvailable } from '../../game/api';
import {
  DEFAULT_TIME, changeReminderTime, disableReminder, enableReminder, getReminderStatus, getReminderTime, reminderInfo, sendTestReminder,
  type ReminderStatus,
} from '../../game/reminder';
import { getSave } from '../../game/save';
import { Notice, Section, Toggle } from '../Controls';

const BLOCKED: Partial<Record<ReminderStatus, string>> = {
  unsupported: 'Ce navigateur ne sait pas afficher de notifications.',
  'needs-install': 'Sur iPhone, installe d’abord le jeu : bouton Partager, puis « Sur l’écran d’accueil ». Le rappel se règle ensuite ici.',
  'no-worker': 'Le rappel fonctionne dans la version installée du jeu (pas dans cette version de développement).',
  denied: 'Les notifications sont bloquées pour ce site. Autorise-les dans les réglages du navigateur, puis reviens ici.',
};

/** Rubrique « Rappel du jour » (reprise de Gemmora Blast) : notifications push, heure, notification d'essai. */
export function ReminderSection({ toast }: { toast: (text: string) => void }) {
  const [status, setStatus] = useState<ReminderStatus | 'loading'>('loading');
  const [server, setServer] = useState(true);
  const [time, setTime] = useState(() => getReminderTime() ?? DEFAULT_TIME);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    void Promise.all([getReminderStatus(), serverAvailable()]).then(([s, ok]) => {
      if (!alive) return;
      setStatus(s);
      setServer(ok);
    });
    return () => { alive = false; };
  }, []);

  const run = async (action: () => Promise<void>, done: string) => {
    setBusy(true);
    try {
      await action();
      toast(done);
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Une erreur est survenue.');
    } finally {
      setStatus(await getReminderStatus());
      setBusy(false);
    }
  };

  const on = status === 'on';
  const blocked = status !== 'loading' ? BLOCKED[status] : undefined;
  const info = () => reminderInfo(getSave());

  return (
    <Section title="Rappel du jour">
      <p className="set-text">
        Une seule notification par jour, à l’heure que tu choisis, et seulement si tu n’as pas encore joué ce jour-là. Pas de pression.
      </p>
      {blocked ? (
        <Notice>{blocked}</Notice>
      ) : !server ? (
        <Notice>Le serveur de rappels n’est pas joignable pour l’instant. Le jeu fonctionne normalement sans lui.</Notice>
      ) : (
        <>
          <Toggle
            label="Me rappeler chaque jour"
            hint={on ? `Rappel à ${time}.` : 'Une autorisation te sera demandée.'}
            on={on}
            disabled={busy || status === 'loading'}
            onChange={next => void run(() => (next ? enableReminder(time, info()) : disableReminder()), next ? 'Rappel activé.' : 'Rappel désactivé.')}
          />
          <label className="field">
            <span>Heure du rappel</span>
            <input
              type="time" value={time} disabled={busy}
              onChange={e => {
                const value = e.target.value;
                if (!/^\d{2}:\d{2}$/.test(value)) return;
                setTime(value);
                if (on) void run(() => changeReminderTime(value, info()), `Rappel à ${value}.`);
              }}
            />
          </label>
          {on && (
            <div className="row">
              <button type="button" className="small" disabled={busy} onClick={() => void run(sendTestReminder, 'Notification envoyée.')}>Envoyer un test</button>
            </div>
          )}
        </>
      )}
    </Section>
  );
}
