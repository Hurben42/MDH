/** Fait jouer une liste de parties sur plusieurs fils de calcul ; `onResult` à chaque partie finie. */
import { Worker } from 'node:worker_threads';
import { cpus } from 'node:os';

export function runGames(tasks, { workers = Math.max(1, cpus().length - 1), onResult = () => {} } = {}) {
  return new Promise((resolve) => {
    const results = [];
    let next = 0, done = 0;
    if (!tasks.length) { resolve(results); return; }
    const n = Math.min(workers, tasks.length);
    for (let w = 0; w < n; w++) {
      const worker = new Worker(new URL('./worker.mjs', import.meta.url));
      const feed = () => { if (next < tasks.length) worker.postMessage(tasks[next++]); else worker.terminate(); };
      worker.on('message', (r) => {
        results.push(r);
        done++;
        onResult(r, done, tasks.length);
        if (done === tasks.length) resolve(results);
        feed();
      });
      worker.on('error', (e) => { console.error('Fil de calcul :', e); done++; if (done === tasks.length) resolve(results); feed(); });
      feed();
    }
  });
}
