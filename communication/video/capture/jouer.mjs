// Joue un niveau avec un script de touches, pas à pas (déterministe). Sans --shots : simple trace pour régler le script.
// node capture/jouer.mjs <niveau> <parcours.json> [--shots dossier] [--steps n] [--start x,y] [--zoom z] [--warm n]
// Le parcours est une suite de déclencheurs (position du panda, temps, état du gardien, ennemi proche) et de touches.
import fs from 'node:fs';
import { JEU, connect } from './cdp.mjs';
const [level, scriptFile, ...rest] = process.argv.slice(2);
const opt = k => { const i = rest.indexOf('--' + k); return i < 0 ? null : rest[i + 1]; };
const steps = +(opt('steps') ?? 600), zoom = opt('zoom') ?? '1.25', warm = +(opt('warm') ?? 60), shots = opt('shots'), start = opt('start');
const script = JSON.parse(fs.readFileSync(scriptFile, 'utf8'));
const c = await connect();
await c.send('Page.navigate', { url: `${JEU}/?niveau=${level}` + (zoom === 'none' ? '' : `&zoom=${zoom}`) });
for (let i = 0; i < 60; i++) { await c.sleep(500); if (await c.ev(`!!(window.__level && window.__level.player && document.querySelector('.hud'))`).catch(() => false)) break; }
await c.sleep(1500);
await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Shift', code: 'ShiftLeft', windowsVirtualKeyCode: 16 });
await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Shift', code: 'ShiftLeft', windowsVirtualKeyCode: 16 });
await c.sleep(600);
console.log('audio :', await c.ev(`(async () => {
  // Sans carte son ni geste réel, le contexte audio reste « suspendu » : on le déclare actif pour que le jeu joue (dans le vide) ses bruitages.
  Object.defineProperty(BaseAudioContext.prototype, 'state', { get() { return 'running'; } });
  window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ShiftLeft' })); window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ShiftLeft' }));
  const src = await (await fetch('/assets/audio/sources.json')).json();
  const off = new OfflineAudioContext(1, 1, 48000);
  const table = [];
  for (const [id, e] of Object.entries(src.sfx)) { const buf = await off.decodeAudioData(await (await fetch('/' + e.file)).arrayBuffer()); table.push([id, buf.duration]); }
  window.__sfx = [];
  const orig = AudioBufferSourceNode.prototype.start;
  let state = '?';
  AudioBufferSourceNode.prototype.start = function (...a) {
    state = this.context.state;
    const d = this.buffer ? this.buffer.duration : -1;
    let best = null, gap = 1e9;
    for (const [id, dur] of table) { const g = Math.abs(dur - d); if (g < gap) { gap = g; best = id; } }
    if (gap < 0.004 && !this.loop) window.__sfx.push({ n: window.__bot ? window.__bot.n : -1, on: !!(window.__bot && window.__bot.on), id: best, rate: Math.round(this.playbackRate.value * 100) / 100 });
    return orig.apply(this, a);
  };
  const durs = table.map(t => Math.round(t[1] * 1000)); const twins = durs.filter((d, i) => durs.indexOf(d) !== i).length;
  return table.length + ' sons, ' + twins + ' durées en double';
})()`));
await c.ev(`(() => {
  const st = document.createElement('style'); st.textContent = '.install, .fs-btn, .version, .prompt, .tuning, .debug { display: none !important; }'; document.head.append(st);
  const L = window.__level, g = L.game; g.loop.sleep(); window.__t = performance.now();
  const key = (t, code) => window.dispatchEvent(new KeyboardEvent(t, { code, bubbles: true }));
  const B = window.__bot = { script: ${JSON.stringify(script)}, i: 0, n: 0, on: false, holds: new Map(), log: [] };
  const down = (code, n) => { if (!B.holds.has(code)) key('keydown', code); B.holds.set(code, n); };
  const up = code => { if (B.holds.has(code)) { key('keyup', code); B.holds.delete(code); } };
  const botStep = () => {
    const p = L.player;
    for (const [code, n] of [...B.holds]) { if (n <= 1) up(code); else B.holds.set(code, n - 1); }
    while (B.i < B.script.length) {
      const s = B.script[B.i];
      const hit = s.boss != null ? L.fight?.state === s.boss : s.near != null ? L.enemies.some(e => !e.dead && e.x - p.centerX > 0 && e.x - p.centerX < s.near) : s.x != null ? p.centerX >= s.x : s.xl != null ? p.centerX <= s.xl : s.dt != null ? B.n - (B.last ?? 0) >= s.dt : B.n >= s.t;
      if (!hit || (s.ground && !p.onGround)) break;
      B.i++; B.last = B.n;
      if (s.up) up(s.up);
      if (s.down) down(s.down, s.n ?? 1e9);
      if (s.jump) { up('Space'); down('Space', s.jump); }
    }
    B.n++;
  };
  window.__adv = n => { for (let i = 0; i < n; i++) { if (B.on) botStep(); window.__t += 1000 / 60; g.step(window.__t, 1000 / 60); } };
  window.__stat = () => { const p = L.player, h = window.__hudGet ? window.__hudGet() : {}; return [B.n, Math.round(p.centerX), Math.round(p.bottom), p.onGround ? 'G' : (p.gliding ? 'P' : 'a'), p.state, B.i, L.fight ? L.fight.state + '@' + Math.round(L.fight.x) : ''].join(' '); };
})()`);
if (start) { const [x, y] = start.split(',').map(Number); await c.ev(`window.__level.player.placeAt(${x}, ${y})`); }
await c.ev(`window.__adv(${warm}); window.__bot.on = true; 0`);
if (shots) fs.mkdirSync(shots, { recursive: true });
const trace = [];
const t0 = Date.now();
for (let f = 0; f < steps / 2; f++) {
  await c.ev('window.__adv(2)');
  if (shots) await c.shot(`${shots}/${String(f).padStart(4, '0')}.jpg`);
  if (shots || f % +(opt('every') ?? 5) === 0) trace.push((shots ? f + ' | ' : '') + await c.ev('window.__stat()'));
}
const fin = await c.ev(`(async () => { const m = await import('/src/game/store.ts'); const s = m.hud.get(); for (const [code] of [...window.__bot.holds]) window.dispatchEvent(new KeyboardEvent('keyup', { code })); return window.__stat() + ' | vigueur ' + s.vigour + ' lucioles ' + s.fireflies + '/' + s.firefliesTotal + ' fragments ' + s.fragments.filter(Boolean).length + (s.boss ? ' relais ' + s.boss.lit + '/' + s.boss.total : '') + (s.results ? ' FINI' : ''); })()`);
const sons = await c.ev('JSON.stringify(window.__sfx.filter(e => e.on).map(e => ({ f: Math.floor(e.n / 2), id: e.id, rate: e.rate })))');
if (shots) fs.writeFileSync(`${shots}/sfx.json`, sons);
console.log('bruitages :', JSON.parse(sons).length, [...new Set(JSON.parse(sons).map(e => e.id))].join(' '));
if (shots) fs.writeFileSync(`${shots}/trace.txt`, trace.join('\n')); else if (trace.length) console.log(trace.join('\n'));
console.log('fin :', fin, '—', Math.round((Date.now() - t0) / 100) / 10, 's');
c.close();
