/**
 * Plans des cours de faction : src/assets/cours/<faction>-<n>.webp (plans fixes du combo) et <faction>.json (légende
 * de chaque plan). Le jeu doit tourner en développement (http://localhost:5173).
 * Pour chaque faction, un Chrome sans fenêtre ouvre la leçon (« ?lecon=…&film=… ») ; src/ui/comboRecorder.js la joue
 * toute seule, la cadre avec sa caméra et renvoie ici les plans (puis le film, qui ne sert qu'à dire « fini »), que sharp allège.
 *
 *   node scripts/combo-clips.mjs              toutes les factions
 *   node scripts/combo-clips.mjs shado kosmo
 */
import http from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 5198, OUT = path.resolve('src/assets/cours'), MAX_STILLS = 6;
const ALL = ['drakko', 'nain', 'devian', 'gnome', 'kawap', 'zamba', 'nalga', 'necro', 'elfe', 'scribs', 'hexapoda', 'kosmo', 'qomirs', 'shado'];
const names = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const tmp = mkdtempSync(path.join(tmpdir(), 'combo-clips-'));
mkdirSync(OUT, { recursive: true });

function film(slug) {
  return new Promise((resolve, reject) => {
    const stills = [];
    const server = http.createServer((req, res) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Headers', '*'); res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
      const url = new URL(req.url, 'http://x');
      if (url.pathname === '/log') console.log(`  · ${slug} :`, url.searchParams.get('m'));
      if (req.method !== 'POST') { res.end(); return; }
      const parts = [];
      req.on('data', (d) => parts.push(d));
      req.on('end', () => {
        res.end('ok');
        const body = Buffer.concat(parts);
        if (url.pathname === '/still') {
          const file = path.join(tmp, `${slug}-still-${url.searchParams.get('n')}.png`);
          writeFileSync(file, body);
          stills.push({ file, label: url.searchParams.get('label') ?? '' });
        } else if (url.pathname === '/video' && body.length > 1000) {
          const raw = path.join(tmp, `${slug}.webm`);
          writeFileSync(raw, body);
          finish({ raw, stills });
        }
      });
    }).listen(PORT);
    const url = `http://localhost:5173/?lecon=faction-${slug}&film=${slug}&port=${PORT}`;
    const chrome = spawn(CHROME, ['--headless=new', '--window-size=1600,900', '--force-device-scale-factor=2', '--mute-audio',
      '--disable-background-timer-throttling', '--disable-renderer-backgrounding', `--user-data-dir=${path.join(tmp, `profile-${slug}`)}`,
      '--no-first-run', url], { stdio: 'ignore' });
    const timer = setTimeout(() => finish(null), 6 * 60 * 1000);
    function finish(got) {
      clearTimeout(timer); chrome.kill(); server.close();
      if (!got) reject(new Error(`${slug} : rien reçu en 6 minutes`)); else resolve(got);
    }
  });
}

for (const slug of names) {
  console.log(`${slug} : tournage…`);
  try {
    const { stills } = await film(slug);
    // Plans : les anciens s'en vont, les nouveaux (dans l'ordre du combo, MAX_STILLS au plus, répartis) arrivent.
    for (const f of readdirSync(OUT)) if (f.startsWith(`${slug}-`) && f.endsWith('.webp')) unlinkSync(path.join(OUT, f));
    stills.sort((x, y) => Number(x.file.match(/-(\d+)\.png$/)[1]) - Number(y.file.match(/-(\d+)\.png$/)[1]));
    const pick = stills.length <= MAX_STILLS ? stills
      : Array.from({ length: MAX_STILLS }, (_, i) => stills[Math.round((i * (stills.length - 1)) / (MAX_STILLS - 1))]);
    const legend = [];
    for (const [i, s] of pick.entries()) {
      const file = `${slug}-${i + 1}.webp`;
      await sharp(s.file).resize(960, 540).webp({ quality: 80 }).toFile(path.join(OUT, file));
      legend.push({ file, label: s.label });
    }
    writeFileSync(path.join(OUT, `${slug}.json`), `${JSON.stringify(legend, null, 2)}\n`);
    console.log(`${slug} : ${legend.length} plans`);
  } catch (e) { console.error(String(e.message ?? e)); }
}
rmSync(tmp, { recursive: true, force: true });
