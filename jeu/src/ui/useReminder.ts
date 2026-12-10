import { useEffect, useState } from 'react';
import { serverAvailable } from '../game/api';
import {
  DEFAULT_TIME, changeReminderTime, disableReminder, enableReminder, getReminderStatus, getReminderTime, reminderInfo, sendTestReminder,
  type ReminderStatus,
} from '../game/reminder';
import { getSave } from '../game/save';

/**
 * Le rappel du jour vu par l'interface, partagé par la rubrique des réglages (settings/ReminderSection.tsx) et l'étape
 * « Rappel du jour » de l'accueil (WelcomeScreen.tsx) : état des notifications, serveur joignable, heure choisie, et les
 * actions, chacune suivie d'un message (`toast`) et d'une relecture de l'état.
 */
export function useReminder(toast: (text: string) => void) {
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
  const info = () => reminderInfo(getSave());

  return {
    status, server, time, busy, on,
    /** Active ou coupe le rappel (à appeler depuis un toucher : l'activation demande l'autorisation des notifications). */
    setOn: (next: boolean) => run(() => (next ? enableReminder(time, info()) : disableReminder()), next ? 'Rappel activé.' : 'Rappel désactivé.'),
    /** Nouvelle heure, envoyée au serveur si le rappel est déjà activé. */
    changeTime: (value: string) => {
      if (!/^\d{2}:\d{2}$/.test(value)) return;
      setTime(value);
      if (on) void run(() => changeReminderTime(value, info()), `Rappel à ${value}.`);
    },
    sendTest: () => run(sendTestReminder, 'Notification envoyée.'),
  };
}
