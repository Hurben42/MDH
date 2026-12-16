/**
 * Entraînement de l'IA, par générations. À chaque génération :
 *  1. un « candidat » : les poids du champion (niveau difficile) légèrement modifiés au hasard ;
 *  2. des parties candidat contre champion, chaque affrontement joué deux fois camps échangés ; les équipes sont pour
 *     moitié tirées au hasard, pour moitié choisies par la sélection de l'IA (pour mesurer les meilleurs trios) ;
 *  3. le candidat devient champion s'il marque au moins 55 % des points avec un écart significatif ;
 *  4. toutes les parties nourrissent les statistiques de sélection (héros, trios, arènes, affrontements) ;
 *  5. tous les `--banc` générations, le champion joue contre l'ancienne IA (legacy) pour mesurer le progrès.
 * Après chaque génération, src/ai/params.json est réécrit (niveaux et statistiques), avec un rapport dans rapports/ia/.
 * On peut arrêter à tout moment (Ctrl+C) : la dernière génération finie est gardée, et la suivante reprend de là.
 *
 *   node scripts/ia/train.mjs [--generations 20] [--parties 120] [--banc 5] [--parties-banc 100] [--sigma 0.3]
 *                             [--fils 7] [--heures 0] [--graine <date>]
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { cpus } from 'node:os';
import { runGames } from './pool.mjs';
import { args, drawMatchup, rngFrom, share, addStats, pct, smooth, HEROES } from './common.mjs';

const o = args({ generations: 20, parties: 120, banc: 5, 'parties-banc': 100, sigma: 0.3, fils: Math.max(1, cpus().length - 1), heures: 0, graine: Date.now() % 1e9 });
const PARAMS_URL = new URL('../../src/ai/params.json', import.meta.url);
const DIR = new URL('../../rapports/ia/', import.meta.url);
mkdirSync(DIR, { recursive: true });
const HIST_URL = new URL('historique.json', DIR);
const history = existsSync(HIST_URL) ? JSON.parse(readFileSync(HIST_URL)) : [];

// Poids réglés par l'entraînement, et leurs bornes.
const KEYS = { wScore: [0, 0.5], wThreat: [0, 3], wOpp: [0, 1.5], wNext: [0, 1], wLead: [0, 2.5], wPlace: [0.2, 3], wPe: [0, 0.08] };
const rng = rngFrom(o.graine);
const gauss = () => { let u = 0, v = 0; while (!u) u = rng(); while (!v) v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

function mutate(w, sigma) {
  const c = { ...w };
  // Deux ou trois poids changent à la fois : assez pour avancer, assez peu pour savoir lequel a compté.
  const keys = Object.keys(KEYS).sort(() => rng() - 0.5).slice(0, 2 + Math.floor(rng() * 2));
  for (const k of keys) {
    const [lo, hi] = KEYS[k];
    const base = c[k] > 0.02 ? c[k] : (hi - lo) * 0.1;
    c[k] = Math.round(Math.min(hi, Math.max(lo, base * Math.exp(sigma * gauss()))) * 1000) / 1000;
  }
  return c;
}

/** Niveau normal : le champion, en un peu moins prudent et moins précis ; facile ne change pas. */
function deriveNormal(champ, prev) {
  return { ...prev, ...Object.fromEntries(Object.keys(KEYS).map((k) => [k, Math.round(champ[k] * (k === 'wPlace' ? 1 : 0.7) * 1000) / 1000])) };
}

const deadline = o.heures > 0 ? Date.now() + o.heures * 3600e3 : Infinity;
let sigma = o.sigma;
for (let g = 0; g < o.generations && Date.now() < deadline; g++) {
  const params = JSON.parse(readFileSync(PARAMS_URL));
  const gen = (params.generation ?? 0) + 1;
  const champ = params.levels.difficile;
  const cand = mutate(champ, sigma);
  const tasks = [];
  for (let i = 0; i < Math.ceil(o.parties / 2); i++) {
    const m = drawMatchup(rng, { drafted: 0.5, stats: params.stats });
    const seed = Math.floor(rng() * 1e9);
    tasks.push({ id: `${gen}-${i}a`, ...m, seed, brainA: { which: 'new', weights: cand, smart: true, role: 'cand' }, brainB: { which: 'new', weights: champ, smart: true, role: 'champ' } });
    tasks.push({ id: `${gen}-${i}b`, ...m, seed, brainA: { which: 'new', weights: champ, smart: true, role: 'champ' }, brainB: { which: 'new', weights: cand, smart: true, role: 'cand' } });
  }
  const t0 = Date.now();
  const res = await runGames(tasks, {
    workers: o.fils,
    onResult: (_, d, n) => { if (d % 10 === 0 || d === n) process.stdout.write(`\rGénération ${gen} : ${d}/${n} parties, ${((Date.now() - t0) / 1000).toFixed(0)} s   `); },
  });
  console.log();
  const sc = share(res, (r, side) => (side === 'A' ? r.brainA.role : r.brainB.role) === 'cand');
  const accepted = sc.rate >= 0.55 && sc.z >= 1.64;
  for (const r of res) addStats(params.stats, r);
  if (accepted) {
    params.levels.difficile = { ...champ, ...cand };
    params.levels.normal = deriveNormal(params.levels.difficile, params.levels.normal);
    sigma = Math.max(0.1, sigma * 0.9);
  } else sigma = Math.min(0.6, sigma * 1.03);

  // Banc d'essai : champion contre l'ancienne IA.
  let bench = null;
  if (o.banc > 0 && (gen % o.banc === 0 || g === o.generations - 1)) {
    const bt = [];
    for (let i = 0; i < Math.ceil(o['parties-banc'] / 2); i++) {
      const m = drawMatchup(rng, { drafted: 0 });
      const seed = Math.floor(rng() * 1e9);
      bt.push({ id: `b${gen}-${i}a`, ...m, seed, brainA: { which: 'new', weights: params.levels.difficile, smart: true }, brainB: { which: 'old' } });
      bt.push({ id: `b${gen}-${i}b`, ...m, seed, brainA: { which: 'old' }, brainB: { which: 'new', weights: params.levels.difficile, smart: true } });
    }
    const t1 = Date.now();
    const br = await runGames(bt, { workers: o.fils, onResult: (_, d, n) => { if (d % 10 === 0 || d === n) process.stdout.write(`\rBanc d'essai : ${d}/${n} parties, ${((Date.now() - t1) / 1000).toFixed(0)} s   `); } });
    console.log();
    bench = share(br, (r, side) => (side === 'A' ? r.brainA.which : r.brainB.which) === 'new');
    bench.errors = br.filter((r) => r.error).length;
  }

  params.generation = gen;
  params.trainedAt = new Date().toISOString();
  writeFileSync(PARAMS_URL, JSON.stringify(params, null, 1) + '\n');

  const errors = res.filter((r) => r.error);
  const ms = res.filter((r) => !r.error).map((r) => r.ms);
  const entry = {
    gen, date: params.trainedAt, parties: sc.n, erreurs: errors.length, candidat: pct(sc.rate), z: Number(sc.z.toFixed(2)), accepte: accepted,
    sigma: Number(sigma.toFixed(3)), champion: params.levels.difficile, banc: bench ? { points: pct(bench.rate), z: Number(bench.z.toFixed(2)), parties: bench.n } : null,
    sParPartie: Number((ms.reduce((a, b) => a + b, 0) / Math.max(1, ms.length) / 1000).toFixed(2)),
  };
  history.push(entry);
  writeFileSync(HIST_URL, JSON.stringify(history, null, 1) + '\n');
  writeReport(params, entry, errors, cand);
  console.log(`Génération ${gen} : candidat ${pct(sc.rate)} (z ${sc.z.toFixed(1)}) → ${accepted ? 'ADOPTÉ' : 'rejeté'}${bench ? ` · contre l'ancienne IA : ${pct(bench.rate)}` : ''}`);
}

function topTable(bag, { min = 8, n = 15, label = (k) => k } = {}) {
  const rows = Object.entries(bag).filter(([, st]) => st.g >= min).map(([k, st]) => [k, st, smooth(st)]).sort((a, b) => b[2] - a[2]).slice(0, n);
  return rows.map(([k, st, v], i) => `| ${i + 1} | ${label(k)} | ${st.g} | ${pct(st.w / st.g)} | ${pct(v)} |`);
}

function writeReport(params, e, errors, cand) {
  const st = params.stats;
  const fac = (n) => HEROES.find((h) => h.nom === n)?.faction ?? '?';
  const totalGames = Object.values(st.matchups).reduce((n, x) => n + x.g, 0) / 2;
  const L = [
    `# Entraînement de l'IA — génération ${e.gen}`, '',
    `${e.date.slice(0, 16).replace('T', ' ')} · ${e.parties} parties (${e.erreurs} en erreur) · ${e.sParPartie.toString().replace('.', ',')} s par partie`, '',
    '## Réglage du jeu (niveau difficile)', '',
    `Candidat contre champion : **${e.candidat}** des points (z = ${e.z}). ${e.accepte ? '**Adopté** : il devient le champion.' : 'Rejeté : le champion reste.'}`, '',
    '| Poids | Champion | Candidat |', '|---|---|---|',
    ...Object.keys(KEYS).map((k) => `| ${k} | ${params.levels.difficile[k]} | ${cand[k]} |`), '',
  ];
  if (e.banc) L.push('## Progrès contre l\'ancienne IA', '', `Le champion marque **${e.banc.points}** des points contre l'IA d'avant l'entraînement, sur ${e.banc.parties} parties (z = ${e.banc.z}).`, '');
  L.push('## Évolution', '', '| Génération | Candidat | Adopté | Contre l\'ancienne IA |', '|---|---|---|---|',
    ...history.slice(-15).map((h) => `| ${h.gen} | ${h.candidat} | ${h.accepte ? 'oui' : 'non'} | ${h.banc ? h.banc.points : '—'} |`), '');
  L.push(`## Sélection : ce que mesurent les ${Math.round(totalGames)} parties cumulées`, '',
    'Taux lissé : victoires ramenées vers 50 % tant qu\'il y a peu de parties. C\'est lui que la sélection utilise.', '',
    '### Meilleurs héros', '', '| # | Héros | Parties | Victoires | Taux lissé |', '|---|---|---|---|---|',
    ...topTable(st.heroes, { min: 10, n: 20, label: (k) => `${k} (${fac(k)})` }), '',
    '### Meilleurs trios', '', '| # | Trio | Parties | Victoires | Taux lissé |', '|---|---|---|---|---|',
    ...topTable(st.trios, { min: 4, n: 15, label: (k) => `${k.replaceAll('|', ', ')} (${fac(k.split('|')[0])})` }), '',
    '### Factions', '', '| Faction | Parties | Victoires |', '|---|---|---|');
  const facs = {};
  for (const [k, s2] of Object.entries(st.matchups)) { const f = k.split('>')[0]; const x = (facs[f] ??= { g: 0, w: 0 }); x.g += s2.g; x.w += s2.w; }
  L.push(...Object.entries(facs).sort((a, b) => b[1].w / b[1].g - a[1].w / a[1].g).map(([f, x]) => `| ${f} | ${x.g} | ${pct(x.w / x.g)} |`), '');
  if (errors.length) L.push('## Erreurs', '', ...errors.slice(0, 5).map((x) => `- ${x.error.split('\n')[0]}`), '');
  const name = `generation-${String(e.gen).padStart(3, '0')}.md`;
  writeFileSync(new URL(name, DIR), L.join('\n'));
  writeFileSync(new URL('DERNIER.md', DIR), L.join('\n'));
}
