import test from 'node:test';
import assert from 'node:assert/strict';
import { ARENAS, ARENA_SIZES, DEFAULT_MAP, DEPLOYMENTS, arenaById, pickArena } from './maps.js';

const key = (c) => `${c.x},${c.y}`;

test('il y a une arène par faction, chacune avec son nom', () => {
  assert.equal(ARENAS.length, 10);
  assert.equal(new Set(ARENAS.map((a) => a.id)).size, 10);
  assert.equal(new Set(ARENAS.map((a) => a.faction)).size, 10);
  assert.equal(DEFAULT_MAP, arenaById('drakko'));
});

test('arènes agrandies : 15 × 15 ou 18 × 18 (l\'aire des augures garde ses 16 × 16), camps et obstacles symétriques', () => {
  for (const a of ARENAS) {
    const n = ARENA_SIZES[a.id] ?? 16;
    assert.equal(a.width, n, a.id);
    assert.equal(a.height, n, a.id);
    // En face : reflet par le centre, ou haut-bas à l'écran pour l'Ossuaire (crâne symétrique gauche-droite).
    const face = (c) => (a.mirror === 'lr' ? `${n - 1 - c.y},${n - 1 - c.x}` : `${n - 1 - c.x},${n - 1 - c.y}`);
    assert.deepEqual(a.startZones.B.map(key).sort(), a.startZones.A.map(face).sort(), `${a.id} : camps pas en face`);
  }
  // Les agrandissements gardent la symétrie des décors (sauf les Terres de lave, dont le L central ne l'est pas, et
  // les grands décors 2 × 2 du centre d'un plateau impair).
  for (const id of ['kawap', 'elfe', 'gnome', 'devian', 'nalga']) {
    const a = arenaById(id), n = a.width;
    const cells = new Set(a.obstacles.map(key));
    for (const o of a.obstacles) assert.ok(cells.has(`${n - 1 - o.x},${n - 1 - o.y}`), `${id} : ${key(o)} sans reflet`);
  }
});

test('le tirage au sort couvre toutes les arènes', () => {
  assert.equal(pickArena(() => 0), ARENAS[0]);
  assert.equal(pickArena(() => 0.999999), ARENAS.at(-1));
  assert.equal(pickArena(() => 1), ARENAS.at(-1));
  assert.ok(ARENAS.includes(pickArena()));
});

test('chaque disposition de déploiement sert à deux ou trois arènes, et le joueur 2 a le reflet de la zone du joueur 1', () => {
  // Les dispositions « ruche » et « mines » sont propres à leur arène (camp dessiné à la main) ; l'aire des augures
  // (16 × 16) a la sienne hors de DEPLOYMENTS.
  const solo = new Set(['ruche', 'mines', 'postes', 'coins', 'bord']);
  for (const d of Object.keys(DEPLOYMENTS)) assert.ok((solo.has(d) ? [1] : [2, 3]).includes(ARENAS.filter((a) => a.deploy === d).length), d);
  for (const { A, B } of Object.values(DEPLOYMENTS)) {
    assert.ok(A.length >= 3);
    assert.deepEqual(B.map(key).sort(), A.map((c) => `${11 - c.x},${11 - c.y}`).sort());
    assert.equal(new Set(A.map(key)).size, A.length, 'case de départ en double');
  }
  // Postes : un poste par coin (10 cases) et un au milieu (6 cases), un héros par poste.
  const postes = DEPLOYMENTS.postes.A;
  const poste = (z) => postes.filter((c) => c.zone === z).map(key).sort();
  const cells = (...rows) => rows.flatMap(([y, ...xs]) => xs.map((x) => `${x},${y}`)).sort();
  assert.deepEqual(poste(0), cells([0, 0, 1, 2], [1, 0, 1, 2], [2, 0, 1], [3, 0, 1]));
  assert.deepEqual(poste(1), cells([5, 1, 2], [6, 0, 1, 2, 3]));
  assert.deepEqual(poste(2), cells([8, 1, 2], [9, 1, 2], [10, 0, 1, 2], [11, 0, 1, 2]));
  assert.equal(postes.length, 26);
  // Les autres dispositions sont des zones libres (aucun poste), dessinées case par case.
  for (const [d, n] of [['bord', 20], ['coins', 27], ['ruche', 19]]) {
    assert.equal(DEPLOYMENTS[d].A.length, n, d);
    assert.ok(DEPLOYMENTS[d].A.every((c) => c.zone == null), d);
  }
  // Aire des augures : tout son camp (26 cases) ; le joueur 2 a son reflet sur le plateau 16 × 16.
  const aire = arenaById('scribs');
  assert.equal(aire.startZones.A.length, 26);
  assert.deepEqual(aire.startZones.B.map(key).sort(), aire.startZones.A.map((c) => `${15 - c.x},${15 - c.y}`).sort());
});

for (const a of ARENAS) {
  test(`${a.nom} : obstacles valides, zones de départ libres, plateau d'un seul tenant`, () => {
    const blocked = new Set(a.obstacles.map(key));
    assert.equal(blocked.size, a.obstacles.length, 'deux obstacles sur la même case');
    for (const o of a.obstacles) assert.ok(o.x >= 0 && o.y >= 0 && o.x < a.width && o.y < a.height, `hors plateau : ${key(o)}`);
    for (const c of [...a.startZones.A, ...a.startZones.B]) assert.ok(!blocked.has(key(c)), `zone de départ bouchée : ${key(c)}`);
    // Les grands décors occupent bien toutes leurs cases.
    for (const p of a.props) {
      for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) assert.ok(blocked.has(`${p.x + dx},${p.y + dy}`));
    }
    // Toutes les cases libres se rejoignent.
    const start = a.startZones.A[0];
    const seen = new Set([key(start)]);
    const todo = [start];
    while (todo.length) {
      const c = todo.pop();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = { x: c.x + dx, y: c.y + dy };
        if (n.x < 0 || n.y < 0 || n.x >= a.width || n.y >= a.height || blocked.has(key(n)) || seen.has(key(n))) continue;
        seen.add(key(n)); todo.push(n);
      }
    }
    assert.equal(seen.size, a.width * a.height - blocked.size);
  });
}

test('plateaux peints : animations sur le plateau et hors décors ; cases du gabarit symétriques', async () => {
  const { default: PLATEAUX } = await import('../data/plateaux.json', { with: { type: 'json' } });
  for (const [id, plan] of Object.entries(PLATEAUX)) {
    const m = arenaById(id);
    const k = (x, y) => `${x},${y}`;
    const decor = new Set(m.obstacles.map((c) => k(c.x, c.y)));
    // Positions entières : celles du gabarit, choisies symétriques. Positions fractionnaires : mesurées sur l'image
    // peinte, là où le générateur a mis le motif (pas forcément symétrique). Une animation peut tomber dans une zone
    // de départ (les zones ont été redessinées après la peinture des plateaux) : elle ne gêne pas le placement.
    const cells = Object.values(plan.anims).flat();
    const exact = cells.every(([x, y]) => Number.isInteger(x) && Number.isInteger(y));
    const set = new Set(cells.map(([x, y]) => k(x, y)));
    assert.equal(set.size, cells.length, `${id} : case animée en double`);
    for (const [x, y] of cells) {
      assert.ok(x > -0.5 && y > -0.5 && x < m.width - 0.5 && y < m.height - 0.5, `${id} : (${x},${y}) hors du plateau`);
      assert.ok(!decor.has(k(Math.round(x), Math.round(y))), `${id} : (${x},${y}) sur un décor`);
      if (!exact) continue;
      // L'Ossuaire (le crâne) est symétrique gauche-droite à l'écran : (x, y) → (y, x).
      const [mx, my] = m.mirror === 'lr' ? [y, x] : [m.width - 1 - x, m.height - 1 - y];
      assert.ok(set.has(k(mx, my)), `${id} : (${x},${y}) sans case miroir`);
    }
  }
});

test('orbes sur toutes les arènes ; portails et bases de bannière seulement là où la carte les prévoit', () => {
  for (const a of ARENAS) {
    // Des cases à orbes partout, libres, et jamais deux fois la même.
    assert.ok(a.orbCells.length >= 2, `${a.id} : pas assez de cases à orbes`);
    assert.equal(new Set(a.orbCells.map(key)).size, a.orbCells.length, a.id);
    const blocked = new Set(a.obstacles.map(key));
    const free = (c) => c.x >= 0 && c.y >= 0 && c.x < a.width && c.y < a.height && !blocked.has(key(c));
    for (const c of a.orbCells) assert.ok(free(c), `${a.id} : case à orbes bouchée ${key(c)}`);
    // Portails : par paires, chacun en face de l'autre (reflet par le centre), sur des cases libres.
    for (const p of a.portals ?? []) {
      const twin = a.portals.find((q) => q.id === p.to);
      assert.ok(twin && twin.to === p.id, `${a.id} : portail ${p.id} sans jumeau`);
      assert.deepEqual([twin.x, twin.y], [a.width - 1 - p.x, a.height - 1 - p.y], `${a.id} : portails ${p.id} et ${p.to} pas en face`);
      assert.ok(free(p), `${a.id} : portail ${p.id} sur un décor`);
    }
    // Bases : une par équipe, en face l'une de l'autre, sur des cases libres hors des zones de départ.
    if (a.bases) {
      assert.deepEqual(a.bases.map((b) => b.team).sort(), ['A', 'B'], a.id);
      const [b1, b2] = a.bases;
      assert.deepEqual([b2.x, b2.y], [a.width - 1 - b1.x, a.height - 1 - b1.y], `${a.id} : bases pas en face`);
      const zones = new Set([...a.startZones.A, ...a.startZones.B].map(key));
      for (const b of a.bases) assert.ok(free(b) && !zones.has(key(b)), `${a.id} : base mal placée ${key(b)}`);
    }
  }
  // Aujourd'hui seules les Mines ont un portail (la Ruche d'ambre n'en a pas) ; Mines, Aire des augures et Ruche ont des bases.
  assert.deepEqual(ARENAS.filter((a) => a.portals?.length).map((a) => a.id), ['nain']);
  assert.deepEqual(ARENAS.filter((a) => a.bases?.length).map((a) => a.id), ['nain', 'kawap', 'scribs', 'necro', 'hexapoda']);
});

test('désert aride : croix de 25 × 25 (carré de 15 et quatre bras de 5), trou de 5 × 5 au centre', () => {
  const a = arenaById('kawap');
  assert.deepEqual([a.width, a.height], [25, 25]);
  const voids = new Set(a.obstacles.filter((o) => o.void).map(key));
  // 4 angles de 10 × 10 moins les bras (4 × 75) et le trou (25) : 300 cases jouables.
  assert.equal(25 * 25 - voids.size, 300);
  for (let x = 10; x <= 14; x++) for (let y = 10; y <= 14; y++) assert.ok(voids.has(`${x},${y}`), 'trou');
  assert.ok(!voids.has('12,0') && !voids.has('0,12') && voids.has('0,0') && voids.has('9,4'));
  // Le trou ne coupe pas la vue ; le squelette de bison (2 × 2) non plus.
  assert.ok(a.obstacles.filter((o) => o.void || o.kind === 'bison').every((o) => o.low));
  assert.equal(a.props.filter((p) => p.kind === 'bison').length, 2);
  assert.equal(a.startZones.A.length, 14);
});

test('ossuaire des âmes : 18 × 18, décors symétriques gauche-droite, camps en face', () => {
  const a = arenaById('necro');
  assert.deepEqual([a.width, a.height], [18, 18]);
  const k = (o) => `${o.kind}@${o.x},${o.y}`;
  const lr = (c) => ({ ...c, x: c.y, y: c.x });
  assert.deepEqual(a.obstacles.map(k).sort(), a.obstacles.map((o) => k(lr(o))).sort(), 'décors en miroir gauche-droite');
  assert.equal(a.startZones.A.length, 35);
  assert.deepEqual(a.bases.map((b) => `${b.team}@${key(b)}`).sort(), ['A@0,0', 'B@17,17']);
  assert.deepEqual(a.orbCells.map(key).sort(), ['0,17', '17,0']);
  assert.equal(a.obstacles.filter((o) => o.kind === 'orbite').length, 4);
  // Seul le mausolée coupe la vue : chaînes, tas d'os et yeux sont bas.
  assert.ok(a.obstacles.filter((o) => o.kind !== 'mausolee').every((o) => o.low));
});

test('aire des augures : 16 × 16, cinq pitons, passerelles extérieures de 3 cases, tout en miroir', () => {
  const a = arenaById('scribs');
  assert.deepEqual([a.width, a.height], [16, 16]);
  const voids = a.obstacles.filter((o) => o.void);
  assert.ok(voids.every((o) => o.low && o.kind === 'vide'));
  assert.equal(a.width * a.height - voids.length, 204);
  const count = (kind) => a.obstacles.filter((o) => o.kind === kind).length;
  assert.deepEqual([count('nid'), count('menhir'), count('perchoir'), count('ossements')], [4, 2, 0, 2]);
  assert.ok(a.obstacles.filter((o) => o.kind === 'ossements').every((o) => o.low));
  assert.equal(a.bridges.length, 94);
  const k = (o) => `${o.kind}@${o.x},${o.y}`;
  const flip = (c) => ({ ...c, x: 15 - c.x, y: 15 - c.y });
  assert.deepEqual(a.obstacles.map(k).sort(), a.obstacles.map((o) => k(flip(o))).sort());
  assert.deepEqual(a.bridges.map(key).sort(), a.bridges.map((c) => key(flip(c))).sort());
  assert.deepEqual(a.orbCells.map(key).sort(), ['1,1', '14,14']);
  assert.deepEqual(a.bases.map((b) => `${b.team}@${key(b)}`).sort(), ['A@0,15', 'B@15,0']);
  // Les ponts et les orbes sont sur des cases libres.
  const blocked = new Set(a.obstacles.map(key));
  assert.ok([...a.bridges, ...a.orbCells].every((c) => !blocked.has(key(c))));
});

test('lac givré : 18 × 18, le plan de l\'éditeur, symétrique par le centre', () => {
  const a = arenaById('devian');
  assert.deepEqual([a.width, a.height], [18, 18]);
  const k = (o) => `${o.kind}@${o.x},${o.y}`;
  const flip = (c) => ({ ...c, x: 17 - c.x, y: 17 - c.y });
  assert.deepEqual(a.obstacles.map(k).sort(), a.obstacles.map((o) => k(flip(o))).sort());
  const count = (kind) => a.obstacles.filter((o) => o.kind === kind).length;
  assert.deepEqual([count('rune'), count('glace'), count('monticule'), count('epave')], [4, 2, 4, 4]);
  assert.deepEqual(a.props, [{ x: 8, y: 8, kind: 'epave', size: 2 }]);
  assert.deepEqual(a.orbCells.map(key).sort(), ['10,2', '15,9', '2,8', '7,15']);
  assert.equal(a.startZones.A.length, a.startZones.B.length);
  assert.equal(a.decor.length, 6);
});
