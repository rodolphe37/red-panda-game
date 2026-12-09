// Rencontres du chapitre 1 du village (W03-01 à W03-09) : le robot clavier ne joue pas ces niveaux faits main (ils n'ont
// pas de parcours écrit). Ce petit joueur vérifie chaque ennemi du village là où il est posé : il part quelques tuiles
// avant lui, sur son plancher, n'utilise que les touches du jeu, et doit passer sans dégât, quel que soit le moment où il
// part (`waits`, en pas de 1/60 s). Dans l'aperçu : `const r = await import('/tools/robot/rencontres.js'); await r.all()`.
import { load } from './robot.js';

const DT = 1 / 60, TILE = 48;
const KEYS = { left: 'ArrowLeft', right: 'ArrowRight', down: 'ArrowDown', jump: 'Space' };
const VILLAGE = ['puppet', 'beetle', 'paperbird', 'windbag'];

function keys() {
  const held = {};
  const set = (k, on) => {
    if (!!held[k] === !!on) return;
    held[k] = !!on;
    window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: KEYS[k], key: KEYS[k], bubbles: true }));
  };
  return { set, release: () => Object.keys(held).forEach(k => set(k, false)) };
}

/** Une rencontre : la stratégie d'un joueur prudent devant cet ennemi ; `true` si le panda est passé sans dégât. */
async function meet(id, index, wait) {
  await load(id);
  const L = window.__level, p = L.player, e = L.enemies[index];
  const lo = e.def.minX ?? e.def.x, hi = e.def.maxX ?? e.def.x;
  L.paused = true;
  // Le plancher de l'ennemi : ses bouts, pour partir et arriver dessus sans tomber dans un trou.
  const row = Math.round(e.def.y / TILE), col = Math.floor(e.def.x / TILE);
  let c0 = col, c1 = col;
  while (c0 > 0 && L.world.solid(c0 - 1, row) && !L.world.solid(c0 - 1, row - 1)) c0--;
  while (c1 < L.world.cols - 1 && L.world.solid(c1 + 1, row) && !L.world.solid(c1 + 1, row - 1)) c1++;
  p.x = Math.max(c0 * TILE + 4, lo - 5 * TILE); p.y = e.def.y - p.h - 1; p.vx = 0; p.vy = 0;
  for (let n = 0; n < wait; n++) L.stepSim(DT);
  const k = keys(), hurts = L.hurts, goal = Math.min(hi + 3 * TILE, (c1 + 1) * TILE - 30);
  let n = 0, held = false;
  const ring = [];
  for (; n < 20 / DT && p.centerX < goal; n++) {
    const dx = e.x - p.centerX;
    let right = true, down = false, jump = false;
    if (e.mode === 'shelter') { /* il dort : on passe */ }
    else if (e.kind === 'beetle') {
      // Il s'éloigne : on le suit de loin, jusqu'à ce qu'il revienne ; il vient vers nous : on saute par-dessus.
      if (e.dir > 0 && dx > 0 && dx < 140 && p.onGround) right = false;
      jump = e.dir < 0 && dx > 0 && dx < 85 && p.onGround;
    }
    else if (e.kind === 'puppet') {
      // Attendre qu'il soit remonté, puis passer dessous sans s'arrêter.
      if (dx > 45 && dx < 110 && !(e.mode === 'move' && e.timer > 0.6)) right = false;
    } else if (e.kind === 'windbag') {
      // Accroupi pendant qu'il se gonfle et souffle ; par-dessus d'un saut quand il se repose.
      if (dx > 0 && dx < 240 && (e.mode === 'warn' || e.mode === 'dash')) { right = false; down = true; }
      jump = dx > 0 && dx < 75 && p.onGround && (e.mode === 'rest' || e.mode === 'move');
    } else if (e.kind === 'paperbird') {
      // Accroupi et immobile tant qu'il passe à portée ; sinon on avance.
      // (au-dessus de lui, qui vient vers lui, ou qui bat des ailes juste devant lui à un bout de son vol).
      const coming = (e.mode === 'move' || (e.mode === 'rest' && e.timer < 0.5)) && Math.sign(e.dir) !== Math.sign(dx);
      const near = Math.abs(dx) < 50 || (Math.abs(dx) < 150 && coming) || (dx > 0 && dx < 90 && e.mode === 'rest');
      if (near) { right = false; down = true; }
    }
    // Accroché par mégarde à une corde en attendant : on saute pour la lâcher.
    if (p.state === 'climb') { jump = !held; right = true; }
    // Un saut se tient jusqu'en haut de sa course (saut entier), comme le ferait un joueur.
    if (!p.onGround && p.vy < 0 && held) jump = true;
    held = jump;
    k.set('right', right); k.set('down', down); k.set('jump', jump);
    L.stepSim(DT);
    if (n % 3 === 0) { ring.push(`${n} p${Math.round(p.x)}-${Math.round(p.x + p.w)} b${Math.round(p.bottom)} vy${Math.round(p.vy)} [${right ? 'R' : ''}${down ? 'D' : ''}${jump ? 'J' : ''}] e${Math.round(e.x)} ${e.mode}^${Math.round(e.hop)}`); if (ring.length > 12) ring.shift(); }
    if (L.hurts !== hurts) break;
  }
  k.release();
  L.paused = false;
  return { ok: L.hurts === hurts && p.centerX >= goal, hurt: L.hurts !== hurts, x: Math.round(p.centerX / TILE * 10) / 10, mode: e.mode, why: ring.join('\n') };
}

/** Tous les ennemis du village dans W03-01 à W03-09, à plusieurs moments de départ. */
/** Une rencontre seule, avec les dernières secondes avant un dégât. */
export const one = meet;

export async function all(ids = ['w03-01', 'w03-02', 'w03-03', 'w03-04', 'w03-05', 'w03-06', 'w03-07', 'w03-08', 'w03-09'], waits = [0, 23, 51, 88, 131, 170]) {
  const out = [];
  for (const id of ids) {
    await load(id);
    const list = window.__level.enemies.map((e, i) => [e.kind, i]).filter(([kind]) => VILLAGE.includes(kind));
    for (const [kind, i] of list) {
      const res = [];
      for (const w of waits) res.push(await meet(id, i, w));
      const bad = res.filter(r => !r.ok);
      out.push(`${id} ${kind}#${i} : ${res.length - bad.length}/${res.length}` + (bad.length ? ' — ' + bad.map(r => `${r.hurt ? 'touché' : 'pas passé'} x${r.x} ${r.mode}`).join(', ') : ''));
    }
  }
  return out.join('\n');
}
