// Carnet des rencontres (Réglages → Aventure ; bouton feuille de la carte) : par monde, les ennemis déjà croisés et les
// gardiens apaisés, avec leur image et la façon de les passer ; les autres restent des silhouettes (rien n'est dévoilé
// d'avance). Liste et règles d'entrée : `game/bestiary.ts`.
import { BESTIARY, inBestiary, type BestiaryEntry } from '../game/bestiary';
import { WORLDS } from '../game/level';
import { useHud } from '../game/store';
import { Pic } from './Rules';

function Entry({ b }: { b: BestiaryEntry }) {
  const known = inBestiary(b);
  const pic = <Pic file={b.pic.file} frames={b.pic.frames} frame={b.pic.frame} className={known ? '' : 'unknown'}
    style={{ aspectRatio: `${b.pic.w} / ${b.pic.h}` }} />;
  return (
    <li className={known ? '' : 'unknown'}>
      <span className="bestiary-pic">{pic}</span>
      {known
        ? <span><b>{b.name}{b.guardian ? (b.chapter === 1 ? ' · gardien' : ' · mini-gardien') : b.warden ? ' · gardien de passage' : ''}.</b> {b.tip[0].toUpperCase() + b.tip.slice(1)}.</span>
        : <span><b>???</b> {b.guardian ? `${b.chapter === 1 ? 'Le gardien' : 'Le mini-gardien'} du chapitre ${b.chapter} : à apaiser pour le découvrir.` : `À croiser au chapitre ${b.chapter}.`}</span>}
    </li>
  );
}

export function Bestiary() {
  useHud(s => s.saveTick);
  const worlds = WORLDS.filter(w => BESTIARY.some(b => b.world === w.n));
  return (
    <div className="bestiary">
      {worlds.map(w => {
        const list = BESTIARY.filter(b => b.world === w.n);
        const known = list.filter(inBestiary).length;
        return (
          <div key={w.n}>
            <h3>Monde {w.n} · {w.name} <small>{known} / {list.length}</small></h3>
            <ul className="rules">{list.map(b => <Entry key={b.id} b={b} />)}</ul>
          </div>
        );
      })}
      <p className="set-text bestiary-more">Les créatures des mondes suivants s’ajouteront ici au fil de l’aventure.</p>
    </div>
  );
}
