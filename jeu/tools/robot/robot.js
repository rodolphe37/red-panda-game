// Robot clavier de contrôle des niveaux (guide § 10.11). Il joue comme un joueur : il n'envoie au jeu que des touches
// (flèches, Espace, E, F), il lit ce qu'un joueur voit (où sont les ennemis et ce qu'ils annoncent, où en est un
// cristal-pilon, si un pont est allumé), et il suit le parcours écrit par les tronçons (`level.plan`). Il ne touche ni
// à la physique ni à l'état du jeu : la simulation avance par `stepSim(1/60)`, celle du jeu.
//
// Dans l'aperçu de développement (`npm run dev`, puis `?niveau=w02-11&tout=1`), dans la console :
//   const robot = await import('/tools/robot/robot.js');
//   await robot.run({ style: 'lanterne' });            // une partie
//   await robot.run({ style: 'sauteur', delay: 7 });   // réactions retardées de 2 à 4 pas (7 : graine du tirage)
//   await robot.run({ style: 'fonceur', wait: 51 });   // part après 51 pas d'attente (ennemis ailleurs dans leur cycle)
//   await robot.campaign(['w02-11', 'w02-12']);        // tous les styles, avec et sans retard, cinq moments de départ
//
// Styles : « lanterne » calme chaque ennemi avec la lanterne et attend le bon moment ; « sauteur » passe les ennemis en
// sautant, en les appâtant ou en s'accroupissant, et ne sort la lanterne que là où le niveau l'exige ou quand la place
// manque pour prendre son élan (un ennemi juste derrière un cristal-pilon) ; « fonceur » prend ce qui va le plus vite,
// n'attend que le strict nécessaire et laisse les détours (fragments).
//
// Autres options de `run` : `why: true` rend les secondes qui précèdent chaque dégât ; `trace: 60` une ligne par
// seconde ; `watch: 2` affiche la partie pendant qu'elle se joue ; `until: L => …` s'arrête sur une situation (capture
// d'écran) ; `max` borne la durée en secondes. `line(r)` résume une partie en une ligne.

const DT = 1 / 60;
const TILE = 48;
const SPEED = 220;
const KEYS = { left: 'ArrowLeft', right: 'ArrowRight', down: 'ArrowDown', jump: 'Space', lantern: 'KeyE', interact: 'KeyF' };
const FOE_HALF = { roncebulle: 17, snail: 16, branchotin: 15, eclatillon: 15, crab: 17, shade: 14, top: 15, slug: 14, mole: 17, hog: 16, crow: 14, squirrel: 15, spider: 17, puppet: 16, beetle: 16, paperbird: 14, windbag: 16 };
/** Ennemis qui vont et viennent sans s'arrêter devant le panda (vitesse en u/s) : on les saute quand ils viennent vers soi. */
const PATROL = { roncebulle: 74, snail: 26, beetle: 96 };
/** Marée de la lagune (même cycle que le jeu, `LevelScene`) : marée basse, montée, marée haute, descente (s). */
const TIDE = [3.4, 1.2, 2.2, 1.4];
/** Ce qui reste de la marée basse (s) au temps `t` de son cycle ; 0 si l'eau est déjà dans le bassin. */
const tideCalm = t => { const c = TIDE.reduce((a, b) => a + b), u = ((t % c) + c) % c; return u < TIDE[0] ? TIDE[0] - u : u > c - 0.15 ? TIDE[0] + c - u : 0; };

const scene = () => window.__level;
/** Un ennemi vu en secondes vraies : `timer` et `cool` divisés par `fs` (même objet à chaque appel, pour les comparaisons). */
const REAL = new WeakMap();
function realTime(e, fs) {
  let v = REAL.get(e);
  if (!v) { v = new Proxy(e, { get: (t, k) => (k === 'timer' || k === 'cool' ? t[k] / fs : t[k]) }); REAL.set(e, v); }
  return v;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Clavier simulé. `delay` : chaque changement de touche arrive 2 à 4 pas après la décision (un joueur qui réagit). */
class Keyboard {
  constructor(delay) {
    this.rnd = delay ? mulberry32(delay) : null;
    this.want = {}; this.down = {}; this.queue = []; this.step = 0; this.last = {};
    // Quand la fenêtre perd la main, le jeu lâche toutes les touches (voulu : une touche ne reste pas enfoncée seule).
    // Un vrai clavier, lui, répète les touches encore tenues : au pas suivant, le robot fait de même.
    this.lost = false;
    this.onBlur = () => { this.lost = true; };
    this.onHide = () => { if (document.visibilityState !== 'visible') this.lost = true; };
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('pagehide', this.onBlur);
    document.addEventListener('visibilitychange', this.onHide);
  }
  set(name, on) {
    if (!!this.want[name] === !!on) return;
    this.want[name] = !!on;
    const lag = this.rnd ? 2 + Math.floor(this.rnd() * 3) : 0;
    // Les changements d'une même touche gardent leur ordre.
    const at = Math.max(this.step + lag, (this.last[name] ?? 0) + 1);
    this.last[name] = at;
    this.queue.push({ at, name, on: !!on });
  }
  flush() {
    this.queue = this.queue.filter(q => {
      if (q.at > this.step) return true;
      if (!!this.down[q.name] !== q.on) {
        this.down[q.name] = q.on;
        window.dispatchEvent(new KeyboardEvent(q.on ? 'keydown' : 'keyup', { code: KEYS[q.name], key: KEYS[q.name], bubbles: true }));
      }
      return false;
    });
    if (this.lost) {
      this.lost = false;
      for (const name of Object.keys(KEYS)) if (this.down[name]) window.dispatchEvent(new KeyboardEvent('keydown', { code: KEYS[name], key: KEYS[name], bubbles: true, repeat: true }));
    }
    this.step++;
  }
  /** Plus aucun changement de touche en route : ce que les doigts font est ce que le robot a décidé. */
  settled() { return this.queue.length === 0; }
  /** Touches tenues, pour le journal. */
  held() { return Object.keys(this.down).filter(k => this.down[k]).join('+'); }
  releaseAll() {
    for (const name of Object.keys(KEYS)) if (this.down[name]) window.dispatchEvent(new KeyboardEvent('keyup', { code: KEYS[name], key: KEYS[name], bubbles: true }));
    this.down = {}; this.want = {}; this.queue = [];
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('pagehide', this.onBlur);
    document.removeEventListener('visibilitychange', this.onHide);
  }
}

/** Ce que le robot lit du niveau, comme un joueur regarde l'écran. */
class Eyes {
  constructor(L) { this.L = L; this.p = L.player; this.w = L.world; this.last = new Map(); this.pv = new Map(); }
  /** Vitesse de chaque plateforme mobile, vue d'un pas à l'autre (comme un joueur voit une nacelle s'éloigner). */
  track() {
    for (const pl of this.w.platforms) {
      const was = this.last.get(pl);
      this.pv.set(pl, was === undefined ? 0 : (pl.x - was) / DT);
      this.last.set(pl, pl.x);
    }
  }
  get cx() { return this.p.centerX; }
  get feet() { return this.p.bottom; }

  /**
   * Hauteur du premier appui sous le point (sol ou plateforme allumée), à partir de `fromY` ; `null` : le vide ou l'eau.
   * `tau` : dans combien de secondes on y sera (une plateforme mobile qui s'en va d'ici là ne compte pas).
   */
  support(x, fromY = this.feet, tau = 0) {
    let best = null;
    const col = Math.floor(x / TILE);
    for (let r = Math.max(0, Math.floor((fromY - 6) / TILE)); r < this.w.rows; r++) {
      if (this.w.solid(col, r)) { if (r * TILE >= fromY - 6) best = r * TILE; else best = fromY; break; }
    }
    for (const pl of this.w.platforms) {
      // Une plateforme mobile ne compte que si elle est sous ce point maintenant ET quand on y sera : elle peut partir,
      // pas arriver plus tôt qu'elle n'arrive (une nacelle ralentit au bout de sa course). Un radeau ou une nacelle qui
      // va et vient est lu sur son propre rythme, comme un joueur sait qu'il repart après sa pause au bord : arrêté au
      // bout de sa course, sa vitesse du moment ne dit pas qu'il s'en va.
      const m = tau ? this.mover(pl) : null;
      const px = m ? this.moverX(m, tau) - m.w / 2 : pl.x + (tau ? (this.pv.get(pl) ?? 0) * tau : 0);
      if (pl.off || x < Math.max(pl.x, px) || x > Math.min(pl.x, px) + pl.w || pl.y < fromY - 6) continue;
      // Eau sous la bulle d'air (nappe, bassin à marée) : depuis la rive, elle ne porte que si la bulle dure jusqu'à l'autre
      // bord, comme un joueur voit qu'elle clignote (W08-12 : une bulle lancée sur une crevette, presque finie, menait au
      // milieu de la nappe du radeau). Déjà à flot, on continue.
      if (tau && this.afloatOn(pl) && !this.afloatOn(this.p.platform)) {
        const dir = Math.sign(x - this.cx) || 1, rest = dir > 0 ? pl.x + pl.w - x : x - pl.x;
        if ((this.L.bubbleT ?? 0) < tau + rest / SPEED + 0.25) continue;
      }
      if (best === null || pl.y < best) best = pl.y;
    }
    // Eau : on y tombe dès qu'on passe sous sa surface (`LevelScene`, chute dans l'eau) ; un appui plus bas n'en est pas un.
    // Dans un niveau ordinaire, rien n'est sous l'eau ; sur la carte bonus, l'étage d'en dessous passe sous le bassin.
    if (best !== null) {
      for (const wa of this.L.waters ?? []) {
        const d = wa.def;
        if (x >= d.x && x <= d.x + (d.w ?? 0) && d.y >= fromY - 6 && best > d.y + 16) return null;
      }
    }
    return best;
  }

  /** Surface d'eau qui ne porte que dans la bulle d'air : nappe (`floats`) ou bassin à marée. */
  afloatOn(pl) { return !!pl && ((this.L.floats ?? []).includes(pl) || (this.L.tides ?? []).some(td => td.plat === pl)); }

  /** Plateforme mobile (radeau, nacelle) dont `pl` est le plancher ; `null` pour les autres. */
  mover(pl) {
    if (!this.movers) this.movers = new Map((this.L.movers ?? []).map(m => [m.plat, m]));
    const m = this.movers.get(pl);
    return m && !m.asleep && m.def.dx ? m : null;
  }
  /** Milieu du plancher d'une plateforme mobile dans `tau` secondes (même mouvement que le jeu). */
  moverX(m, tau) {
    const k = 0.5 - 0.5 * Math.cos(((m.t + tau) / (m.def.period ?? 5)) * Math.PI * 2);
    return m.def.x + (m.def.dx ?? 0) * k;
  }

  /** Mur devant le panda à hauteur de corps. */
  wall(x) { return this.w.solid(Math.floor(x / TILE), Math.floor((this.feet - 20) / TILE)); }

  crushers() { return this.L.crushers; }
  /** Rafales des îles-nuages : où en est chaque panneau (calme, frémit, souffle), comme un joueur le voit. */
  gusts() { return this.L.gusts ?? []; }
  /** Zone d'une rafale. */
  gustZone(g) { return [g.def.minX ?? g.def.x - 200, g.def.maxX ?? g.def.x + 200]; }
  /**
   * Le vent laisse-t-il passer de `a` à `b` pendant les `t` secondes à venir ? Faux si une rafale dont la zone touche
   * le trajet, à hauteur des pieds, souffle, frémit, ou va frémir d'ici là.
   */
  gustSafe(a, b, t) {
    const lo = Math.min(a, b), hi = Math.max(a, b);
    return this.gusts().every(g => {
      const [x0, x1] = this.gustZone(g);
      if (x1 < lo || x0 > hi || Math.abs(g.def.y - this.feet) > 60) return true;
      return g.mode === 'calm' && g.timer > t;
    });
  }
  /** Course du cristal dans `tau` secondes : la même horloge que le jeu, lue comme un joueur lit son rythme. */
  crusherDrop(c, tau) {
    const period = c.def.period ?? 3, travel = c.def.h ?? 150;
    // Pendule du sanctuaire (`kind` 4) : 1 quand sa boule passe en bas de sa course, à hauteur du panda (LevelScene,
    // PEND_SWING et PEND_LOW).
    if (c.def.kind === 4) return Math.abs(0.96 * Math.sin(((((c.t + tau) % period) + period) % period) / period * Math.PI * 2)) < 0.29 ? 1 : 0;
    const fallT = travel / 1050, riseT = travel / 130;
    const upT = Math.max(0.2, period - 0.6 - fallT - 0.5 - riseT);
    const t = (((c.t + tau) % period) + period) % period;
    if (t < upT + 0.6) return 0;
    if (t < upT + 0.6 + fallT) return travel * (t - upT - 0.6) / fallT;
    if (t < upT + 0.6 + fallT + 0.5) return travel;
    return travel * (1 - (t - upT - 0.6 - fallT - 0.5) / riseT);
  }
  /** Le cristal reste-t-il au-dessus de la hauteur `headY` de `t0` à `t1` secondes d'ici ? Coulée de lave et jet de
   *  vapeur des forges (`kind` 2 et 3) : ils brûlent sur toute leur hauteur dès qu'ils sortent ; seul compte qu'ils soient
   *  rentrés tout le temps du passage. */
  crusherSafe(c, t0, t1, headY) {
    if (c.def.kind === 2 || c.def.kind === 3 || c.def.kind === 4) {
      for (let t = Math.max(0, t0); t <= t1; t += 0.03) if (this.crusherDrop(c, t) > 0) return false;
      return true;
    }
    const limit = headY - 14 - (c.def.y + 126);
    for (let t = Math.max(0, t0); t <= t1; t += 0.03) if (this.crusherDrop(c, t) > limit) return false;
    return true;
  }
  /**
   * Un saut de `x0` à `x1` (au sol à `feet`), parti dans `t0` s, passe-t-il sous le cristal sans le toucher ? On suit le
   * panda en l'air (saut complet, 0,72 s, à vitesse constante de `x0` à `x1`) et la pointe du cristal au même instant,
   * avec la boîte qui blesse dans le jeu (40 u de large, la moitié basse du cristal) et une marge.
   */
  crusherJumpSafe(c, x0, x1, t0, feet) {
    // Demi-largeur de ce qui blesse, plus celle du panda et une marge : cristal et piston 20, coulée 13, jet de vapeur 22.
    const v = 540, g = 1500, air = 2 * v / g, half = c.def.kind === 4 ? this.crushReach(c) : 15 + (c.def.kind === 2 ? 13 : c.def.kind === 3 ? 22 : 20) + 8;
    for (let k = -0.1; k <= air + 0.1; k += 0.02) {
      const tau = Math.min(Math.max(k, 0), air);
      const x = x0 + (x1 - x0) * tau / air;
      if (Math.abs(x - c.def.x) >= half) continue;
      const bottom = feet - (v * tau - g / 2 * tau * tau), top = bottom - 46;
      if (c.def.kind === 2 || c.def.kind === 4) { if (this.crusherDrop(c, t0 + k) > 0) return false; continue; }
      if (c.def.kind === 3) { if (bottom > c.def.y - this.crusherDrop(c, t0 + k) - 10 && this.crusherDrop(c, t0 + k) > 0) return false; continue; }
      const tip = c.def.y + this.crusherDrop(c, t0 + k) + 126;
      if (top < tip + 10 && bottom > tip - 63 - 10) return false;
    }
    return true;
  }
  /**
   * Pendule (`kind` 4) : le panda, debout, qui part de `x0` dans `t0` s et marche vers `dir` à la vitesse `speed`, passe-t-il
   * sous la boule sans la toucher ? On suit la boule au même instant, avec la même géométrie que le jeu (LevelScene,
   * PEND_SWING, PEND_PIVOT, PEND_R : tige de `def.h` u, boîte de 0,85 × 22 u de rayon), et une marge.
   */
  pendulumClear(c, x0, dir, t0, speed, feet) {
    const period = c.def.period ?? 3, len = c.def.h ?? 196, r = 22 * 0.85 + 8;
    const reach = this.crushReach(c);
    for (let k = 0; k <= 3; k += 0.02) {
      const x = x0 + dir * speed * k;
      if ((x - c.def.x) * dir > reach) break;
      const a = 0.96 * Math.sin(((((c.t + t0 + k) % period) + period) % period) / period * Math.PI * 2);
      const bx = c.def.x + len * Math.sin(a), by = c.def.y + 12 + len * Math.cos(a);
      if (Math.abs(bx - x) < 15 + r && by + r > feet - 46 && by - r < feet) return false;
    }
    return true;
  }
  /** Demi-largeur de la place qu'un pilon interdit au panda (u) : 40 sous un cristal, un piston, une coulée ou un jet ;
   *  sous un pendule, la course de sa boule quand elle descend à hauteur du panda (54 u de part et d'autre, tige de 220 u),
   *  son rayon (19 u), le panda (15) et une marge. */
  crushReach(c) { return c.def.kind === 4 ? 96 : 40; }
  /** Stalactites encore accrochées (ou qui tremblent). */
  drops() { return this.L.spikes.filter(s => s.drop && s.drop.mode !== 'gone'); }
  // Mode Difficile : les minuteries des ennemis s'écoulent `foeSpeed` fois plus vite ; le robot les lit en secondes vraies
  // (comme un joueur voit l'écureuil retomber plus tôt).
  foes() { const fs = this.L.foeSpeed ?? 1; return fs === 1 ? this.L.enemies : this.L.enemies.map(e => realTime(e, fs)); }
  zone(e) { return [e.def.minX ?? e.def.x - 96, e.def.maxX ?? e.def.x + 96]; }
  sameFloor(e) { return Math.abs(this.feet - e.def.y) < 70; }
}

/** Étape de la visite d'une pièce secrète qui se fait dans la pièce (à droite du niveau) : jamais un point de reprise. */
function roomSide(L, s) {
  return !!s.room && !!L.level.room && s.x >= L.level.room.cut * 48;
}

class Robot {
  constructor(opts) {
    this.style = opts.style ?? 'lanterne';
    this.kb = new Keyboard(opts.delay ?? 0);
    this.delayed = !!opts.delay;
    this.L = scene();
    this.eyes = new Eyes(this.L);
    // Carte bonus : `route` choisit l'étage (haut, milieu, bas) ; sinon, le parcours du niveau.
    this.plan = ((opts.route && this.L.level.routes?.[opts.route]) || this.L.level.plan || []).filter(s => !(this.style === 'fonceur' && s.opt));
    this.i = 0; this.sub = 0; this.t = 0; this.note = '';
    this.deaths = 0; this.tap = {}; this.again = null; this.memo = {};
  }
  get p() { return this.L.player; }

  // ── Touches ──
  keys(k) {
    for (const name of ['left', 'right', 'down', 'jump']) this.kb.set(name, !!k[name]);
  }
  /** Appui bref (lanterne, coffre). */
  press(name) { this.tap[name] = 3; }
  /** Double appui bref sur la lanterne (bulle d'air de la lagune) : un second appui quelques pas après le premier. */
  pressTwice(name) { this.tap[name] = 3; this.again = { name, in: 4 }; }
  lanternReady() { return this.p.lanternCooldown <= 0.001; }

  // ── Endroits où l'on peut s'arrêter sans risque ──
  /** Recule `x` (dans le sens contraire de `dir`) jusqu'à un endroit sûr pour attendre. */
  safeHold(x, dir, back = false) {
    const e = this.eyes;
    for (let n = 0; n < 40; n++) {
      const bad = e.crushers().some(c => Math.abs(c.def.x - x) < e.crushReach(c) + 20)
        || e.drops().some(s => Math.abs(s.def.x - x) < 72)
        || e.foes().some(f => {
          if (!e.sameFloor(f) || f.mode === 'shelter') return false;
          const [a, b] = e.zone(f);
          if (f.kind === 'mole') return x > a - 44 && x < b + 44;
          if (f.kind === 'shade') return x > a - 30 && x < b + 30;
          // Sous l'araignée, on ne s'arrête jamais : elle descend sur qui attend.
          if (f.kind === 'spider') return Math.abs(x - f.x) < 92;
          return x > a - 40 && x < b + 40;
        })
        || e.support(x) === null || Math.abs((e.support(x) ?? 0) - e.feet) > 8;
      // Quand on recule, on ne passe pas un trou : on s'arrête à son bord, avec de quoi glisser un peu en s'arrêtant
      // (de là, on laisse l'ennemi charger dans le vide, puis on saute par-dessus, comme un joueur).
      if (back && (e.support(x - dir * 30) ?? Infinity) > e.feet + 8) return x;
      if (!bad) return x;
      x -= dir * 16;
    }
    return x;
  }

  /**
   * La place libre devant l'ennemi `f` : du dernier danger laissé derrière soi (cristal-pilon, autre ennemi) au bord de
   * son trajet. Rend `[depuis, jusqu'à]` dans le sens de la marche ; quand il n'y a pas de quoi s'y tenir, l'endroit
   * est serré : on ne peut ni attendre là, ni y prendre son élan.
   */
  room(f, dir) {
    const e = this.eyes;
    const [za, zb] = e.zone(f);
    const near = (dir > 0 ? za : zb) - dir * 44;
    let back = near - dir * 400;
    for (const c of e.crushers()) {
      // Le cristal pend du plafond : il compte s'il descend jusqu'au sol où marche l'ennemi.
      if (c.def.y > f.def.y || c.def.y + 126 + (c.def.h ?? 150) < f.def.y - 60) continue;
      const edge = c.def.x + dir * (e.crushReach(c) + 22);
      if ((near - c.def.x) * dir > 0 && (edge - back) * dir > 0) back = edge;
    }
    for (const g of e.foes()) {
      if (g === f || g.kind === 'mole' || Math.abs(g.def.y - f.def.y) > 40) continue;
      const [a, b] = e.zone(g);
      const edge = (dir > 0 ? b : a) + dir * 44;
      if ((near - (dir > 0 ? a : b)) * dir > 0 && (edge - back) * dir > 0) back = edge;
    }
    // Ni dans l'eau ni dans un trou : on n'attend pas au-delà du dernier sol ferme avant lui (le panda qui retombe d'un saut
    // juste au bord d'une mare reculerait dedans en freinant).
    for (let x = near; (x - back) * dir > 0; x -= dir * 8) {
      const s = e.support(x - dir * 16, f.def.y);
      if (s === null || s > f.def.y + 6) { back = x + dir * 8; break; }
    }
    return [back, near];
  }
  tight(f, dir) { const [a, b] = this.room(f, dir); return (b - a) * dir < 70; }
  /** Où attendre l'ennemi `f` : à 150 u de lui si possible, hors de son trajet, sans repasser sous ce qu'on a franchi. */
  waitSpot(f, dir, far = 150) {
    const [back, near] = this.room(f, dir);
    let x = f.x - dir * far;
    if ((x - near) * dir > 0) x = near;
    if ((x - back) * dir < 0) x = back;
    return x;
  }

  /** S'arrêter à `x` (y revenir si on l'a dépassé). Rend vrai une fois posé. */
  holdAt(x, crouch = false) {
    const p = this.p, d = x - p.centerX;
    // On lâche la touche assez tôt pour s'arrêter sur place : distance de freinage, plus le temps de réaction.
    const brake = p.vx * p.vx / 4000 + Math.abs(p.vx) * (this.delayed ? 0.07 : 0);
    const tol = this.delayed ? 13 : 9;
    const moving = p.vx * d > 0;
    if (Math.abs(d) > (moving ? brake + 3 : tol)) { this.keys({ left: d < 0, right: d > 0 }); return false; }
    this.keys({ down: crouch });
    return Math.abs(p.vx) < 30 && Math.abs(d) <= tol + 4;
  }

  // ── Marcher vers `x` en lisant les dangers ; rend 'go' (on avance), 'hold' (on attend) ou 'done' ──
  walk(x, o = {}) {
    const e = this.eyes, p = this.p, cx = p.centerX;
    const dir = x >= cx ? 1 : -1;
    if (Math.abs(x - cx) <= (o.near ?? 7)) return 'done';
    const lag = this.delayed ? 0.07 : 0;
    if (!p.onGround) {
      // En l'air (on descend d'une corniche) : on ne se laisse pas porter au-dessus du vide ou de l'eau.
      const fall = Math.sqrt(2 * Math.max(0, (e.support(cx) ?? e.feet + 200) - e.feet) / 1500);
      const land = cx + p.vx * (fall + lag) + dir * 20;
      if (e.support(land) === null || e.support(cx + dir * 24) === null) this.keys({ left: p.vx > 40, right: p.vx < -40 });
      else this.keys({ left: dir < 0, right: dir > 0 });
      return 'go';
    }

    // Gardien de passage : tant qu'il n'est pas apaisé, c'est lui qu'on regarde.
    const ward = this.faceWarden(dir);
    if (ward) return ward;

    // Taupe qui va surgir sous les pattes, ou déjà sortie juste devant : on s'écarte, on ne reste jamais dessus.
    for (const f of e.foes()) {
      if (f.kind !== 'mole' || !e.sameFloor(f)) continue;
      const d = (f.x - cx) * dir;
      // Serpent des sables, hermine des congères : il sort devant et se jette sur un panda à moins de 170 u ; on reste
      // hors de sa portée jusqu'à ce qu'il replonge, puis on passe pendant qu'il reste sous le sable (sous la neige).
      if (f.species === 'snake' || f.species === 'stoat') {
        // Il gratte sous nos pattes ou derrière : on file, son bond ne nous rattrapera pas.
        if (f.mode === 'warn' && d < 30) continue;
        if ((f.mode === 'warn' || f.mode === 'dash') && d > -40 && d < 250 + SPEED * (f.mode === 'warn' ? f.timer : 0)) {
          // Déjà hors de sa portée : on s'arrête là. Reculer jusqu'au bord de sa ronde ramènerait sur une autre, derrière
          // (W07-14 en Difficile : deux hermines à deux cases, la seconde se poste plus vite devant).
          this.note = f.species === 'snake' ? 'le serpent va bondir' : 'l\'hermine va bondir'; this.holdAt(d > 200 ? cx : this.safeHold(f.x - dir * 240, dir)); return 'hold';
        }
        continue;
      }
      if (f.mode === 'dash' && d > -20 && d < 76) { this.note = 'taupe sortie'; this.holdAt(this.safeHold(f.x - dir * 84, dir)); return 'hold'; }
      // Elle gratte sous le sol : elle sortira là. On ne marche pas dessus, sauf si l'on est déjà passé avant sa sortie.
      if (f.mode === 'warn' && d > -34 && d < 110) {
        const pass = (d + 36) / SPEED + lag + 0.08;
        if (d < 40 && (pass < f.timer || d < 0)) continue;
        this.note = 'la taupe gratte'; this.holdAt(this.safeHold(f.x - dir * 84, dir)); return 'hold';
      }
    }

    // Rafales (îles-nuages) : debout dans le vent, on s'accroupit et on attend le calme ; on n'entre dans la zone que si
    // le calme dure le temps de la traverser (ou d'arriver où l'on va).
    for (const g of e.gusts()) {
      if (Math.abs(g.def.y - e.feet) > 8) continue;
      const [x0, x1] = e.gustZone(g);
      if (cx > x0 && cx < x1) {
        if (g.mode !== 'calm' || g.timer < 0.2 + lag) { this.note = 'accroupi contre le vent'; this.keys({ down: true }); return 'hold'; }
        continue;
      }
      const ent = dir > 0 ? x0 : x1, ext = dir > 0 ? x1 : x0, d = (ent - cx) * dir;
      if (d < -4 || d > 70 || (x - ent) * dir <= 0) continue;
      const cross = (d + Math.min(Math.abs(x - ent), Math.abs(ext - ent)) + 20) / SPEED + 0.35 + lag;
      if (g.mode !== 'calm' || g.timer < cross) { this.note = 'attend le calme du vent'; this.keys({}); return 'hold'; }
    }

    // Ennemis au sol devant, selon le style.
    const foe = this.foeAhead(dir, x);
    if (foe) {
      const act = this.faceFoe(foe, dir);
      if (act) return act;
    }

    // Cristaux-pilons : on ne s'engage que si le cristal reste en haut tout le temps du passage.
    for (const c of e.crushers()) {
      const ahead = (c.def.x - cx) * dir, reach = e.crushReach(c);
      // À moins de 40 u du cristal on est dessous : on ne s'y arrête plus (sous la course d'un pendule, de même).
      if (ahead < reach || ahead > 420 + reach - 40 || (x - c.def.x) * dir < -30) continue;
      const hold = this.safeHold(c.def.x - dir * (reach + 24), dir);
      const tin = Math.max(0, (ahead - reach) / SPEED - 0.1), tout = (ahead + reach) / SPEED + 0.16 + lag + (this.style === 'fonceur' ? 0 : 0.12);
      // Sous un pendule, on suit sa boule pas à pas : on passe derrière elle, quand elle remonte de l'autre côté. Le panda à
      // l'arrêt repart un peu plus lentement (il accélère) : on compte une vitesse moindre et le temps de réaction.
      const clear = c.def.kind === 4
        ? e.pendulumClear(c, cx, dir, lag, Math.abs(p.vx) > 150 ? SPEED : 170, e.feet) && e.pendulumClear(c, cx, dir, lag + 0.12, Math.abs(p.vx) > 150 ? SPEED : 170, e.feet)
        : e.crusherSafe(c, tin, tout, e.feet - 46);
      if (!clear) {
        this.note = 'pilon';
        // Encore loin de l'endroit où l'attendre : on y marche, mais en lisant l'appui devant (on peut être sur un
        // radeau qui n'a pas encore touché la rive).
        if ((hold - cx) * dir > 12) break;
        this.holdAt(hold);
        return 'hold';
      }
      break;
    }

    // Appui devant : on n'avance pas dans le vide (pont éteint, plateforme mobile au loin).
    // Un trou de moins de 24 u se franchit en marchant (le panda en fait 30 : le bord d'un pont de cordes du village est à
    // 20 et 22 u des planchers) ; plus large, on s'arrête avant. Une plateforme mobile est lue là où elle sera quand le
    // panda y arrivera : une nacelle qui s'éloigne ouvre le trou pendant qu'on marche.
    const look = 24 + Math.abs(p.vx) * (0.06 + lag);
    const pace = Math.max(120, Math.abs(p.vx));
    let hole = null, gap = 0;
    for (let d = 6; d <= look + 44; d += 4) {
      if (e.support(cx + dir * d, e.feet, d / pace + lag) === null) { if (hole === null) { if (d > look) break; hole = d; } gap = d + 4 - hole; }
      else if (hole !== null) break;
    }
    if (hole !== null && gap > 24) { this.note = 'vide'; this.keys({}); return 'hold'; }
    this.keys({ left: dir < 0, right: dir > 0 });
    return 'go';
  }

  /**
   * Gardien de passage (`scenes/Warden.ts`), dans sa clairière fermée par un voile : on s'écarte de la marque de son
   * piqué ou de son bond, on se baisse quand il va charger à hauteur de tête ; posé, fatigué, on va le calmer à la
   * lanterne. Le voile ne s'ouvre qu'une fois apaisé. Rend `null` hors d'une clairière dont le gardien est éveillé.
   */
  faceWarden(dir) {
    const p = this.p, cx = p.centerX;
    const w = (this.L.wardens ?? []).find(v => v.state !== 'calm' && cx > v.minX - 60 && cx < v.maxX + 20 && Math.abs(p.bottom - v.g) < 100);
    if (!w || w.state === 'sleep') return null;
    const lag = this.delayed ? 0.07 : 0;
    const lo = w.minX + 24, hi = w.maxX - 34;
    // Où l'attendre : au milieu de la clairière plutôt que contre un bord, pour avoir de quoi s'écarter des deux côtés.
    const stand = Math.min(Math.max(cx, lo + 110), hi - 110);
    if (w.state === 'hit' || w.state === 'appease') { this.note = 'gardien apaisé'; this.keys({}); return 'hold'; }
    if (w.state === 'tired') {
      // Posé, il reprend son souffle : on va le calmer.
      this.note = 'gardien fatigué';
      const side = cx < w.x ? -1 : 1;
      if (Math.abs(cx - w.x) < 105 && this.lanternReady()) { this.keys({}); this.press('lantern'); this.note = 'lanterne'; return 'hold'; }
      this.holdAt(Math.min(Math.max(w.x + side * 70, lo), hi));
      return 'hold';
    }
    if (w.attack === 'charge') {
      // Charge à hauteur de tête : accroupi dès qu'elle l'annonce, jusqu'à ce qu'elle soit passée.
      if (w.state === 'warn' || w.state === 'act') { this.note = 'charge : baissé'; this.keys({ down: true }); return 'hold'; }
      this.note = 'gardien';
      this.holdAt(stand);
      return 'hold';
    }
    // Piqué ou bond : la marque est l'endroit visé. On s'en écarte, du côté où il y a la place.
    const marked = w.state === 'warn' || w.state === 'act' || (w.state === 'land' && w.timer < 0.2);
    if (marked) {
      // Zones à fuir : la marque ; pour un bond, aussi le point d'envol (l'araignée blesse en décollant, l'arc ne passe
      // au-dessus du panda qu'au milieu du saut).
      const clear = w.spec.half + 15 + 34 + Math.abs(p.vx) * lag;
      const zones = [w.mark];
      if (w.attack === 'leap' && w.state !== 'land') zones.push(w.state === 'act' ? w.from : w.x);
      const inZone = x => zones.some(z => Math.abs(x - z) < clear);
      if (inZone(cx)) {
        // Le point sûr le plus proche dans la clairière, hors de toutes les zones.
        // Distance fixe (sans la vitesse), sinon le point visé bouge avec le panda et il hésite d'un côté à l'autre.
        const base = w.spec.half + 15 + 34 + 28;
        const spots = zones.flatMap(z => [z - base, z + base]).filter(x => x >= lo && x <= hi && !zones.some(z => Math.abs(x - z) < base - 1));
        spots.sort((a, b) => Math.abs(a - cx) - Math.abs(b - cx));
        const side = spots.length ? Math.sign(spots[0] - cx) || 1 : (cx === w.mark ? -dir : Math.sign(cx - w.mark));
        this.note = 'marque : on s\'écarte';
        this.keys({ left: side < 0, right: side > 0 });
        return 'hold';
      }
      this.note = 'hors de la marque';
      this.keys({});
      return 'hold';
    }
    this.note = 'gardien';
    // Le gardien suit le panda pour viser : on l'attend sur place, au milieu de la clairière.
    this.holdAt(stand);
    return 'hold';
  }

  /** L'ennemi au sol le plus proche devant, sur le chemin jusqu'à `x`. */
  foeAhead(dir, x) {
    const e = this.eyes, cx = this.p.centerX;
    let best = null, bd = Infinity;
    for (const f of e.foes()) {
      if (!e.sameFloor(f) || f.kind === 'mole') continue;
      const [a, b] = e.zone(f);
      const d = (f.x - cx) * dir;
      // Derrière nous, ou au-delà de la destination : il ne nous concerne pas.
      if (d < -34) continue;
      if (((dir > 0 ? a : b) - x) * dir > 60) continue;
      if (d > 330) continue;
      if (d < bd) { bd = d; best = f; }
    }
    return best;
  }

  faceFoe(f, dir) {
    const e = this.eyes, p = this.p, cx = p.centerX;
    const d = (f.x - cx) * dir, half = FOE_HALF[f.kind] ?? 16;
    const [za, zb] = e.zone(f);
    // Calmé : on passe, s'il le reste assez longtemps.
    if (f.mode === 'shelter') {
      if (f.timer > (Math.max(0, d) + 60) / SPEED + 0.25) return null;
      this.note = 'attend le réveil';
      this.holdAt(this.safeHold(f.x - dir * 170, dir));
      return 'hold';
    }
    // Corbeau-brindilles : il pique là où il a vu le panda ; on ne s'arrête jamais sous lui. Pendant le piqué, on attend
    // en retrait s'il va raser le sol juste devant. Style lanterne (ou fonceur, lanterne prête) : on le calme au passage.
    if (f.kind === 'crow') {
      if (f.mode === 'dash') {
        // Le point le plus bas du piqué est encore devant, à venir : on s'arrête sur place le temps qu'il passe. Déjà
        // derrière ou sous nos pieds : on file, on sera loin quand il y arrivera.
        const low = ((f.to ?? f.x) - cx) * dir;
        if (low > 20 && low < 140 && f.timer > 0.3) { this.note = 'le corbeau pique'; this.keys({}); return 'hold'; }
        return null;
      }
      const calm = this.style === 'lanterne' || (this.style === 'fonceur' && this.lanternReady());
      if (calm && (f.mode === 'move' || f.mode === 'warn') && d <= 100 && d > -30 && this.lanternReady()) { this.press('lantern'); this.note = 'lanterne'; }
      return null;
    }
    // Araignée de laiton : elle descend sur qui s'arrête sous elle. On passe dessous lancé ; si elle est en bas, ou sur
    // le point de descendre devant nous, on attend en retrait qu'elle soit remontée. Style lanterne : on la calme au
    // passage, juste sous elle (elle pend haut : la lanterne ne porte pas plus loin).
    if (f.kind === 'spider') {
      const down = f.mode === 'warn' || f.mode === 'dash' || (f.mode === 'rest' && f.hop < 62);
      if (down && d > -36 && d < 150) {
        if (f.mode === 'warn' && d < 20) return null; // déjà dessous : on file
        this.note = 'l\'araignée descend'; this.holdAt(this.safeHold(f.x - dir * 130, dir)); return 'hold';
      }
      // Partir de près : sans élan, elle aurait le temps de nous attraper. On recule prendre de la vitesse.
      if (f.mode === 'move' && f.cool <= 0 && d > 30 && d < 100 && p.vx * dir < 20 && p.onGround) {
        this.note = 'élan sous l\'araignée'; this.keys({ left: dir > 0, right: dir < 0 }); return 'hold';
      }
      if (this.style === 'lanterne' && f.mode === 'move' && Math.abs(d) < 30 && this.lanternReady()) { this.press('lantern'); this.note = 'lanterne'; }
      return null;
    }
    // Écureuil à ressort : il bondit sur place. On attend à deux pas qu'il s'envole, puis on file dessous tant qu'il est
    // haut. Assis après sa série de bonds, il se saute. Style lanterne : on le calme d'abord.
    if (f.kind === 'squirrel') {
      const lag = this.delayed ? 0.07 : 0;
      if (this.style === 'lanterne' && f.mode !== 'dash' && d <= 95 && d > -20 && this.lanternReady()) { this.press('lantern'); this.note = 'lanterne'; }
      if (f.mode === 'dash') {
        // Il reste plus haut que le panda jusqu'à 9 % de la fin du vol.
        const high = f.timer - 0.09 / (scene().foeSpeed ?? 1), cross = (Math.max(0, d) + 36) / SPEED + lag + 0.08;
        // Parti de deux pas, on arrive sous lui quand il est déjà haut : on peut filer dès qu'il décolle (en Difficile,
        // son vol est plus court ; attendre qu'il soit à 30 u laissait trop peu de temps).
        if (d < 0 || ((f.hop > 30 || d > 40) && cross < high)) return null;
        this.note = 'attend le prochain bond'; this.holdAt(this.safeHold(f.x - dir * 66, dir)); return 'hold';
      }
      // Assis, il le reste 1,4 s (1,08 s en Difficile) : le saut par-dessus dure 0,72 s.
      if (f.mode === 'move' && f.cool > ((scene().foeSpeed ?? 1) > 1 ? 0.85 : 1.1) && d > 20) return this.jumpOver(f, dir);
      if (d < -10) return null;
      if (d < 120) { this.note = 'attend que l\'écureuil bondisse'; this.holdAt(this.safeHold(f.x - dir * 66, dir)); return 'hold'; }
      return null;
    }
    // Poupon-poulie : pendu sous sa poutre, il descend se balancer au ras du plancher puis remonte. On attend à deux pas
    // qu'il soit remonté et qu'il ait le temps d'y rester pendant qu'on passe dessous, sans s'arrêter.
    if (f.kind === 'puppet') {
      const lag = this.delayed ? 0.07 : 0;
      if (this.style === 'lanterne' && d <= 95 && d > -20 && this.lanternReady() && f.mode === 'move') { this.press('lantern'); this.note = 'lanterne'; }
      if (d < 40) return null; // déjà dessous ou passé : on file
      const cross = (d + 50) / SPEED + lag + 0.12;
      if (f.mode === 'move' && f.timer + 0.5 > cross && d < 160) return null;
      if (d < 170) { this.note = 'attend que le poupon remonte'; this.holdAt(this.safeHold(f.x - dir * 120, dir)); return 'hold'; }
      return null;
    }
    // Oiseau de papier : il fait la navette à hauteur de tête. Accroupi et immobile tant qu'il passe à portée, puis on file.
    if (f.kind === 'paperbird') {
      if (this.style === 'lanterne' && Math.abs(d) < 90 && this.lanternReady()) { this.press('lantern'); this.note = 'lanterne'; }
      const dx = f.x - cx;
      const coming = (f.mode === 'move' || (f.mode === 'rest' && f.timer < 0.5)) && Math.sign(f.dir) !== Math.sign(dx);
      const near = Math.abs(dx) < 50 || (Math.abs(dx) < 150 && coming) || (d > 0 && d < 90 && f.mode === 'rest');
      if (near && f.mode !== 'shelter') { this.note = 'accroupi, l\'oiseau passe'; this.keys({ down: true }); return 'hold'; }
      return null;
    }
    // Ballotin de vent : seul son souffle repousse, et seulement un panda debout, à portée (210 u devant lui). Pendant
    // qu'il souffle, on s'accroupit ; sinon on le saute s'il a le temps de se reposer, se regonfler (0,8 s) avant qu'on
    // soit passé ; sinon on se montre à lui hors de portée, pour qu'il souffle dans le vide et se repose ensuite.
    if (f.kind === 'windbag') {
      const lag = this.delayed ? 0.07 : 0;
      if (this.style === 'lanterne' && d <= 100 && d > -20 && this.lanternReady() && f.mode !== 'dash') { this.press('lantern'); this.note = 'lanterne'; }
      if (f.mode === 'shelter') return null;
      if (d < -10) return null;
      if (f.mode === 'dash' && d < 250) { this.note = 'accroupi contre le souffle'; this.keys({ down: true }); return 'hold'; }
      const calm = f.mode === 'warn' ? f.timer : f.mode === 'rest' ? f.timer + 0.3 + 0.7 : f.cool + 0.7;
      if (calm > Math.max(0, d - 70) / SPEED + 0.8 + lag) return this.jumpOver(f, dir);
      if (d < 300) { this.note = 'attend le souffle'; this.holdAt(this.safeHold(f.x - dir * 240, dir), d < 250); return 'hold'; }
      return null;
    }
    // Chacun son style, mais personne ne s'entête : là où il n'y a pas la place d'attendre ni de prendre son élan
    // (un ennemi juste derrière un cristal-pilon), tout joueur sort la lanterne si elle est prête.
    const lantern = this.style === 'lanterne' || (this.style === 'fonceur' && this.lanternReady() && f.kind !== 'top' && f.kind !== 'slug')
      || (this.lanternReady() && f.kind !== 'shade' && this.tight(f, dir));
    // Une luciole d'ombre (ou ce qui vole comme elle) qui fonce déjà, à portée : on reste accroupi, elle passe au-dessus.
    // Se relever pour sortir la lanterne (on ne la lance pas accroupi en glissade), c'est se mettre sur son chemin.
    const dashing = f.kind === 'shade' && (f.mode === 'dash' || f.mode === 'warn') && cx > za - 70 && cx < zb + 70 && p.low;
    if (lantern && !dashing) {
      if (d <= 100 && d > -30) {
        if (this.lanternReady()) { this.press('lantern'); this.note = 'lanterne'; }
        else if (d < 70) { this.holdAt(this.safeHold(f.x - dir * 170, dir), f.kind === 'shade'); return 'hold'; }
        this.keys({ left: dir < 0, right: dir > 0 });
        return 'go';
      }
      // Lanterne pas prête : on attend hors de vue de l'ennemi.
      if (!this.lanternReady() && p.lanternCooldown > Math.max(0, d - 100) / SPEED) {
        const far = f.kind === 'eclatillon' ? 250 : f.kind === 'shade' ? 0 : 190;
        if (far && d < far + 30) { this.note = 'lanterne en recharge'; this.holdAt(this.safeHold(f.x - dir * far, dir)); return 'hold'; }
      }
      if (f.kind !== 'shade') return null;
    }

    if (f.kind === 'hog') {
      // Hérisson-bogues : il ne voit que devant lui. Tourné vers nous, on l'appâte hors de son chemin : il se met en boule,
      // roule jusqu'au bout et s'y relève ; on saute alors par-dessus. Tourné de l'autre côté, ou arrivé au bout de son
      // chemin, il ne bougera plus.
      const room = dir > 0 ? f.x - za : zb - f.x;
      const facing = f.dir === -dir && (room > 24 || f.mode !== 'move'), edge = dir > 0 ? za : zb, spot = this.safeHold(edge - dir * 72, dir);
      if (facing && (f.mode === 'warn' || f.mode === 'dash' || (f.mode === 'move' && f.cool <= 0.3))) {
        if ((f.x - spot) * dir > 205 && f.mode === 'move') return null; // trop loin encore pour qu'il nous voie
        this.note = f.mode === 'move' ? 'appâte le hérisson' : 'le hérisson roule';
        this.holdAt(spot);
        return 'hold';
      }
      return this.jumpOver(f, dir);
    }

    if (f.kind === 'shade') {
      // Luciole d'ombre : accroupi, elle passe au-dessus. On la laisse venir, on ne passe jamais debout sous elle.
      const inside = cx > za - 70 && cx < zb + 70;
      if ((f.mode === 'warn' || f.mode === 'dash') && inside) { this.note = 'accroupi'; this.keys({ down: true }); return 'hold'; }
      if (d > 0 && d < 92 && inside) { this.note = 'attend la luciole d\'ombre'; this.keys({ down: Math.abs(p.vx) < 40 }); return 'hold'; }
      return null;
    }

    // Roncebulle, escargot, scarabée : ils vont et viennent. On les saute quand ils viennent vers soi ; qui s'éloigne se
    // suit de loin (jumpOver), il reviendra.
    if (PATROL[f.kind]) return this.jumpOver(f, dir);

    if (f.kind === 'top' || f.kind === 'slug') {
      // Ramassée, elle va s'étirer : on ne saute pas par-dessus, elle arriverait sous la retombée.
      if (f.kind === 'slug' && (f.mode === 'dash' || f.mode === 'warn' || (f.mode === 'move' && f.timer < 0.15))) {
        if (d < 34) return null; // déjà au-dessus d'elle ou derrière : on file
        if (d < 170) { this.note = 'la limace s\'étire'; this.holdAt(this.waitSpot(f, dir, 175)); return 'hold'; }
        return null;
      }
      return this.jumpOver(f, dir);
    }

    // Crabe et Éclatillon : on les laisse frapper dans le vide, puis on saute par-dessus pendant qu'ils se reposent.
    const reach = f.kind === 'crab' ? 84 : 119;
    const armed = f.mode === 'move' && f.cool <= 0.3;
    if (f.mode === 'warn' || f.mode === 'dash') {
      const toward = (cx - f.x) * f.dir > 0 ? 1 : 0;
      const end = Math.min(zb, Math.max(za, f.x + f.dir * reach * toward));
      if ((end - cx) * dir < 78 + half) { this.note = 'recule'; this.holdAt(this.safeHold(end - dir * (84 + half), dir, true)); return 'hold'; }
      this.note = 'attend le coup'; this.keys({});
      return 'hold';
    }
    if (armed) {
      // On l'appâte : dans son champ de vision, hors de portée de son coup. Il l'annonce, frappe dans le vide.
      const bait = reach + 60;
      if (d > bait + 10) return null;
      this.note = 'appâte'; this.holdAt(this.waitSpot(f, dir, bait));
      return 'hold';
    }
    // Après son repos, il reste encore 1,1 s (crabe) ou 0,8 s sans frapper : en temps du jeu, plus court en Difficile.
    const safe = (f.mode === 'rest' ? f.timer + (f.kind === 'crab' ? 1.1 : 0.8) / (scene().foeSpeed ?? 1) : f.cool) + 0.6;
    if (safe > Math.max(0, d - 79) / SPEED + 0.6) return this.jumpOver(f, dir);
    this.note = 'attend'; this.holdAt(this.safeHold(f.x - dir * 240, dir));
    return 'hold';
  }

  /** Où sera l'ennemi dans `t` secondes (la toupie fait demi-tour au bout de son trajet, après une pause). */
  foeAt(f, t) {
    const [za, zb] = this.eyes.zone(f);
    // Mode Difficile : le temps des ennemis passe `foeSpeed` fois plus vite (leurs minuteries aussi : on les ramène en
    // secondes vraies).
    const fs = scene().foeSpeed ?? 1, timer = f.timer; // déjà en secondes vraies (`foes`)
    if (f.kind === 'top') {
      // Au bout de son trajet, elle se pose 0,45 s (temps du jeu) puis repart dans l'autre sens : un saut lancé juste avant
      // qu'elle n'y arrive retombait sur elle (W02-06 en Difficile, où sa pause ne dure que 0,35 s).
      const v = 86 * fs;
      if (f.mode === 'move') {
        const end = f.dir > 0 ? zb : za, run = Math.abs(end - f.x) / v;
        if (t <= run) return f.x + f.dir * v * t;
        return end - f.dir * v * Math.max(0, t - run - 0.45 / fs);
      }
      return t > timer ? f.x + f.dir * v * (t - timer) : f.x;
    }
    if (PATROL[f.kind]) {
      // Au bout de son chemin il fait demi-tour (le scarabée après une pause) ; il s'arrête un instant en voyant le panda.
      const v = PATROL[f.kind] * fs;
      let x = f.x, dirf = f.dir, tt = t;
      if (f.mode === 'warn' || f.mode === 'rest') tt = Math.max(0, t - timer);
      if (f.mode === 'shelter') return f.x;
      for (let k = 0; k < 4 && tt > 0; k++) {
        const end = dirf > 0 ? zb : za, run = Math.abs(end - x) / v;
        if (tt <= run) { x += dirf * v * tt; break; }
        x = end; tt -= run + (f.kind === 'beetle' ? 0.75 / fs : 0); dirf = -dirf;
      }
      return x;
    }
    // Branchotin : entre deux charges, il marche (48 u/s) ; au repos, il repart à la fin de son repos.
    if (f.kind === 'branchotin' && (f.mode === 'move' || f.mode === 'rest')) {
      // Au bout de son chemin, il fait demi-tour (au repos contre un bout, il repart de l'autre côté).
      const tt = f.mode === 'rest' ? Math.max(0, t - timer) : t, x = f.x + f.dir * 48 * fs * tt;
      return x < za ? 2 * za - x : x > zb ? 2 * zb - x : x;
    }
    // La limace rampe, se ramasse, s'étire, se repose : entre deux coups, elle n'avance que de quelques unités.
    // Au bout de sa zone elle fait demi-tour et revient.
    if (f.kind === 'slug' && (f.mode === 'move' || f.mode === 'rest')) {
      const x = f.x + f.dir * 24 * fs * (f.mode === 'move' ? Math.min(t, timer) : Math.max(0, t - timer));
      return x < za ? 2 * za - x : x > zb ? 2 * zb - x : x;
    }
    return f.x;
  }

  /**
   * Sauter par-dessus un ennemi bas. Le saut dure 0,72 s : le panda est assez haut de 0,07 à 0,65 s. Il faut que
   * l'ennemi soit encore devant au début, et déjà derrière à la fin : on lit sa marche pour choisir le moment.
   */
  jumpOver(f, dir) {
    const e = this.eyes, p = this.p, cx = p.centerX;
    const lag = this.delayed ? 0.07 : 0;
    // On saute lancé à pleine vitesse, ou à l'arrêt : jamais en plein freinage, le saut tomberait court.
    const held = this.kb.down.left || this.kb.down.right;
    const run = p.vx * dir > 205 && this.kb.settled() && this.kb.down[dir > 0 ? 'right' : 'left'];
    const still = Math.abs(p.vx) < 30 && this.kb.settled() && !held;
    if (!run && !still) {
      if (this.braking && this.braking.f === f) { this.note = 'freine'; this.holdAt(this.braking.at); return 'hold'; }
      return null; // on prend de l'élan
    }
    this.braking = null;
    const wait = (at, note) => { this.braking = { at, f }; this.note = note; this.holdAt(at); return 'hold'; };
    const at = t => (this.foeAt(f, t + lag) - (cx + p.vx * lag)) * dir;
    const d0 = at(0.07), d1 = at(0.65), half = FOE_HALF[f.kind] ?? 16;
    // D'assez près pour retomber derrière lui (le saut fait 158 u lancé, 132 u à l'arrêt) : à 50 u lancé (un ennemi au
    // repos qui se remet à marcher dans notre sens avance encore d'une dizaine d'unités pendant le saut), à 40 u à l'arrêt
    // (un saut sans élan ne va pas plus loin : 50 u ne laisserait aucune place pour sauter un hérisson arrêté tout près).
    const far = run ? 158 - 52 - half : 132 - 42 - half;
    if (d0 < -20) return null;
    if (d1 > far) {
      // Trop loin encore. Une toupie qui s'éloigne ne se rattrape pas d'un saut : on la suit de loin, elle reviendra. De même
      // pour celle qui se repose au bout de son trajet, déjà tournée dans notre sens : elle va repartir devant nous.
      // Une roncebulle qui avertit au bout de son chemin, tournée vers nous, y fait demi-tour en repartant : elle aussi
      // s'éloignera (W01-04, W01-08 en Difficile : le robot courait sur elle pendant qu'elle avertissait).
      const drift = (this.foeAt(f, 0.65) - this.foeAt(f, 0)) * dir;
      const away = (f.kind === 'top' || PATROL[f.kind]) && (((f.mode === 'move' || f.mode === 'rest') && f.dir === dir) || (f.mode === 'warn' && drift > 0));
      if (away && at(0) < 150) return wait(this.waitSpot(f, dir), 'suit la toupie');
      return null;
    }
    if (d0 < 34 + half) return wait(this.waitSpot(f, dir, 130), 'trop près');
    // Où retomber : derrière lui, mais pas sous un cristal-pilon.
    // Le panda retombe vers 0,72 s, et n'est plus assez haut dès 0,65 s : on regarde où sera l'ennemi un peu après (une
    // toupie qui repart dans notre sens nous rattrapait à la retombée, W02-05 et W02-06 en Difficile).
    const fx = this.foeAt(f, 0.75 + lag);
    let land = cx + p.vx * lag + dir * (run ? 158 : 132), short = false;
    for (const c of e.crushers()) {
      const ahead = (c.def.x - land) * dir, reach = e.crushReach(c);
      if (ahead > -reach - 4 && ahead < reach + 22) { land = c.def.x - dir * (reach + 24); short = true; }
    }
    if ((land - fx) * dir < 40 + half) return wait(this.waitSpot(f, dir), 'attend qu\'il s\'écarte');
    // Un cristal-pilon au-dessus du saut : il doit rester en haut tout le temps du vol.
    for (const c of e.crushers()) {
      if ((c.def.x - cx) * dir < -e.crushReach(c) - 4 || (c.def.x - land) * dir > e.crushReach(c) + 4) continue;
      if (!e.crusherSafe(c, 0, 0.8 + lag, e.feet - 46 - 100)) return wait(this.waitSpot(f, dir), 'pilon au-dessus du saut');
    }
    if (e.support(land) === null) return null;
    // Saut entier : la touche reste tenue jusqu'au sol (viser `land` au plus juste ferait freiner en l'air et retomber
    // court, près de l'ennemi). On ne vise précisément que pour s'arrêter avant un cristal-pilon.
    this.air = { to: short ? land : land + dir * 34, dir, glide: false, t: 0 };
    this.note = 'saute par-dessus';
    return 'air';
  }

  // ── En l'air : viser `to` ──
  steer(to, gain = 7) {
    const p = this.p;
    const want = Math.max(-SPEED, Math.min(SPEED, (to - p.centerX) * gain));
    // Loin du but, la touche reste tenue : la relâcher par à-coups raccourcirait le saut.
    if (Math.abs(want) >= SPEED) return { left: want < 0, right: want > 0 };
    return { left: p.vx > want + 18, right: p.vx < want - 18 };
  }
  /** Rend vrai quand le saut est fini (posé). */
  fly() {
    const a = this.air, p = this.p;
    a.t += DT;
    if (a.t > 0.12 && p.onGround) { this.air = null; this.keys({}); return true; }
    // Saut sur une fleur (`via`) : on vise la fleur jusqu'à ce qu'elle nous renvoie en l'air, puis l'arrivée.
    if (a.via != null && !a.bounced && a.t > 0.2 && p.vy < -420) a.bounced = true;
    const k = this.steer(a.via != null && !a.bounced ? a.via : a.to);
    // Espace tenu tant qu'on monte (saut entier) ; en planant, tenu jusqu'au-dessus de l'arrivée.
    k.jump = a.t < 0.08 || p.vy < 0 || (a.glide && (a.to - p.centerX) * a.dir > 14);
    this.keys(k);
    return false;
  }

  // ── Un pas de décision ──
  decide() {
    const L = this.L, p = this.p;
    this.note = '';
    if (L.finished) return;
    if (L.pendingRespawn > 0 || p.state === 'respawn') {
      if (!this.respawning) { this.respawning = true; this.deaths++; this.air = null; }
      this.keys({});
      return;
    }
    if (this.respawning) {
      // Retour à la balise : on reprend le parcours à la première étape qui la suit.
      this.respawning = false;
      const rx = L.respawnPoint.x;
      // La visite de la pièce secrète n'est jamais reprise : elle se fait d'une traite.
      let j = this.plan.findIndex(s => !roomSide(L, s) && s.x > rx + 8);
      if (j < 0) j = this.plan.length - 1;
      this.i = j; this.sub = 0; this.memo = {};
    }
    if (p.state === 'hurt' || p.state === 'busy') { this.keys({}); if (p.state === 'hurt') { this.air = null; this.sub = 0; } return; }
    if (this.air) { this.fly(); return; }

    // Pièce secrète : pendant le passage (lucioles, écran noir) on ne touche à rien. Une fois dedans, les étapes de l'entrée
    // sont faites ; revenu dans le niveau par le fond, la visite est finie.
    const room = L.room;
    if (room?.busy) { this.keys({}); return; }
    if (room?.inside) this.visited = true;
    while (this.plan[this.i]?.room && room && (room.inside ? this.plan[this.i].x < L.level.room.cut * 48 : this.visited)) { this.i++; this.sub = 0; this.memo = {}; }

    const st = this.plan[this.i];
    if (!st) { this.walk(L.world.width - 20); return; }
    const next = () => { this.i++; this.sub = 0; this.memo = {}; };
    const act = (r) => { if (r === 'air') { this.kb.set('jump', true); } return r; };

    switch (st.do) {
      case 'go': {
        // Point de passage dépassé en avançant (un ennemi sauté nous a posés plus loin), sur le sol du point, et la suite
        // du parcours est encore devant : on continue, comme un joueur, au lieu de revenir dessus.
        const dir = this.memo.dir ??= Math.sign(st.x - p.centerX) || 1, ahead = this.plan[this.i + 1];
        const ground = this.eyes.support(st.x, p.bottom - 40);
        if (p.onGround && (p.centerX - st.x) * dir > 7 && ahead && (ahead.x - st.x) * dir > 0 && ground !== null && Math.abs(ground - p.bottom) < 6) { next(); break; }
        if (act(this.walk(st.x)) === 'done') next();
        break;
      }
      case 'stop':
        if (act(this.walk(st.x)) === 'done') {
          // Bassin à marée : on n'y descend que si la marée basse dure le temps de le traverser et d'en remonter.
          if (st.for === 'tide') {
            const td = (L.tides ?? []).find(o => o.def.x > st.x - 10 && o.def.x < st.x + 160);
            const need = td ? ((td.def.x + td.def.w - p.centerX) + 40) / SPEED + 1.1 + (this.delayed ? 0.07 : 0) : 0;
            if (td && tideCalm(td.t) < need) { this.note = 'attend la marée basse'; this.holdAt(st.x); break; }
          }
          if (this.holdAt(st.x)) next();
        }
        break;
      case 'pulse': {
        if (!this.lanternReady() && Math.abs(st.x - p.centerX) < 140) {
          // Lanterne en recharge : on attend à l'abri, puis on y va.
          const dir = st.x >= p.centerX ? 1 : -1;
          this.note = 'lanterne en recharge';
          this.holdAt(this.safeHold(Math.abs(st.x - p.centerX) < 12 ? p.centerX : st.x - dir * 30, dir));
          break;
        }
        // Lagune : la bulle d'air sort sur deux appuis rapprochés ; une onde seule n'en fait pas.
        if (act(this.walk(st.x, { near: 10 })) === 'done') { if (L.info.bubble) this.pressTwice('lantern'); else this.press('lantern'); next(); }
        break;
      }
      case 'open': {
        // Le coffre de cet endroit sur l'étage du panda : sur la carte bonus, un autre étage peut en avoir un à la même place.
        const chest = L.chests.filter(c => Math.abs(c.def.x - st.x) < 30).sort((a, b) => Math.abs(a.def.y - p.bottom) - Math.abs(b.def.y - p.bottom))[0];
        if (!chest || chest.state !== 'closed') { next(); break; }
        if (act(this.walk(st.x, { near: 14 })) === 'done') {
          if (this.holdAt(st.x) && p.onGround) { if (!this.tap.interact) this.press('interact'); }
        }
        break;
      }
      case 'jump': this.stepJump(st, next); break;
      case 'bounce': this.stepBounce(st, next); break;
      case 'rise': this.stepRise(st, next); break;
    }
  }

  stepJump(st, next) {
    const p = this.p, e = this.eyes;
    const dir = st.to > st.x ? 1 : st.to < st.x ? -1 : 0;
    if (this.sub === 0) {
      // On saute lancé, au passage de `x`, ou à l'arrêt, posé sur `x` : jamais en plein demi-tour, le saut tomberait
      // court. Saut sur place, pilon encore en bas ou arrivée trop lente : on s'arrête d'abord.
      const m = this.memo;
      if (!dir) m.hold = true;
      const lag = this.delayed ? 0.07 : 0;
      const off = dir ? (p.centerX - st.x) * dir : 0;
      // Déjà passé de l'autre côté du vide (repoussé en plein saut par un coup, par exemple) : le saut est fait, revenir
      // prendre son élan voudrait dire retraverser le vide.
      if (dir && p.onGround && off > Math.abs(st.to - st.x) / 2) {
        for (let x = st.x; (x - p.centerX) * dir < 0; x += dir * 8) if (e.support(x) === null) { next(); return; }
      }
      const settled = this.kb.settled();
      const running = dir && p.vx * dir > 205 && settled && this.kb.down[dir > 0 ? 'right' : 'left'];
      const standing = Math.abs(p.vx) < 30 && settled && !this.kb.down.left && !this.kb.down.right
        && Math.abs(p.centerX - st.x) <= (this.delayed ? 18 : 14);
      let go = false;
      if (m.hold) {
        const r = Math.abs(p.centerX - st.x) > 60 ? this.walk(st.x, { near: 16 }) : 'done';
        if (r === 'air') { this.kb.set('jump', true); return; }
        if (r !== 'done') return;
        this.holdAt(st.x);
        go = standing;
      } else {
        const r = this.walk(st.x, { near: 5 });
        if (r === 'air') { this.kb.set('jump', true); return; }
        if (r === 'hold') return;
        if (off < -5 - Math.abs(p.vx) * lag) return;
        if (!running || off > 40) { m.hold = true; return; }
        go = true;
      }
      if (!go || !p.onGround) return;
      // Saut vers une zone de rafale, ou depuis elle : seulement si le vent reste calme tout le vol.
      if (!e.gustSafe(p.centerX, st.to, 1.1 + lag)) { this.note = 'attend le calme du vent'; m.hold = true; this.holdAt(st.x, e.gusts().some(g => { const [x0, x1] = e.gustZone(g); return p.centerX > x0 && p.centerX < x1; })); return; }
      if (st.for === 'crusher') {
        const c = e.crushers().reduce((b, k) => (!b || Math.abs(k.def.x - (st.x + st.to) / 2) < Math.abs(b.def.x - (st.x + st.to) / 2) ? k : b), null);
        if (c && !e.crusherJumpSafe(c, p.centerX, st.to, this.delayed ? 0.07 : 0, e.feet)) { this.note = 'attend le pilon'; m.hold = true; this.holdAt(st.x); return; }
      }
      this.air = { to: st.to, dir: dir || 1, glide: !!st.glide, t: 0, via: st.via };
      this.kb.set('jump', true);
      this.sub = 1;
      return;
    }
    // Posé : étape suivante (si l'on est retombé loin du but, la marche qui suit s'en charge).
    next();
  }

  stepBounce(st, next) {
    const p = this.p, e = this.eyes;
    const slug = e.foes().filter(f => f.kind === 'slug').reduce((b, f) => (!b || Math.abs(f.x - st.x) < Math.abs(b.x - st.x) ? f : b), null);
    if (!slug) { next(); return; }
    const m = this.memo;
    if (m.done) { if (p.onGround) next(); return; }
    // On la prend toujours du côté d'où l'on vient : le but (`to`) est de l'autre côté, ou au-dessus d'elle.
    const dir = st.to !== st.x ? Math.sign(st.to - st.x) : (m.side ??= slug.x >= p.centerX ? 1 : -1);
    const d = (slug.x - p.centerX) * dir;
    if (d < -20 && this.sub !== 2) {
      // Retombé derrière elle sans avoir rebondi : on revient devant, comme pour n'importe quel ennemi.
      this.sub = 0;
      if (this.walk(slug.x - dir * 150) === 'air') this.kb.set('jump', true);
      return;
    }
    if (this.sub === 2) {
      // En l'air vers le dos de la limace, puis vers le but après le rebond.
      m.t += DT;
      if (!m.bounced && p.vy < -500 && m.t > 0.2) m.bounced = true;
      if (m.bounced) {
        // Le but est au-dessus d'elle (un fragment) : une fois en haut, on retombe à côté, pas de nouveau sur son dos.
        const over = Math.abs(st.to - slug.x) < 50;
        const to = over && p.vy > -120 ? slug.x + dir * 80 : st.to;
        const k = this.steer(to);
        k.jump = !over && p.vy > 0 && Math.abs(to - p.centerX) > 14;
        this.keys(k);
        if (p.onGround && m.t > 0.3) {
          // Retombé avant le but, au niveau de la limace (le rebond n'a pas porté jusqu'en haut du mur) : on recommence.
          // Posé plus haut qu'elle, on est monté : le rebond a servi, même au bord de la corniche, et l'on continue à pied.
          const up = p.bottom < slug.def.y - 40;
          if (over || up || (p.centerX - st.to) * dir > -40) m.done = true;
          else { this.sub = 0; m.bounced = false; }
          this.keys({});
        }
        return;
      }
      const k = this.steer(slug.x, 9);
      k.jump = p.vy < 0;
      this.keys(k);
      if (p.onGround && m.t > 0.25) this.sub = 0;
      return;
    }
    if (this.sub === 0 && d > 210) {
      // Encore loin d'elle : on marche en lisant les dangers du chemin.
      if (this.walk(slug.x - dir * 200) === 'air') this.kb.set('jump', true);
      return;
    }
    if (slug.mode !== 'shelter' || slug.timer < 1.6) {
      // L'endormir : s'approcher à portée de lanterne, hors de portée de son étirement.
      this.sub = 0;
      if (!this.lanternReady()) { this.note = 'lanterne en recharge'; this.holdAt(this.safeHoldSlug(slug, dir)); return; }
      if (d > 104) { this.keys({ left: dir < 0, right: dir > 0 }); return; }
      if (d < 40 && slug.mode !== 'shelter') { this.keys({ left: dir > 0, right: dir < 0 }); return; }
      this.press('lantern');
      this.keys({});
      return;
    }
    // Endormie : reculer d'un saut entier, courir, sauter : on retombe lancé sur son dos (24 u de haut, à 148 u).
    const from = slug.x - dir * 182;
    if (this.sub === 0) {
      if ((p.centerX - from) * dir > 6) { this.keys({ left: dir > 0, right: dir < 0 }); return; }
      this.sub = 1;
    }
    this.keys({ left: dir < 0, right: dir > 0 });
    const lag = this.delayed ? 0.07 : 0;
    if (d <= 150 + Math.abs(p.vx) * lag && p.onGround && p.vx * dir > 205) { this.kb.set('jump', true); this.sub = 2; m.t = 0; m.bounced = false; }
    else if (d < 110 && p.onGround) this.sub = 0; // élan manqué : on recule et on recommence
  }
  safeHoldSlug(slug, dir) { return slug.x - dir * 180; }

  stepRise(st, next) {
    const p = this.p, m = this.memo;
    const dir = st.to >= st.x ? 1 : -1;
    if (this.sub === 0) {
      const r = this.walk(st.x, { near: 5 });
      if (r === 'air') { this.kb.set('jump', true); return; }
      if (r !== 'done' && !((p.centerX - st.x) * dir > -5 && Math.abs(p.centerX - st.x) < 30)) return;
      this.kb.set('jump', true);
      this.sub = 1; m.t = 0;
      return;
    }
    m.t += DT;
    if (this.sub === 1) {
      // Dans le courant : Espace tenu, on reste dans l'axe jusqu'à la bonne hauteur.
      const k = this.steer(st.t, 5);
      k.jump = true;
      this.keys(k);
      if (p.bottom < st.y) this.sub = 2;
      if (p.onGround && m.t > 0.4) this.sub = 0;
      return;
    }
    const k = this.steer(st.to, 5);
    k.jump = (st.to - 34 - p.centerX) * dir > 0;
    this.keys(k);
    if (p.onGround && m.t > 0.4) { this.keys({}); next(); }
  }

  /** Un pas : décision, touches, simulation. */
  step() {
    this.eyes.track();
    this.decide();
    for (const name of ['lantern', 'interact']) {
      if (this.tap[name] > 0) { this.kb.set(name, this.tap[name] > 1); this.tap[name]--; }
    }
    if (this.again && !this.tap[this.again.name] && --this.again.in <= 0) { this.press(this.again.name); this.again = null; }
    this.kb.flush();
    this.L.stepSim(DT);
    this.t += DT;
  }
}

/** Arène du crabe-géode royal : sauter les vagues, s'écarter de la marque, faire résonner un prisme quand il s'essouffle. */
class ArenaRobot extends Robot {
  decide() {
    const L = this.L, p = this.p, f = L.fight;
    if (L.finished || !f) return;
    if (L.pendingRespawn > 0 || p.state === 'respawn') { if (!this.respawning) { this.respawning = true; this.deaths++; } this.keys({}); return; }
    this.respawning = false;
    if (p.state === 'hurt') { this.keys({}); return; }
    const cx = p.centerX, W = L.world.width;
    const lag = this.delayed ? 0.07 : 0;
    const k = {};
    // Vague qui arrive : un saut entier, déclenché un peu avant le contact.
    const speed = 270 + 20 * f.phase;
    let jump = false;
    for (const w of f.waves) {
      const dist = (cx - w.x) * w.dir;
      if (dist < -20) continue;
      const eta = w.delay + (dist - 30) / speed;
      if (eta < 0.2 + lag && eta > -0.05) jump = true;
    }
    const prism = f.prisms.filter(q => !q.lit).reduce((b, q) => (!b || Math.abs(q.def.x - cx) < Math.abs(b.def.x - cx) ? q : b), null);
    const mine = cx < f.x ? -1 : 1;
    const far = this.style === 'fonceur' ? 150 : 230;
    const clamp = x => Math.min(W - 40, Math.max(40, x));
    let goal = cx;
    if (f.state === 'recover' && prism) {
      // Il s'essouffle : il ne fait plus mal, on passe devant lui s'il le faut, et lanterne au prisme.
      goal = prism.def.x + (cx < prism.def.x ? -40 : 40);
      if (Math.abs(prism.def.x - cx) < 105 && this.lanternReady()) this.press('lantern');
      // Trop tard pour le traverser avant qu'il se relève : on reste de son côté.
      const through = (prism.def.x - f.x) * mine < 0;
      if (through && 5 - f.timer < (Math.abs(f.x - mine * -70 - cx)) / 220 + 0.4 + lag) goal = clamp(f.x + mine * far);
    } else if (f.attack === 'leap' && (f.state === 'warn' || f.state === 'jump')) {
      // Marque de retombée : on s'en écarte, à l'opposé du crabe.
      goal = clamp(f.leapTo + mine * 170);
    } else {
      // Sinon : à bonne distance de lui, de son côté de l'arène.
      goal = clamp(f.x + mine * far);
    }
    // Une vague qui file dans le même sens que nous : on l'attend sur place et on la saute, sans courir avec elle.
    for (const w of f.waves) {
      const dist = (cx - w.x) * w.dir;
      if (dist > -30 && dist < 420 && (goal - cx) * w.dir > 0) goal = cx;
    }
    if (Math.abs(goal - cx) > 10) { k.left = goal < cx; k.right = goal > cx; }
    if (p.onGround) k.jump = jump; else k.jump = p.vy < 0;
    this.keys(k);
  }
}

/**
 * Arène de la Roncemère : pendant qu'elle se prépare et roule, on attend sur une branche haute (on y monte par sa
 * marche : un saut sur la marche, un autre sur la branche) ; étourdie contre le mur, on s'approche et on la calme.
 */
class RoncemereRobot extends Robot {
  /** Branches hautes de W01-20 et leur marche (en unités : bords gauche et droit, hauteur des pieds). */
  routes() {
    const L = this.L, G = L.level.boss.groundY, T = 48;
    const planks = [[0.6, 3.6], [4.1, 5.7], [8.5, 11.5], [6.4, 8.0], [16.4, 19.4], [14.3, 15.9]];
    const r = [];
    for (let i = 0; i < planks.length; i += 2) {
      const [a, b] = planks[i], [c, d] = planks[i + 1];
      r.push({ branch: { a: a * T, b: b * T, y: G - 128 }, step: { a: c * T, b: d * T, y: G - 64 } });
    }
    return r;
  }

  decide() {
    const L = this.L, p = this.p, f = L.fight;
    if (L.finished || !f) return;
    if (L.pendingRespawn > 0 || p.state === 'respawn') { if (!this.respawning) { this.respawning = true; this.deaths++; } this.keys({}); return; }
    this.respawning = false;
    if (p.state === 'hurt') { this.keys({}); return; }
    const cx = p.centerX, feet = p.bottom, G = f.boss.groundY;
    const k = {};
    const near = y => Math.abs(feet - y) < 4 && p.onGround;
    if (f.state === 'recover' || f.state === 'crash') {
      // Étourdie : la lanterne porte jusqu'à elle même depuis une branche ; sinon on descend s'approcher.
      this.route = null;
      const dist = Math.hypot(f.x - cx, G - 40 - (feet - 23));
      if (f.state === 'recover' && dist < 150 && this.lanternReady()) this.press('lantern');
      if (dist > 110) { const goal = f.x + (f.x < cx ? 70 : -70); if (Math.abs(goal - cx) > 10) { k.left = goal < cx; k.right = goal > cx; } }
      this.keys(k);
      return;
    }
    // Sinon : une branche haute. On garde celle choisie ; on prend la plus proche dont la marche est de notre côté.
    if (!this.route || f.state === 'hit' && !near(this.route.branch.y)) {
      const side = x => Math.sign(x - f.x);
      const all = this.routes(), mid = r => (r.step.a + r.step.b) / 2;
      const ok = all.filter(r => side(mid(r)) === side(cx) || Math.abs(cx - f.x) < 30);
      this.route = (ok.length ? ok : all).reduce((b, r) => (!b || Math.abs(mid(r) - cx) < Math.abs(mid(b) - cx) ? r : b), null);
    }
    const { branch, step } = this.route;
    const toBranch = branch.a > step.b ? 1 : -1;
    if (p.onGround) this.fromStep = false;
    if (near(branch.y) && cx > branch.a && cx < branch.b) {
      // Sur la branche : on s'éloigne du bout d'où l'on est monté, pour ne pas en retomber.
      const goal = (branch.a + branch.b) / 2;
      if (Math.abs(goal - cx) > 12) { k.left = goal < cx; k.right = goal > cx; }
    } else if (near(step.y) && cx > step.a - 4 && cx < step.b + 4) {
      // Sur la marche : élan vers la branche, saut au bord.
      k.left = toBranch < 0; k.right = toBranch > 0;
      const edge = toBranch > 0 ? step.b : step.a;
      if ((edge - cx) * toBranch < 30) { k.jump = true; this.fromStep = true; }
    } else if (!p.onGround) {
      // En l'air : parti du sol, on vise la marche ; parti de la marche, la branche.
      const goal = this.fromStep ? (toBranch > 0 ? branch.a + 30 : branch.b - 30) : (step.a + step.b) / 2;
      if (Math.abs(goal - cx) > 6) { k.left = goal < cx; k.right = goal > cx; }
      k.jump = p.vy < 0;
    } else {
      // Au sol : sous la marche, puis un saut droit (les planches se traversent par-dessous).
      const goal = (step.a + step.b) / 2;
      if (Math.abs(goal - cx) > 8) { k.left = goal < cx; k.right = goal > cx; } else k.jump = true;
    }
    this.keys(k);
  }
}

/**
 * Arène du Grand Poupon-poulie : pendant qu'il roule sur son rail, on reste sur place ; sa marque allumée, on s'en écarte
 * du côté où il y a la place ; quand il lance ses bras et qu'on est à leur portée, on se baisse. Emmêlé, on s'approche
 * et on le calme.
 */
class PouponRobot extends Robot {
  decide() {
    const L = this.L, p = this.p, f = L.fight;
    if (L.finished || !f) return;
    if (L.pendingRespawn > 0 || p.state === 'respawn') { if (!this.respawning) { this.respawning = true; this.deaths++; } this.keys({}); return; }
    this.respawning = false;
    if (p.state === 'hurt') { this.keys({}); return; }
    const cx = p.centerX, k = {};
    const lo = f.boss.minX - 40, hi = f.boss.maxX + 40;
    if (f.state === 'tangled') {
      const d = Math.abs(f.x - cx);
      if (d < 110 && this.lanternReady()) this.press('lantern');
      if (d > 80) { k.left = f.x < cx; k.right = f.x > cx; }
    } else if (f.state === 'warn' || f.state === 'drop') {
      // On s'écarte de la marque, du côté où il y a la place.
      const m = f.mark;
      const side = Math.abs(cx - m) > 6 ? Math.sign(cx - m) : (m - lo > hi - m ? -1 : 1);
      let goal = m + side * 165;
      if (goal < lo || goal > hi) goal = m - side * 165;
      if (Math.abs(goal - cx) > 10) { k.left = goal < cx; k.right = goal > cx; }
    } else if (f.state === 'swing') {
      if (Math.abs(f.x - cx) < 150) k.down = true;
    } else if (f.state === 'track' || f.state === 'intro') {
      // Loin d'un mur : il faut la place de s'écarter des deux côtés.
      const goal = Math.min(hi - 200, Math.max(lo + 200, cx));
      if (Math.abs(goal - cx) > 10) { k.left = goal < cx; k.right = goal > cx; }
    }
    this.keys(k);
  }
}

/**
 * Arène de la grande méduse de nuage : pendant qu'elle suit le panda, on reste loin des murs ; sa marque allumée, on
 * s'en écarte du côté où il y a la place, et l'on y reste tant que l'averse tombe. Épuisée, on s'approche et on la calme.
 */
class MedusaQueenRobot extends Robot {
  decide() {
    const L = this.L, p = this.p, f = L.fight;
    if (L.finished || !f) return;
    if (L.pendingRespawn > 0 || p.state === 'respawn') { if (!this.respawning) { this.respawning = true; this.deaths++; } this.keys({}); return; }
    this.respawning = false;
    if (p.state === 'hurt') { this.keys({}); return; }
    const cx = p.centerX, k = {};
    const lo = f.boss.minX - 40, hi = f.boss.maxX + 40;
    if (f.state === 'tired') {
      const d = Math.abs(f.x - cx);
      if (d < 110 && this.lanternReady()) this.press('lantern');
      if (d > 70) { k.left = f.x < cx; k.right = f.x > cx; }
    } else if (f.state === 'warn' || f.state === 'rain') {
      const m = f.mark;
      const side = Math.abs(cx - m) > 6 ? Math.sign(cx - m) : (m - lo > hi - m ? -1 : 1);
      let goal = m + side * 165;
      if (goal < lo || goal > hi) goal = m - side * 165;
      if (Math.abs(goal - cx) > 10) { k.left = goal < cx; k.right = goal > cx; }
    } else if (f.state === 'track' || f.state === 'intro') {
      const goal = Math.min(hi - 200, Math.max(lo + 200, cx));
      if (Math.abs(goal - cx) > 10) { k.left = goal < cx; k.right = goal > cx; }
    }
    this.keys(k);
  }
}

/**
 * Arène de Sélunacre (W05-10) : sauter l'ombre qui rampe et les ondes du plongeon, s'écarter de la marque du plongeon, se
 * placer entre les colonnes de brume ; pendant qu'il se repose, allumer la lanterne de pierre la plus proche.
 */
class SelunacreRobot extends Robot {
  decide() {
    const L = this.L, p = this.p, f = L.fight;
    if (L.finished || !f) return;
    if (L.pendingRespawn > 0 || p.state === 'respawn') { if (!this.respawning) { this.respawning = true; this.deaths++; } this.keys({}); return; }
    this.respawning = false;
    if (p.state === 'hurt') { this.keys({}); return; }
    const cx = p.centerX, W = L.world.width;
    const lag = this.delayed ? 0.07 : 0;
    const k = {};
    let jump = false;
    for (const w of f.waves) {
      const dist = (cx - w.x) * w.dir;
      if (dist < -20) continue;
      const eta = w.delay + (dist - 30) / w.speed;
      if (eta < 0.2 + lag && eta > -0.05) jump = true;
    }
    const lantern = f.lanterns.filter(q => !q.lit).reduce((b, q) => (!b || Math.abs(q.def.x - cx) < Math.abs(b.def.x - cx) ? q : b), null);
    const mine = cx < f.x ? -1 : 1;
    const far = this.style === 'fonceur' ? 200 : 260;
    const clamp = x => Math.min(W - 40, Math.max(40, x));
    let goal = cx;
    if (f.state === 'recover' && lantern) {
      goal = lantern.def.x + (cx < lantern.def.x ? -40 : 40);
      if (Math.abs(lantern.def.x - cx) < 105 && this.lanternReady()) this.press('lantern');
      const through = (lantern.def.x - f.x) * mine < 0;
      if (through && 5 - f.timer < (Math.abs(f.x - mine * -110 - cx)) / 220 + 0.4 + lag) goal = clamp(f.x + mine * far);
    } else if (f.attack === 'leap' && (f.state === 'warn' || f.state === 'jump')) {
      goal = clamp(f.leapTo + mine * 200);
      // Contre le bord, la place qui reste suffit si son corps (66 u de demi-largeur) ne nous atteint pas en retombant.
      if (Math.abs(goal - f.leapTo) < 106) goal = clamp(f.leapTo - mine * 200);
    } else if (f.attack === 'mist' && f.mists.length && (f.state === 'warn' || f.state === 'attack')) {
      // Entre deux colonnes, ou au-delà, loin de son corps : la place la plus proche.
      const m = f.mists;
      const spots = [m[0] - 130, (m[0] + m[1]) / 2, (m[1] + m[2]) / 2, m[2] + 130]
        .filter(x => x > 40 && x < W - 40 && Math.abs(x - f.x) > 120);
      if (spots.length) goal = spots.reduce((b, x) => (Math.abs(x - cx) < Math.abs(b - cx) ? x : b));
    } else {
      goal = clamp(f.x + mine * far);
      // Coincé contre le bord : on reste là, les ombres se sautent.
    }
    // Une ombre ou une onde qui file dans le même sens que nous : on l'attend sur place et on la saute.
    for (const w of f.waves) {
      const dist = (cx - w.x) * w.dir;
      if (dist > -30 && dist < 420 && (goal - cx) * w.dir > 0) goal = cx;
    }
    if (Math.abs(goal - cx) > 8) { k.left = goal < cx; k.right = goal > cx; }
    if (p.onGround) k.jump = jump; else k.jump = p.vy < 0;
    this.keys(k);
  }
}

/**
 * Arène de la grenouille de nacre géante (W05-20) : s'écarter de la marque de son bond, sauter les ondes de sa retombée ;
 * quand elle s'assied, essoufflée, s'approcher et la calmer avec la lanterne.
 */
class GiantFrogRobot extends Robot {
  decide() {
    const L = this.L, p = this.p, f = L.fight;
    if (L.finished || !f) return;
    if (L.pendingRespawn > 0 || p.state === 'respawn') { if (!this.respawning) { this.respawning = true; this.deaths++; } this.keys({}); return; }
    this.respawning = false;
    if (p.state === 'hurt') { this.keys({}); return; }
    const cx = p.centerX, W = L.world.width;
    const lag = this.delayed ? 0.07 : 0;
    const clamp = x => Math.min(W - 40, Math.max(40, x));
    const k = {};
    let jump = false;
    for (const w of f.waves) {
      const dist = (cx - w.x) * w.dir;
      if (dist < -20) continue;
      const eta = w.delay + (dist - 30) / w.speed;
      if (eta < 0.2 + lag && eta > -0.05) jump = true;
    }
    const mine = cx < f.x ? -1 : 1;
    let goal = cx;
    if (f.state === 'tired') {
      goal = f.x + mine * 110;
      if (Math.abs(f.x - cx) < 140 && this.lanternReady()) this.press('lantern');
    } else if (f.state === 'warn' || f.state === 'jump') {
      // Loin de la marque, de notre côté : son corps retombe sur 64 u de chaque côté, le panda en fait 15 ; contre le bord,
      // la place qui reste (90 u du milieu de la marque) suffit. Passer de l'autre côté, ce serait traverser son corps.
      goal = clamp(f.leapTo + mine * 220);
      if (Math.abs(goal - f.leapTo) < 90) goal = clamp(f.leapTo - mine * 220);
    } else {
      goal = clamp(f.x + mine * (this.style === 'fonceur' ? 200 : 260));
    }
    // Une onde qui file dans le même sens que nous : on l'attend sur place et on la saute.
    for (const w of f.waves) {
      const dist = (cx - w.x) * w.dir;
      if (dist > -30 && dist < 420 && (goal - cx) * w.dir > 0) goal = cx;
    }
    if (Math.abs(goal - cx) > 8) { k.left = goal < cx; k.right = goal > cx; }
    if (p.onGround) k.jump = jump; else k.jump = p.vy < 0;
    this.keys(k);
  }
}

/** Une partie du niveau affiché. `style` : lanterne, sauteur ou fonceur ; `delay` : graine des réactions retardées. */
export async function run(opts = {}) {
  const L = scene();
  if (!L) throw new Error('Aucun niveau affiché');
  const kind = L.level.boss?.kind;
  const robot = kind === 'roncemere' || kind === 'scarab' || kind === 'ibex' || kind === 'hermitcrab' || kind === 'golem' || kind === 'woodecho' ? new RoncemereRobot(opts) : kind === 'poupon' ? new PouponRobot(opts) : kind === 'medusaqueen' ? new MedusaQueenRobot(opts) : kind === 'selunacre' || kind === 'dunaroc' || kind === 'givrelune' || kind === 'coralene' || kind === 'braseole' || kind === 'lumaelle' ? new SelunacreRobot(opts) : kind === 'giantfrog' ? new GiantFrogRobot(opts) : L.level.boss ? new ArenaRobot(opts) : new Robot(opts);
  // Mode Difficile : parcours deux fois plus longs, deux fois plus de temps.
  const max = (opts.max ?? (L.hard ? 840 : 420)) / DT;
  // Le jeu en pause : seul le robot fait avancer la simulation, pas à pas, comme le ferait la boucle du jeu.
  L.paused = true;
  // `from`, `to` (u) : un passage seul d'un niveau fait main allongé (`level.segments`). Le panda part posé juste avant
  // lui, comme s'il venait de toucher une balise à cet endroit (une chute l'y ramène), et la partie est gagnée quand il
  // en est sorti, posé au sol. Le parcours reprend à la première étape du passage.
  if (opts.from != null) {
    const p = L.player, x = opts.from - 1.5 * TILE;
    let y = robot.eyes.support(x, 9 * TILE);
    if (y === null) throw new Error(`pas de sol à ${x} pour partir`);
    // Un sol à la ligne 8 (raccord plus haut, passages du mode Difficile, `level/hard.ts`) : le panda part dessus, pas dedans.
    const col = Math.floor(x / TILE);
    if (y === 9 * TILE && L.world.solid(col, 8) && !L.world.solid(col, 7)) y = 8 * TILE;
    p.x = x - p.w / 2; p.y = y - p.h - 1; p.vx = 0; p.vy = 0;
    L.respawnPoint = { x, y };
    robot.i = Math.max(0, robot.plan.findIndex(s => !roomSide(L, s) && s.x >= opts.from));
  }
  // `wait` : le joueur regarde `wait` pas avant de partir. Les ennemis sont alors ailleurs dans leur cycle : un niveau
  // doit se finir quel que soit le moment où l'on part.
  for (let n = 0; n < (opts.wait ?? 0); n++) L.stepSim(DT);
  let lastI = -1, lastX = 0, lastWarden = 0, since = 0, stuck = null, hurts = 0;
  const restarts = L.lotusRestarts ?? 0;
  const trace = [], hits = [], ring = [], why = [];
  let reached = false;
  for (let n = 0; n < max && !L.finished; n++) {
    // `until` : s'arrêter sur une situation précise (pour une capture d'écran de contrôle).
    if (opts.until?.(L)) break;
    if (opts.to != null && L.player.centerX >= opts.to && L.player.onGround && !L.room?.inside && !L.room?.busy) { reached = true; break; }
    robot.step();
    if (opts.why && n % 4 === 0) {
      // Les dernières secondes avant un dégât : le panda, ses touches, et ce qui l'entoure.
      const p = L.player, cx = p.centerX;
      const foes = (L.enemies ?? []).filter(e => Math.abs(e.x - cx) < 260).map(e => `${e.kind}/${e.mode}@${Math.round(e.x)}${e.hop ? '^' + Math.round(e.hop) : ''}`);
      const cr = (L.crushers ?? []).filter(c => Math.abs(c.def.x - cx) < 200).map(c => `pilon/${c.mode}@${Math.round(c.def.x)}`);
      const wd = (L.wardens ?? []).filter(w => Math.abs(w.x - cx) < 400 && w.state !== 'calm').map(w => `gardien/${w.state}${w.timer.toFixed(2)}@${Math.round(w.x)},${Math.round(w.y)}→${Math.round(w.mark)}`);
      // Arène : le geste du gardien, sa place, et ce qu'il lance (ondes, brume).
      const f = L.fight, fg = f ? [`combat/${f.state}/${f.attack ?? ''}${f.timer != null ? f.timer.toFixed(2) : ''}@${Math.round(f.x)}`, ...(f.waves ?? []).map(w => `onde${w.dir > 0 ? '→' : '←'}${Math.round(w.x)}${w.delay > 0 ? '…' : ''}`), ...(f.mists ?? []).map(m => `brume@${Math.round(m)}`)] : [];
      // Plateformes mobiles proches (radeau, nacelle) : bords gauche et droit de leur plancher.
      const mv = (L.movers ?? []).filter(m => Math.abs(m.plat.x - cx) < 300).map(m => `mobile@${Math.round(m.plat.x)}–${Math.round(m.plat.x + m.plat.w)}`);
      // Bulle d'air de la lagune : le temps qui lui reste.
      if (L.bubbleT > 0) mv.push(`bulle${L.bubbleT.toFixed(1)}`);
      ring.push(`${(n * DT).toFixed(2)} x${Math.round(cx)} y${Math.round(p.bottom)} vx${Math.round(p.vx)} [${robot.kb.held()}] i${robot.i} « ${robot.note} » ${[...foes, ...cr, ...wd, ...fg, ...mv].join(' ')}`);
      if (ring.length > 14) ring.shift();
    }
    if (opts.watch && n % opts.watch === 0) { L.paused = false; await sleep(0); L.paused = true; }
    else if (n % 600 === 0) await sleep(0);
    if (L.hurts !== hurts && opts.why) why.push(ring.join('\n'));
    if (L.hurts !== hurts) { hurts = L.hurts; hits.push(`${(n * DT).toFixed(1)}s x${Math.round(L.player.centerX)} étape ${robot.i} « ${robot.note} »`); }
    // Un gardien de passage qui avance dans ses séries (une attaque de moins, un apaisement de plus) : la partie avance aussi
    // (mode Difficile : deux séries, le combat dure deux fois plus longtemps sans que le panda bouge).
    const wardenStep = (L.wardens ?? []).reduce((n, w) => n + (w.soothed ?? 0) * 10 + (w.left ?? 0), 0);
    if (robot.i !== lastI || Math.abs(L.player.centerX - lastX) > 60 || wardenStep !== lastWarden) { lastI = robot.i; lastX = L.player.centerX; lastWarden = wardenStep; since = 0; } else since++;
    if (opts.trace && n % opts.trace === 0) trace.push(`${(n * DT).toFixed(1)}s i${robot.i} x${Math.round(L.player.centerX)} y${Math.round(L.player.bottom)} ${robot.note}`);
    // Le dernier lotus perdu, le niveau recommence depuis le début : la partie est perdue.
    if ((L.lotusRestarts ?? 0) !== restarts) { stuck = `plus de lotus : le niveau a recommencé (étape ${robot.i})`; break; }
    if (robot.deaths > 12) { stuck = `abandon après ${robot.deaths} retours à la balise : étape ${robot.i} x=${Math.round(L.player.centerX)}`; break; }
    if (since > 25 / DT) { stuck = `bloqué : étape ${robot.i} ${JSON.stringify(robot.plan[robot.i] ?? null)} x=${Math.round(L.player.centerX)} y=${Math.round(L.player.bottom)} « ${robot.note} »`; break; }
  }
  robot.kb.releaseAll();
  L.paused = false;
  return {
    level: L.level.id, style: robot.style, delay: opts.delay ?? 0, wait: opts.wait ?? 0, ok: opts.to != null ? reached : !!L.finished,
    ...(opts.from != null ? { from: opts.from, to: opts.to } : {}), ...(opts.route ? { route: opts.route } : {}),
    time: Math.round(L.elapsed * 10) / 10, hurts: L.hurts, deaths: robot.deaths,
    power: (L.powerItems ?? []).filter(it => it.taken).map(it => it.def.type === 'heart' ? 'cœur' : it.def.power).join(','),
    fragments: L.fragments ? L.fragments.filter(f => f.taken).length + (L.chests ?? []).filter(c => c.def.reward === 'fragment' && c.state !== 'closed').length : 0,
    stuck, hits, ...(opts.trace ? { trace } : {}), ...(opts.why ? { why } : {}),
  };
}

/**
 * Relance le niveau `id` et attend qu'il soit prêt. Sans aucun objet à pouvoir (`game/powers.ts`), ou avec tous les
 * pouvoirs allumés si `powers` : la progression de la page est remise ainsi avant chaque partie. `mode` : `easy`, `normal`
 * ou `hard` (`game/difficulty.ts`).
 */
export async function load(id, powers = false, mode = 'normal') {
  // Au premier chargement de la page, le niveau de l'adresse (`?niveau=`) met quelques secondes à s'afficher.
  for (let n = 0; n < 600 && !scene(); n++) await sleep(50);
  (await import('/src/game/save.ts')).setAllPowersForRobot(powers);
  // Mode de difficulté (`game/difficulty.ts`) : Facile, Normal ou Difficile, sans rien garder dans la page.
  const { tuning } = await import('/src/game/tuning.ts');
  tuning.assisted = mode === 'easy'; tuning.hard = mode === 'hard';
  const game = scene().game;
  // La scène est la même d'une partie à l'autre : on attend son nouveau panda. Sinon, le même niveau rejoué, la partie
  // pouvait partir sur l'ancien, juste avant que la scène ne le remplace au départ (le robot restait alors « bloqué »
  // au départ avec une étape déjà avancée : campagnes en Difficile, au hasard).
  const old = scene().player;
  game.scene.start('level', { id });
  for (let n = 0; n < 400; n++) {
    await sleep(50);
    const L = scene();
    if (L && L.level && L.level.id === id && L.player && L.player !== old && L.elapsed < 0.5 && L.sys.isActive() && !L.finished && L.enemies) return;
  }
  throw new Error(`Le niveau ${id} ne démarre pas`);
}

/** Une ligne par partie, pour lire une campagne d'un coup d'œil. */
export const line = r => `${r.level}${r.route ? ` (${r.route})` : ''}${r.from != null ? ` [${Math.round(r.from / TILE)}→${Math.round(r.to / TILE)}]` : ''} ${r.style} retard ${r.delay}${r.wait ? `, départ après ${r.wait} pas` : ''} : ${r.ok ? 'fini' : 'ÉCHEC'} en ${r.time} s, ${r.hurts} dégât(s), ${r.deaths} retour(s) à la balise, ${r.fragments} fragment(s)`
  + (r.power ? `, objet trouvé : ${r.power}` : '') + (r.stuck ? ` — ${r.stuck}` : '') + (r.hits.length ? ` — touché : ${r.hits.slice(0, 4).join(' ; ')}${r.hits.length > 4 ? ' …' : ''}` : '');

/**
 * Tous les styles sur chaque niveau, avec et sans retard, et à plusieurs moments de départ (`waits`, en pas d'attente
 * avant de partir). Rend un tableau de résultats.
 */
export async function campaign(ids, delays = [0, 3, 11], waits = [0, 24, 51, 87, 126]) {
  const out = [];
  for (const id of ids) {
    for (const style of ['lanterne', 'sauteur', 'fonceur']) {
      for (const delay of delays) {
        for (const wait of waits) {
          await load(id);
          out.push(await run({ style, delay, wait }));
        }
      }
    }
  }
  return out;
}
