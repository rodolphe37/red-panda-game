import { useState } from 'react';
import { restoreWithCode } from '../../game/cloud';
import { getSave, replaceSave } from '../../game/save';
import { Notice } from '../Controls';

/**
 * Saisie du code de récupération (celui de la carte du code), partagée par Réglages → Sauvegarde et l'accueil des nouveaux
 * joueurs. Le code trouvé, la progression qu'il garde remplace celle de cet appareil, et la sauvegarde en ligne y reprend
 * avec ce code ; `onRestored` est appelé ensuite. Une erreur (code mal tapé, aucune sauvegarde, réseau) reste affichée sous
 * le champ, pour corriger sans tout retaper.
 */
export function RestoreForm({ onRestored, onCancel, cancelLabel = 'Annuler' }: {
  onRestored: () => void;
  onCancel?: () => void;
  cancelLabel?: string;
}) {
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      replaceSave(await restoreWithCode(input, getSave()));
      setInput('');
      onRestored();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Une erreur est survenue.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="restore-form" onSubmit={e => { e.preventDefault(); if (!busy && input.trim()) void submit(); }}>
      <input
        className="text-input" value={input} onChange={e => { setInput(e.target.value); setError(null); }} placeholder="XXXX-XXXX-XXXX-XXXX"
        aria-label="Code de récupération" autoComplete="off" autoCapitalize="characters" spellCheck={false} autoFocus
      />
      {error && <Notice kind="warn">{error}</Notice>}
      <div className="row">
        {onCancel && <button type="button" disabled={busy} onClick={onCancel}>{cancelLabel}</button>}
        <button type="submit" className="primary" disabled={busy || input.trim() === ''}>{busy ? 'Recherche…' : 'Valider'}</button>
      </div>
    </form>
  );
}
