// Client minimal du protocole DevTools de Chrome (WebSocket intégré à Node 22), sans dépendance.
import fs from 'node:fs';
export const JEU = process.env.JEU ?? 'http://localhost:5183';
export async function connect(port = Number(process.env.CDP_PORT ?? 9333)) {
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const page = list.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const listeners = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
    else for (const l of listeners) l(m);
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? JSON.stringify(r.exceptionDetails));
    return r.result.value;
  };
  const shot = async (file, opts = {}) => {
    const r = await send('Page.captureScreenshot', { format: opts.png ? 'png' : 'jpeg', quality: 93, ...(opts.clip ? { clip: opts.clip } : {}) });
    fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
  };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  return { send, ev, shot, sleep, on: l => listeners.push(l), close: () => ws.close() };
}
