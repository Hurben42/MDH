/**
 * Comparaison : le nouveau cerveau (réglages de params.json, niveau choisi) contre l'ancien (legacy/brain.mjs).
 * Chaque affrontement est joué deux fois, camps échangés, avec la même graine : l'avantage du premier joueur et du
 * tirage s'annulent.
 *
 *   node scripts/ia/compare.mjs [--parties 200] [--niveau difficile] [--graine 1] [--fils 7]
 *
 * Écrit rapports/ia/comparaison-<date>.md et l'affiche.
 */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runGames } from './pool.mjs';
import { args, drawMatchup, rngFrom, share, pct } from './common.mjs';

const o = args({ parties: 200, niveau: 'difficile', graine: 1, fils: Math.max(1, cpus().length - 1), sortie: '', poids: '' });
const params = JSON.parse(readFileSync(new URL('../../src/ai/params.json', import.meta.url)));
// --poids '{"wThreat":0.4}' : essayer d'autres poids sans toucher à params.json.
const weights = { ...params.levels[o.niveau], ...(o.poids ? JSON.parse(o.poids) : {}) };
const rng = rngFrom(o.graine);
const tasks = [];
for (let i = 0; i < Math.ceil(o.parties / 2); i++) {
  const m = drawMatchup(rng, { drafted: 0 });
  const seed = Math.floor(rng() * 1e9);
  tasks.push({ id: `${i}a`, ...m, seed, brainA: { which: 'new', weights, smart: true }, brainB: { which: 'old' } });
  tasks.push({ id: `${i}b`, ...m, seed, brainA: { which: 'old' }, brainB: { which: 'new', weights, smart: true } });
}
const t0 = Date.now();
const res = await runGames(tasks, {
  workers: o.fils,
  onResult: (_, d, n) => { if (d % 20 === 0 || d === n) process.stdout.write(`\r${d}/${n} parties, ${((Date.now() - t0) / 1000).toFixed(0)} s   `); },
});
console.log();
const isNew = (r, side) => (side === 'A' ? r.brainA.which === 'new' : r.brainB.which === 'new');
const all = share(res, isNew);
const errors = res.filter((r) => r.error);
const byFaction = {};
for (const r of res) {
  if (r.error) continue;
  for (const side of ['A', 'B']) {
    if (!isNew(r, side)) continue;
    const f = side === 'A' ? r.fa : r.fb;
    const st = (byFaction[f] ??= { g: 0, pts: 0 });
    st.g++;
    st.pts += !r.winner ? 0.5 : r.winner === side ? 1 : 0;
  }
}
const ms = res.filter((r) => !r.error).map((r) => r.ms);
const avg = ms.reduce((a, b) => a + b, 0) / Math.max(1, ms.length);
const date = new Date().toISOString().slice(0, 16).replace('T', ' ');
const lines = [
  `# Comparaison : nouvelle IA (${o.niveau}) contre l'ancienne`, '',
  `${date} · ${all.n} parties (${errors.length} en erreur) · ${o.fils} fils · ${(avg / 1000).toFixed(1).replace('.', ',')} s par partie en moyenne`, '',
  `**Nouvelle IA : ${pct(all.rate)} des points** (victoire = 1, nul = 0,5). Écart à 50 % : ${all.z.toFixed(1).replace('.', ',')} écart-type${Math.abs(all.z) >= 2 ? ' (significatif)' : ' (pas encore significatif)'}.`, '',
  '| Faction jouée par la nouvelle IA | Parties | Points |', '|---|---|---|',
  ...Object.entries(byFaction).sort((a, b) => b[1].pts / b[1].g - a[1].pts / a[1].g).map(([f, st]) => `| ${f} | ${st.g} | ${pct(st.pts / st.g)} |`),
  '', 'Poids utilisés :', '', '```json', JSON.stringify(weights, null, 1), '```',
];
if (errors.length) lines.push('', 'Erreurs (5 premières) :', '', ...errors.slice(0, 5).map((e) => `- ${e.error.split('\n')[0]}`));
console.log(lines.join('\n'));
const root = fileURLToPath(new URL('../../', import.meta.url));
const file = resolve(root, o.sortie || `rapports/ia/comparaison-${date.replace(/[: ]/g, '-')}.md`);
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, lines.join('\n') + '\n');
console.log(`\nRapport : ${file}`);
