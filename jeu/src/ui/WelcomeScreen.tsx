import { useEffect, useState } from 'react';
import { serverAvailable } from '../game/api';
import { setAudioSettings, CAN_VIBRATE, useAudioSettings } from '../game/audio';
import { enableCloud, getCloud, type CloudConfig } from '../game/cloud';
import { fullscreenForPlay } from '../game/fullscreen';
import { usePwaInstall } from '../game/install';
import { getSave, introSeen } from '../game/save';
import { startTraining } from '../game/training';
import { hud } from '../game/store';
import { finishWelcome, readWelcomeStep, saveWelcomeStep } from '../game/welcome';
import { Card } from './Card';
import { Notice, Toggle } from './Controls';
import { useToast } from './useToast';
import { HowToPlay } from './HowToPlay';
import { InstallIosHint } from './Install';
import { RecoveryCard } from './RecoveryCard';
import { REMINDER_ABOUT, ReminderTime } from './settings/ReminderSection';
import { useReminder } from './useReminder';
import { uiUrl } from './util';

/** Toutes les étapes, dans l'ordre ; certaines ne sont montrées que si elles servent (installation, rappel). */
const ORDER = ['hello', 'lang', 'sound', 'install', 'reminder', 'backup', 'play'] as const;
type Step = (typeof ORDER)[number];
const isStep = (s: string | number): s is Step => (ORDER as readonly (string | number)[]).includes(s);

/** Pose du panda à chaque étape (les deux illustrations de fin de niveau). */
const ART: Record<Step, string> = {
  hello: 'panda_success', lang: 'panda_retry', sound: 'panda_success', install: 'panda_retry', reminder: 'panda_success', backup: 'panda_retry',
  play: 'panda_success',
};

/**
 * Accueil des nouveaux joueurs, sur le modèle de Gemmora Blast. Au tout premier lancement, il vient après l'histoire et
 * s'ouvre sur la carte du monde (App.tsx) : quelques pages qui se suivent dans la fenêtre parchemin, le
 * panda qui présente, et « Passer » toujours là. Bienvenue, langue, sons, installation du jeu (seulement si c'est possible et
 * pas déjà fait), rappel du jour (seulement si les notifications marchent ici : sur iPhone, dans le jeu installé seulement),
 * sauvegarde automatique en ligne (une fois activée, la carte du code s'affiche, à copier, enregistrer ou imprimer ; remise à
 * plus tard, le chemin des réglages est rappelé), puis les commandes et « Jouer ».
 *
 * L'étape en cours est suivie par son nom : si la liste change en route (jeu installé pendant l'accueil, rappel proposé une
 * fois l'état des notifications connu), le joueur reste où il en était, ou passe à l'étape suivante si la sienne a disparu.
 */
export function WelcomeScreen() {
  const install = usePwaInstall();
  const canInstall = !install.installed && (install.nativeAvailable || install.iosManual);
  const [toastNode, toast] = useToast();
  const reminder = useReminder(toast);
  // Le rappel est proposé ou non une fois pour toutes, dès que l'état des notifications est connu : un refus en cours d'étape
  // ne doit pas la faire disparaître sous le doigt.
  const [offerReminder, setOfferReminder] = useState<boolean | null>(null);
  if (offerReminder === null && reminder.status !== 'loading') {
    setOfferReminder((reminder.status === 'off' || reminder.status === 'on') && reminder.server);
  }

  const [current, setCurrent] = useState<Step>(() => {
    const saved = readWelcomeStep();
    if (isStep(saved)) return saved;
    // Numéro retenu avant la 0.60.0 : la liste d'alors (sans le rappel).
    const old: Step[] = ['hello', 'lang', 'sound', ...(canInstall ? (['install'] as const) : []), 'backup', 'play'];
    return typeof saved === 'number' ? old[Math.min(saved, old.length - 1)] : 'hello';
  });
  const steps = ORDER.filter(s =>
    s === 'install' ? canInstall
      // Tant que l'état des notifications n'est pas connu, l'étape n'est gardée que pour qui la reprend.
      : s === 'reminder' ? offerReminder ?? current === 'reminder'
        : true);
  const step = steps.find(s => ORDER.indexOf(s) >= ORDER.indexOf(current)) ?? 'play';
  const index = steps.indexOf(step);
  const a = useAudioSettings();

  const [cloud, setCloud] = useState<CloudConfig | null>(getCloud);
  const [server, setServer] = useState(true);
  const [busy, setBusy] = useState(false);
  const [later, setLater] = useState(false);
  const [reminderLater, setReminderLater] = useState(false);

  useEffect(() => {
    let alive = true;
    void serverAvailable().then(ok => alive && setServer(ok));
    return () => { alive = false; };
  }, []);

  /** Va à l'étape donnée (ou à la suivante montrée, si celle-ci ne l'est pas). */
  const goTo = (to: Step) => {
    saveWelcomeStep(to);
    setCurrent(to);
  };
  const go = (to: number) => goTo(steps[Math.max(0, Math.min(to, steps.length - 1))]);
  /** L'étape qui suit celle-ci dans l'ordre, même si la liste a changé pendant une attente (installation). */
  const after = (s: Step) => goTo(ORDER[Math.min(ORDER.indexOf(s) + 1, ORDER.length - 1)]);
  const finish = (play: boolean | 'training') => {
    finishWelcome();
    if (play === 'training') { startTraining(); return; }
    // Au premier lancement, l'accueil s'ouvre sur la carte, après l'histoire : « Jouer » y laisse le joueur, devant le
    // premier niveau. Rouvert depuis les réglages (sur l'écran d'accueil), « Jouer » mène à la carte.
    if (play) {
      fullscreenForPlay();
      hud.set({ screen: introSeen() ? 'map' : 'intro' });
    }
  };
  const activate = async () => {
    setBusy(true);
    try {
      setCloud(await enableCloud(getSave()));
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Une erreur est survenue.');
    } finally {
      setBusy(false);
    }
  };

  let title: string;
  let body;
  switch (step) {
    case 'hello':
      title = 'Bienvenue !';
      body = (
        <>
          <p>Un petit panda roux part rallumer les lanternes perdues de la forêt, des grottes et du village perché. Saute, roule, plane, et trouve les fragments cachés.</p>
          <p className="welcome-note">Tout se joue à ton rythme : pas de vies à attendre, aucun achat. Quelques réglages rapides, et c’est parti.</p>
        </>
      );
      break;
    case 'lang':
      title = 'Ta langue';
      body = (
        <>
          <div className="lang-row">
            <img className="flag" src={uiUrl('flag_fr')} width={36} height={36} alt="" draggable={false} />
            <span className="lang-name" lang="fr">Français</span>
          </div>
          <p className="welcome-note">Le jeu n’existe qu’en français pour l’instant. D’autres langues arriveront ; tu les choisiras dans les réglages.</p>
        </>
      );
      break;
    case 'sound':
      title = 'Sons et musique';
      body = (
        <>
          <Toggle label="Sons" on={a.sfxOn} onChange={sfxOn => setAudioSettings({ sfxOn })} />
          <Toggle label="Musique" on={a.musicOn} onChange={musicOn => setAudioSettings({ musicOn })} />
          {CAN_VIBRATE && <Toggle label="Vibrations" on={a.haptics} onChange={haptics => setAudioSettings({ haptics })} />}
          <p className="welcome-note">Les volumes se règlent dans les réglages.</p>
        </>
      );
      break;
    case 'install':
      title = 'Installer le jeu';
      body = (
        <>
          <p>Sur ton écran d’accueil, le jeu s’ouvre en plein écran et se joue même sans réseau.</p>
          {install.nativeAvailable ? (
            <button type="button" className="primary" onClick={() => void install.promptInstall().then(() => after('install'))}>Ajouter à l’écran d’accueil</button>
          ) : <InstallIosHint />}
        </>
      );
      break;
    case 'reminder':
      title = 'Rappel du jour';
      body = reminder.on ? (
        <>
          <p>Rappel activé : une notification chaque jour à {reminder.time}, seulement si tu n’as pas encore joué ce jour-là.</p>
          <p className="welcome-note">Pour changer l’heure ou couper le rappel : Réglages, onglet « Jeu ».</p>
        </>
      ) : (
        <>
          <p>{REMINDER_ABOUT}</p>
          {reminderLater ? (
            <Notice>Pas de souci. Tu peux l’activer à tout moment dans Réglages, onglet « Jeu ».</Notice>
          ) : reminder.status === 'denied' ? (
            <Notice>Les notifications sont bloquées. Autorise-les dans les réglages du navigateur, puis active le rappel dans Réglages, onglet « Jeu ».</Notice>
          ) : (
            <>
              <ReminderTime time={reminder.time} disabled={reminder.busy} onChange={reminder.changeTime} />
              <div className="row">
                <button type="button" disabled={reminder.busy} onClick={() => setReminderLater(true)}>Pas maintenant</button>
                <button type="button" className="primary" disabled={reminder.busy || reminder.status === 'loading'} onClick={() => void reminder.setOn(true)}>
                  {reminder.busy ? 'Activation…' : 'Activer'}
                </button>
              </div>
            </>
          )}
        </>
      );
      break;
    case 'backup':
      title = 'Ta sauvegarde';
      body = cloud ? (
        <>
          <p>Sauvegarde automatique activée. Voici ton code de récupération : c’est la seule clé de ta progression. Sans lui, personne ne peut la retrouver, pas même nous.</p>
          <RecoveryCard code={cloud.code} since={cloud.enabledAt} compact toast={toast} />
          <p className="welcome-note">Garde-le hors du téléphone. Tu le retrouves à tout moment dans Réglages, onglet « Sauvegarde », « Voir mon code ».</p>
        </>
      ) : (
        <>
          <p>Active la sauvegarde automatique : une copie chiffrée de ta progression, envoyée toute seule à chaque progrès, à retrouver sur n’importe quel appareil avec un code de récupération.</p>
          {later ? (
            <Notice>Pas de souci. Tu peux l’activer à tout moment dans Réglages, onglet « Sauvegarde », bouton « Activer ».</Notice>
          ) : !server ? (
            <Notice>Le serveur de sauvegarde n’est pas joignable pour l’instant. Tu pourras l’activer plus tard dans Réglages, onglet « Sauvegarde ».</Notice>
          ) : (
            <div className="row">
              <button type="button" disabled={busy} onClick={() => setLater(true)}>Pas maintenant</button>
              <button type="button" className="primary" disabled={busy} onClick={() => void activate()}>{busy ? 'Activation…' : 'Activer'}</button>
            </div>
          )}
        </>
      );
      break;
    default:
      title = 'Prêt à jouer ?';
      body = (
        <>
          <p>Un petit entraînement pour essayer chaque geste ? La main te montre où appuyer, et il ne compte pas dans ta progression.</p>
          <HowToPlay />
        </>
      );
  }

  const last = step === 'play';
  // Rappel et sauvegarde : « Suivant » seulement une fois le choix fait (activé, remis à plus tard, ou impossible).
  const waiting = (step === 'backup' && !cloud && !later && server)
    || (step === 'reminder' && !reminder.on && !reminderLater && reminder.status !== 'denied');
  return (
    <div className="overlay welcome" role="dialog" aria-modal="true" aria-label="Accueil">
      <div className="card-wrap">
        <img className="card-art" src={uiUrl(ART[step])} alt="" />
        <Card title={title}>
          <div className="welcome-body" key={step}>{body}</div>
          <div className="welcome-dots" role="img" aria-label={`Étape ${index + 1} sur ${steps.length}`}>
            {steps.map((s, i) => <span key={s} className={i === index ? 'welcome-dot on' : i < index ? 'welcome-dot past' : 'welcome-dot'} />)}
          </div>
          {/* Tous les boutons sur une rangée, à la même taille ; l'action principale en bois clair. */}
          <div className="row welcome-actions">
            {index > 0 && <button type="button" onClick={() => go(index - 1)}>Retour</button>}
            {last ? (
              <>
                <button type="button" onClick={() => finish(true)}>Jouer</button>
                <button type="button" className="primary" autoFocus onClick={() => finish('training')}>M’entraîner</button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => finish(false)}>Passer</button>
                {!waiting && (
                  <button type="button" className="primary" autoFocus onClick={() => { if (index === 0) fullscreenForPlay(); /* « C'est parti » : plein écran dès ce toucher, comme « Jouer » */ after(step); }}>
                    {index === 0 ? 'C’est parti' : step === 'backup' && cloud ? 'Code à l’abri' : 'Suivant'}
                  </button>
                )}
              </>
            )}
          </div>
        </Card>
      </div>
      {toastNode}
    </div>
  );
}
