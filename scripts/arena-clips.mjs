/**
 * Films des événements d'arène, pour la page « Arènes » : src/assets/arenes/<arène>-<règle>.mp4.
 * Le jeu doit tourner en développement (http://localhost:5173). Pour chaque film, un Chrome sans fenêtre joue une
 * partie de démonstration ; l'enregistreur du jeu (src/ui/clipRecorder.js) filme le plateau pendant l'événement et
 * renvoie le film ici, où ffmpeg le coupe, le recadre et l'allège.
 *
 *   node scripts/arena-clips.mjs            tous les films
 *   node scripts/arena-clips.mjs kawap-bison zamba-migration
 */
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 5199, OUT = path.resolve('src/assets/arenes');
const JOBS = {
  'kawap-bison': { arena: 'kawap', on: '.bison-modal:not(.herd-modal)' },
  'zamba-migration': { arena: 'zamba', on: '.herd-modal' },
  'necro-hands': { arena: 'necro', on: '.hands-modal' },
  'devian-storm': { arena: 'devian', on: '.storm-modal' },
  'kosmo-meteors': { arena: 'kosmo', on: '.meteor-modal' },
  'drakko-gate': { arena: 'drakko', on: '.round-modal', skip: 1, after: 6 },
};
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(JOBS);
const tmp = mkdtempSync(path.join(tmpdir(), 'arena-clips-'));

function record(name) {
  const job = JOBS[name];
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Headers', '*'); res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
      if (req.url.startsWith('/log')) console.log('  ·', new URL(req.url, 'http://x').searchParams.get('m'));
      if (req.method !== 'POST') { res.end(); return; }
      const parts = [];
      req.on('data', (d) => parts.push(d));
      req.on('end', () => {
        res.end('ok');
        const lead = Number(new URL(req.url, 'http://x').searchParams.get('lead')) || 0;
        const raw = path.join(tmp, `${name}.webm`);
        writeFileSync(raw, Buffer.concat(parts));
        finish({ raw, lead });
      });
    }).listen(PORT);
    const url = `http://localhost:5173/?demo&arene=${job.arena}&clip=${name}&on=${encodeURIComponent(job.on)}&skip=${job.skip ?? 0}&after=${job.after ?? 4.5}&port=${PORT}`;
    const profile = path.join(tmp, `profile-${name}`);
    const chrome = spawn(CHROME, ['--headless=new', '--window-size=1280,720', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
      '--disable-background-timer-throttling', '--disable-renderer-backgrounding', `--user-data-dir=${profile}`, '--no-first-run', url], { stdio: 'ignore' });
    const timer = setTimeout(() => finish(null), 8 * 60 * 1000);
    function finish(got) {
      clearTimeout(timer); chrome.kill(); server.close();
      if (!got) { reject(new Error(`${name} : rien reçu en 8 minutes`)); return; }
      resolve(got);
    }
  });
}

for (const name of names) {
  if (!JOBS[name]) { console.error(`Film inconnu : ${name}`); continue; }
  console.log(`${name} : enregistrement…`);
  try {
    const { raw, lead } = await record(name);
    const out = path.join(OUT, `${name}.mp4`);
    // Coupe l'annonce (0,4 s gardée avant l'événement), recadre sur le plateau, 640 × 360, sans son.
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(Math.max(0, lead - 0.4)), '-i', raw,
      '-vf', 'crop=iw*0.8:iw*0.8*9/16:iw*0.1:(ih-iw*0.8*9/16)/2,scale=640:360,fps=30',
      '-an', '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
    console.log(`${name} : ${out} (annonce de ${lead} s coupée)`);
  } catch (e) { console.error(String(e.message ?? e)); }
}
rmSync(tmp, { recursive: true, force: true });
