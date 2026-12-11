import { useEffect, useState } from 'react';
import { commands, ENTRY_MIN, hud, useHud } from '../game/store';
import { entryTexts } from '../game/loadingText';
import { Card } from './Card';
import { Distinctions, Sprite } from './Sprite';
import { formatTime, uiUrl } from './util';
import { levelInfo } from '../game/level';

/** Gardien de chaque monde : nom et portrait de l'écran de fin. */
/** `fem` : gardienne (« Nimbélis est apaisée »). */
const GUARDIANS: Record<number, { name: string; portrait: string; fem?: boolean }> = {
  1: { name: 'Sylvandre', portrait: 'sylv_portrait' },
  2: { name: 'Prismal', portrait: 'prism_portrait' },
  3: { name: 'Brindacier', portrait: 'brind_portrait' },
  4: { name: 'Nimbélis', portrait: 'nimb_portrait', fem: true },
  5: { name: 'Sélunacre', portrait: 'selu_portrait' },
  6: { name: 'Dunaroc', portrait: 'duna_portrait' },
};

/** Mini-gardiens des chapitres 2 à 4 (guide § 9.2), par niveau. */
const MINI_GUARDIANS: Record<string, { name: string; portrait: string; fem?: boolean }> = {
  'w01-20': { name: 'la Roncemère', portrait: 'mg01_portrait', fem: true },
  'w02-20': { name: 'le crabe-géode royal', portrait: 'mg04_portrait' },
  'w03-20': { name: 'le Grand Poupon-poulie', portrait: 'mg07_portrait' },
  'w04-20': { name: 'la grande méduse de nuage', portrait: 'mg10_portrait', fem: true },
  'w05-20': { name: 'la grenouille de nacre géante', portrait: 'mg13_portrait', fem: true },
  'w06-20': { name: 'le scarabée roule-dune', portrait: 'mg16_portrait' },
  'w07-20': { name: 'le bouquetin de glace', portrait: 'mg19_portrait' },
};
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Overlays() {
  const paused = useHud(s => s.paused);
  const results = useHud(s => s.results);
  const packLoading = useHud(s => s.packLoading);
  const assistOffer = useHud(s => s.assistOffer);

  if (packLoading) return <EntryCard />;

  // Fin de l'entraînement : rien n'est enregistré, pas de distinctions ; on part vers l'aventure ou on recommence.
  if (results?.training) {
    return (
      <div className="overlay">
        <div className="card-wrap">
        <img className="card-art left" src={uiUrl('panda_success')} alt="" />
        <Card title="Entraînement fini">
          <p className="sub">Tu connais tous les gestes du panda !</p>
          <ul className="results">
            <li><span>Lucioles</span><b>{results.fireflies} / {results.firefliesTotal}</b></li>
            <li><span>Fragments</span><b>{results.fragments} / 3</b></li>
          </ul>
          <p className="welcome-note">L’entraînement ne compte pas dans ta progression. Tu peux le refaire quand tu veux, depuis Réglages → Jeu.</p>
          <button className="primary" autoFocus onClick={() => commands.send('map')}>Partir à l’aventure</button>
          <div className="row">
            <button className="with-ico" onClick={() => commands.send('restart')}><Sprite sheet="ui_modes" frames={5} frame={0} className="ico" />Recommencer</button>
          </div>
        </Card>
        </div>
      </div>
    );
  }

  if (results) {
    const g = results.guardian;
    const guardian = MINI_GUARDIANS[results.levelId] ?? GUARDIANS[levelInfo(results.levelId)?.world ?? 1] ?? GUARDIANS[1];
    const got = [true, g ? results.hurts <= 1 : results.fragments === 3, results.hurts === 0];
    const labels = g
      ? [`Apaiser ${guardian.name}`, 'Un dégât au plus', 'Défi : sans dégât']
      : ['Terminer le niveau', 'Trouver les 3 fragments', 'Défi : sans dégât'];
    return (
      <div className="overlay">
        <div className="card-wrap">
        <img className="card-art left" src={uiUrl(g ? guardian.portrait : 'panda_success')} alt="" />
        <Card title={g ? `${capital(guardian.name)} est apaisé${guardian.fem ? 'e' : ''}` : 'Niveau terminé'}>
          <p className="sub">{results.levelName}</p>
          <Distinctions got={got} className="big" />
          <ul className="results">
            <li><span>Temps</span><b>{formatTime(results.time)}</b></li>
            {!g && <li><span>Lucioles</span><b>{results.fireflies} / {results.firefliesTotal}</b></li>}
            {!g && <li><span>Fragments</span><b>{results.fragments} / 3</b></li>}
            {g && <li><span>Dégâts reçus</span><b>{results.hurts}</b></li>}
          </ul>
          <ul className="distinctions">
            {labels.map((l, i) => <li key={l} className={got[i] ? 'ok' : ''}>{l}</li>)}
          </ul>
          {results.assistEnded && (
            <p className="set-text assist-ended">
              Le mode assisté est repassé en normal. Pour le garder ou le retrouver : Réglages → Jeu → Difficulté.
            </p>
          )}
          {results.next
            ? <button className="primary" autoFocus onClick={() => commands.send('next')}>Niveau suivant</button>
            : <button className="primary" autoFocus onClick={() => commands.send('map')}>Retour à la carte</button>}
          <div className="row">
            <button className="with-ico" onClick={() => commands.send('restart')}><Sprite sheet="ui_modes" frames={5} frame={0} className="ico" />Rejouer</button>
            {results.next && <button className="with-ico" onClick={() => commands.send('map')}><Sprite sheet="ui_prog" frames={2} frame={1} className="ico" />Carte</button>}
          </div>
        </Card>
        </div>
      </div>
    );
  }

  // Le joueur bloque : coup de pouce proposé, le jeu attend en pause.
  if (assistOffer) {
    return (
      <div className="overlay">
        <div className="card-wrap">
        <img className="card-art small" src={uiUrl('panda_retry')} alt="" />
        <Card title="Un coup de pouce ?">
          <p className="sub">Ce niveau te donne du fil à retordre.</p>
          <p className="set-text">
            Le mode assisté rend les sauts plus tolérants, le plané plus long, les gardiens plus lents, et retire la limite
            de lotus : tu repars toujours de la dernière balise. Il ne vaut que pour ce niveau : une fois fini, le jeu
            repasse en mode normal.
          </p>
          <button className="primary" autoFocus onClick={() => commands.send('assist-yes')}>Activer pour ce niveau</button>
          <button onClick={() => commands.send('assist-no')}>Non merci, je continue</button>
        </Card>
        </div>
      </div>
    );
  }

  if (paused) {
    return (
      <div className="overlay">
        <div className="card-wrap">
        <img className="card-art small" src={uiUrl('panda_retry')} alt="" />
        <Card
          title="Pause"
          corner={
            <button className="hud-icon card-corner" onClick={() => hud.set({ settings: true })} title="Réglages" aria-label="Réglages">
              <Sprite sheet="ui_set" frames={2} frame={0} />
            </button>
          }
        >
          <button className="primary" autoFocus onClick={() => commands.send('resume')}>Reprendre</button>
          <button onClick={() => { commands.send('resume'); commands.send('respawn'); }}>Revenir à la dernière balise</button>
          <div className="row">
            <button className="with-ico" onClick={() => commands.send('restart')}><Sprite sheet="ui_modes" frames={5} frame={0} className="ico" />Recommencer</button>
            <button className="with-ico" onClick={() => commands.send('map')}><Sprite sheet="ui_prog" frames={2} frame={1} className="ico" />Carte</button>
          </div>
          <table className="keys">
            <tbody>
              <tr><td>Flèches ou Q / D</td><td>Marcher, courir</td></tr>
              <tr><td>Espace</td><td>Sauter (maintenir pour sauter plus haut)</td></tr>
              <tr><td>Bas en courant</td><td>Glissade</td></tr>
              <tr><td>Bas en l’air</td><td>Roulade ; au sol, chaque appui sur Bas lance la boule : dorée, elle brise la terre fissurée</td></tr>
              <tr><td>Bas + Espace</td><td>Traverser une plateforme fine</td></tr>
              <tr><td>E</td><td>Lanterne</td></tr>
              <tr><td>F ou Haut</td><td>Ouvrir un coffre, actionner un levier</td></tr>
              <tr><td>T</td><td>Réglage de la physique</td></tr>
            </tbody>
          </table>
        </Card>
        </div>
      </div>
    );
  }
  return null;
}

/**
 * Écran de chargement d'un niveau, à sa première ouverture (et au premier passage dans un monde ou chez un gardien, le
 * temps que les images du lieu arrivent) : titre et étapes propres au monde, au crépuscule ou au gardien
 * (`game/loadingText.ts`), nom du niveau dessous. La barre suit ce qui est vraiment prêt, étape
 * par étape (chacune sa part égale), sans aller plus vite qu'elle ne remplirait en ENTRY_MIN ; le texte dit l'étape.
 */
function EntryCard() {
  const levelId = useHud(s => s.levelId);
  const tx = entryTexts(levelId);
  const real = useHud(s => s.packProgress);
  const steps = useHud(s => s.entrySteps);
  const entryAt = useHud(s => s.entryAt);
  const [now, setNow] = useState(() => performance.now());
  useEffect(() => {
    if (!entryAt) return;
    const t = window.setInterval(() => setNow(performance.now()), 50);
    return () => window.clearInterval(t);
  }, [entryAt]);
  const shown = entryAt ? Math.min(real, Math.max(0, (now - entryAt) / ENTRY_MIN)) : real;
  const pct = Math.round(shown * 100);
  const text = shown >= 1 || !steps.length ? tx.ready : steps[Math.min(steps.length - 1, Math.floor(shown * steps.length))];
  return (
    <div className="overlay">
      <Card title={tx.title}>
        <p className="entry-level">{tx.level}</p>
        <p className="sub">{text}</p>
        <div className="bar pack-bar" role="progressbar" aria-label="Chargement du lieu" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="pack-pct">{pct} %</p>
      </Card>
    </div>
  );
}
