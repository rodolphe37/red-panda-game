import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { fetchLatestVersion, forceUpdate, isNewer } from '../game/appUpdate';
import { CAN_VIBRATE, setAudioSettings, sfx, useAudioSettings } from '../game/audio';
import { resetSave, getSave, lotusPerLevel, finaleSeen } from '../game/save';
import { computeStats } from '../game/stats';
import { GameTitle } from './GameTitle';
import { commands, hud, useHud } from '../game/store';
import { startTraining } from '../game/training';
import { forgetTempAssist } from '../game/assist';
import { MODES, mode, setMode, type Mode } from '../game/difficulty';
import { levelInfo } from '../game/level';
import { padEnabled, setPadEnabled } from '../game/gamepad';
import { PadGuide } from './PadGuide';
import { ModeDot } from './ModeDot';
import { reopenWelcome } from '../game/welcome';
import { useFullscreen } from '../game/fullscreen';
import { usePwaInstall } from '../game/install';
import { Card } from './Card';
import { Dialog, Notice, Section, Toggle } from './Controls';
import { useToast } from './useToast';
import { HowToPlay } from './HowToPlay';
import { Rules } from './Rules';
import { Bestiary } from './Bestiary';
import { Inventory } from './Inventory';
import { carnetRequest } from './settings/openCarnet';
import { modeRequest } from './settings/openMode';
import { FullscreenCheck, InstallButton, InstallIosHint } from './Install';
import { BackupSection } from './settings/BackupSection';
import { ReminderSection } from './settings/ReminderSection';
import { formatTime, uiUrl } from './util';

const TABS = [
  { id: 'son', label: 'Son' },
  { id: 'jeu', label: 'Jeu' },
  { id: 'aventure', label: 'Aventure' },
  { id: 'sauvegarde', label: 'Sauvegarde' },
  { id: 'apropos', label: 'À propos' },
] as const;
type TabId = typeof TABS[number]['id'];

/** Dernier onglet ouvert : la fenêtre se rouvre dessus pendant la visite. */
let lastTab: TabId = 'son';

/**
 * Réglages du joueur, sur le modèle de Gemmora Blast, rangés en onglets dans la fenêtre parchemin (le jeu se joue en paysage :
 * la rangée d'onglets reste en haut, seul le contenu de l'onglet défile) :
 *  - Son : sons, musique, leurs volumes, vibrations ;
 *  - Jeu : langue, plein écran, installation, rappel du jour (notifications push, juste après l'installation, dont il a besoin
 *    sur iPhone), difficulté, règles, commandes, accueil et histoire, réglage de la physique ;
 *  - Aventure : inventaire des pouvoirs, statistiques, carnet des rencontres ;
 *  - Sauvegarde : sauvegarde automatique en ligne, fichier, effacement ;
 *  - À propos : version et mise à jour, crédits.
 */
export function SettingsPanel({ onTuning }: { onTuning: () => void }) {
  const [tab, setTabState] = useState<TabId>(() => {
    if (carnetRequest.tab) { carnetRequest.tab = false; lastTab = 'aventure'; }
    if (modeRequest.tab) { modeRequest.tab = false; lastTab = 'jeu'; }
    return lastTab;
  });
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});
  const pane = useRef<HTMLDivElement>(null);
  const [toastNode, toast] = useToast();
  const close = () => hud.set({ settings: false });
  const setTab = (t: TabId) => {
    lastTab = t;
    setTabState(t);
    pane.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Une fenêtre ouverte par-dessus (code, confirmation) se ferme d'abord : elle gère sa touche Échap.
      if (e.code !== 'Escape' || document.querySelector('.overlay.dialog')) return;
      e.stopImmediatePropagation();
      hud.set({ settings: false });
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  // Flèches gauche et droite (et Début, Fin) : passer d'un onglet à l'autre, comme le veut le motif « tablist ».
  const onTabKey = (e: ReactKeyboardEvent) => {
    const i = TABS.findIndex(t => t.id === tab);
    const to = e.key === 'ArrowRight' ? (i + 1) % TABS.length
      : e.key === 'ArrowLeft' ? (i + TABS.length - 1) % TABS.length
      : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    e.stopPropagation();
    setTab(TABS[to].id);
    tabRefs.current[TABS[to].id]?.focus();
  };

  return (
    <div className="overlay settings" role="dialog" aria-modal="true" aria-label="Réglages">
      <Card
        title="Réglages"
        corner={<button type="button" className="card-close" aria-label="Fermer" title="Fermer" data-sfx="back" onClick={close}>×</button>}
      >
        <div className="tabs" role="tablist" aria-label="Rubriques des réglages" onKeyDown={onTabKey}>
          {TABS.map(t => (
            <button
              key={t.id} ref={el => { tabRefs.current[t.id] = el; }} type="button" role="tab" id={`set-tab-${t.id}`}
              aria-selected={tab === t.id} aria-controls={`set-pane-${t.id}`} tabIndex={tab === t.id ? 0 : -1}
              className={tab === t.id ? 'tab on' : 'tab'} autoFocus={tab === t.id} onClick={() => setTab(t.id)}
            >{t.label}</button>
          ))}
        </div>

        <div ref={pane} className="tab-pane" role="tabpanel" id={`set-pane-${tab}`} aria-labelledby={`set-tab-${tab}`} tabIndex={-1}>
          {tab === 'son' && <SoundTab />}
          {tab === 'jeu' && <GameTab toast={toast} onTuning={() => { close(); onTuning(); }} />}
          {tab === 'aventure' && <AdventureTab />}
          {tab === 'sauvegarde' && <SaveTab toast={toast} />}
          {tab === 'apropos' && <AboutTab />}
        </div>
      </Card>
      {toastNode}
    </div>
  );
}

// ── Son ──

function SoundTab() {
  const a = useAudioSettings();
  const pct = (v: number) => Math.round(v * 100);
  return (
    <>
      <Section title="Sons et musique">
        <Toggle label="Sons" hint="Les pas, les sauts, les lucioles, les coffres et les gardiens." on={a.sfxOn} onChange={sfxOn => setAudioSettings({ sfxOn })} />
        <label className="vol">
          <span>Volume des sons</span>
          <input type="range" min={0} max={100} step={5} value={pct(a.sfx)} disabled={!a.sfxOn}
            onChange={e => setAudioSettings({ sfx: Number(e.target.value) / 100 })} onPointerUp={() => sfx('firefly')} onKeyUp={() => sfx('firefly')} />
          <b>{pct(a.sfx)}</b>
        </label>
        <Toggle label="Musique" hint="La musique des menus, des mondes et des gardiens, réglable à part des sons." on={a.musicOn} onChange={musicOn => setAudioSettings({ musicOn })} />
        <label className="vol">
          <span>Volume de la musique</span>
          <input type="range" min={0} max={100} step={5} value={pct(a.music)} disabled={!a.musicOn}
            onChange={e => setAudioSettings({ music: Number(e.target.value) / 100 })} />
          <b>{pct(a.music)}</b>
        </label>
        {/* iPhone et iPad ne savent pas vibrer depuis une page web : le réglage n'y est pas montré. */}
        {CAN_VIBRATE && (
          <Toggle label="Vibrations" hint="Un léger retour quand le panda se cogne, trouve un fragment ou ouvre un coffre."
            on={a.haptics} onChange={haptics => { setAudioSettings({ haptics }); if (haptics) navigator.vibrate?.(30); }} />
        )}
      </Section>
    </>
  );
}

// ── Jeu ──

/** Mode de difficulté (guide § 6.3, `game/difficulty.ts`) : un choix du joueur, à tout moment. */
function ModeSection() {
  const [m, setM] = useState<Mode>(mode());
  const screen = useHud(s => s.screen);
  const choice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Ouvert par la pastille de l'accueil : la section vient en haut du contenu (seul lui défile, comme pour le carnet).
    if (!modeRequest.scroll) return;
    modeRequest.scroll = false;
    const section = choice.current?.closest('section');
    const box = section?.closest<HTMLElement>('.tab-pane');
    if (section && box) box.scrollTo({ top: section.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop });
  }, []);
  const change = (v: Mode) => {
    forgetTempAssist();
    setMode(v); setM(mode());
    // En plein niveau : le compteur de lotus suit tout de suite (Facile n'en a pas) ; le reste au prochain départ.
    hud.set({ lotusMax: v === 'easy' ? 0 : lotusPerLevel(levelInfo(hud.get().levelId)?.world) });
  };
  const cur = MODES.find(x => x.id === m)!;
  return (
    <Section title="Difficulté">
      <div ref={choice} className="row mode-choice" role="radiogroup" aria-label="Mode de difficulté">
        {MODES.map(x => (
          <button key={x.id} type="button" role="radio" aria-checked={x.id === m} className={`small${x.id === m ? ' on' : ''}`}
            onClick={() => change(x.id)}><ModeDot m={x.id} />{x.name}</button>
        ))}
      </div>
      <p className="set-text">{cur.text}</p>
      {screen === 'game' && <p className="set-text">Le niveau en cours garde son parcours et ses ennemis : le nouveau mode les change au prochain départ.</p>}
    </Section>
  );
}

/**
 * « Manette » (0.89.0) : jouer à la manette ou non, la manette branchée et son guide illustré. Sur un appareil tactile sans
 * manette branchée, la rubrique n'est pas montrée.
 */
function PadSection() {
  const name = useHud(s => s.padName);
  const [on, setOn] = useState(padEnabled);
  const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  if (touch && !name) return null;
  return (
    <Section title="Manette">
      <Toggle label="Jouer à la manette" hint="Xbox, PlayStation, Switch Pro et la plupart des manettes USB ou Bluetooth."
        on={on} onChange={v => { setPadEnabled(v); setOn(v); }} />
      <p className="set-text">{name ? `Manette branchée : ${name}.` : 'Aucune manette branchée : appuie sur un de ses boutons pour qu’elle se montre.'}</p>
      {on && <PadGuide />}
    </Section>
  );
}

/**
 * « Affichage » : la case Plein écran et l'installation du jeu, là où elles servent. Dans le jeu installé, il n'y a ni l'une
 * ni l'autre : la rubrique n'est pas montrée (elle restait vide jusqu'à la 0.66.4).
 */
function DisplaySection() {
  const fs = useFullscreen();
  const install = usePwaInstall();
  if (!fs.can && !install.nativeAvailable && !install.iosManual) return null;
  return (
    <Section title="Affichage">
      {fs.can && <div className="checks"><FullscreenCheck /></div>}
      <InstallIosHint />
      {install.nativeAvailable && <div className="row"><InstallButton /></div>}
    </Section>
  );
}

function GameTab({ toast, onTuning }: { toast: (text: string) => void; onTuning: () => void }) {
  return (
    <>
      <Section title="Langue">
        <div className="lang-row">
          <img className="flag" src={uiUrl('flag_fr')} width={36} height={36} alt="" draggable={false} />
          <span className="lang-name" lang="fr">Français</span>
        </div>
        <p className="set-text">Le jeu n’existe qu’en français pour l’instant. D’autres langues arriveront.</p>
      </Section>
      <DisplaySection />
      <ReminderSection toast={toast} />
      <ModeSection />
      <PadSection />
      <Section title="Règles du jeu">
        <Rules />
      </Section>
      <Section title="Comment jouer">
        <HowToPlay />
      </Section>
      <Section title="Revoir">
        <div className="row">
          <button type="button" className="small" onClick={() => { hud.set({ settings: false, screen: 'home' }); reopenWelcome(); }}>L’accueil</button>
          <button type="button" className="small" onClick={() => hud.set({ settings: false, screen: 'intro' })}>L’histoire</button>
          <button type="button" className="small" onClick={startTraining}>L’entraînement</button>
          {finaleSeen() && <button type="button" className="small" onClick={() => commands.send('finale')}>La fin</button>}
        </div>
      </Section>
      <Section title="Physique">
        <p className="set-text">Vitesse, saut, plané : le réglage fin du panda (touche T au clavier).</p>
        <div className="row"><button type="button" className="small" onClick={onTuning}>Réglage de la physique</button></div>
      </Section>
    </>
  );
}

// ── Aventure ──

function AdventureTab() {
  useHud(s => s.saveTick);
  const carnet = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!carnetRequest.scroll) return;
    carnetRequest.scroll = false;
    // Seul le contenu de l'onglet défile : `scrollIntoView` faisait aussi défiler la scène et la page entière (même
    // masquées), et sur iPhone le jeu remontait, haut de la fenêtre coupé et bande noire en bas.
    const section = carnet.current?.closest('section');
    const box = section?.closest<HTMLElement>('.tab-pane');
    if (section && box) box.scrollTo({ top: section.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop });
  }, []);
  const s = computeStats(getSave());
  return (
    <>
      <Section title="Inventaire"><Inventory /></Section>
      <Section title="Mes statistiques">
        <ul className="results">
          <li><span>Niveaux terminés</span><b>{s.levelsDone} / {s.levelsTotal}</b></li>
          <li><span>Gardiens apaisés</span><b>{s.guardians} / {s.guardiansTotal}</b></li>
          <li><span>Fragments de lanterne</span><b>{s.fragments} / {s.fragmentsTotal}</b></li>
          <li><span>Niveaux sans une égratignure</span><b>{s.noHurt}</b></li>
          <li><span>Lucioles (meilleurs scores)</span><b>{s.fireflies}</b></li>
          <li><span>Temps (meilleurs temps)</span><b>{formatTime(s.time)}</b></li>
        </ul>
      </Section>
      <Section title="Carnet des rencontres"><div ref={carnet}><Bestiary /></div></Section>
    </>
  );
}

// ── Sauvegarde ──

function SaveTab({ toast }: { toast: (text: string) => void }) {
  const [erase, setErase] = useState(false);
  return (
    <>
      <BackupSection toast={toast} />
      <Section title="Données">
        <Notice kind="warn">Efface toute ta progression (niveaux, fragments, distinctions) sur cet appareil. C’est définitif.</Notice>
        <button type="button" className="small danger" onClick={() => setErase(true)}>Effacer ma progression</button>
      </Section>
      {erase && (
        <Dialog title="Tout effacer ?" onClose={() => setErase(false)}>
          <p>Tes niveaux, tes fragments et tes distinctions disparaîtront de cet appareil. Impossible de revenir en arrière.</p>
          <div className="row">
            <button type="button" onClick={() => setErase(false)}>Non, je garde tout</button>
            <button type="button" className="primary danger" onClick={() => { setErase(false); resetSave(); toast('Progression effacée.'); }}>Oui, tout effacer</button>
          </div>
        </Dialog>
      )}
    </>
  );
}

// ── À propos ──

type VersionCheck = { kind: 'checking' } | { kind: 'latest' } | { kind: 'newer'; version: string } | { kind: 'unknown' } | { kind: 'updating'; version: string };

/**
 * Nom et version du jeu, et si c'est la dernière publiée (demandé au serveur à chaque ouverture). Si une version plus récente
 * existe et que la mise à jour automatique ne l'a pas encore installée, un bouton la force (comme dans Gemmora Blast).
 */
/** Demande au serveur la dernière version publiée et la compare à celle-ci. */
const checkLatest = () => fetchLatestVersion().then((latest): VersionCheck =>
  !latest ? { kind: 'unknown' } : isNewer(latest, __APP_VERSION__) ? { kind: 'newer', version: latest } : { kind: 'latest' });

function AboutTab() {
  const [check, setCheck] = useState<VersionCheck>({ kind: 'checking' });
  /** « Vérifier de nouveau » (clic). */
  const run = () => {
    setCheck({ kind: 'checking' });
    void checkLatest().then(setCheck);
  };
  // À l'ouverture : « vérification… » est déjà l'état de départ ; la réponse arrive plus tard. Onglet fermé avant : ignorée.
  useEffect(() => {
    let alive = true;
    void checkLatest().then(result => { if (alive) setCheck(result); });
    return () => { alive = false; };
  }, []);

  return (
    <>
      <Section title="Le jeu">
        <div className="about">
          <img src="/pwa-192.png" alt="" width={56} height={56} draggable={false} />
          {/* Le nom du jeu, et à sa droite la version et son état. */}
          <div className="about-name">
            <GameTitle as="div" className="about-title" />
            <div className="about-version">
              <span>Version {__APP_VERSION__}</span>
              <span className={`about-status ${check.kind}`} role="status">
                {check.kind === 'checking' && 'Recherche d’une mise à jour…'}
                {check.kind === 'latest' && '✓ C’est la dernière version'}
                {check.kind === 'newer' && `Version ${check.version} disponible`}
                {check.kind === 'updating' && `Mise à jour vers la version ${check.version}…`}
                {check.kind === 'unknown' && 'Impossible de vérifier (pas de réseau ?)'}
              </span>
            </div>
          </div>
        </div>
        {(check.kind === 'newer' || check.kind === 'updating') && (
          <>
            <p className="set-text">Elle s’installe d’habitude toute seule. Si ce n’est pas le cas, mets le jeu à jour ici : il redémarre, et ta progression est gardée.</p>
            <button type="button" className="primary small" disabled={check.kind === 'updating'}
              onClick={() => { setCheck({ kind: 'updating', version: check.version }); void forceUpdate(); }}>
              {check.kind === 'updating' ? 'Mise à jour…' : 'Mettre à jour'}
            </button>
          </>
        )}
        {check.kind === 'unknown' && <button type="button" className="link" onClick={run}>Vérifier de nouveau</button>}
        <p className="set-text">
          Un petit panda roux part rallumer les lanternes perdues, monde après monde. Tout se joue à ton rythme, sans achat ni publicité.
        </p>
      </Section>
      <Section title="Crédits">
        <div className="credits">
          <p><b>Musique</b></p>
          <p>Contains music ©2025 Retro Indie Josh (https://retroindiejosh.itch.io)<br />Licensed under Creative Commons Attribution 4.0 International</p>
          <p>Music by Sara Garrard — https://sonatina.itch.io</p>
          <p>Music: Sunset Evening by MakiRose — https://makirose.itch.io/sunset-evening</p>
          <p>Music: Nostalgic Music Box by megumi-ryu (itch.io)</p>
          <p>Music: “Endless Blue”, “Facticity”, “Haven”, “Crux”, “Hedgehog’s Dilemma”, “The Other Side”, “Creative Destruction”, “Girl in the Moon”, “Dilemma”, “Despair”, “Nonexistent”, “Morning Bell”, “Authenticity”, “Laissez-faire”, “Tangled”, “A Different World By Night”, “The Water and the Well”, “Bush Week”, “Shapes Within the Jade”, “Aletheia”, “Whispers Invoke Paranoia” and “Hope For Change” by Nihilore — https://nihilore.com<br />Licensed under Creative Commons Attribution 4.0 International</p>
          <p>Music: “A Mushroom” by SunixMuz (itch.io)<br />Licensed under CC BY 4.0</p>
          <p>Menu Music Loops by SamWritesMusic</p>
          <p>Guardian themes rendered with the TimGM6mb soundfont by Tim Brechbill</p>
          <p><b>Effets sonores</b></p>
          <p>Triple Treat by Sable Bloom · Crisp Puzzle · Raw Signal · Free Puzzle Sounds · UI Pack by Kenney (CC0)</p>
        </div>
      </Section>
    </>
  );
}
