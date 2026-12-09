import { useEffect, useState, type ReactNode } from 'react';
import { keepThisDevice, peekRemote, takeRemote } from '../game/cloud';
import { getSave, replaceSave, type SaveData } from '../game/save';
import { ahead, computeStats } from '../game/stats';
import { Dialog } from './Controls';
import { uiUrl } from './util';

type Remote = { state: 'loading' } | { state: 'ready'; save: SaveData; at: number | null } | { state: 'error' };

const when = (at: number) => new Date(at).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

/**
 * « Quelle progression garder ? » (repris de Gemmora Blast) : celle de cet appareil et la sauvegarde en ligne ne sont plus les
 * mêmes. Les deux côte à côte, « La plus avancée » sur celle qui va le plus loin, chacune avec son bouton. Tant qu'on n'a pas
 * choisi, les parties restent sur cet appareil mais ne partent plus en ligne. `onClose(true)` : choix fait.
 */
export function ConflictDialog({ onClose }: { onClose: (chosen: boolean) => void }) {
  const save = getSave();
  const [remote, setRemote] = useState<Remote>({ state: 'loading' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    peekRemote(save)
      .then(found => alive && setRemote({ state: 'ready', ...found }))
      .catch(() => alive && setRemote({ state: 'error' }));
    return () => { alive = false; };
    // La version en ligne est lue une fois, à l'ouverture.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      onClose(true);
    } catch {
      setError('Envoi impossible pour l’instant.');
      setBusy(false);
    }
  };

  const later = () => { if (!busy) onClose(false); };
  const online = remote.state === 'ready' ? remote.save : null;
  const lead = online ? ahead(save, online) : 0;

  return (
    <Dialog title="Deux progressions" onClose={later} art={uiUrl('panda_retry')}>
      <p>Ta progression sur cet appareil et ta sauvegarde en ligne ne sont plus les mêmes. Choisis celle que tu gardes : l’autre sera remplacée.</p>
      <div className="conflict-sides">
        <Side title="Sur cet appareil" save={save} best={lead > 0} effect="La sauvegarde en ligne sera remplacée.">
          <button type="button" className="small" disabled={busy} onClick={() => void choose(() => keepThisDevice(save))}>Garder celle-ci</button>
        </Side>
        <Side
          title="Sauvegarde en ligne" save={online} best={lead < 0}
          when={remote.state === 'ready' && remote.at ? when(remote.at) : undefined}
          missing={remote.state === 'error'} effect="La progression de cet appareil sera remplacée."
        >
          <button type="button" className="small" disabled={busy || remote.state !== 'ready'}
            onClick={() => void choose(async () => replaceSave(await takeRemote(save)))}>Garder celle-ci</button>
        </Side>
      </div>
      {error && <p className="conflict-error">{error}</p>}
      <p className="conflict-note">En attendant ton choix, tes parties restent sur cet appareil mais ne sont plus sauvegardées en ligne.</p>
      <button type="button" className="link" disabled={busy} onClick={later}>Choisir plus tard</button>
    </Dialog>
  );
}

function Side({ title, save, best, when, missing, effect, children }: {
  title: string; save: SaveData | null; best?: boolean; when?: string; missing?: boolean; effect: string; children: ReactNode;
}) {
  const s = save ? computeStats(save) : null;
  return (
    <div className={best ? 'conflict-side best' : 'conflict-side'}>
      {best && <span className="conflict-best">La plus avancée</span>}
      <h3>{title}</h3>
      {s ? (
        <>
          <p className="conflict-counts"><b>{s.levelsDone}</b> niveaux · <b>{s.fragments}</b> fragments · <b>{s.guardians}</b> gardiens</p>
          {when && <p className="conflict-when">Envoyée le {when}</p>}
        </>
      ) : <p className="conflict-when">{missing ? 'Impossible de la lire pour l’instant. Vérifie ta connexion.' : '…'}</p>}
      {children}
      <p className="conflict-effect">{effect}</p>
    </div>
  );
}
