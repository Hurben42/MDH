import test from 'node:test';
import assert from 'node:assert/strict';
import { ARENAS, DEFAULT_MAP, DEPLOYMENTS, arenaById, pickArena } from './maps.js';

const key = (c) => `${c.x},${c.y}`;

test('il y a une arène par faction, chacune avec son nom', () => {
  assert.equal(ARENAS.length, 9);
  assert.equal(new Set(ARENAS.map((a) => a.id)).size, 9);
  assert.equal(new Set(ARENAS.map((a) => a.faction)).size, 9);
  assert.equal(DEFAULT_MAP, arenaById('drakko'));
});

test('le tirage au sort couvre toutes les arènes', () => {
  assert.equal(pickArena(() => 0), ARENAS[0]);
  assert.equal(pickArena(() => 0.999999), ARENAS.at(-1));
  assert.equal(pickArena(() => 1), ARENAS.at(-1));
  assert.ok(ARENAS.includes(pickArena()));
});

test('chaque disposition de déploiement sert à deux ou trois arènes, et le joueur 2 a le reflet de la zone du joueur 1', () => {
  for (const d of Object.keys(DEPLOYMENTS)) assert.ok([2, 3].includes(ARENAS.filter((a) => a.deploy === d).length), d);
  for (const { A, B } of Object.values(DEPLOYMENTS)) {
    assert.ok(A.length >= 3);
    assert.deepEqual(B.map(key).sort(), A.map((c) => `${11 - c.x},${11 - c.y}`).sort());
    assert.equal(new Set(A.map(key)).size, A.length, 'case de départ en double');
  }
  // Postes : trois postes de 2 × 2, un héros par poste.
  const postes = DEPLOYMENTS.postes.A;
  assert.deepEqual([0, 1, 2].map((z) => postes.filter((c) => c.zone === z).length), [4, 4, 4]);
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

test('plateaux peints : animations sur le plateau et hors décors ; cases du gabarit hors zones de départ et symétriques', async () => {
  const { default: PLATEAUX } = await import('../data/plateaux.json', { with: { type: 'json' } });
  for (const [id, plan] of Object.entries(PLATEAUX)) {
    const m = arenaById(id);
    const k = (x, y) => `${x},${y}`;
    const decor = new Set(m.obstacles.map((c) => k(c.x, c.y)));
    const zones = new Set([...m.startZones.A, ...m.startZones.B].map((c) => k(c.x, c.y)));
    // Positions entières : celles du gabarit, choisies symétriques. Positions fractionnaires : mesurées sur l'image
    // peinte, là où le générateur a mis le motif (pas forcément symétrique).
    const cells = Object.values(plan.anims).flat();
    const exact = cells.every(([x, y]) => Number.isInteger(x) && Number.isInteger(y));
    const set = new Set(cells.map(([x, y]) => k(x, y)));
    assert.equal(set.size, cells.length, `${id} : case animée en double`);
    for (const [x, y] of cells) {
      assert.ok(x > -0.5 && y > -0.5 && x < m.width - 0.5 && y < m.height - 0.5, `${id} : (${x},${y}) hors du plateau`);
      assert.ok(!decor.has(k(Math.round(x), Math.round(y))), `${id} : (${x},${y}) sur un décor`);
      if (!exact) continue;
      assert.ok(!zones.has(k(x, y)), `${id} : (${x},${y}) dans une zone de départ`);
      assert.ok(set.has(k(m.width - 1 - x, m.height - 1 - y)), `${id} : (${x},${y}) sans case miroir`);
    }
  }
});
