// Contrôle des niveaux, lancé par `npm test` et la CI. Chaque niveau (et l'entraînement) doit se construire, et :
// - le panda ne part pas dans le sol ;
// - un niveau qui n'est pas une arène de gardien a un portail ;
// - aucune luciole, luciole dorée ni aucun fragment ne touche le sol plein (14 u autour de son centre) : un objet à moitié
//   enterré se voit et trompe le joueur. Ceux cachés dans la terre fissurée ou un passage secret sont voulus.
// Les fichiers TypeScript des niveaux sont chargés par Vite, comme dans le jeu.
import { createServer } from 'vite';

const SOLID = 1;
const R = 14;

// Cache à part et aucune préparation de dépendances : le script ne dérange pas un serveur de développement en marche.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error',
  cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true, include: [] },
});
let failures = 0;
try {
  const { LEVELS, TRAINING } = await vite.ssrLoadModule('/src/game/level/index.ts');
  const { TILE } = await vite.ssrLoadModule('/src/game/level/types.ts');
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
        if (e.type !== 'firefly' && e.type !== 'gold' && e.type !== 'fragment') continue;
        const touches = [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]].some(([dx, dy]) => code(e.x + dx, e.y + dy) === SOLID);
        if (touches) problems.push(`${e.type} ${e.id} touche le sol (colonne ${(e.x / TILE).toFixed(1)}, ligne ${(e.y / TILE).toFixed(2)})`);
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
} finally {
  await vite.close();
}
if (failures) {
  console.error(`\n${failures} problème(s) dans les niveaux.`);
  process.exit(1);
}
console.log('\nTous les niveaux sont bons.');
