// Inventaire des pouvoirs (Réglages → Aventure, en tête de l'onglet), sur le modèle du carnet des rencontres : les objets
// à pouvoir cachés dans les niveaux et sur le piédestal des pièces secrètes (`game/powers.ts`). Un objet trouvé a son interrupteur ; les autres restent des
// silhouettes, avec seulement leur monde et leur chapitre (rien n'est dévoilé d'avance).
import { POWER_BOXES } from '../game/bestiaryBoxes';
import { levelInfo } from '../game/level';
import { ROOM_SITES } from '../game/level/secretRoom';
import { POWERS, type PowerEntry } from '../game/powers';
import { powerFound, powerOn, setPowerOn } from '../game/save';
import { useHud } from '../game/store';
import { Toggle } from './Controls';
import { CutPic } from './Rules';

function PowerPic({ p, known }: { p: PowerEntry; known: boolean }) {
  return (
    <span className="bestiary-pic inventory-pic">
      <CutPic file={`shared/objects/${p.sheet}`} box={POWER_BOXES[p.id]} className={known ? '' : 'unknown'} />
    </span>
  );
}

function Entry({ p }: { p: PowerEntry }) {
  const room = !!ROOM_SITES[p.level];
  if (!powerFound(p.id)) {
    return (
      <li className="unknown">
        <PowerPic p={p} known={false} />
        <span><b>???</b> {room ? <>Un objet gardé dans la pièce secrète du monde {p.world}.</> : <>Un objet caché dans le monde {p.world}, au chapitre {p.chapter}.</>}</span>
      </li>
    );
  }
  return (
    <li>
      <Toggle
        icon={<PowerPic p={p} known />}
        label={p.name}
        hint={<>{p.effect[0].toUpperCase() + p.effect.slice(1)}. <em>Trouvé {room ? 'dans la pièce secrète sous' : 'dans'} « {levelInfo(p.level).name} ».</em></>}
        on={powerOn(p.id)}
        onChange={on => setPowerOn(p.id, on)}
      />
    </li>
  );
}

export function Inventory() {
  useHud(s => s.saveTick);
  const found = POWERS.filter(p => powerFound(p.id)).length;
  return (
    <div className="bestiary inventory">
      <h3>Objets à pouvoir <small>{found} / {POWERS.length}</small></h3>
      <ul className="rules">{POWERS.map(p => <Entry key={p.id} p={p} />)}</ul>
      <p className="set-text bestiary-more">
        Aucun n’est nécessaire pour finir un niveau. Un pouvoir éteint se rallume ici quand tu veux. Le mode assisté ne
        donne aucun objet : leurs effets s’ajoutent aux siens.
      </p>
    </div>
  );
}
