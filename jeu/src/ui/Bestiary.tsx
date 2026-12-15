// Carnet des rencontres (Réglages → Aventure ; bouton feuille de la carte) : par monde, les ennemis déjà croisés et les
// gardiens apaisés, avec leur image et la façon de les passer ; les autres restent des silhouettes (rien n'est dévoilé
// d'avance). Liste et règles d'entrée : `game/bestiary.ts`. Puis, sous les créatures du monde, sa pièce secrète
// (`level/secretRoom.ts`) : sa plaque et le niveau qui la cache une fois trouvée (son objet pris), une silhouette avant.
import { BESTIARY, inBestiary, type BestiaryEntry } from '../game/bestiary';
import { BONUS_WORLD, levelInfo, WORLDS } from '../game/level';
import { ROOM_SITES } from '../game/level/secretRoom';
import { powerFound } from '../game/save';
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

function Room({ world }: { world: number }) {
  const site = Object.entries(ROOM_SITES).find(([, r]) => r.world === world);
  if (!site) return null;
  const [id, r] = site, known = powerFound(r.power);
  return (
    <li className={known ? '' : 'unknown'}>
      <span className="bestiary-pic"><Pic file="shared/room/plaque" frames={10} frame={world - 1} className={known ? '' : 'unknown'} style={{ aspectRatio: '1 / 1' }} /></span>
      {known
        ? <span><b>Pièce secrète.</b> Le refuge des gardiens des lanternes, sous « {levelInfo(id).name} ».</span>
        : <span><b>???</b> Une pièce secrète se cache sous l’un des niveaux de ce monde : cherche la plaque gravée d’une lanterne.</span>}
    </li>
  );
}

export function Bestiary() {
  useHud(s => s.saveTick);
  // Les dix mondes, puis la carte bonus (onzième carte).
  const worlds = [...WORLDS, { n: BONUS_WORLD, name: 'Les mondes bonus' }].filter(w => BESTIARY.some(b => b.world === w.n));
  return (
    <div className="bestiary">
      {worlds.map(w => {
        const list = BESTIARY.filter(b => b.world === w.n);
        const known = list.filter(inBestiary).length;
        return (
          <div key={w.n}>
            <h3>{w.n === BONUS_WORLD ? 'Carte bonus' : `Monde ${w.n}`} · {w.name} <small>{known} / {list.length}</small></h3>
            <ul className="rules">{list.map(b => <Entry key={b.id} b={b} />)}<Room world={w.n} /></ul>
          </div>
        );
      })}
      <p className="set-text bestiary-more">Les créatures des mondes suivants s’ajouteront ici au fil de l’aventure.</p>
    </div>
  );
}
