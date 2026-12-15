import { hud, useHud } from '../game/store';
import { Dialog } from './Controls';

/** Couleurs des boutons de face, comme sur les manettes (A vert, B rouge, X bleu, Y jaune). */
const FACE = { A: '#4f9d3a', B: '#c8453c', X: '#3b78c4', Y: '#d9a21b' } as const;
/** Symboles PlayStation des mêmes boutons. */
const PS = { A: '✕', B: '○', X: '□', Y: '△' } as const;

/**
 * Manette dessinée (disposition standard) : chaque bouton qui sert porte sa lettre, et la légende dit ce qu'il fait,
 * avec son nom sur une manette PlayStation. Dans Réglages → Jeu → Manette, dans les règles du jeu, et à la première
 * manette branchée (`PadDetected`).
 */
export function PadGuide() {
  const face = (k: keyof typeof FACE, x: number, y: number) => (
    <g key={k}>
      <circle cx={x} cy={y} r={15} fill={FACE[k]} stroke="#2b3a2e" strokeWidth={3} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill="#fff8e8">{k}</text>
    </g>
  );
  return (
    <div className="pad-guide">
      <svg viewBox="0 0 420 250" role="img" aria-label="Manette : croix et stick gauche pour se déplacer, A pour sauter, X pour la lanterne, B ou Y pour ouvrir ou actionner, Start pour la pause">
        {/* Corps de la manette */}
        <path
          d="M95 40 H325 C370 40 398 70 405 120 L415 190 C420 228 385 245 355 222 L310 180 H110 L65 222 C35 245 0 228 5 190 L15 120 C22 70 50 40 95 40 Z"
          fill="#f3e6c8" stroke="#2b3a2e" strokeWidth={4} strokeLinejoin="round"
        />
        {/* Stick gauche */}
        <circle cx={105} cy={95} r={30} fill="#d9c9a3" stroke="#2b3a2e" strokeWidth={3} />
        <circle cx={105} cy={95} r={17} fill="#5b4a36" stroke="#2b3a2e" strokeWidth={2} />
        {/* Croix */}
        <g fill="#5b4a36" stroke="#2b3a2e" strokeWidth={2.5}>
          <path d="M146 142 h22 v20 h20 v22 h-20 v20 h-22 v-20 h-20 v-22 h20 z" />
        </g>
        {/* Stick droit (ne sert pas) */}
        <circle cx={275} cy={170} r={24} fill="#e6d8b6" stroke="#9c8e72" strokeWidth={2.5} />
        {/* Boutons de face */}
        {face('Y', 320, 66)}
        {face('X', 290, 96)}
        {face('B', 350, 96)}
        {face('A', 320, 126)}
        {/* Start */}
        <rect x={228} y={84} width={30} height={14} rx={7} fill="#5b4a36" stroke="#2b3a2e" strokeWidth={2} />
        <text x={243} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill="#2b3a2e">Start</text>
        {/* Select (ne sert pas) */}
        <rect x={162} y={84} width={30} height={14} rx={7} fill="#d9c9a3" stroke="#9c8e72" strokeWidth={2} />
      </svg>
      <ul className="pad-legend">
        <li><b>Croix ou stick gauche</b> Marcher, courir. Bas en courant : glissade ; Bas en l’air : roulade.</li>
        <li><span className="pad-dot" style={{ background: FACE.A }}>A</span><b>A ({PS.A})</b> Sauter (tenir pour sauter plus haut). Bas + A : traverser une plateforme fine.</li>
        <li><span className="pad-dot" style={{ background: FACE.X }}>X</span><b>X ({PS.X})</b> La lanterne.</li>
        <li><span className="pad-dot" style={{ background: FACE.B }}>B</span><b>B ({PS.B}) ou Y ({PS.Y})</b> Ouvrir un coffre, actionner un levier.</li>
        <li><b>Start (Options)</b> Pause.</li>
        <li><b>Dans les menus</b> La croix choisit un bouton, A le valide, B revient en arrière.</li>
      </ul>
    </div>
  );
}

/** À la première manette branchée (une fois), et si la manette est activée, le guide s'ouvre de lui-même (`gamepad.ts`). */
export function PadDetected() {
  const open = useHud(s => s.padGuide);
  const name = useHud(s => s.padName);
  if (!open) return null;
  const close = () => hud.set({ padGuide: false });
  return (
    <Dialog title="Manette détectée" onClose={close}>
      {name && <p className="sub">{name}</p>}
      <PadGuide />
      <p className="set-text">Ce guide reste dans Réglages → Jeu → Manette, où l’on peut aussi couper la manette.</p>
      <button className="primary" autoFocus onClick={close}>C’est parti !</button>
    </Dialog>
  );
}
