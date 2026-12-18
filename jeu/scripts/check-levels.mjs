// Contrôle des niveaux, lancé par `npm test` et la CI. Chaque niveau (et l'entraînement) doit se construire, et :
// - le panda ne part pas dans le sol ;
// - un niveau qui n'est pas une arène de gardien a un portail ;
// - aucune luciole, luciole dorée ni aucun fragment ne touche le sol plein (14 u autour de son centre) : un objet à moitié
//   enterré se voit et trompe le joueur. Ceux cachés dans la terre fissurée ou un passage secret sont voulus ;
// - aucune luciole (ni luciole dorée) enfermée sans bloc à casser : hors de l'air libre du bocal (`level/openAir.ts`),
//   elle est dans une cache qu'un bloc fissuré ou un passage secret ferme (0.83.1) ;
// - chaque objet à pouvoir (`game/powers.ts`) est caché une fois, dans le niveau que le catalogue lui donne, sans
//   toucher le sol plein, et sa phrase d'explication tient sur la bande des messages (60 signes au plus) (0.59.0) ;
// - les balises sont espacées (0.67.0, `level/checkpoints.ts`) : au moins MIN_GAP cases entre deux (sauf celle de la
//   clairière d'un gardien ; EACH_GAP dans un niveau-récapitulatif), aucune à moins de EXIT_GAP cases du portail ;
// - chaque lien existe et reste court (0.68.0) : un levier, une dalle, un relais, un prisme ou une roue et ce qu'ils
//   commandent (`target`) sont à moins de LINK_REACH cases l'un de l'autre, à portée de vue. L'allongement de la 0.58.0
//   avait laissé des leviers 75 à 90 cases avant leur plateforme (W01-04, W02-04, W03-02, W03-09) ;
// - diversité des parcours (0.69.0, `level.route`, écrit par `assemble` et `lengthen`) : dans un niveau, jamais deux fois la
//   même épreuve (même tronçon, même variante), jamais plus de FAMILY_MAX fois le même tronçon (sous des variantes
//   différentes), jamais deux fois de suite le même tronçon, jamais deux fois la même suite de deux tronçons ; d'un niveau
//   à l'autre, jamais le même parcours, ni la même suite de RUN épreuves. Tout niveau hors arène a son parcours relevé ;
// - un cloporte-tonnelet au moins dans chaque niveau du village hors gardiens (0.70.0 : W03-19 allongé n'en avait plus) ;
// - chaque caisse se pousse : d'un côté au moins, le panda tient sur le sol contre elle (0.71.1, W03-06) ;
// - aucun coffre, balise, levier ni caisse du village devant une cabane du décor (0.71.1 : bois sur bois, le coffre de
//   W03-05 et des balises disparaissaient) ;
// - une pièce secrète par monde 1 à 9 (0.81.0, `level/secretRoom.ts`) : dans le niveau tiré au sort, son entrée est un bloc
//   secret dans le sol, posé sur un passage d'une case qui tombe sur un fond plein, avec du sol de part et d'autre pour s'y
//   tenir ; la pièce garde son objet sur le piédestal, et rien du niveau ne dépasse sur la cloison ni dans la pièce ;
// - chaque arène a son nom et son portrait d'écran de fin (`game/guardians.ts`) : le gardien de son monde au chapitre 1, son
//   mini-gardien au chapitre 2, et ce portrait existe dans les images (0.76.0 : la fin de W07-10 montrait Sylvandre) ;
// - carte bonus : chaque objet posé (décor du thème, panneau, balise) tient sur du sol plein sur toute la largeur de son
//   pied, mesurée sur son image, au ras du dessus, sans rien de plein à hauteur de ses pieds ; aucun ne flotte au bord
//   d'une trouée ni ne s'enfonce dans une marche (0.93.2) ; aucun décor au sol ne touche un relais, un coffre, un
//   panneau, une colonne de vent, l'arche de sortie ni une plateforme, ni n'est coincé sous un bloc, en Normal comme en
//   Difficile (0.96.1, `level/decorClear.ts`).
// Les fichiers TypeScript des niveaux sont chargés par Vite, comme dans le jeu.
import { createServer } from 'vite';

const SOLID = 1;
const R = 14;
const LINK_REACH = 20;
/** Côté d'une caisse (LevelScene, CRATE). */
const CRATE = 48;
/** Panda debout (player.ts, STAND_W × STAND_H ; le module lit `window`, il ne se charge pas ici). */
const STAND_W = 30, STAND_H = 46;
/** Un même tronçon, sous des variantes différentes, au plus deux fois par niveau. */
const FAMILY_MAX = 2;
/** Aucune suite de trois épreuves identiques d'un niveau à l'autre. */
const RUN = 3;

// Cache à part et aucune préparation de dépendances : le script ne dérange pas un serveur de développement en marche.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error',
  cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true, include: [] },
});
let failures = 0;
try {
  const { LEVELS, TRAINING, BONUS_LEVELS, BONUS_WORLD } = await vite.ssrLoadModule('/src/game/level/index.ts');
  const { BONUS_FOES } = await vite.ssrLoadModule('/src/game/level/bonus.ts');
  const { WORLD_LOOKS } = await vite.ssrLoadModule('/src/game/level/looks.ts');
  const { TILE, DOOR } = await vite.ssrLoadModule('/src/game/level/types.ts');
  const { houseHides, HOUSE_FREE } = await vite.ssrLoadModule('/src/game/level/houses.ts');
  const { decorClashes } = await vite.ssrLoadModule('/src/game/level/decorClear.ts');
  const { POWERS } = await vite.ssrLoadModule('/src/game/powers.ts');
  const { ROOM_SITES } = await vite.ssrLoadModule('/src/game/level/secretRoom.ts');
  const { SECRET, BREAKABLE } = await vite.ssrLoadModule('/src/game/level/types.ts');
  const { openAirMap, inOpenAir } = await vite.ssrLoadModule('/src/game/level/openAir.ts');
  /** Pièces secrètes trouvées : monde → niveaux. */
  const rooms = new Map();
  /** Cœurs cachés (`level/heart.ts`) : monde → niveaux qui en cachent un. */
  const { HEART_SITES } = await vite.ssrLoadModule('/src/game/level/heart.ts');
  const hearts = new Map();
  const { MIN_GAP, EACH_GAP, EXIT_GAP } = await vite.ssrLoadModule('/src/game/level/checkpoints.ts');
  const { GUARDIANS, MINI_GUARDIANS } = await vite.ssrLoadModule('/src/game/guardians.ts');
  const { readFileSync } = await import('node:fs');
  const images = JSON.parse(readFileSync('public/assets/manifest.json', 'utf8'));
  const known = new Set(Object.values(images).flatMap(v => (v && typeof v === 'object' ? Object.keys(v) : [])));
  /**
   * Pied d'un dessin posé (carte bonus) : colonnes opaques de ses 8 lignes les plus basses, en px depuis le milieu de la
   * case (où le jeu le pose), mesurées sur l'image découpée. Mis en cache par planche et dessin.
   */
  const sharp = (await import('sharp')).default;
  /** Échelle d'affichage de chaque planche de décor (`FOOT` de `scenes/LevelScene.ts`, lu dans le texte : le module charge
   *  Phaser, qui ne se charge pas ici). */
  const footScale = new Map();
  {
    const src = readFileSync('src/game/scenes/LevelScene.ts', 'utf8');
    const body = src.slice(src.indexOf('const FOOT'), src.indexOf('\n};', src.indexOf('const FOOT')));
    for (const m of body.matchAll(/(\w+): \[[\d.\s/]+, ([\d.]+)\]/g)) footScale.set(m[1], Number(m[2]));
    const bonusItems = body.match(/\[([^\]]*)\]\.map\(n => \[`b\$\{n\}_item`/);
    for (const n of bonusItems ? bonusItems[1].match(/\d\d/g) : []) footScale.set(`b${n}_item`, 1);
  }
  const feet = new Map();
  const footOf = async (sheet, frame) => {
    const key = `${sheet}:${frame}`;
    if (feet.has(key)) return feet.get(key);
    const sp = images.sprites[sheet];
    const { data, info } = await sharp('public/' + sp.file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const perRow = Math.floor(info.width / sp.frameWidth), fx = (frame % perRow) * sp.frameWidth, fy = Math.floor(frame / perRow) * sp.frameHeight;
    const A = (x, y) => data[((fy + y) * info.width + fx + x) * 4 + 3];
    let bottom = -1;
    for (let y = sp.frameHeight - 1; y >= 0 && bottom < 0; y--) for (let x = 0; x < sp.frameWidth; x++) if (A(x, y) > 128) { bottom = y; break; }
    let l = Infinity, r = -Infinity;
    for (let y = Math.max(0, bottom - 7); y <= bottom; y++) for (let x = 0; x < sp.frameWidth; x++) if (A(x, y) > 128) { l = Math.min(l, x); r = Math.max(r, x); }
    const out = [l - sp.frameWidth / 2, r + 1 - sp.frameWidth / 2];
    feet.set(key, out);
    return out;
  };
  /** Objets à pouvoir trouvés dans les niveaux : identifiant → niveaux qui le cachent. */
  const placed = new Map(POWERS.map(p => [p.id, []]));
  /** Parcours relevés : niveau → suites d'épreuves contiguës (coupées par les parties faites main). */
  const routes = new Map();
  /** Nouvelles espèces (0.97.0) : allure → premier niveau où elle paraît, et nombre d'exemplaires dans le jeu. */
  const lookFirst = new Map(), lookCount = new Map();
  for (const info of [...LEVELS, TRAINING, ...BONUS_LEVELS]) {
    const problems = [];
    let lv;
    try {
      lv = info.build();
    } catch (error) {
      problems.push(`ne se construit pas : ${error?.message ?? error}`);
    }
    if (lv) {
      const code = (x, y) => {
        const c = Math.floor(x / TILE), r = Math.floor(y / TILE);
        return c < 0 || r < 0 || c >= lv.cols || r >= lv.rows ? 0 : lv.grid[r * lv.cols + c];
      };
      if (code(lv.spawn.x, lv.spawn.y - 10) === SOLID) problems.push('le panda part dans le sol');
      if (lv.theme !== 'arena' && !lv.entities.some(e => e.type === 'exit')) problems.push('pas de portail');
      if (info.guardian) {
        const g = (info.chapter ?? 1) >= 2 ? MINI_GUARDIANS[info.id] : GUARDIANS[info.world];
        if (!g) problems.push(`arène sans nom ni portrait d'écran de fin (game/guardians.ts)`);
        else if (!known.has(g.portrait)) problems.push(`portrait ${g.portrait} absent des images`);
      }
      for (const e of lv.entities) {
        if (e.type === 'power') {
          if (!placed.has(e.power)) problems.push(`objet à pouvoir inconnu : ${e.power}`);
          else placed.get(e.power).push(info.id);
        }
        if (e.type !== 'firefly' && e.type !== 'gold' && e.type !== 'fragment' && e.type !== 'power') continue;
        const touches = [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]].some(([dx, dy]) => code(e.x + dx, e.y + dy) === SOLID);
        if (touches) problems.push(`${e.type} ${e.id} touche le sol (colonne ${(e.x / TILE).toFixed(1)}, ligne ${(e.y / TILE).toFixed(2)})`);
      }
      // Bocal (0.83.1, `level/openAir.ts`) : une luciole hors de l'air libre doit être dans une cache qu'un bloc fissuré
      // ou un passage secret ferme ; une fois tous ces blocs ouverts, elle est à l'air libre (sinon : enfermée pour de bon).
      const opened = Uint8Array.from(lv.grid, c => (c === BREAKABLE || c === SECRET ? 0 : c));
      const allOpen = openAirMap(opened, lv.cols, lv.rows, lv.spawn);
      for (const e of lv.entities) {
        if ((e.type !== 'firefly' && e.type !== 'gold') || code(e.x, e.y) !== 0) continue;
        if (!inOpenAir(allOpen, lv.cols, lv.rows, e.x, e.y)) problems.push(`${e.type} ${e.id} enfermée sans bloc à casser (colonne ${(e.x / TILE).toFixed(1)}, ligne ${(e.y / TILE).toFixed(2)})`);
      }
      if (ROOM_SITES[info.id] && !lv.room) problems.push('pièce secrète tirée au sort pour ce niveau, mais absente');
      for (const h of lv.entities.filter(e => e.type === 'heart')) {
        hearts.set(info.world, [...(hearts.get(info.world) ?? []), info.id]);
        if (HEART_SITES[info.id]?.world !== info.world) problems.push(`cœur caché hors de la liste (${info.id})`);
        // Le cœur flotte en plein air, au-dessus de la dernière planche de son escalier, et rien de plein ne la traverse.
        const top = lv.platforms.find(p => Math.abs(p.x + p.w / 2 - h.x) < 4 && p.y > h.y && p.y - h.y < 60);
        if (!top) problems.push('cœur caché : pas de planche sous lui');
        const solidAt = (x, y) => lv.grid[Math.floor(y / TILE) * lv.cols + Math.floor(x / TILE)] !== 0;
        for (const p of lv.platforms.filter(p => p.x > h.x - 8 * TILE && p.x < h.x && p.y > h.y && p.y - h.y < 240)) {
          for (let x = p.x; x <= p.x + p.w; x += 12) for (let y = p.y - 100; y < p.y; y += 12) if (solidAt(x, y)) { problems.push(`cœur caché : du plein au-dessus de la planche ${Math.round(p.x / TILE)}`); x = 1e9; break; }
        }
      }
      if (lv.room) {
        const m = lv.room, at = (c, r) => lv.grid[r * lv.cols + c];
        rooms.set(m.world, [...(rooms.get(m.world) ?? []), info.id]);
        if (m.power !== ROOM_SITES[info.id]?.power || m.col !== ROOM_SITES[info.id]?.col) problems.push(`pièce secrète : objet ${m.power} colonne ${m.col}, le tirage dit ${ROOM_SITES[info.id]?.power} colonne ${ROOM_SITES[info.id]?.col}`);
        if (at(m.col, m.row) !== SECRET) problems.push(`pièce secrète : pas de bloc secret à l'entrée (colonne ${m.col})`);
        if (at(m.col, m.row - 1) !== 0) problems.push(`pièce secrète : l'entrée (colonne ${m.col}) n'est pas à l'air libre`);
        if (at(m.col, m.row + 1) !== 0 || at(m.col, m.row + 2) !== SOLID) problems.push(`pièce secrète : le passage sous l'entrée n'est pas creusé sur un fond plein`);
        for (const c of [m.col - 1, m.col + 1]) if (at(c, m.row) !== SOLID || at(c, m.row - 1) !== 0) problems.push(`pièce secrète : pas de sol libre à côté de l'entrée (colonne ${c})`);
        if (!lv.entities.some(e => e.type === 'power' && e.power === m.power && Math.abs(e.x - m.pedestal) < 2)) problems.push(`pièce secrète : l'objet n'est pas sur le piédestal`);
        const x0 = m.cut * TILE, past = lv.entities.filter(e => e.x >= x0 && e.x < m.col0 * TILE).concat(lv.entities.filter(e => e.x >= m.col0 * TILE && !e.id.startsWith('room-')));
        for (const e of past) problems.push(`pièce secrète : ${e.type} ${e.id} posé au-delà du niveau (colonne ${(e.x / TILE).toFixed(1)})`);
        if (lv.entities.some(e => e.type === 'exit' && e.x >= x0)) problems.push('pièce secrète : le portail est au-delà du niveau');
      }
      for (const e of lv.entities.filter(e => e.target)) {
        const t = lv.entities.find(o => o.id === e.target);
        if (!t) problems.push(`${e.type} ${e.id} commande ${e.target}, absent du niveau`);
        else if (Math.abs(e.x - t.x) > LINK_REACH * TILE) {
          problems.push(`${e.type} ${e.id} (colonne ${(e.x / TILE).toFixed(1)}) à ${(Math.abs(e.x - t.x) / TILE).toFixed(1)} cases de ${t.type} ${t.id} qu'il commande (${LINK_REACH} au plus)`);
        }
      }
      // Allures (`look`) : une espèce connue, dont les images sont chargées par le niveau ; une nouvelle espèce d'un monde
      // (`level/looks.ts`) est posée sur son hôte, dans son monde (ou dans le voyage de Nima, qui les traverse tous), et
      // n'y prend pas toute la place de son hôte, qui reste l'ennemi le plus présent des deux à un exemplaire près.
      for (const e of lv.entities.filter(e => e.look)) {
        const w = WORLD_LOOKS[e.look];
        if (!w && !BONUS_FOES[e.look]) { problems.push(`${e.type} ${e.id} : allure ${e.look} inconnue`); continue; }
        if (!lookFirst.has(e.look)) lookFirst.set(e.look, info.id);
        lookCount.set(e.look, (lookCount.get(e.look) ?? 0) + 1);
        for (const part of ['idle', 'shelter']) {
          const sp = images.sprites?.[`${e.look}_${part}`];
          if (!sp) problems.push(`${e.type} ${e.id} : image ${e.look}_${part} absente des images`);
          else if (sp.pack && !(info.packs ?? []).includes(sp.pack)) problems.push(`${e.type} ${e.id} : image ${e.look}_${part} du lot ${sp.pack}, que le niveau ne charge pas`);
        }
        if (!w) continue;
        if (e.type !== w.host) problems.push(`${e.type} ${e.id} : allure ${e.look} posée sur ${e.type}, son hôte est ${w.host}`);
        if (info.world !== BONUS_WORLD && info.world !== w.world) problems.push(`${e.type} ${e.id} : allure ${e.look} du monde ${w.world} dans le monde ${info.world}`);
      }
      for (const [look, w] of Object.entries(WORLD_LOOKS)) {
        const dressed = lv.entities.filter(e => e.look === look).length, plain = lv.entities.filter(e => e.type === w.host && !e.look).length;
        if (dressed > plain + 1) problems.push(`${look} : ${dressed} exemplaires pour ${plain} ${w.host}, plus d'un sur deux`);
      }
      if (info.world === BONUS_WORLD) {
        // Carte bonus (0.91.0) : trois étages, un parcours du robot par étage, des images qui existent, des ennemis
        // rhabillés aux couleurs du thème.
        if (lv.floors?.length !== 3) problems.push(`étages : ${lv.floors?.length ?? 0} au lieu de 3`);
        for (const k of ['haut', 'milieu', 'bas']) if (!lv.routes?.[k]?.length) problems.push(`pas de parcours pour l'étage du ${k}`);
        for (const e of lv.entities) {
          if (e.sheet && !known.has(e.sheet)) problems.push(`${e.type} ${e.id} : image ${e.sheet} absente des images`);
          const pack = e.sheet && (images.sprites?.[e.sheet] ?? images.images?.[e.sheet])?.pack;
          if (pack && !(info.packs ?? []).includes(pack)) problems.push(`${e.type} ${e.id} : image ${e.sheet} du lot ${pack}, que le niveau ne charge pas`);
          const frames = e.sheet && images.sprites?.[e.sheet]?.frames;
          if (frames && (e.frame ?? 0) >= frames) problems.push(`${e.type} ${e.id} : dessin ${e.frame} de ${e.sheet}, qui n'en a que ${frames}`);
        }
        if (lv.entities.filter(e => e.type === 'exit').length !== 1) problems.push('il faut un seul portail');
        // Aucun décor au sol ne touche un relais, un coffre, un panneau, une colonne de vent, l'arche de sortie ni une
        // plateforme, et aucun n'est coincé sous un bloc (0.96.1 : relais, courants et arche sont posés après le décor).
        for (const { decor, why } of decorClashes(lv).slice(0, 5)) problems.push(`décor ${decor.id} (${decor.sheet} en colonne ${(decor.x / TILE).toFixed(1)}) touche ${why}`);
        // Objets posés : le pied sur du sol plein, au ras du dessus (tolérance : 4 u de part et d'autre, l'ombre adoucie). Les
        // comètes de l'observatoire filent dans le ciel.
        const code = (c, r) => (c < 0 || c >= lv.cols || r < 0 || r >= lv.rows ? 0 : lv.grid[r * lv.cols + c]);
        for (const e of lv.entities) {
          const sheet = e.type === 'sign' ? `b${info.packs.find(p => /^b\d\d$/.test(p)).slice(1)}_sign` : e.type === 'decor' && e.layer === 'back' && e.sheet !== 'b08_comet' ? e.sheet : null;
          if (!sheet && e.type !== 'checkpoint') continue;
          const row = Math.round(e.y / TILE);
          if (Math.abs(e.y - row * TILE) > 1) { problems.push(`${e.type} ${e.id} (${sheet ?? ''}) : pieds à ${e.y.toFixed(1)} u, hors du dessus d'une case`); continue; }
          let [l, r] = sheet && images.sprites[sheet] ? await footOf(sheet, e.frame ?? 0) : [-24, 24];
          const k = (footScale.get(e.type === 'sign' ? 'sign' : sheet) ?? 1) * (e.scale ?? 1) / 2;
          if (e.flip) [l, r] = [-r, -l];
          const x0 = e.x + l * k + 4, x1 = e.x + r * k - 4;
          for (let c = Math.floor(x0 / TILE); c <= Math.floor(x1 / TILE); c++) {
            if (!code(c, row)) { problems.push(`${e.type} ${e.id} (${sheet ?? 'balise'}, colonne ${(e.x / TILE).toFixed(1)}) : son pied passe au-dessus du vide (colonne ${c})`); break; }
            if (code(c, row - 1)) { problems.push(`${e.type} ${e.id} (${sheet ?? 'balise'}, colonne ${(e.x / TILE).toFixed(1)}) : son pied rentre dans une case pleine (colonne ${c})`); break; }
          }
        }
      }
      if (info !== TRAINING && !info.guardian) {
        // Diversité du parcours.
        if (!lv.route?.length) problems.push('parcours en tronçons non relevé (level.route)');
        else {
          const runs = [[]];
          if (info.world === BONUS_WORLD) {
            // Carte bonus : chaque étage a son parcours (`haut:`, `milieu:`, `bas:` devant l'épreuve), pris de gauche à droite.
            const floors = new Map();
            for (const r of [...lv.route].sort((a, b) => a.x - b.x)) {
              const k = r.sig.split(':')[0];
              if (!floors.has(k)) floors.set(k, []);
              floors.get(k).push(r);
            }
            runs.splice(0, 1, ...floors.values());
          } else for (const r of lv.route) if (r.sig.startsWith('#')) runs.push([]); else runs.at(-1).push(r);
          const all = runs.flat();
          const fam = sig => sig.split('/')[0];
          const at = r => `colonne ${(r.x / TILE).toFixed(0)}`;
          const seen = new Map(), count = new Map(), pairs = new Map();
          for (const r of all) {
            if (seen.has(r.sig)) problems.push(`épreuve ${r.sig} posée deux fois (${at(seen.get(r.sig))} et ${at(r)})`);
            else seen.set(r.sig, r);
            count.set(fam(r.sig), (count.get(fam(r.sig)) ?? 0) + 1);
          }
          // Un étage bonus est au moins deux fois plus long qu'un niveau : deux fois plus de poses d'une même famille.
          const famMax = info.world === BONUS_WORLD ? 2 * FAMILY_MAX : FAMILY_MAX;
          for (const [f, n] of count) if (n > famMax) problems.push(`tronçon ${f} posé ${n} fois (${famMax} au plus, sous des variantes différentes)`);
          for (const run of runs) {
            for (let i = 1; i < run.length; i++) {
              const a = fam(run[i - 1].sig), b = fam(run[i].sig);
              if (a === b) problems.push(`tronçon ${a} deux fois de suite (${at(run[i])})`);
              const key = `${a} → ${b}`;
              if (pairs.has(key)) problems.push(`suite ${key} deux fois (${at(pairs.get(key))} et ${at(run[i - 1])})`);
              else pairs.set(key, run[i - 1]);
            }
          }
          routes.set(info.id, runs.map(run => run.map(r => r.sig)));
        }
      }
      // Caisses (0.71.1 : celle de W03-06 était au ras d'un seuil, le panda n'avait pas la place de se mettre à côté) :
      // d'un côté au moins, le panda tient debout sur le sol contre la caisse et la caisse peut partir de l'autre côté.
      const solidIn = (x0, y0, x1, y1) => {
        for (let c = Math.floor(x0 / TILE); c <= Math.floor((x1 - 0.01) / TILE); c++) {
          for (let r = Math.floor(y0 / TILE); r <= Math.floor((y1 - 0.01) / TILE); r++) {
            const k = code(c * TILE + 1, r * TILE + 1);
            if (k === SOLID || k === DOOR) return true;
          }
        }
        return false;
      };
      for (const e of lv.entities.filter(e => e.type === 'crate')) {
        const l = e.x - CRATE / 2, r = e.x + CRATE / 2, y = e.y;
        const room = (x0, x1) => !solidIn(x0, y - STAND_H, x1, y) && solidIn(x0, y, x1, y + 1);
        const fromLeft = room(l - STAND_W, l) && !solidIn(r, y - CRATE + 1, r + 1, y - 1);
        const fromRight = room(r, r + STAND_W) && !solidIn(l - 1, y - CRATE + 1, l, y - 1);
        if (!fromLeft && !fromRight) problems.push(`caisse ${e.id} (colonne ${(e.x / TILE).toFixed(1)}) impossible à pousser : pas de place pour le panda contre elle sur le sol`);
      }
      // Village (0.71.1) : jamais une cabane du décor derrière un coffre, une balise, un levier ou une caisse ; bois sur
      // bois, ils ne se voyaient plus (coffre de W03-05, balises).
      if (lv.theme === 'village') {
        const houses = lv.entities.filter(e => e.type === 'decor' && e.sheet === 'vg_house');
        for (const o of lv.entities.filter(e => HOUSE_FREE[e.type])) {
          const h = houses.find(e => houseHides(e.x, e.y, e.frame ?? 0, e.scale ?? 1, o));
          if (h) problems.push(`${o.type} ${o.id} (colonne ${(o.x / TILE).toFixed(1)}) devant une cabane du décor (à ${Math.round(h.x - o.x)} u)`);
        }
      }
      if (info.world === 3 && !info.guardian && !lv.entities.some(e => e.type === 'louse')) {
        problems.push('aucun cloporte-tonnelet (un au moins dans chaque niveau du village hors gardiens)');
      }
      if (info !== TRAINING) {
        const col = x => (x / TILE).toFixed(1);
        // Carte bonus : les balises de chaque étage, chacun depuis l'entrée ; le portail est à l'étage du milieu.
        const floorOf = y => lv.floors ? lv.floors.reduce((best, f, k) => Math.abs(y - f) < Math.abs(y - lv.floors[best]) ? k : best, 0) : 0;
        const exitDef = lv.entities.find(e => e.type === 'exit');
        for (const floor of lv.floors ? [0, 1, 2] : [0]) {
          const cps = lv.entities.filter(e => e.type === 'checkpoint' && floorOf(e.y) === floor).map(e => e.x).sort((a, b) => a - b);
          const wardens = lv.entities.filter(e => e.type === 'warden').map(e => e.x);
          const exit = exitDef && floorOf(exitDef.y) === floor ? exitDef.x : undefined;
          const gap = info.everyChallenge ? EACH_GAP : MIN_GAP, exitGap = Math.min(EXIT_GAP, gap);
          const where = lv.floors ? ` (étage ${['du haut', 'du milieu', 'du bas'][floor]})` : '';
          let last = lv.spawn.x;
          for (const x of cps) {
            const warden = wardens.some(w => w > x && w - x <= 15 * TILE);
            if (!warden && x - last < gap * TILE) problems.push(`balise en colonne ${col(x)}${where} à ${col(x - last)} cases de la précédente (${gap} au moins)`);
            if (exit !== undefined && exit > x && exit - x < exitGap * TILE) problems.push(`balise en colonne ${col(x)}${where} à ${col(exit - x)} cases du portail`);
            last = x;
          }
        }
      }
    }
    if (problems.length) {
      failures += problems.length;
      console.error(`✗ ${info.id} ${info.name}`);
      for (const p of problems) console.error(`    ${p}`);
    } else {
      console.log(`✓ ${info.id} ${info.name}`);
    }
  }
  // Nouvelles espèces (0.97.0) : chacune est en jeu, et paraît d'abord au niveau que dit le carnet (celui qui suit le
  // niveau où son hôte est présenté).
  {
    const bestiary = readFileSync('src/game/bestiary.ts', 'utf8');
    const said = id => new RegExp(`\\{ id: '${id}', [^\\n]*level: '([^']+)'`).exec(bestiary)?.[1];
    for (const [look, w] of Object.entries(WORLD_LOOKS)) {
      const want = `w${String(w.world).padStart(2, '0')}-${String(w.from).padStart(2, '0')}`, first = lookFirst.get(look);
      if (first !== want) { failures++; console.error(`✗ ${look} (${w.name}) : paraît d'abord en ${first ?? 'aucun niveau'}, attendu en ${want}`); }
      if (said(look) !== want) { failures++; console.error(`✗ ${look} (${w.name}) : le carnet dit ${said(look) ?? 'rien'}, attendu ${want}`); }
    }
    for (const look of Object.keys(BONUS_FOES)) {
      const first = lookFirst.get(look);
      if (!first) { failures++; console.error(`✗ ${look} (${BONUS_FOES[look].name}) : dans aucun niveau`); }
      else if (said(look) !== first) { failures++; console.error(`✗ ${look} (${BONUS_FOES[look].name}) : le carnet dit ${said(look) ?? 'rien'}, il paraît d'abord en ${first}`); }
    }
    // Chaque allure a les planches et les animations que le comportement de son hôte joue (`LevelScene`, `fk`), et
    // aucune animation ne demande une image que sa planche n'a pas.
    const { ensureAnims } = await vite.ssrLoadModule('/src/game/scenes/anims.ts');
    const anims = new Map();
    ensureAnims({ textures: { exists: k => !!images.sprites?.[k] }, anims: { exists: k => anims.has(k), create: a => anims.set(a.key, a.frames) } });
    for (const [key, frames] of anims) for (const f of frames) {
      if (f.frame >= images.sprites[f.key].frames) { failures++; console.error(`✗ animation ${key} : image ${f.frame} de ${f.key}, qui n'en a que ${images.sprites[f.key].frames}`); }
    }
    const NEEDS = {
      beetle: [['move'], ['walk', 'idle', 'shelter']], eclatillon: [['idle', 'hop'], ['idle', 'shelter']], paperbird: [['move'], ['fly', 'idle', 'shelter']],
      hog: [['idle'], ['idle', 'warn', 'charge', 'stop', 'shelter']], crow: [['idle'], ['idle', 'fly', 'dive', 'rise', 'shelter']],
      spider: [['idle', 'hang'], ['idle', 'drop', 'climb', 'shelter']], slug: [['move'], ['crawl', 'warn', 'lunge', 'idle', 'shelter']],
      roncebulle: [['move'], ['warn', 'shelter']],
    };
    const KIND = { reed: 'beetle', pup: 'beetle', ant: 'beetle', lantern: 'beetle', shrimp: 'eclatillon', statue: 'eclatillon', sheep: 'hog', scorpion: 'hog', penguin: 'hog', gull: 'crow', medusa: 'spider' };
    const BEH = { walk: 'beetle', hop: 'eclatillon', fly: 'paperbird' };
    const looks = [...Object.entries(WORLD_LOOKS).map(([k, w]) => [k, KIND[w.host] ?? w.host]), ...Object.entries(BONUS_FOES).map(([k, b]) => [k, BEH[b.behaviour]])];
    for (const [look, kind] of looks) {
      const [sheets, keys] = NEEDS[kind] ?? [[], []];
      if (!NEEDS[kind]) { failures++; console.error(`✗ ${look} : hôte ${kind} sans liste d'animations dans ce contrôle`); }
      for (const s of sheets) if (!images.sprites?.[`${look}_${s}`]) { failures++; console.error(`✗ ${look} : planche ${look}_${s} absente`); }
      for (const k of keys) if (!anims.has(`${look}_${k}`)) { failures++; console.error(`✗ ${look} : animation ${look}_${k} absente`); }
    }
    console.log(`Allures : ${looks.length} espèces, ${anims.size} animations lues.`);
    console.log(`Nouvelles espèces : ${Object.keys(WORLD_LOOKS).map(k => `${k} ${lookCount.get(k) ?? 0}`).join(', ')}`);
  }
  // D'un niveau à l'autre : jamais le même parcours, ni la même suite de RUN épreuves.
  {
    const whole = new Map(), triples = new Map();
    let shared = 0;
    for (const [id, runs] of routes) {
      const key = runs.map(r => r.join(' · ')).join(' | ');
      if (whole.has(key)) { failures++; console.error(`✗ ${id} : même parcours que ${whole.get(key)}`); }
      else whole.set(key, id);
      const mine = new Set();
      for (const run of runs) for (let i = 0; i + RUN <= run.length; i++) mine.add(run.slice(i, i + RUN).join(' · '));
      for (const t of mine) {
        if (triples.has(t)) { failures++; shared++; console.error(`✗ ${id} : la suite ${t} est déjà dans ${triples.get(t)}`); }
        else triples.set(t, id);
      }
    }
    if (!shared) console.log(`✓ ${routes.size} parcours tous différents, aucune suite de ${RUN} épreuves commune à deux niveaux`);
  }
  for (const p of POWERS) {
    if (!p.hint || p.hint.length > 60) { failures++; console.error(`✗ objet à pouvoir ${p.id} : explication absente ou trop longue (${p.hint?.length ?? 0} signes, 60 au plus)`); }
    const where = placed.get(p.id);
    if (where.length === 1 && where[0] === p.level) { console.log(`✓ objet à pouvoir ${p.id} dans ${p.level}`); continue; }
    failures++;
    console.error(`✗ objet à pouvoir ${p.id} : attendu une fois dans ${p.level}, trouvé dans ${where.length ? where.join(', ') : 'aucun niveau'}`);
  }
  for (let w = 1; w <= 10; w++) {
    const where = rooms.get(w) ?? [];
    if (where.length === 1) { console.log(`✓ pièce secrète du monde ${w} dans ${where[0]}`); continue; }
    failures++;
    console.error(`✗ monde ${w} : attendu une pièce secrète, trouvée dans ${where.length ? where.join(', ') : 'aucun niveau'}`);
  }
  for (let w = 1; w <= 10; w++) {
    const where = hearts.get(w) ?? [];
    if (where.length === 1) { console.log(`✓ cœur caché du monde ${w} dans ${where[0]}`); continue; }
    failures++;
    console.error(`✗ monde ${w} : attendu un cœur caché, trouvé dans ${where.length ? where.join(', ') : 'aucun niveau'}`);
  }

  // Mode Difficile (0.93.3, demandé par le joueur le 16 déc.) : chaque niveau hors arène, construit en Difficile,
  //  - a toutes les espèces d'ennemis de son monde (`HARD_KINDS`, `level/foes.ts`) ;
  //  - garde, entre deux appuis proches du mode Normal (moins de HARD_LINK cases d'écart : plateformes, objets en l'air,
  //    îlots mobiles, plateformes fragiles ou lumineuses, fleurs-tremplins…, fragments, objets à pouvoir, coffres perchés),
  //    le même écart : aucun passage glissé entre eux (W01-01, jusqu'à la 0.93.2 : la marche du milieu de l'escalier du
  //    fragment 1 partait 55 colonnes plus loin, le fragment ne s'attrapait plus).
  {
    const { tuning } = await vite.ssrLoadModule('/src/game/tuning.ts');
    const { HARD_KINDS } = await vite.ssrLoadModule('/src/game/level/foes.ts');
    const HARD_LINK = 6;
    const AIDS = new Set(['mover', 'fragile', 'lumi', 'flower', 'vine', 'bridge', 'tilt', 'socle', 'crate']);
    const NOT_AIDS = new Set(['decor', 'animal', 'firefly', 'gold', 'hint', 'sign', 'checkpoint', 'exit', 'water', 'wind', 'current']);
    const saved = { hard: tuning.hard, assisted: tuning.assisted };
    const build = (l, hard) => { tuning.hard = hard; tuning.assisted = false; return l.build(); };
    let hardBad = 0, hardCount = 0;
    try {
      for (const l of LEVELS) {
        if (l.guardian) continue;
        const n = build(l, false), h = build(l, true);
        hardCount++;
        const missing = (HARD_KINDS[l.world] ?? []).map(([t]) => t).filter(t => !h.entities.some(e => e.type === t));
        if (missing.length) { hardBad++; console.error(`✗ ${l.id} (Difficile) : il manque ${missing.join(', ')}`); }
        // Appuis du mode Normal, hors de la pièce secrète (après le portail) et de l'escalier du cœur caché, posés après
        // le parcours doublé : les plateformes d'origine, dans leur ordre, puis les objets, par identifiant.
        const cut = n.room ? n.room.cut * TILE : Infinity;
        const floorY = e => {
          const c = Math.floor(e.x / TILE);
          for (let r = Math.max(0, Math.ceil(e.y / TILE)); r < n.rows; r++) if (n.grid[r * n.cols + c] === SOLID) return r * TILE;
          return Infinity;
        };
        const K = n.platforms.length - (HEART_SITES[l.id] ? 3 : 0) - n.platforms.filter(p => p.x >= cut).length;
        const aids = n.platforms.slice(0, K).map((p, i) => ({ what: `plateforme (colonne ${Math.floor(p.x / TILE)})`, lo: p.x, hi: p.x + p.w, d: h.platforms[i].x - p.x }));
        for (const e of n.entities) {
          if (NOT_AIDS.has(e.type) || e.x >= cut || e.id.startsWith('heart') || e.id.startsWith('extra-')) continue;
          if (!AIDS.has(e.type) && e.y > floorY(e) - TILE / 2) continue;
          const q = h.entities.find(o => o.id === e.id);
          const lo = Math.min(e.x, e.minX ?? e.x, e.type === 'mover' ? e.x + Math.min(0, e.dx ?? 0) : e.x);
          const hi = Math.max(e.x, e.maxX ?? e.x, e.type === 'mover' ? e.x + Math.max(0, e.dx ?? 0) : e.x) + (e.w ?? 0);
          aids.push({ what: `${e.id} (colonne ${Math.floor(e.x / TILE)})`, lo, hi, d: q ? q.x - e.x : NaN });
        }
        const split = [];
        for (const a of aids) for (const b of aids) {
          if (a === b || b.lo < a.lo || b.lo - a.hi >= HARD_LINK * TILE) continue;
          if (!(Math.abs(a.d - b.d) < 1)) split.push(`${a.what} et ${b.what} écartés de ${Math.round((b.d - a.d) / TILE)} cases`);
        }
        if (split.length) { hardBad++; console.error(`✗ ${l.id} (Difficile) : ${split.slice(0, 3).join(' ; ')}${split.length > 3 ? ` (${split.length} en tout)` : ''}`); }
      }
      // Carte bonus en Difficile (0.93.3) : chaque espèce du thème (`spec.foes`) sur chacun des trois étages.
      const { BONUS_SPECS } = await vite.ssrLoadModule('/src/game/level/bonus.ts');
      for (const l of BONUS_LEVELS) {
        const spec = BONUS_SPECS.find(s => s.id === l.id);
        const h = build(l, true);
        const clash = decorClashes(h);
        if (clash.length) { hardBad++; console.error(`✗ ${l.id} (Difficile) : ${clash.length} décor(s) touchent un objet de jeu, dont ${clash[0].decor.sheet} en colonne ${(clash[0].decor.x / TILE).toFixed(1)} (${clash[0].why})`); }
        if (!spec?.foes) { hardCount++; continue; }
        const looks = Object.values(spec.foes).flat();
        h.floors.forEach((y, k) => {
          const here = new Set(h.entities.filter(e => e.look && e.y > y - 8 * TILE && e.y <= y + 4 * TILE).map(e => e.look));
          const missing = looks.filter(x => !here.has(x));
          if (missing.length) { hardBad++; console.error(`✗ ${l.id} (Difficile), étage ${k + 1} : il manque ${missing.join(', ')}`); }
        });
        hardCount++;
      }
    } finally { Object.assign(tuning, saved); }
    failures += hardBad;
    if (!hardBad) console.log(`✓ Difficile : ${hardCount} niveaux (carte bonus comprise), toutes les espèces de leur monde ou de leur thème dans chacun, aucun appui écarté de son voisin`);
  }
} finally {
  await vite.close();
}
if (failures) {
  console.error(`\n${failures} problème(s) dans les niveaux.`);
  process.exit(1);
}
console.log('\nTous les niveaux sont bons.');
