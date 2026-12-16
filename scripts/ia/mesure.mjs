/**
 * Mesure d'équilibrage : l'IA (niveau difficile, réglages de params.json) joue des deux côtés, avec des trios tirés
 * au hasard dans deux factions différentes, sur une arène au hasard. Chaque partie est ajoutée à un fichier JSONL :
 * on peut lancer plusieurs séries de suite (graines différentes) et tout cumuler.
 *
 *   node scripts/ia/mesure.mjs jouer <fichier.jsonl> [--parties 100] [--graine 1] [--fils 7] [--heros Maboa,Hotaru]
 *     (--heros : chaque héros cité joue --parties parties dans le camp A, avec deux alliés de sa faction au hasard)
 *   node scripts/ia/mesure.mjs rapport <fichier.jsonl> [--avant <autre.jsonl>] [--sortie rapports/ia/mesure.md]
 *
 * Le rapport donne les victoires par faction et par héros (et, avec --avant, l'écart avec une mesure précédente).
 */
import { appendFileSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runGames } from './pool.mjs';
import { args, drawMatchup, rngFrom, pct, HEROES } from './common.mjs';

const [cmd, file] = process.argv.slice(2).filter((a) => !a.startsWith('--')).slice(0, 2);
const o = args({ parties: 100, graine: 1, fils: Math.max(1, cpus().length - 1), avant: '', sortie: '', heros: '' });
const root = fileURLToPath(new URL('../../', import.meta.url));

if (cmd === 'jouer') {
  const params = JSON.parse(readFileSync(new URL('../../src/ai/params.json', import.meta.url)));
  const w = params.levels.difficile;
  const rng = rngFrom(o.graine);
  const tasks = [];
  const focus = o.heros ? String(o.heros).split(',').map((x) => x.trim()) : [null];
  for (const f of focus) for (let i = 0; i < o.parties; i++) {
    const m = drawMatchup(rng, { drafted: 0, focus: f });
    tasks.push({ id: `${o.graine}-${f ?? ''}${i}`, ...m, seed: Math.floor(rng() * 1e9), brainA: { which: 'new', weights: w, smart: true }, brainB: { which: 'new', weights: w, smart: true } });
  }
  const out = resolve(root, file);
  mkdirSync(dirname(out), { recursive: true });
  const t0 = Date.now();
  await runGames(tasks, {
    workers: o.fils,
    onResult: (r, d, n) => {
      appendFileSync(out, JSON.stringify({ fa: r.fa, fb: r.fb, teamA: r.teamA, teamB: r.teamB, mapId: r.mapId, winner: r.winner, score: r.score, tdj: r.tdj, ms: r.ms, error: r.error }) + '\n');
      if (d % 10 === 0 || d === n) process.stdout.write(`\r${d}/${n} parties, ${((Date.now() - t0) / 1000).toFixed(0)} s   `);
    },
  });
  console.log();
} else if (cmd === 'rapport') {
  const load = (f) => (existsSync(resolve(root, f)) ? readFileSync(resolve(root, f), 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
  const tally = (games) => {
    const fac = {}, hero = {};
    let n = 0, err = 0;
    for (const g of games) {
      if (g.error) { err++; continue; }
      n++;
      for (const [side, team, f] of [['A', g.teamA, g.fa], ['B', g.teamB, g.fb]]) {
        const pts = !g.winner ? 0.5 : g.winner === side ? 1 : 0;
        const a = (fac[f] ??= { g: 0, p: 0 }); a.g++; a.p += pts;
        for (const h of team) { const b = (hero[h] ??= { g: 0, p: 0 }); b.g++; b.p += pts; }
      }
    }
    return { fac, hero, n, err };
  };
  const now = tally(load(file));
  const before = o.avant ? tally(load(o.avant)) : null;
  const rate = (x) => (x ? x.p / x.g : null);
  const delta = (a, b) => (a == null || b == null ? '—' : `${a - b >= 0 ? '+' : ''}${((a - b) * 100).toFixed(1).replace('.', ',')}`);
  const margin = (g) => (g ? `±${Math.round(100 / Math.sqrt(g))}` : '');
  const L = [`# Mesure d'équilibrage`, '', `${now.n} parties (${now.err} en erreur)${before ? `, comparées à ${before.n} parties avant` : ''}. Victoire = 1 point, nul = 0,5. La marge (±) est l'erreur typique à deux écarts-types.`, '',
    '## Factions', '', `| Faction | Parties | Points | Marge |${before ? ' Avant | Écart (points) |' : ''}`, `|---|---|---|---|${before ? '---|---|' : ''}`];
  for (const [f, x] of Object.entries(now.fac).sort((a, b) => rate(b[1]) - rate(a[1]))) {
    L.push(`| ${f} | ${x.g} | ${pct(rate(x))} | ${margin(x.g)} |${before ? ` ${before.fac[f] ? pct(rate(before.fac[f])) : '—'} | ${delta(rate(x), rate(before.fac[f]))} |` : ''}`);
  }
  L.push('', '## Héros', '', `| Héros | Faction | Parties | Points |${before ? ' Avant | Écart |' : ''}`, `|---|---|---|---|${before ? '---|---|' : ''}`);
  for (const [h, x] of Object.entries(now.hero).sort((a, b) => rate(b[1]) - rate(a[1]))) {
    L.push(`| ${h} | ${HEROES.find((y) => y.nom === h)?.faction ?? ''} | ${x.g} | ${pct(rate(x))} |${before ? ` ${before.hero[h] ? pct(rate(before.hero[h])) : '—'} | ${delta(rate(x), rate(before.hero[h]))} |` : ''}`);
  }
  const text = L.join('\n') + '\n';
  const out = resolve(root, o.sortie || 'rapports/ia/mesure.md');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text);
  console.log(text.split('\n').slice(0, 24).join('\n'));
  console.log(`\nRapport : ${out}`);
} else {
  console.log('Usage : node scripts/ia/mesure.mjs jouer <fichier.jsonl> [--parties 100] | rapport <fichier.jsonl> [--avant <fichier.jsonl>]');
}
