// Les briques du montage : textes à contour, ruban et cartes du jeu, bulle, mascotte, passages d'une scène à l'autre, sons.
import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { keys, pop, rand, ramp } from './anim';
import { C, H, POLICE, W } from './theme';

const plein: CSSProperties = { width: '100%', height: '100%', objectFit: 'cover' };
const num = (n: number, taille: number) => String(n).padStart(taille, '0');

// ───────────────────────── Images ─────────────────────────

/** Suite d'images filmées dans le jeu (30 images par seconde) ; la dernière image reste si le plan dure plus longtemps. */
export function Film({ dossier, prefixe = '', debut, fin, chiffres = 4 }: { dossier: string; prefixe?: string; debut: number; fin: number; chiffres?: number }) {
  const f = useCurrentFrame();
  const n = Math.min(fin, debut + Math.max(0, f));
  return <Img src={staticFile(`${dossier}/${prefixe}${num(n, chiffres)}.jpg`)} style={plein} />;
}

/** Image fixe avec un lent mouvement de caméra, pour qu'aucun plan ne soit figé. */
export function Fixe({ src, duree, zoom = [1, 1.06], vers = [50, 50], voile = 0 }: { src: string; duree: number; zoom?: [number, number]; vers?: [number, number]; voile?: number }) {
  const f = useCurrentFrame();
  const z = zoom[0] + (zoom[1] - zoom[0]) * ramp(f, 0, duree, t => t);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: C.nuit }}>
      <Img src={staticFile(src)} style={{ ...plein, transform: `scale(${z})`, transformOrigin: `${vers[0]}% ${vers[1]}%` }} />
      {voile > 0 && <AbsoluteFill style={{ backgroundColor: `rgb(8 16 12 / ${voile})` }} />}
    </AbsoluteFill>
  );
}

/** Une image d'une planche de sprites du jeu (images côte à côte). */
export function Sprite({ src, cadre, total, taille, style }: { src: string; cadre: number; total: number; taille: number; style?: CSSProperties }) {
  return (
    <div style={{ width: taille, height: taille, overflow: 'hidden', position: 'relative', ...style }}>
      <Img src={staticFile(src)} style={{ position: 'absolute', left: -cadre * taille, top: 0, width: total * taille, height: taille, maxWidth: 'none' }} />
    </div>
  );
}

// ───────────────────────── Textes ─────────────────────────

/** Texte à gros contour : une couche pour le contour et son ombre, une couche pour le remplissage. */
export function Contour({ children, taille, couleur = '#fff', degrade, trait = C.brun, style }: { children: ReactNode; taille: number; couleur?: string; degrade?: string; trait?: string; style?: CSSProperties }) {
  const sw = taille * 0.17, d = taille * 0.075;
  const base: CSSProperties = { fontFamily: POLICE, fontWeight: 700, fontSize: taille, lineHeight: 1.05, whiteSpace: 'pre', textAlign: 'center', display: 'block' };
  return (
    <span style={{ position: 'relative', display: 'inline-block', ...style }}>
      <span style={{ ...base, color: trait, WebkitTextStroke: `${sw}px ${trait}`, textShadow: `0 ${d}px 0 ${trait}, 0 ${d * 2.2}px ${d * 2}px rgb(0 0 0 / .5)` }}>{children}</span>
      <span style={{ ...base, position: 'absolute', left: 0, top: 0, width: '100%', ...(degrade ? { backgroundImage: degrade, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } : { color: couleur }) }}>{children}</span>
    </span>
  );
}

/** Le titre du jeu, sur deux lignes. */
export function TitreJeu({ taille = 150 }: { taille?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Contour taille={taille} degrade={`linear-gradient(180deg, #fff2c0 8%, ${C.ambre} 45%, ${C.ambreVif} 92%)`}>Red Panda</Contour>
      <Contour taille={taille * 0.5} couleur={C.creme} style={{ marginTop: -taille * 0.04 }}>&amp; the Lost Lanterns</Contour>
    </div>
  );
}

/** Fait jaillir son contenu d'un bond à l'image `de`, et le range à l'image `a`. Posé par son centre, avec un léger balancement. */
export function Pop({ de, a = Infinity, x, y, children, rot = 0, balance = 1.2 }: { de: number; a?: number; x: number; y: number; children: ReactNode; rot?: number; balance?: number }) {
  const f = useCurrentFrame();
  if (f < de || f > a + 2) return null;
  // Une fois le ressort posé (une seconde et demie), l'élément est exactement à sa place : pas de tremblement résiduel.
  const entree = f - de > 45 ? 1 : pop(f, de);
  const s = entree * (a === Infinity ? 1 : 1 - keys(f, [[a - 6, 0], [a, 1]]));
  const r = rot + (1 - entree) * -10 + Math.sin(f / 16 + de) * balance;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: 'absolute', transform: `translate(-50%, -50%) scale(${s}) rotate(${r}deg)`, opacity: Math.min(1, s * 3) }}>{children}</div>
    </div>
  );
}

/** Le ruban vert du jeu (planche d'interface), étiré par son milieu : le titre d'une scène. */
export function Ruban({ texte, h = 150 }: { texte: string; h?: number }) {
  const e = h / 102, cote = 66 * e, taille = h * 0.36;
  const milieu = Math.max(200, texte.length * taille * 0.56 + 40);
  const src = staticFile('ui/ruban.webp');
  const morceau: CSSProperties = { position: 'relative', height: h, overflow: 'hidden', flex: 'none' };
  const image: CSSProperties = { position: 'absolute', top: 0, height: h, maxWidth: 'none' };
  return (
    <div style={{ position: 'relative', display: 'flex', filter: 'drop-shadow(0 14px 18px rgb(0 0 0 / .45))' }}>
      <div style={{ ...morceau, width: cote }}><Img src={src} style={{ ...image, left: 0, width: 382 * e }} /></div>
      <div style={{ ...morceau, width: milieu }}><Img src={src} style={{ ...image, left: -(66 / 250) * milieu, width: (382 / 250) * milieu }} /></div>
      <div style={{ ...morceau, width: cote }}><Img src={src} style={{ ...image, left: -(382 - 66) * e, width: 382 * e }} /></div>
      <div style={{
        position: 'absolute', left: 0, right: 0, top: h * 0.085, height: h * 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: POLICE, fontWeight: 700, fontSize: taille, color: C.creme, textShadow: '0 3px 0 #24400f, 0 0 12px rgb(20 40 10 / .6)', whiteSpace: 'pre',
      }}>{texte}</div>
    </div>
  );
}

/** Carte parchemin bordée de bois, comme les panneaux du jeu. */
export function Carte({ children, style, marge = '18px 40px 22px' }: { children: ReactNode; style?: CSSProperties; marge?: string }) {
  return (
    <div style={{
      fontFamily: POLICE, fontWeight: 700, color: C.brun, background: `linear-gradient(180deg, #fff6dc 0%, ${C.parchemin} 100%)`, border: `6px solid ${C.bois}`, borderRadius: 30, padding: marge,
      boxShadow: `inset 0 0 0 3px rgb(255 255 255 / .6), 0 9px 0 rgb(59 37 8 / .45), 0 22px 32px rgb(0 0 0 / .4)`, textAlign: 'center', whiteSpace: 'pre', ...style,
    }}>{children}</div>
  );
}

/** Bulle de dialogue du panda. (`x`, `y`) est la pointe de la bulle ; le corps part vers la droite, au-dessus de la pointe. */
export function Bulle({ texte, de, a, x, y, taille = 50 }: { texte: string; de: number; a: number; x: number; y: number; taille?: number }) {
  const f = useCurrentFrame();
  if (f < de || f > a) return null;
  const s = pop(f, de, { damping: 9, stiffness: 190 }) * (1 - keys(f, [[a - 5, 0], [a, 1]]));
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `scale(${s}) rotate(${(1 - Math.min(1, s)) * -14 + Math.sin(f / 13 + de) * 1.1}deg)` }}>
      <svg width={70} height={64} viewBox="0 0 70 64" style={{ position: 'absolute', left: 0, top: -62, zIndex: 2 }}>
        <path d="M2 62 Q10 26 34 4 L66 10 Q34 30 2 62Z" fill={C.parchemin} stroke={C.bois} strokeWidth={7} strokeLinejoin="round" />
        <path d="M30 0 L70 0 L70 16 L34 12Z" fill={C.parchemin} />
      </svg>
      <div style={{ position: 'absolute', left: -8, bottom: 50, width: 'max-content' }}>
        <Carte style={{ fontSize: taille, borderRadius: 44 }} marge="18px 38px 22px">{texte}</Carte>
      </div>
    </div>
  );
}

/** Doigt qui appuie sur un bouton de l'écran : un point d'ambre et une onde qui s'élargit. */
export function Appui({ at, x, y }: { at: number; x: number; y: number }) {
  const f = useCurrentFrame() - at;
  if (f < -8 || f > 22) return null;
  const arrive = ramp(f, -8, 0), onde = ramp(f, 0, 20);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: 'absolute', left: -90, top: -90, width: 180, height: 180, borderRadius: '50%', border: `8px solid ${C.creme}`, opacity: f >= 0 ? 1 - onde : 0, transform: `scale(${0.3 + onde * 1.1})` }} />
      <div style={{ position: 'absolute', left: -34, top: -34, width: 68, height: 68, borderRadius: '50%', background: 'rgb(255 244 220 / .85)', border: `5px solid ${C.bois}`, boxShadow: '0 6px 14px rgb(0 0 0 / .5)', opacity: arrive * (1 - ramp(f, 10, 22)), transform: `scale(${f >= 0 && f < 6 ? 0.82 : 1}) translateY(${(1 - arrive) * 60}px)` }} />
    </div>
  );
}

// ───────────────────────── Ambiance ─────────────────────────

/** Lucioles : des points de lumière qui dérivent et scintillent. */
export function Lucioles({ nombre = 34, graine = 1 }: { nombre?: number; graine?: number }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: nombre }, (_, i) => {
        const x = rand(i, graine) * W, y = rand(i, graine + 1) * H;
        const r = 5 + rand(i, graine + 2) * 9, v = 0.4 + rand(i, graine + 3) * 0.9, ph = rand(i, graine + 4) * Math.PI * 2;
        const dx = Math.sin(f * 0.03 * v + ph) * 46, dy = Math.cos(f * 0.024 * v + ph * 1.7) * 34 - f * 0.25 * v;
        const eclat = 0.45 + 0.55 * Math.sin(f * 0.11 * v + ph * 3) ** 2;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: '#fff3c4', boxShadow: `0 0 ${r * 2.2}px ${r * 0.9}px rgb(255 207 112 / .75)`, opacity: eclat, transform: `translate(${dx}px, ${dy}px)` }} />;
      })}
    </AbsoluteFill>
  );
}

/** Rayons de lumière qui tournent lentement derrière un élément. */
export function Rayons({ x, y, opacite = 0.5, taille = 2400 }: { x: number; y: number; opacite?: number; taille?: number }) {
  const f = useCurrentFrame();
  return (
    <div style={{
      position: 'absolute', left: x - taille / 2, top: y - taille / 2, width: taille, height: taille, opacity: opacite, transform: `rotate(${f * 0.25}deg)`,
      background: 'repeating-conic-gradient(rgb(255 226 150 / .55) 0deg 9deg, transparent 9deg 22deg)',
      WebkitMaskImage: 'radial-gradient(circle, #000 0%, rgb(0 0 0 / .5) 30%, transparent 68%)', maskImage: 'radial-gradient(circle, #000 0%, rgb(0 0 0 / .5) 30%, transparent 68%)',
    }} />
  );
}

// ───────────────────────── Passages ─────────────────────────

const DEMI = 14;

/** Éclair : l'écran blanchit (ou se dore) un court instant sur la coupe, à l'image `at`. */
export function Eclair({ at, or = false }: { at: number; or?: boolean }) {
  const t = useCurrentFrame() - at;
  if (t < -6 || t > DEMI) return null;
  return <AbsoluteFill style={{ background: or ? '#fff0b8' : '#fff', opacity: keys(t, [[-6, 0], [-1, 1], [1, 1], [DEMI, 0]]) }} />;
}

/**
 * Passage d'une scène à la suivante, centré sur l'image `at` (la coupe) : le panda traverse l'écran en courant et tire
 * derrière lui une bande de feuillage et de lumière semée de lucioles. À l'image de la coupe, l'écran est entièrement couvert.
 */
export function Passage({ at }: { at: number }) {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < -DEMI || t > DEMI) return null;
  const u = (t + DEMI) / (DEMI * 2);
  const longueur = 3600;
  const tete = -500 + u * (W + longueur + 1000);
  const gauche = tete - longueur;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: gauche, top: -200, width: longueur, height: H + 400, transform: 'skewX(-10deg)', background: `linear-gradient(90deg, #12301f 0%, #2f7a3d 22%, #8cc63f 46%, ${C.ambre} 72%, #fff6d8 100%)`, boxShadow: '0 0 90px rgb(255 240 190 / .85)' }} />
      {Array.from({ length: 18 }, (_, i) => {
        const taille = 110 + rand(i, 5) * 90;
        return (
          <div key={i} style={{ position: 'absolute', left: gauche + rand(i, 3) * longueur, top: rand(i, 4) * (H - 120) + Math.sin(f / 4 + i) * 10 }}>
            <Sprite src="sprites/firefly.webp" cadre={(f + i * 3) % 12} total={12} taille={taille} />
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: tete - 560, top: 300 + Math.sin(f * 1.1) * 12, filter: 'drop-shadow(0 18px 20px rgb(0 0 0 / .4))' }}>
        <Sprite src="sprites/panda_run.webp" cadre={Math.floor(f * 0.55) % 8} total={8} taille={620} />
      </div>
    </AbsoluteFill>
  );
}

// ───────────────────────── Sons ─────────────────────────

/** Volumes de mixage des bruitages, repris du jeu (src/game/audio.ts). */
const MIXAGE: Record<string, number> = {
  jump: 0.3, land: 0.3, land_heavy: 0.45, slide: 0.35, roll: 0.35, bounce: 0.5, step1: 0.14, step2: 0.14, step3: 0.14,
  firefly: 0.3, fragment: 0.55, checkpoint: 0.5, hurt: 0.55, fall: 0.45, splash: 0.5, respawn: 0.4, lantern: 0.5,
  lever: 0.5, door: 0.5, crack: 0.4, collapse: 0.45, wall: 0.55, secret: 0.5, lumi: 0.35, creak: 0.5, thud: 0.5, swipe: 0.45,
  twigs: 0.4, shelter: 0.45, appease: 0.55, chest: 0.5, victory: 0.6, ui_click: 0.35, ui_tap: 0.3, ui_back: 0.35, ui_open: 0.35, ui_start: 0.4,
};

/** Un bruitage du jeu, à l'image `at` de la scène. */
export function Son({ nom, at, volume = 1, vitesse = 1 }: { nom: string; at: number; volume?: number; vitesse?: number }) {
  return (
    <Sequence from={Math.max(0, at)} layout="none">
      <Audio src={staticFile(`sons/${nom}.m4a`)} volume={Math.min(1, (MIXAGE[nom] ?? 0.4) * 1.5 * volume)} playbackRate={vitesse} />
    </Sequence>
  );
}
