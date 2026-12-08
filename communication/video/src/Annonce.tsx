// La bande-annonce « Prochainement disponible », dans le style des vidéos de Gemmora Blast : une image de couverture dès
// la première image, le ruban du jeu pour titrer les scènes, des cartes parchemin, le panda qui traverse l'écran entre
// deux scènes, la musique et les bruitages du jeu. Les écrans et les extraits de jeu sont de vraies images du jeu.
import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { keys, pop, ramp, span } from './anim';
import { Appui, Bulle, Carte, Contour, Eclair, Film, Fixe, Lucioles, Passage, Pop, Rayons, Ruban, Son, TitreJeu } from './composants';
import sonsGardien from './sons/gardien.json';
import sonsL1 from './sons/l1.json';
import sonsL2a from './sons/l2a.json';
import sonsL2b from './sons/l2b.json';
import { TEXTES, type Lang, type Textes } from './textes';
import { C, H, POLICE, W } from './theme';

type Bruit = { f: number; id: string; rate: number };
const SONS: Record<string, Bruit[]> = { l1: sonsL1, l2a: sonsL2a, l2b: sonsL2b, gardien: sonsGardien };

// ───────────────────────── Scènes ─────────────────────────

/** Image de couverture : visible en entier dès l'image 0 (c'est la vignette de la vidéo sur les réseaux), puis elle s'efface. */
function Couverture({ t, fin }: { t: Textes; fin: number }) {
  const f = useCurrentFrame();
  const o = 1 - ramp(f, fin - 12, fin);
  if (o <= 0) return null;
  const bat = 1 + Math.sin(f / 6) * 0.02;
  return (
    <AbsoluteFill style={{ opacity: o, transform: `scale(${1 + (1 - o) * 0.06})` }}>
      <Fixe src="ui/accueil.webp" duree={fin} zoom={[1.02, 1.06]} vers={[30, 55]} />
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, transparent 38%, rgb(8 16 12 / .62) 72%)' }} />
      <Lucioles nombre={26} graine={9} />
      <div style={{ position: 'absolute', left: 1330, top: 290, width: 0, height: 0 }}>
        <div style={{ position: 'absolute', transform: 'translate(-50%, -50%)' }}><TitreJeu taille={150} /></div>
      </div>
      <div style={{ position: 'absolute', left: 1330, top: 640, width: 0, height: 0 }}>
        <div style={{ position: 'absolute', transform: `translate(-50%, -50%) scale(${bat}) rotate(-2deg)` }}>
          <Carte style={{ fontSize: 72 }} marge="20px 52px 26px">{t.bientot}</Carte>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1330, top: 820, width: 0, height: 0 }}>
        <div style={{ position: 'absolute', transform: 'translate(-50%, -50%)' }}><Contour taille={46} couleur={C.creme}>{t.genre}</Contour></div>
      </div>
    </AbsoluteFill>
  );
}

const COUV = 58;

/** 1. Couverture, puis le vrai écran de chargement du jeu : sa barre va de 0 à 100 %. */
function Ouverture({ lang, t }: { lang: Lang; t: Textes }) {
  return (
    <AbsoluteFill>
      <Sequence from={COUV - 12}><Film dossier="menus" prefixe={`load_${lang}_`} debut={0} fin={60} chiffres={3} /></Sequence>
      <Couverture t={t} fin={COUV} />
    </AbsoluteFill>
  );
}

/** 2. L'écran d'accueil : un doigt appuie sur « Jouer ». */
function Accueil({ lang, duree }: { lang: Lang; duree: number }) {
  return (
    <AbsoluteFill>
      <Fixe src={`menus/home_${lang}.jpg`} duree={duree} zoom={[1, 1.035]} vers={[69.4, 62.8]} />
      <Appui at={50} x={1333} y={680} />
      <Son nom="ui_click" at={50} />
      <Son nom="ui_start" at={60} volume={0.8} />
    </AbsoluteFill>
  );
}

const IMAGES_HISTOIRE = [100, 128, 110, 106];
const FONDU_HISTOIRE = 14;
const VUES: { zoom: [number, number]; vers: [number, number] }[] = [
  { zoom: [1.02, 1.1], vers: [35, 40] }, { zoom: [1.1, 1.02], vers: [60, 45] }, { zoom: [1.02, 1.1], vers: [50, 60] }, { zoom: [1.08, 1.0], vers: [50, 50] },
];
const DEBUTS_HISTOIRE = IMAGES_HISTOIRE.map((_, i) => IMAGES_HISTOIRE.slice(0, i).reduce((s, d) => s + d - FONDU_HISTOIRE, 0));
const DUREE_HISTOIRE = DEBUTS_HISTOIRE[3] + IMAGES_HISTOIRE[3];

/** 3. L'histoire : les quatre illustrations du jeu, avec ses phrases, sous le ruban « L'histoire ». */
function Histoire({ t }: { t: Textes }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.nuit }}>
      {IMAGES_HISTOIRE.map((duree, i) => (
        <Sequence key={i} from={DEBUTS_HISTOIRE[i]} durationInFrames={duree}>
          <AbsoluteFill style={{ opacity: i === 0 ? 1 : ramp(f - DEBUTS_HISTOIRE[i], 0, FONDU_HISTOIRE) }}>
            <Fixe src={`ui/intro_${i + 1}.webp`} duree={duree} zoom={VUES[i].zoom} vers={VUES[i].vers} />
          </AbsoluteFill>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: 'linear-gradient(transparent 62%, rgb(8 16 12 / .55))' }} />
      <Pop de={6} x={W / 2} y={118} balance={0.9}><Ruban texte={t.histoireTitre} h={150} /></Pop>
      {IMAGES_HISTOIRE.map((duree, i) => (
        <Pop key={i} de={DEBUTS_HISTOIRE[i] + 8} a={i === 3 ? Infinity : DEBUTS_HISTOIRE[i] + duree - 6} x={W / 2} y={916} balance={0.5}>
          <Carte style={{ fontSize: 46, lineHeight: 1.28, whiteSpace: 'normal', width: 'max-content', maxWidth: 1480 }} marge="22px 50px 28px">{t.histoire[i]}</Carte>
        </Pop>
      ))}
      <Son nom="ui_open" at={6} volume={0.7} />
      {DEBUTS_HISTOIRE.map((d, i) => <Son key={i} nom="ui_tap" at={d + 8} volume={0.7} />)}
    </AbsoluteFill>
  );
}

/** 4. La carte du monde : le panda lance « En route ! », un doigt appuie sur « Jouer ». */
function CarteMonde({ lang, t, duree }: { lang: Lang; t: Textes; duree: number }) {
  return (
    <AbsoluteFill>
      <Fixe src={`menus/map_${lang}.jpg`} duree={duree} zoom={[1, 1.03]} vers={[58, 84]} />
      <Bulle texte={t.enRoute} de={12} a={86} x={476} y={322} taille={54} />
      <Appui at={70} x={1122} y={916} />
      <Son nom="ui_tap" at={12} />
      <Son nom="ui_click" at={70} />
      <Son nom="ui_start" at={80} volume={0.8} />
    </AbsoluteFill>
  );
}

/** Un extrait de jeu : les images filmées, leurs bruitages, et un ruban (début de niveau) ou une carte (ce qu'on y voit). */
function Extrait({ dossier, debut, fin, ruban, note }: { dossier: string; debut: number; fin: number; ruban?: string; note?: string }) {
  const duree = fin - debut + 1;
  return (
    <AbsoluteFill>
      <Film dossier={dossier} debut={debut} fin={fin + 4} />
      {SONS[dossier].filter(s => s.f >= debut && s.f <= fin).map((s, i) => <Son key={i} nom={s.id} at={s.f - debut} vitesse={s.rate} />)}
      {ruban && <Pop de={8} a={Math.min(duree - 4, 100)} x={W / 2} y={952} balance={0.9}><Ruban texte={ruban} h={140} /></Pop>}
      {ruban && <Son nom="ui_open" at={8} volume={0.7} />}
      {note && <Pop de={8} a={duree - 5} x={W / 2} y={962} balance={0.7}><Carte style={{ fontSize: 46 }} marge="16px 44px 20px">{note}</Carte></Pop>}
    </AbsoluteFill>
  );
}

const FINAL = 210;

/** 5. L'appel final : le panda en fête, le titre, « Prochainement disponible » et ce qu'on sait déjà du jeu. */
function Final({ t }: { t: Textes }) {
  const f = useCurrentFrame();
  const arrive = pop(f, 4, { damping: 9, stiffness: 170 });
  // Le panda saute de joie à l'arrivée, puis à intervalles réguliers.
  const cycle = (f - 4) % 58;
  const saut = f < 4 ? 0 : Math.sin(Math.min(1, cycle / 20) * Math.PI) * (f < 30 ? 90 : 44);
  const bat = 1 + Math.sin(f / 6) * 0.03;
  return (
    <AbsoluteFill style={{ backgroundColor: C.nuit }}>
      <Fixe src="ui/intro_1.webp" duree={FINAL} zoom={[1.14, 1.05]} vers={[50, 45]} voile={0.34} />
      <Rayons x={520} y={600} opacite={0.5} />
      <Lucioles nombre={44} graine={21} />
      <div style={{ position: 'absolute', left: 520, top: 1010, width: 0, height: 0 }}>
        <div style={{ position: 'absolute', left: -290, top: -640 - saut, transformOrigin: '50% 100%', transform: `scale(${arrive}) rotate(${Math.sin(f / 11) * 2}deg)`, filter: 'drop-shadow(0 26px 26px rgb(0 0 0 / .5))' }}>
          <Img src={staticFile('sprites/panda_success.webp')} style={{ width: 580, height: 641 }} />
        </div>
      </div>
      {/* Titre immobile une fois arrivé : un balancement, même léger, fait scintiller le bord des lettres. */}
      <Pop de={2} x={1290} y={250} balance={0}><TitreJeu taille={150} /></Pop>
      <Pop de={28} x={1290} y={545} rot={-2} balance={0.8}>
        <div style={{ transform: `scale(${bat})` }}><Carte style={{ fontSize: 74 }} marge="22px 56px 28px">{t.bientot}</Carte></div>
      </Pop>
      {t.atouts.map((texte, i) => (
        <Pop key={i} de={50 + i * 12} x={1290} y={722 + i * 104} balance={0.5}>
          <Carte style={{ fontSize: 42, display: 'flex', alignItems: 'center', gap: 20 }} marge="12px 40px 14px 22px">
            <span style={{ width: 52, height: 52, borderRadius: '50%', background: '#3f9a4b', border: '4px solid #24602c', color: '#fff', fontSize: 36, lineHeight: '46px', textAlign: 'center' }}>✓</span>
            {texte}
          </Carte>
        </Pop>
      ))}
      <Pop de={84} x={1290} y={952} balance={0}>
        <div style={{ fontFamily: POLICE, fontWeight: 700, fontSize: 34, letterSpacing: '.14em', textTransform: 'uppercase', color: C.ambre, textShadow: `0 3px 0 ${C.brun}, 0 0 16px rgb(0 0 0 / .8)`, whiteSpace: 'nowrap' }}>{t.chantier}</div>
      </Pop>
      <Son nom="victory" at={0} volume={0.75} />
      <Son nom="ui_open" at={28} />
      <Son nom="ui_tap" at={50} />
      <Son nom="ui_tap" at={62} />
    </AbsoluteFill>
  );
}

// ───────────────────────── Découpage ─────────────────────────

type Entree = 'coupe' | 'fondu' | 'passage' | 'eclair' | 'or';
type Scene = { duree: number; entree: Entree; rendu: (lang: Lang, t: Textes) => ReactNode };

const FONDU = 10;
const extrait = (dossier: string, debut: number, fin: number, entree: Entree, texte: (t: Textes) => { ruban?: string; note?: string }): Scene => ({
  duree: fin - debut + 1, entree,
  rendu: (_, t) => <Extrait dossier={dossier} debut={debut} fin={fin} {...texte(t)} />,
});

const SCENES: Scene[] = [
  { duree: COUV - 12 + 76, entree: 'coupe', rendu: (lang, t) => <Ouverture lang={lang} t={t} /> },
  { duree: 82, entree: 'fondu', rendu: lang => <Accueil lang={lang} duree={82} /> },
  { duree: DUREE_HISTOIRE, entree: 'passage', rendu: (_, t) => <Histoire t={t} /> },
  { duree: 100, entree: 'or', rendu: (lang, t) => <CarteMonde lang={lang} t={t} duree={100} /> },
  // Niveau 1 : saut et plateformes, lanterne qui apaise la Roncebulle, fleur élastique et coffre.
  extrait('l1', 96, 226, 'passage', t => ({ ruban: t.rubans.l1 })),
  extrait('l1', 286, 352, 'eclair', t => ({ note: t.notes.lanterne })),
  extrait('l1', 400, 548, 'eclair', t => ({ note: t.notes.fleur })),
  // Niveau 2 : plateformes fragiles, puis plateformes lumineuses révélées par la lanterne.
  extrait('l2a', 2, 120, 'passage', t => ({ ruban: t.rubans.l2 })),
  extrait('l2b', 12, 184, 'eclair', t => ({ note: t.notes.lumiere })),
  // Le gardien de la forêt.
  extrait('gardien', 26, 106, 'passage', t => ({ ruban: t.rubans.gardien })),
  extrait('gardien', 128, 240, 'eclair', t => ({ note: t.notes.gardien })),
  { duree: FINAL, entree: 'or', rendu: (_, t) => <Final t={t} /> },
];

const DEBUTS = SCENES.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1].duree], []);
export const dureeTotale = DEBUTS[SCENES.length - 1] + SCENES[SCENES.length - 1].duree;

function Apparition({ images, children }: { images: number; children: ReactNode }) {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: images > 0 ? interpolate(f, [0, images], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1 }}>{children}</AbsoluteFill>;
}

export function Annonce({ lang }: { lang: Lang }) {
  const f = useCurrentFrame();
  const t = TEXTES[lang];
  const noir = keys(f, [[dureeTotale - 18, 0], [dureeTotale - 2, 1]]);
  // La musique baisse un peu sous les extraits de jeu (pour leurs bruitages), et s'éteint à la fin.
  return (
    <AbsoluteFill style={{ backgroundColor: '#000', width: W, height: H }}>
      {SCENES.map((s, i) => (
        <Sequence key={i} from={DEBUTS[i]} durationInFrames={s.duree + (SCENES[i + 1]?.entree === 'fondu' ? FONDU : 0)}>
          <Apparition images={s.entree === 'fondu' ? FONDU : 0}>{s.rendu(lang, t)}</Apparition>
        </Sequence>
      ))}
      {SCENES.map((s, i) => s.entree === 'passage' ? <Passage key={i} at={DEBUTS[i]} /> : s.entree === 'eclair' || s.entree === 'or' ? <Eclair key={i} at={DEBUTS[i]} or={s.entree === 'or'} /> : null)}
      {SCENES.map((s, i) => s.entree === 'passage' ? <Sequence key={i} from={DEBUTS[i] - 10} layout="none"><Son nom="swipe" at={0} /></Sequence> : null)}
      <AbsoluteFill style={{ backgroundColor: '#000', opacity: noir }} />
      <Audio src={staticFile('musique/menu.m4a')} volume={i => Math.min(ramp(i, 0, 14, x => x) * (0.9 - 0.25 * span(i, DEBUTS[4], DEBUTS[SCENES.length - 1], 12)), 0.9 * (1 - ramp(i, dureeTotale - 50, dureeTotale - 3, x => x)))} />
    </AbsoluteFill>
  );
}
