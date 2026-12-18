// Tunnel du train de nuit (carte bonus, B04-06, entrées 5 et 6), assemblé en une image de neuf cases (0.96.1).
// Avant : les deux entrées et, entre elles, une colonne de pixels étirée ; le linteau y devenait une bande floue, et le
// cadre posé devant le panda était détouré dans le jeu par un remplissage qui fuyait par les joints des pierres (le
// contrefort manquait : le panda passait à moitié devant le pilier).
// Ici, sur la planche (px de la planche, mis à l'échelle ensuite) :
// - les deux entrées entières, pierre du haut comprise (elle dépasse de la coupe droite) ;
// - entre elles, le linteau : la pierre du haut des deux entrées, reprise quatre fois, sur le fond sombre de leurs joints ;
// - le rail doré et la bande verte, continus (mêmes lignes aux colonnes 262 et 489, fondues de l'une à l'autre) ;
// - l'intérieur sombre, continu de la même façon.
// `front` : la même image sans son intérieur (le noir bleuté relié au milieu de la voûte ; les joints, bruns, ne fuient
// pas) ni ce qui passe sous le sol : le cadre, posé devant le panda.
const SHEET = '08-bonus/B04-06_train-nuit_elements_12_chrome-01.png';
const TOP = 374, H = 316, W = 696;          // lignes 374 à 689 ; neuf cases à l'échelle 1,241
const LEFT = [45, 285], RIGHT = [466, 706]; // colonnes des deux entrées, pierre du haut comprise
const COL_L = 262, COL_R = 489;             // colonnes sans relief : rail, bande verte, noir
const RAIL = [374, 403], STONE = [403, 454], DARK = [455, 689];
const FLOOR = 310;                          // ligne du sol dans l'image (px de la planche)
const JOINT = [40, 34, 32];

export async function buildTunnel(load, { front = false } = {}) {
  const { data: src, info } = await load(SHEET);
  const at = (x, y) => (y * info.width + x) * 4;
  const out = Buffer.alloc(W * H * 4);
  const put = (x, y, r, g, b, a) => {
    if (x < 0 || y < 0 || x >= W || y >= H || a <= 0) return;
    const o = (y * W + x) * 4, k = a / 255, ka = out[o + 3] / 255, na = k + ka * (1 - k);
    for (const [c, v] of [[0, r], [1, g], [2, b]]) out[o + c] = Math.round((v * k + out[o + c] * ka * (1 - k)) / na);
    out[o + 3] = Math.round(na * 255);
  };
  /** Un rectangle de la planche, posé à (dx, dy), élargi à `dw` px (au plus proche voisin interpolé). */
  const blit = (sx, sy, sw, sh, dx, dy, dw = sw) => {
    for (let y = 0; y < sh; y++) for (let x = 0; x < dw; x++) {
      const fx = (x + 0.5) * sw / dw - 0.5, x0 = Math.max(0, Math.floor(fx)), x1 = Math.min(sw - 1, x0 + 1), t = Math.min(1, Math.max(0, fx - x0));
      const a = at(sx + x0, sy + y), b = at(sx + x1, sy + y), aa = src[a + 3] * (1 - t) + src[b + 3] * t;
      if (aa < 40) continue;
      const mixc = c => (src[a + c] * src[a + 3] * (1 - t) + src[b + c] * src[b + 3] * t) / Math.max(1, aa);
      put(dx + x, dy + y, mixc(0), mixc(1), mixc(2), aa);
    }
  };
  /** Lignes `y0..y1` étirées de la colonne COL_L (à `xa`) à la colonne COL_R (à `xb`). */
  const stretch = (y0, y1, xa, xb) => {
    for (let y = y0; y <= y1; y++) for (let x = xa; x <= xb; x++) {
      const t = (x - xa) / (xb - xa), a = at(COL_L, y), b = at(COL_R, y), aa = src[a + 3] * (1 - t) + src[b + 3] * t;
      if (aa < 40) continue;
      put(x, y - TOP, src[a] * (1 - t) + src[b] * t, src[a + 1] * (1 - t) + src[b + 1] * t, src[a + 2] * (1 - t) + src[b + 2] * t, aa);
    }
  };
  const lw = LEFT[1] - LEFT[0] + 1, rx = W - (RIGHT[1] - RIGHT[0] + 1);
  const xa = COL_L - LEFT[0], xb = rx + COL_R - RIGHT[0];
  // Fond des joints du linteau, puis l'intérieur et le rail continus, les deux entrées, et les pierres du linteau.
  for (let y = STONE[0] + 3; y <= STONE[1] - 3; y++) for (let x = lw - 8; x < rx + 8; x++) put(x, y - TOP, ...JOINT, 255);
  blit(LEFT[0], TOP, lw, H, 0, 0);
  blit(RIGHT[0], TOP, W - rx, H, rx, 0);
  // Par-dessus les entrées à partir de ces colonnes : leur bord coupé (plus clair) ne se voit pas dans le noir.
  stretch(DARK[0], DARK[1], xa, xb);
  stretch(RAIL[0], RAIL[1], xa, xb);
  const span = rx - lw, n = 4, sw = 49;
  for (let i = 0; i < n; i++) {
    const x0 = lw + Math.round(i * span / n), x1 = lw + Math.round((i + 1) * span / n);
    // Une pierre sur deux vient de l'entrée de droite : deux dessins qui alternent.
    blit(i % 2 ? RIGHT[0] : LEFT[1] - sw + 1, STONE[0], sw, STONE[1] - STONE[0] + 1, x0, STONE[0] - TOP, x1 - x0);
  }
  if (!front) return { data: out, info: { width: W, height: H } };
  // Cadre seul : l'intérieur (noir bleuté, relié au milieu de la voûte) retiré, et ce qui passe sous le sol.
  // Près du sol, l'intérieur s'éclaircit (son plancher) : seuil relevé sur ses dernières lignes.
  const inside = i => {
    const r = out[i * 4], g = out[i * 4 + 1], b = out[i * 4 + 2], low = i >= (FLOOR - 22) * W ? 40 : 0;
    return out[i * 4 + 3] > 120 && r < 64 + low && g < 64 + low && b < 84 + low && b >= r - 1;
  };
  const seen = new Uint8Array(W * H), stack = [200 * W + (W >> 1)];
  while (stack.length) {
    const i = stack.pop();
    if (seen[i] || !inside(i)) continue;
    seen[i] = 1;
    const x = i % W;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (i >= W) stack.push(i - W);
    if (i < W * (H - 1)) stack.push(i + W);
  }
  for (let i = 0; i < W * H; i++) if (seen[i] || i >= FLOOR * W) out[i * 4 + 3] = 0;
  return { data: out, info: { width: W, height: H } };
}
