// Entrées unifiées : clavier (codes physiques, donc AZERTY et QWERTY) et boutons tactiles.

export type Action = 'left' | 'right' | 'up' | 'down' | 'jump' | 'lantern' | 'interact' | 'pause';

const KEYMAP: Record<string, Action> = {
  ArrowLeft: 'left', KeyA: 'left', // KeyA = touche Q en AZERTY
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up', // KeyW = touche Z en AZERTY
  ArrowDown: 'down', KeyS: 'down',
  Space: 'jump',
  KeyE: 'lantern',
  KeyF: 'interact',
  Escape: 'pause',
};

class Input {
  private keys = new Set<string>();
  private touch = new Set<Action>();
  /** Appuis non encore consommés par la simulation. */
  private pressed = new Map<Action, number>();

  constructor() {
    window.addEventListener('keydown', e => {
      // Sur Mac, une touche tenue pendant un raccourci avec Cmd (capture d'écran, changement de fenêtre) n'envoie jamais
      // son relâchement : le panda continuait d'avancer tout seul. Dès que Cmd entre en jeu, on lâche tout.
      if (e.key === 'Meta' || e.metaKey) { this.keys.clear(); return; }
      const a = KEYMAP[e.code];
      if (!a) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      // Curseurs du panneau : ils gardent leurs flèches. Bouton focalisé : Espace l'active, sans faire sauter.
      if (tag === 'INPUT' || (tag === 'BUTTON' && e.code === 'Space')) return;
      e.preventDefault();
      if (!e.repeat) this.press(a);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', e => { if (e.key === 'Meta') this.keys.clear(); else this.keys.delete(e.code); });
    // La page perd la main (autre fenêtre, autre application, écran verrouillé) : plus rien n'est tenu.
    const releaseAll = () => { this.keys.clear(); this.touch.clear(); };
    window.addEventListener('blur', releaseAll);
    window.addEventListener('pagehide', releaseAll);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') releaseAll(); });
  }

  private press(a: Action) { this.pressed.set(a, (this.pressed.get(a) ?? 0) + 1); }

  /** `press` : un doigt vient de se poser (chaque toucher compte, même si un relâchement précédent s'est perdu). */
  setTouch(a: Action, down: boolean, press = down) {
    if (press) this.press(a);
    if (down) this.touch.add(a); else this.touch.delete(a);
  }

  held(a: Action): boolean {
    if (this.touch.has(a)) return true;
    for (const code of this.keys) if (KEYMAP[code] === a) return true;
    return false;
  }

  /** Vrai une fois par appui. */
  consume(a: Action): boolean {
    const n = this.pressed.get(a) ?? 0;
    if (!n) return false;
    this.pressed.set(a, n - 1);
    return true;
  }

  clearPresses() { this.pressed.clear(); }
}

export const input = new Input();
