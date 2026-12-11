// Contrôle des niveaux, lancé par `npm test` et la CI. Chaque niveau (et l'entraînement) doit se construire, et :
// - le panda ne part pas dans le sol ;
// - un niveau qui n'est pas une arène de gardien a un portail ;
// - aucune luciole, luciole dorée ni aucun fragment ne touche le sol plein (14 u autour de son centre) : un objet à moitié
//   enterré se voit et trompe le joueur. Ceux cachés dans la terre fissurée ou un passage secret sont voulus ;
// - chaque objet à pouvoir (`game/powers.ts`) est caché une fois, dans le niveau que le catalogue lui donne, sans
//   toucher le sol plein, et sa phrase d'explication tient sur la bande des messages (60 signes au plus) (0.59.0) ;
// - les balises sont espacées (0.67.0, `level/checkpoints.ts`) : au moins MIN_GAP cases entre deux (sauf celle de la
//   clairière d'un gardien ; EACH_GAP dans un niveau-récapitulatif), aucune à moins de EXIT_GAP cases du portail.
// - chaque lien existe et reste court (0.68.0) : un levier, une dalle, un relais, un prisme ou une roue et ce qu'ils
//   commandent (`target`) sont à moins de LINK_REACH cases l'un de l'autre, à portée de vue. L'allongement de la 0.58.0
//   avait laissé des leviers 75 à 90 cases avant leur plateforme (W01-04, W02-04, W03-02, W03-09).
// Les fichiers TypeScript des niveaux sont chargés par Vite, comme dans le jeu.
import { createServer } from 'vite';

const SOLID = 1;
const R = 14;
const LINK_REACH = 20;

// Cache à part et aucune préparation de dépendances : le script ne dérange pas un serveur de développement en marche.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error',
  cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true, include: [] },
});
let failures = 0;
try {
  const { LEVELS, TRAINING } = await vite.ssrLoadModule('/src/game/level/index.ts');
  const { TILE } = await vite.ssrLoadModule('/src/game/level/types.ts');
  const { POWERS } = await vite.ssrLoadModule('/src/game/powers.ts');
  const { MIN_GAP, EACH_GAP, EXIT_GAP } = await vite.ssrLoadModule('/src/game/level/checkpoints.ts');
  /** Objets à pouvoir trouvés dans les niveaux : identifiant → niveaux qui le cachent. */
  const placed = new Map(POWERS.map(p => [p.id, []]));
  for (const info of [...LEVELS, TRAINING]) {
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
      for (const e of lv.entities) {
        if (e.type === 'power') {
          if (!placed.has(e.power)) problems.push(`objet à pouvoir inconnu : ${e.power}`);
          else placed.get(e.power).push(info.id);
        }
        if (e.type !== 'firefly' && e.type !== 'gold' && e.type !== 'fragment' && e.type !== 'power') continue;
        const touches = [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]].some(([dx, dy]) => code(e.x + dx, e.y + dy) === SOLID);
        if (touches) problems.push(`${e.type} ${e.id} touche le sol (colonne ${(e.x / TILE).toFixed(1)}, ligne ${(e.y / TILE).toFixed(2)})`);
      }
      for (const e of lv.entities.filter(e => e.target)) {
        const t = lv.entities.find(o => o.id === e.target);
        if (!t) problems.push(`${e.type} ${e.id} commande ${e.target}, absent du niveau`);
        else if (Math.abs(e.x - t.x) > LINK_REACH * TILE) {
          problems.push(`${e.type} ${e.id} (colonne ${(e.x / TILE).toFixed(1)}) à ${(Math.abs(e.x - t.x) / TILE).toFixed(1)} cases de ${t.type} ${t.id} qu'il commande (${LINK_REACH} au plus)`);
        }
      }
      if (info !== TRAINING) {
        const col = x => (x / TILE).toFixed(1);
        const cps = lv.entities.filter(e => e.type === 'checkpoint').map(e => e.x).sort((a, b) => a - b);
        const wardens = lv.entities.filter(e => e.type === 'warden').map(e => e.x);
        const exit = lv.entities.find(e => e.type === 'exit')?.x;
        const gap = info.everyChallenge ? EACH_GAP : MIN_GAP, exitGap = Math.min(EXIT_GAP, gap);
        let last = lv.spawn.x;
        for (const x of cps) {
          const warden = wardens.some(w => w > x && w - x <= 15 * TILE);
          if (!warden && x - last < gap * TILE) problems.push(`balise en colonne ${col(x)} à ${col(x - last)} cases de la précédente (${gap} au moins)`);
          if (exit !== undefined && exit > x && exit - x < exitGap * TILE) problems.push(`balise en colonne ${col(x)} à ${col(exit - x)} cases du portail`);
          last = x;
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
  for (const p of POWERS) {
    if (!p.hint || p.hint.length > 60) { failures++; console.error(`✗ objet à pouvoir ${p.id} : explication absente ou trop longue (${p.hint?.length ?? 0} signes, 60 au plus)`); }
    const where = placed.get(p.id);
    if (where.length === 1 && where[0] === p.level) { console.log(`✓ objet à pouvoir ${p.id} dans ${p.level}`); continue; }
    failures++;
    console.error(`✗ objet à pouvoir ${p.id} : attendu une fois dans ${p.level}, trouvé dans ${where.length ? where.join(', ') : 'aucun niveau'}`);
  }
} finally {
  await vite.close();
}
if (failures) {
  console.error(`\n${failures} problème(s) dans les niveaux.`);
  process.exit(1);
}
console.log('\nTous les niveaux sont bons.');
