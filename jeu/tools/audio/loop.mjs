// Cherche dans une piste un passage qui boucle : début a, longueur L (minL..maxL s), tel que les 3 s après a et après a+L se
// ressemblent (bandes de fréquences, toutes les 50 ms) et que le niveau y soit proche. Usage : node loop.mjs fichier [minA maxA minL maxL]
import { execFileSync } from 'node:child_process';
const [file, minA = 25, maxA = 160, minL = 60, maxL = 125] = process.argv.slice(2);
const SR = 11025;
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], { maxBuffer: 1 << 30 });
const pcm = new Int16Array(raw.buffer, raw.byteOffset, raw.length / 2);
const HOP = Math.round(SR * 0.05), N = 1024;
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len;
    for (let i = 0; i < n; i += len) for (let k = 0; k < len / 2; k++) {
      const c = Math.cos(ang * k), s = Math.sin(ang * k);
      const xr = re[i + k + len / 2] * c - im[i + k + len / 2] * s, xi = re[i + k + len / 2] * s + im[i + k + len / 2] * c;
      re[i + k + len / 2] = re[i + k] - xr; im[i + k + len / 2] = im[i + k] - xi; re[i + k] += xr; im[i + k] += xi;
    }
  }
}
// 12 classes de hauteur (chroma) + 4 bandes graves/aigus.
const frames = [];
for (let p = 0; p + N < pcm.length; p += HOP) {
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let i = 0; i < N; i++) re[i] = pcm[p + i] / 32768 * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N));
  fft(re, im);
  const f = new Float64Array(16);
  for (let k = 2; k < N / 2; k++) {
    const hz = k * SR / N, m = re[k] * re[k] + im[k] * im[k];
    if (hz > 60 && hz < 4000) f[((Math.round(12 * Math.log2(hz / 440)) % 12) + 12) % 12] += m;
    f[12 + Math.min(3, Math.floor(Math.log2(hz / 60) / 1.6))] += m;
  }
  const t = Math.sqrt(f.reduce((a, b) => a + b * b, 0)) || 1;
  frames.push(Array.from(f, v => v / t));
}
const F = 20; // trames par seconde
const W = 3 * F;
const dist = (a, b) => { let d = 0; for (let i = 0; i < W; i++) { const x = frames[a + i], y = frames[b + i]; for (let k = 0; k < 16; k++) d += (x[k] - y[k]) ** 2; } return d / W; };
const res = [];
for (let a = minA * F; a <= maxA * F; a += 1) for (let L = minL * F; L <= maxL * F; L += 1) {
  if (a + L + W >= frames.length) break;
  res.push([dist(a, a + L), a / F, L / F]);
}
res.sort((x, y) => x[0] - y[0]);
const seen = [];
for (const r of res) { if (seen.some(s => Math.abs(s[1] - r[1]) < 4 && Math.abs(s[2] - r[2]) < 4)) continue; seen.push(r); if (seen.length >= 8) break; }
for (const [d, a, L] of seen) console.log(`écart ${d.toFixed(4)}  début ${a.toFixed(2)} s  longueur ${L.toFixed(2)} s  fin ${(a + L).toFixed(2)} s`);
