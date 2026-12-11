/**
 * Lance des parties en parallèle et les écrit, une par ligne (JSON), dans le fichier de sortie.
 *   node scripts/sim/run.mjs <sortie.jsonl> <nombre de parties> [graine]
 * Chaque partie : deux factions différentes tirées au hasard, 3 héros tirés parmi les jouables de chacune,
 * une arène au hasard.
 * SIM_HERO=<nom> : ce héros est toujours dans l'équipe A. Les équipes A et B sont tirées de la même façon (l'avantage du premier joueur se compense).
 */
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync, appendFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { fileURLToPath } from 'node:url';
import { playGame, rngFrom } from './bot.mjs';

const HEROES = JSON.parse(readFileSync(new URL('../../src/data/HerosData.json', import.meta.url))).HerosData;
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))];

function pickComp(rng, faction) {
  // Tous les héros jouables de la faction (sans ceux marqués « bientôt »).
  const pool = HEROES.filter((h) => h.faction === faction && !h.bientot);
  const idx = pool.map((_, i) => i).sort(() => rng() - 0.5).slice(0, 3).sort((x, y) => x - y);
  return idx.map((i) => pool[i]);
}

if (isMainThread) {
  const [out, nStr, seedStr = '1'] = process.argv.slice(2);
  const total = Number(nStr), seed0 = Number(seedStr);
  const nWorkers = Math.max(1, cpus().length - 1);
  let next = 0, done = 0;
  const t0 = Date.now();
  for (let w = 0; w < nWorkers; w++) {
    const worker = new Worker(fileURLToPath(import.meta.url), { workerData: {} });
    const feed = () => { if (next < total) worker.postMessage(seed0 * 1000003 + next++); else worker.terminate(); };
    worker.on('message', (r) => {
      appendFileSync(out, JSON.stringify(r) + '\n');
      done++;
      if (done % 50 === 0) console.log(`${done}/${total} parties, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
      feed();
    });
    worker.on('error', (e) => { console.error('worker', e); });
    feed();
  }
} else {
  parentPort.on('message', (seed) => {
    const rng = rngFrom(seed);
    // SIM_HERO=<nom> : ce héros joue dans l'équipe A à chaque partie (pour mesurer un changement sur lui).
    const focus = process.env.SIM_HERO && HEROES.find((h) => h.nom === process.env.SIM_HERO);
    const fa = focus ? focus.faction : FACTIONS[Math.floor(rng() * FACTIONS.length)];
    let fb = fa;
    while (fb === fa) fb = FACTIONS[Math.floor(rng() * FACTIONS.length)];
    let A = pickComp(rng, fa);
    while (focus && !A.includes(focus)) A = pickComp(rng, fa);
    const B = pickComp(rng, fb);
    try {
      const r = playGame(A, B, { seed });
      parentPort.postMessage({ seed, A: A.map((h) => h.nom), B: B.map((h) => h.nom), fa, fb, ...r });
    } catch (e) {
      parentPort.postMessage({ seed, A: A.map((h) => h.nom), B: B.map((h) => h.nom), fa, fb, error: String(e?.stack ?? e).slice(0, 400) });
    }
  });
}
