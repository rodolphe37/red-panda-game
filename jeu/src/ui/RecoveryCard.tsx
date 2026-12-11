import { useRef, useState } from 'react';
import { formatCode } from '../game/cloud';
import { saveRecoveryCard, type CardFormat, type CardText } from '../game/recoveryFile';

/**
 * Imprime la carte seule, sur une page : elle est copiée dans une zone à part (`#print-root`) et tout le reste de la page est
 * retiré le temps de l'impression (`body.printing-card`, voir index.css). Même principe que Gemmora Blast et Lumélia Tile.
 */
async function printCard(card: HTMLElement | null) {
  if (!card) return;
  document.getElementById('print-root')?.remove();
  const root = document.createElement('div');
  root.id = 'print-root';
  const copy = card.cloneNode(true) as HTMLElement;
  root.appendChild(copy);
  document.body.appendChild(root);
  document.body.classList.add('printing-card');
  const done = () => {
    document.body.classList.remove('printing-card');
    root.remove();
    window.removeEventListener('afterprint', done);
  };
  window.addEventListener('afterprint', done);
  // Le logo doit être dessiné avant d'ouvrir l'impression (au plus 2 secondes, pour ne jamais la bloquer).
  const images = [...copy.querySelectorAll('img')].map(img => img.decode().catch(() => undefined));
  await Promise.race([Promise.all(images), new Promise(resolve => setTimeout(resolve, 2000))]);
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  window.print();
}

const longDate = (at: number) => new Date(at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Carte de récupération, sur le modèle de Gemmora Blast et de Lumélia Tile : le code et la façon de s'en servir, avec « Copier
 * le code » et « Imprimer la carte » côte à côte, puis « Enregistrer la carte du code » sur sa ligne (la carte entière, au choix
 * en image, dans les photos, ou en PDF au code sélectionnable : game/recoveryFile.ts).
 * `compact` : dans une fenêtre, seuls le titre et le code s'affichent ; le papier, l'image et le PDF gardent le mode d'emploi.
 */
export function RecoveryCard({ code, since, compact, toast }: { code: string; since?: number; compact?: boolean; toast: (text: string) => void }) {
  const card = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  /** Carte sans date d'activation : date de création, prise une seule fois. */
  const [createdAt] = useState(() => Date.now());
  const [choosing, setChoosing] = useState(false);
  const formatted = formatCode(code);
  // Mêmes textes à l'écran, sur le papier, dans l'image et dans le PDF.
  const text: CardText = {
    title: 'Nima & the Lost Lanterns · code de récupération',
    steps: [
      `Ouvre le jeu (${location.host}) sur le nouvel appareil.`,
      'Touche « J’ai un code » à l’accueil, ou va dans Réglages, onglet « Sauvegarde », « J’entre mon code ».',
      'Tape ce code : ta progression revient.',
    ],
    warn: 'Garde ce papier en lieu sûr. Sans ce code, personne ne peut retrouver ta sauvegarde, pas même nous.',
    date: since ? `Sauvegarde activée le ${longDate(since)}` : `Carte créée le ${longDate(createdAt)}`,
  };

  async function saveAs(format: CardFormat) {
    setSaving(true);
    try {
      if (await saveRecoveryCard(code, text, format)) {
        setChoosing(false);
        toast('Carte du code enregistrée.');
      }
    } catch {
      toast('Enregistrement impossible ici : copie le code ou imprime la carte.');
    } finally {
      setSaving(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(formatted);
      toast('Code copié.');
    } catch {
      // Presse-papiers refusé : le code est sélectionné, pour le copier à la main.
      const el = card.current?.querySelector('.rcard-code');
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const selection = getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      toast('Copie impossible ici : le code est sélectionné, copie-le à la main.');
    }
  }

  return (
    <div className="rcard-wrap">
      <div className={compact ? 'rcard compact' : 'rcard'} ref={card}>
        <span className="rcard-title"><img src="/pwa-192.png" alt="" width="28" height="28" />{text.title}</span>
        <span className="rcard-code" aria-label={`Code : ${code.split('').join(' ')}`}>
          {/* Deux moitiés : si la place manque, le code passe sur deux lignes sans couper un groupe. */}
          <span>{formatted.slice(0, 10)}</span>
          <span>{formatted.slice(10)}</span>
        </span>
        <ol>{text.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <span className="rcard-warn">{text.warn}</span>
        <span className="rcard-date">{text.date}</span>
      </div>
      {choosing ? (
        <div className="rcard-actions rcard-choice" role="group" aria-label="Enregistrer la carte du code">
          <button type="button" className="small" disabled={saving} onClick={() => void saveAs('image')}>
            En image
            <small>dans tes photos</small>
          </button>
          <button type="button" className="small" disabled={saving} onClick={() => void saveAs('pdf')}>
            En PDF
            <small>code sélectionnable</small>
          </button>
          <button type="button" className="small quiet" disabled={saving} onClick={() => setChoosing(false)}>Annuler</button>
        </div>
      ) : (
        <div className="rcard-actions">
          <button type="button" className="small" onClick={() => void copy()}>{compact ? 'Copier' : 'Copier le code'}</button>
          <button type="button" className="small rcard-save" onClick={() => setChoosing(true)}>
            {compact ? 'Enregistrer la carte' : 'Enregistrer la carte du code'}
          </button>
          {typeof window.print === 'function' && (
            <button type="button" className="small" onClick={() => void printCard(card.current)}>{compact ? 'Imprimer' : 'Imprimer la carte'}</button>
          )}
        </div>
      )}
    </div>
  );
}
