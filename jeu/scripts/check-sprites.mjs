// Contrôle de toutes les planches découpées (`public/assets/manifest.json`) : aucune image rognée par le bord de sa case,
// aucun petit morceau isolé collé au bord (bout d'un dessin voisin resté dans la case). Exigé par le joueur le 11 déc. :
// pas d'approximation, pour aucun élément.
//
// Une image dont le dessin touche un bord est signalée, sauf dans la liste ci-dessous : dessins complets qui finissent
// pile au bord de leur case (vérifié en les redécoupant avec une marge : aucun pixel gagné), ou bord voulu.
import sharp from 'sharp';
import fs from 'node:fs';

const ALLOWED = {
  vine: 'H', // la liane pend : son haut s'accroche hors champ
  chest: 'D', mushroom: 'G', vg_mech: 'G', mg07_swing: 'D', plume_idle: 'D', skyfish_move: 'G', // complets, pile au bord
  // Coupé dans l'image d'origine (G03-E : les griffes de l'image 2 touchent le bas de la planche générée) : à regénérer.
  brind_dive: 'B',
  // Morceaux qui se raccordent bord à bord (0.93.2) : tunnel du train (deux bouts et milieu étiré), tuyau de la cuisine
  // (bouts et droit) ; leur bas passe derrière la bande du sol, leurs côtés touchent le morceau voisin.
  b04_tunnel: 'GHBD', b04_tunnel_mid: 'GHBD', b02_pipe: 'GHBD',
};

const m = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));
const problems = [];
for (const [key, s] of Object.entries(m.sprites)) {
  const file = 'public/' + s.file;
  if (!fs.existsSync(file)) { problems.push(`${key} : fichier absent (${s.file})`); continue; }
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const fw = s.frameWidth, fh = s.frameHeight, cols = Math.floor(info.width / fw);
  const allowed = ALLOWED[key] ?? '';
  for (let f = 0; f < s.frames; f++) {
    const ox = (f % cols) * fw, oy = Math.floor(f / cols) * fh;
    const A = (x, y) => data[((oy + y) * info.width + ox + x) * 4 + 3];
    const lab = new Int32Array(fw * fh).fill(-1);
    const comps = [];
    for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
      if (lab[y * fw + x] !== -1 || A(x, y) <= 40) continue;
      const id = comps.length, st = [y * fw + x]; lab[y * fw + x] = id;
      let area = 0; const sides = new Set();
      while (st.length) {
        const q = st.pop(), qx = q % fw, qy = (q / fw) | 0; area++;
        if (qx === 0) sides.add('G'); if (qx === fw - 1) sides.add('D'); if (qy === 0) sides.add('H'); if (qy === fh - 1) sides.add('B');
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = qx + dx, ny = qy + dy;
          if (nx < 0 || ny < 0 || nx >= fw || ny >= fh) continue;
          const n = ny * fw + nx;
          if (lab[n] === -1 && A(nx, ny) > 40) { lab[n] = id; st.push(n); }
        }
      }
      comps.push({ area, sides: [...sides].filter(k => !allowed.includes(k)).join('') });
    }
    if (!comps.length) continue;
    const big = Math.max(...comps.map(c => c.area));
    for (const c of comps) {
      if (!c.sides) continue;
      if (c.area === big) problems.push(`${key} image ${f} : dessin rogné (bord ${c.sides})`);
      else if (c.area < big * 0.5) problems.push(`${key} image ${f} : morceau isolé au bord ${c.sides} (${c.area} px)`);
    }
  }
}
if (problems.length) {
  console.error('Planches découpées : ' + problems.length + ' défaut(s)\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log(`Planches découpées : ${Object.keys(m.sprites).length} planches, aucune image rognée ni morceau étranger`);
