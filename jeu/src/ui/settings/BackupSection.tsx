import { useEffect, useRef, useState } from 'react';
import { serverAvailable } from '../../game/api';
import { disableCloud, enableCloud, exportFile, getCloud, importFile, syncCloud, type CloudConfig } from '../../game/cloud';
import { getSave, replaceSave } from '../../game/save';
import { ConflictDialog } from '../ConflictDialog';
import { Dialog, Notice, Section } from '../Controls';
import { RecoveryCard } from '../RecoveryCard';
import { RestoreForm } from './RestoreForm';

type Pending =
  | { kind: 'import'; file: File }
  | { kind: 'code'; code: string; at: number }
  | { kind: 'restore' }
  | { kind: 'disable' }
  | { kind: 'conflict' }
  | null;

const when = (at: number | null) =>
  at ? new Date(at).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : 'jamais';

/** Rubrique « Sauvegarde » (reprise de Gemmora Blast) : fichier à exporter ou importer, et copie en ligne synchronisée. */
export function BackupSection({ toast }: { toast: (text: string) => void }) {
  const [cloud, setCloud] = useState<CloudConfig | null>(getCloud);
  const [server, setServer] = useState(true);
  const [busy, setBusy] = useState(false);
  const [dialog, setDialog] = useState<Pending>(null);
  const [showCode, setShowCode] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let alive = true;
    void serverAvailable().then(ok => alive && setServer(ok));
    return () => { alive = false; };
  }, []);

  /**
   * Ferme la fenêtre du code, par « J'ai noté mon code » comme par la croix, le fond ou Échap (comme Gemmora Blast) : la
   * sauvegarde reste activée, rien n'oblige à noter le code tout de suite ; il reste consultable ici (« Voir mon code »).
   */
  const closeCode = () => {
    setDialog(null);
    toast('Sauvegarde en ligne activée.');
  };

  const run = async (action: () => Promise<string | void>) => {
    setBusy(true);
    try {
      const done = await action();
      if (done) toast(done);
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Une erreur est survenue.');
    } finally {
      setCloud(getCloud());
      setBusy(false);
    }
  };

  return (
    <>
      <Section title="Sauvegarde automatique">
        {!server && !cloud ? (
          <Notice>Le serveur de sauvegarde n’est pas joignable pour l’instant. L’export en fichier, plus bas, fonctionne sans lui.</Notice>
        ) : cloud ? (
          <>
            <p className="set-text">
              Activée, chiffrée de bout en bout : chaque progrès part tout seul en ligne. Dernier envoi : <b>{when(cloud.lastUploadAt)}</b>.
              Tes autres appareils la reçoivent quand tu y saisis ton code.
            </p>
            {cloud.conflict && (
              <>
                <Notice kind="warn">Ta progression sur cet appareil et ta sauvegarde en ligne ne sont plus les mêmes. Tant que tu n’as pas choisi celle à garder, rien n’est sauvegardé en ligne.</Notice>
                <div className="row"><button type="button" className="primary small" disabled={busy} onClick={() => setDialog({ kind: 'conflict' })}>Choisir la progression à garder</button></div>
              </>
            )}
            {showCode && <RecoveryCard code={cloud.code} since={cloud.enabledAt} toast={toast} />}
            <div className="row">
              <button type="button" className="small" onClick={() => setShowCode(v => !v)}>{showCode ? 'Cacher mon code' : 'Voir mon code'}</button>
              <button
                type="button" className="small" disabled={busy}
                onClick={() => void run(async () => {
                  const result = await syncCloud(getSave());
                  if (result.status === 'received') {
                    replaceSave(result.save);
                    return 'Progression mise à jour depuis ton autre appareil.';
                  }
                  if (result.status === 'conflict') {
                    setDialog({ kind: 'conflict' });
                    return;
                  }
                  if (result.status === 'error') return 'Envoi impossible pour l’instant.';
                  return result.status === 'sent' ? 'Sauvegarde envoyée.' : 'Tout est déjà à jour.';
                })}
              >Synchroniser</button>
              {/* Le code d'un autre appareil : sa progression remplace celle d'ici, et ce code devient celui d'ici. */}
              <button type="button" className="small" disabled={busy} onClick={() => setDialog({ kind: 'restore' })}>J’entre un autre code</button>
            </div>
            <button type="button" className="link" disabled={busy} onClick={() => setDialog({ kind: 'disable' })}>Désactiver la sauvegarde en ligne</button>
          </>
        ) : (
          <>
            <p className="set-text">
              Une copie chiffrée de ta progression, envoyée toute seule à chaque progrès et retrouvée sur n’importe quel appareil avec
              un code de récupération. Le serveur ne voit ni ton code ni ta progression. Tu as déjà un code ? Entre-le pour reprendre ta
              progression ici.
            </p>
            <div className="row">
              <button
                type="button" className="primary small" disabled={busy}
                onClick={() => void run(async () => {
                  const config = await enableCloud(getSave());
                  setDialog({ kind: 'code', code: config.code, at: Date.now() });
                })}
              >Activer</button>
              <button type="button" className="small" disabled={busy} onClick={() => setDialog({ kind: 'restore' })}>J’entre mon code</button>
            </div>
          </>
        )}
      </Section>

      <Section title="Fichier de sauvegarde">
        <p className="set-text">Une copie de ta progression à garder où tu veux, sans passer par le serveur.</p>
        <div className="row">
          <button type="button" className="small" disabled={busy}
            onClick={() => void run(async () => ((await exportFile(getSave())) ? 'Sauvegarde créée.' : undefined))}>Exporter un fichier</button>
          <button type="button" className="small" disabled={busy} onClick={() => fileRef.current?.click()}>Importer un fichier</button>
          <input
            ref={fileRef} type="file" accept=".json,.txt,application/json,text/plain" hidden
            onChange={e => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) setDialog({ kind: 'import', file });
            }}
          />
        </div>
      </Section>

      {dialog?.kind === 'conflict' && (
        <ConflictDialog onClose={chosen => {
          setDialog(null);
          setCloud(getCloud());
          if (chosen) toast('Choix enregistré : la sauvegarde en ligne reprend.');
        }} />
      )}

      {dialog?.kind === 'import' && (
        <Dialog title="Remplacer ?" onClose={() => setDialog(null)}>
          <p>La progression de cet appareil sera remplacée par celle du fichier « {dialog.file.name} ».</p>
          <div className="row">
            <button type="button" onClick={() => setDialog(null)}>Non, je garde tout</button>
            <button type="button" className="primary danger" onClick={() => {
              const { file } = dialog;
              setDialog(null);
              void run(async () => {
                replaceSave(await importFile(file, getSave()));
                return 'Progression restaurée.';
              });
            }}>Oui, remplacer</button>
          </div>
        </Dialog>
      )}

      {dialog?.kind === 'code' && (
        <Dialog title="Ton code" onClose={closeCode}>
          <p>Sans lui, personne ne peut retrouver ta progression. Copie-le, enregistre la carte du code ou imprime-la, et garde-la hors du téléphone.</p>
          <RecoveryCard code={dialog.code} since={dialog.at} compact toast={toast} />
          <button type="button" className="primary" onClick={closeCode}>J’ai noté mon code</button>
        </Dialog>
      )}

      {dialog?.kind === 'restore' && (
        <Dialog title="Ton code de récupération" onClose={() => setDialog(null)}>
          <p>
            {cloud
              ? 'Le code de ta carte du code, celui d’un autre appareil par exemple. Sa progression remplacera celle de cet appareil, et ce code deviendra le sien.'
              : 'Le code de ta carte du code. La progression qu’il garde remplacera celle de cet appareil, et la sauvegarde automatique reprendra avec lui.'}
          </p>
          <RestoreForm onCancel={() => setDialog(null)} onRestored={() => {
            setDialog(null);
            setCloud(getCloud());
            setShowCode(false);
            toast('Progression restaurée.');
          }} />
        </Dialog>
      )}

      {dialog?.kind === 'disable' && (
        <Dialog title="Désactiver ?" onClose={() => setDialog(null)}>
          <p>Ta progression reste sur cet appareil. Tu peux aussi effacer la copie du serveur : tu ne pourras plus la retrouver avec ton code.</p>
          <button type="button" className="danger" onClick={() => {
            setDialog(null);
            void run(async () => { await disableCloud(true); return 'Copie effacée du serveur.'; });
          }}>Désactiver et effacer la copie</button>
          <button type="button" onClick={() => {
            setDialog(null);
            void run(async () => { await disableCloud(false); return 'Sauvegarde en ligne désactivée.'; });
          }}>Désactiver, garder la copie</button>
          <button type="button" className="link" onClick={() => setDialog(null)}>Annuler</button>
        </Dialog>
      )}
    </>
  );
}
