// Pilote un Chrome sans fenêtre pour refaire les captures du livre des règles en double résolution (src/assets/rules/).
// 1) Lancer Chrome :
//    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --mute-audio \
//      --user-data-dir=<dossier temporaire> --window-size=1530,866 --force-device-scale-factor=2 --remote-debugging-port=9333 about:blank
// 2) Commandes : node scripts/chrome-pilote.mjs nav <url> | eval "<js>" | move x y | click x y | key <touche> | shot <fichier.png> [x y l h]
//    (coordonnées en pixels CSS ; la capture sort au double). « ?demo=…&humain » donne la main sur le camp A.
// 3) Recadrer et convertir en WebP avec sharp, puis arrêter Chrome.
// Client du protocole de débogage de Chrome, sans dépendance.
import net from 'node:net'; import crypto from 'node:crypto'; import fs from 'node:fs';
const PORT = 9333;
const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
const page = list.find((p) => p.type === 'page');
const u = new URL(page.webSocketDebuggerUrl);
const sock = net.connect(PORT, '127.0.0.1');
await new Promise((r) => sock.once('connect', r));
sock.write(`GET ${u.pathname} HTTP/1.1\r\nHost: 127.0.0.1:${PORT}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${crypto.randomBytes(16).toString('base64')}\r\nSec-WebSocket-Version: 13\r\n\r\n`);
let buf = Buffer.alloc(0), ready = false, parts = []; const waiters = new Map();
sock.on('data', (d) => {
  buf = Buffer.concat([buf, d]);
  if (!ready) { const i = buf.indexOf('\r\n\r\n'); if (i < 0) return; buf = buf.subarray(i + 4); ready = true; }
  for (;;) {
    if (buf.length < 2) return;
    let len = buf[1] & 127, off = 2;
    if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; } else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
    if (buf.length < off + len) return;
    const fin = buf[0] & 128, op = buf[0] & 15; parts.push(buf.subarray(off, off + len)); buf = buf.subarray(off + len);
    if (!fin) continue;
    const text = Buffer.concat(parts).toString(); parts = [];
    if (op !== 1 && op !== 0) continue;
    const m = JSON.parse(text); if (m.id && waiters.has(m.id)) { waiters.get(m.id)(m); waiters.delete(m.id); }
  }
});
let id = 0;
const send = (method, params = {}) => new Promise((res) => {
  const n = ++id; waiters.set(n, res);
  const p = Buffer.from(JSON.stringify({ id: n, method, params })), mask = crypto.randomBytes(4);
  const head = p.length < 126 ? Buffer.from([129, 128 | p.length]) : p.length < 65536 ? Buffer.from([129, 254, p.length >> 8, p.length & 255]) : (() => { const b = Buffer.alloc(10); b[0] = 129; b[1] = 255; b.writeBigUInt64BE(BigInt(p.length), 2); return b; })();
  const body = Buffer.from(p); for (let i = 0; i < body.length; i++) body[i] ^= mask[i % 4];
  sock.write(Buffer.concat([head, mask, body]));
});
await new Promise((r) => setTimeout(r, 150));
const [cmd, ...a] = process.argv.slice(2);
if (cmd === 'eval') { const r = await send('Runtime.evaluate', { expression: a[0], awaitPromise: true, returnByValue: true }); console.log(JSON.stringify(r.result?.result?.value ?? r.result?.exceptionDetails?.exception?.description ?? r)); }
else if (cmd === 'nav') { await send('Page.navigate', { url: a[0] }); }
else if (cmd === 'move' || cmd === 'click') {
  const x = +a[0], y = +a[1];
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  if (cmd === 'click') { await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 }); }
}
else if (cmd === 'key') { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: a[0], code: a[1] ?? a[0], ...(a[2] ? { windowsVirtualKeyCode: +a[2] } : {}) }); }
else if (cmd === 'keydown' || cmd === 'keyup') { await send('Input.dispatchKeyEvent', { type: cmd === 'keydown' ? 'keyDown' : 'keyUp', key: a[0], code: a[1] ?? a[0], ...(a[2] ? { windowsVirtualKeyCode: +a[2] } : {}), ...(a[0] === 'Shift' && cmd === 'keydown' ? { modifiers: 8 } : {}) }); }
else if (cmd === 'shot') {
  const clip = a.length > 1 ? { x: +a[1], y: +a[2], width: +a[3], height: +a[4], scale: 1 } : undefined;
  const r = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip } : {}) });
  fs.writeFileSync(a[0], Buffer.from(r.result.data, 'base64')); console.log('écrit', a[0]);
}
sock.destroy(); process.exit(0);
