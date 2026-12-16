import test from 'node:test';
import assert from 'node:assert/strict';
import { ARENAS, DRAFT_ARENAS, ARENA_SIZES, DEFAULT_MAP, DEPLOYMENTS, arenaById, pickArena, bisonBand, AUGURE_TRACK } from './maps.js';

const key = (c) => `${c.x},${c.y}`;

test('il y a une arène par faction, chacune avec son nom', () => {
  assert.equal(ARENAS.length, 10);
  assert.equal(new Set(ARENAS.map((a) => a.id)).size, 10);
  assert.equal(new Set(ARENAS.map((a) => a.faction)).size, 10);
  assert.equal(DEFAULT_MAP, arenaById('drakko'));
});

test('arènes agrandies : 15 × 15 ou 18 × 18 (le sanctuaire des augures fait 17 × 17), camps et obstacles symétriques', () => {
  for (const a of ARENAS) {
    const n = ARENA_SIZES[a.id] ?? (a.id === 'scribs' ? 17 : 16);
    assert.equal(a.width, n, a.id);
    assert.equal(a.height, n, a.id);
    // En face : reflet par le centre, ou haut-bas à l'écran pour l'Ossuaire (crâne symétrique gauche-droite).
    const face = (c) => (a.mirror === 'lr' ? `${n - 1 - c.y},${n - 1 - c.x}` : `${n - 1 - c.x},${n - 1 - c.y}`);
    assert.deepEqual(a.startZones.B.map(key).sort(), a.startZones.A.map(face).sort(), `${a.id} : camps pas en face`);
  }
  // Les agrandissements gardent la symétrie des décors (sauf les Terres de lave, dont le L central ne l'est pas, et
  // les grands décors 2 × 2 du centre d'un plateau impair).
  for (const id of ['kawap', 'elfe', 'hangar', 'devian', 'nalga']) {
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
  // Le bord et les coins ne sont plus utilisés (Terres de lave et Clairière ont leur camp dessiné), mais restent
  // disponibles pour l'éditeur.
  const solo = new Set(['ruche', 'mines', 'postes']);
  for (const d of Object.keys(DEPLOYMENTS)) {
    const n = ARENAS.filter((a) => a.deploy === d).length;
    assert.ok((['bord', 'coins', 'postes'].includes(d) ? [0] : solo.has(d) ? [1] : [2, 3]).includes(n), d);
  }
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
  // Sanctuaire des augures : un triangle de 15 cases dans le coin ; le joueur 2 a son reflet sur le plateau 17 × 17.
  const aire = arenaById('scribs');
  assert.equal(aire.startZones.A.length, 15);
  assert.deepEqual(aire.startZones.B.map(key).sort(), aire.startZones.A.map((c) => `${16 - c.x},${16 - c.y}`).sort());
});

for (const a of ARENAS) {
  test(`${a.nom} : obstacles valides, zones de départ libres, plateau d'un seul tenant`, () => {
    const blocked = new Set(a.obstacles.map(key));
    assert.equal(blocked.size, a.obstacles.length, 'deux obstacles sur la même case');
    for (const o of a.obstacles) assert.ok(o.x >= 0 && o.y >= 0 && o.x < a.width && o.y < a.height, `hors plateau : ${key(o)}`);
    for (const c of [...a.startZones.A, ...a.startZones.B]) assert.ok(!blocked.has(key(c)), `zone de départ bouchée : ${key(c)}`);
    // Les grands décors occupent bien toutes leurs cases.
    // (Un décor en L, Marécage : 3 des 4 cases de son carré.)
    for (const p of a.props) {
      const w = p.w ?? p.size, h = p.h ?? p.size;
      let n = 0;
      for (let dx = 0; dx < w; dx++) for (let dy = 0; dy < h; dy++) n += blocked.has(`${p.x + dx},${p.y + dy}`) ? 1 : 0;
      assert.equal(n, p.shape === 'L' ? 3 : w * h, `${a.id} : ${p.kind} en ${key(p)} incomplet`);
    }
    // Toutes les cases libres se rejoignent : à pied, centre ouvert (Terres de lave), et par les portails (on les
    // prend depuis une case voisine, on ressort à côté de leur jumeau).
    const open = a.gate ? new Set(a.obstacles.filter((o) => !o.gate).map(key)) : blocked;
    const walk = (c) => !(c.x < 0 || c.y < 0 || c.x >= a.width || c.y >= a.height || open.has(key(c)));
    const start = a.startZones.A[0];
    const seen = new Set([key(start)]);
    const todo = [start];
    while (todo.length) {
      const c = todo.pop();
      const next = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy }));
      for (const p of a.portals ?? []) {
        if (Math.max(Math.abs(p.x - c.x), Math.abs(p.y - c.y)) !== 1) continue;
        const twin = a.portals.find((q) => q.id === p.to);
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) next.push({ x: twin.x + dx, y: twin.y + dy });
      }
      for (const n of next) {
        if (!walk(n) || seen.has(key(n))) continue;
        seen.add(key(n)); todo.push(n);
      }
    }
    assert.equal(seen.size, a.width * a.height - open.size);
  });
}

test('plateaux peints : animations sur le plateau et hors décors ; cases du gabarit symétriques', async () => {
  const { default: PLATEAUX } = await import('../data/plateaux.json', { with: { type: 'json' } });
  for (const [id, plan] of Object.entries(PLATEAUX)) {
    // L'ancien Atelier (gnome) est sorti du tirage : sa carte est dans DRAFT_ARENAS.
    const m = arenaById(id) ?? DRAFT_ARENAS[id];
    const k = (x, y) => `${x},${y}`;
    // Un trou de lave dans le sol (case `void` d'une plateforme, Terres de lave) peut porter une animation.
    const decor = new Set(m.obstacles.filter((c) => !c.void).map((c) => k(c.x, c.y)));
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
    // Les Terres de lave n'ont qu'une case à orbes, au centre, derrière les pics (plan du 9 décembre).
    // Le Sanctuaire des augures n'en a aucune : son enjeu, c'est l'augure.
    if (a.id !== 'drakko' && a.id !== 'scribs') assert.ok(a.orbCells.length >= 2, `${a.id} : pas assez de cases à orbes`);
    assert.equal(new Set(a.orbCells.map(key)).size, a.orbCells.length, a.id);
    // Atelier : les paliers absents à l'étage 0 (`lift`) reviennent en montant, leurs cases à orbes avec eux.
    const blocked = new Set(a.obstacles.filter((o) => !o.lift).map(key));
    const free = (c) => c.x >= 0 && c.y >= 0 && c.x < a.width && c.y < a.height && !blocked.has(key(c));
    for (const c of a.orbCells) assert.ok(free(c), `${a.id} : case à orbes bouchée ${key(c)}`);
    // Portails : par paires, chacun en face de l'autre (reflet par le centre), sur des cases libres. Portes à sens
    // unique (Terres de lave) : un anneau, chacune menant à la suivante, et la porte d'en face menant à celle d'en face.
    if (a.portalsOneWay) {
      const byId = Object.fromEntries(a.portals.map((p) => [p.id, p]));
      let p = a.portals[0];
      for (let i = 0; i < a.portals.length; i++) p = byId[p.to];
      assert.equal(p, a.portals[0], `${a.id} : les portes ne forment pas un anneau`);
      for (const q of a.portals) {
        const face = a.portals.find((r) => r.x === a.width - 1 - q.x && r.y === a.height - 1 - q.y);
        assert.ok(face && free(q), `${a.id} : porte ${q.id} sans reflet`);
        const next = byId[q.to];
        assert.deepEqual([byId[face.to].x, byId[face.to].y], [a.width - 1 - next.x, a.height - 1 - next.y], `${a.id} : anneau pas symétrique`);
      }
    }
    // Paires qui ne se font pas face (Terres de lave) : le reflet d'une paire est une autre paire.
    const mirror = (c) => [a.width - 1 - c.x, a.height - 1 - c.y];
    for (const p of a.portalsOneWay ? [] : a.portals ?? []) {
      const twin = a.portals.find((q) => q.id === p.to);
      assert.ok(twin && twin.to === p.id, `${a.id} : portail ${p.id} sans jumeau`);
      const face = a.portals.find((q) => q.x === mirror(p)[0] && q.y === mirror(p)[1]);
      const faceTwin = face && a.portals.find((q) => q.id === face.to);
      assert.ok(face === twin || (faceTwin && faceTwin.x === mirror(twin)[0] && faceTwin.y === mirror(twin)[1]), `${a.id} : portails ${p.id} et ${p.to} pas symétriques`);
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
  // Les Mines et la Clairière (une paire) et les Terres de lave (portes par paires) ont des portails (la Ruche d'ambre
  // n'en a pas) ; Mines, Clairière et Ruche ont des bases (ni l'Arène du bison, ni la Nécropole, ni le Sanctuaire des
  // augures).
  assert.deepEqual(ARENAS.filter((a) => a.portals?.length).map((a) => a.id), ['nain', 'drakko']);
  assert.deepEqual(ARENAS.filter((a) => a.bases?.length).map((a) => a.id), ['nain', 'elfe', 'hangar', 'hexapoda']);
});

test('arène du bison : 18 × 18, sans bannière, totems et barrières basses symétriques, bandes de charge par le centre', () => {
  const a = arenaById('kawap');
  assert.deepEqual([a.width, a.height], [18, 18]);
  assert.ok(a.bison && !a.bases);
  assert.equal(a.obstacles.filter((o) => o.kind === 'totem').length, 4);
  const barrieres = a.obstacles.filter((o) => o.kind === 'barriere');
  assert.deepEqual(barrieres.map(key).sort(), ['8,15', '8,2', '9,15', '9,2']);
  assert.ok(barrieres.every((o) => o.low), 'on voit et on tire par-dessus');
  // Une barrière = un seul décor de 2 × 1 cases.
  assert.deepEqual(a.props.map((p) => [p.kind, p.x, p.y, p.w, p.h]), [['barriere', 8, 2, 2, 1], ['barriere', 8, 15, 2, 1]]);
  assert.equal(a.startZones.A.length, 18);
  // Bande nord-sud : les colonnes 8 et 9 sur toute la hauteur ; est-ouest : les rangées 8 et 9.
  const ns = bisonBand(a, 'N'), we = bisonBand(a, 'W');
  assert.equal(ns.length, 36);
  assert.ok(ns.every((c) => c.x === 8 || c.x === 9));
  assert.ok(we.every((c) => c.y === 8 || c.y === 9));
});

test('nécropole : 18 × 18, sans bannière, en reflet face à face, quatre zones des mains de 3 × 3', () => {
  const a = arenaById('necro');
  assert.deepEqual([a.width, a.height], [18, 18]);
  assert.ok(!a.bases && a.hands);
  const k = (o) => `${o.kind}@${o.x},${o.y}`;
  const face = (c) => ({ ...c, x: 17 - c.y, y: 17 - c.x });
  assert.deepEqual(a.obstacles.map(k).sort(), a.obstacles.map((o) => k(face(o))).sort(), 'décors en reflet face à face');
  assert.deepEqual(a.startZones.B.map(key).sort(), a.startZones.A.map((c) => key(face(c))).sort(), 'camps en face');
  assert.equal(a.props.filter((p) => p.kind === 'mausolee').length, 1);
  // Zones : 9 cases chacune, libres de décor bloquant et des camps ; A et B d'un côté de la diagonale, C et D de l'autre.
  const blocked = new Set(a.obstacles.map(key)), camps = new Set([...a.startZones.A, ...a.startZones.B].map(key));
  for (const [z, cells] of Object.entries(a.hands)) {
    assert.equal(cells.length, 9, z);
    assert.ok(cells.every((c) => !blocked.has(key(c)) && !camps.has(key(c))), `zone ${z} encombrée`);
    const side = cells.every((c) => c.x + c.y < 17) ? 1 : cells.every((c) => c.x + c.y > 17) ? 2 : 0;
    assert.equal(side, z === 'A' || z === 'B' ? 1 : 2, `zone ${z} du mauvais côté`);
  }
  assert.deepEqual(a.hands.D.map(key).sort(), a.hands.A.map((c) => key(face(c))).sort(), 'D en face de A');
});

test('sanctuaire des augures : 17 × 17 en miroir, neuf pylônes (pierres, mâts à l\'aigle, œuf), la voie de l\'augure d\'un camp à l\'autre', () => {
  const a = arenaById('scribs');
  assert.deepEqual([a.width, a.height], [17, 17]);
  const k = (o) => `${o.kind}@${o.x},${o.y}`;
  const flip = (c) => ({ ...c, x: 16 - c.x, y: 16 - c.y });
  assert.deepEqual(a.obstacles.map(k).sort(), a.obstacles.map((o) => k(flip(o))).sort());
  assert.ok(!a.obstacles.some((o) => o.void), 'd\'un seul tenant');
  assert.deepEqual([a.orbCells.length, a.portals?.length ?? 0, a.bases?.length ?? 0], [0, 0, 0]);
  // Ce qu'on active : l'œuf du Grand nid au centre et les quatre pierres levées autour (une près de chaque camp, une en
  // haut, une en bas).
  assert.deepEqual(a.augure.pylons.map(key).sort(), ['12,12', '12,4', '12,8', '4,12', '4,4', '4,8', '8,12', '8,4', '8,8']);
  assert.ok(a.augure.pylons.every((p) => a.obstacles.some((o) => o.x === p.x && o.y === p.y)), 'pylônes bloquants');
  // La voie : 7 positions de -3 à +3 sur la diagonale d'un camp à l'autre, libres, le centre au Grand nid.
  assert.deepEqual(AUGURE_TRACK.map((c) => c.pos), [-3, -2, -1, 0, 1, 2, 3]);
  assert.deepEqual(AUGURE_TRACK.find((c) => c.pos === 0), { pos: 0, x: 8, y: 8 });
  const blocked = new Set(a.obstacles.map(key));
  assert.ok(AUGURE_TRACK.filter((c) => c.pos).every((c) => !blocked.has(key(c))));
  // Les pylônes de chaque camp sont aussi proches de lui que ceux de l'autre camp le sont de l'autre.
  const dist = (p, c) => Math.abs(p.x - c.x) + Math.abs(p.y - c.y);
  const near = (team) => a.augure.pylons.map((p) => Math.min(...a.startZones[team].map((c) => dist(p, c)))).sort();
  assert.deepEqual(near('A'), near('B'));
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
