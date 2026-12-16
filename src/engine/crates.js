/**
 * Hangar à vapeur (Gnomes) : la chaîne de montage. Aux tours CRATE_TDJS, trois caisses de matériel tombent, une par
 * point de chute (map.dropZones : près du joueur 1, au centre, près du joueur 2), chacune sur une de ses trappes tirée
 * au hasard. Les trappes visées sont annoncées un tour à l'avance (s.crateTargets, voyants qui clignotent). Une caisse
 * est un obstacle (kind 'materiel') ; la livraison suivante remplace celles qui restent au sol.
 *
 * Ouvrir une caisse : un héros au contact (diagonales comprises), 1 PE, une fois par tour de jeu, s'il ne porte pas
 * déjà un objet. Il en tire un objet au hasard (ITEMS) : un bonus, une arme ou une zone, à usage unique. L'objet
 * porté est une compétence de plus du héros (h.competences, `objet: true`, jouée avec la définition 'Objet|<nom>'
 * de SKILL_DEFS), gratuite, qui disparaît une fois jouée (useItem dans game.js). Un héros KO perd son objet.
 */
import { diagDistance } from './grid.js';
import { log, emit } from './core.js';

export const CRATE_TDJS = [2, 5, 8, 11];
export const CRATE_NAME = 'Chaîne de montage';
export const CRATE_OPEN_COST = 1;
export const CRATE_HIT = 1;
export const CRATE_KIND = 'materiel';
export const ITEM_OWNER = 'Objet';

/** Les douze objets : id (icône icons/hangar/<id>), nom (clé 'Objet|<nom>' des définitions), famille, effet. */
export const ITEMS = [
  { id: 'burette', nom: 'Burette d\'huile', famille: 'bonus', effet: '+2 MOUV jusqu\'à la fin du tour, et il quitte le corps à corps.' },
  { id: 'blindage', nom: 'Plaque de blindage', famille: 'bonus', effet: '+2 d\'armure jusqu\'à la fin du tour.' },
  { id: 'thermos', nom: 'Thermos de chauffe', famille: 'bonus', effet: '+2 PV, et il perd un état.' },
  { id: 'ressort', nom: 'Ressort tendu', famille: 'bonus', effet: '+2 dés à sa prochaine attaque.' },
  { id: 'cle', nom: 'Clé à molette', famille: 'arme', effet: 'Une attaque au contact à 4 dés, critique sur 5+, en plus de son attaque de base.' },
  { id: 'rivets', nom: 'Pistolet à rivets', famille: 'arme', effet: 'Un tir à 3 dés, portée 5, qui ignore l\'armure.' },
  { id: 'grappin', nom: 'Lance-grappin', famille: 'arme', effet: 'Portée 4 : il tire un ennemi de 3 cases vers lui.' },
  { id: 'marteau', nom: 'Marteau-piqueur', famille: 'arme', effet: 'Une attaque au contact à 3 dés : si elle passe, la cible recule de 2 cases et est immobilisée.' },
  { id: 'fumigene', nom: 'Grenade fumigène', famille: 'zone', effet: 'Une zone de 3 × 3 à 5 cases : un brouillard qui cache ses alliés aux tirs.' },
  { id: 'bombe', nom: 'Bombe à vapeur', famille: 'zone', effet: 'Une zone de 2 × 2 à 4 cases : 2 dégâts directs et Brûlure aux ennemis.' },
  { id: 'mine', nom: 'Mine magnétique', famille: 'zone', effet: 'Posée à côté de lui : elle immobilise l\'ennemi qui est dessus, puis le premier qui y entre.' },
  { id: 'graisse', nom: 'Flaque de graisse', famille: 'zone', effet: 'Une zone de 3 × 3 à 4 cases : les ennemis dedans glissent, -2 MOUV et -1 DEF.' },
];
export const itemById = (id) => ITEMS.find((i) => i.id === id);
export const FAMILLE = { bonus: 'Bonus', arme: 'Arme', zone: 'Zone' };

const key = (c) => `${c.x},${c.y}`;
export const cratesOf = (s) => s.map.obstacles.filter((o) => o.kind === CRATE_KIND);
export const crateAt = (s, x, y) => s.map.obstacles.find((o) => o.kind === CRATE_KIND && o.x === x && o.y === y);
/** Prochain tour de largage après `tdj` (ou null). */
export const nextCrateTdj = (tdj) => CRATE_TDJS.find((t) => t > tdj) ?? null;

/** Tire les trois trappes de la prochaine livraison (une par point de chute), annoncées un tour à l'avance. */
export function planCrates(s, rng) {
  const tdj = nextCrateTdj(s.tdj);
  if (!s.map.dropZones || tdj == null || tdj !== s.tdj + 1 || s.crateTargets?.tdj === tdj) return;
  const cells = s.map.dropZones.map((z) => z[Math.min(z.length - 1, Math.floor(rng() * z.length))]).filter(Boolean);
  s.crateTargets = { tdj, cells };
  emit(s, { type: 'cratePlan', cells });
  log(s, `${CRATE_NAME} : les voyants de trois trappes s'allument, des caisses y tomberont au tour ${tdj}.`, 'info');
}

/** Case libre la plus proche de `c` (la caisse qui tombe sur un héros roule à côté). */
function freeNear(s, c, taken) {
  const busy = (x, y) => x < 0 || y < 0 || x >= s.map.width || y >= s.map.height || taken.has(`${x},${y}`)
    || s.map.obstacles.some((o) => o.x === x && o.y === y) || s.heroes.some((h) => h.alive && h.placed && h.x === x && h.y === y)
    || (s.groundOrbs ?? []).some((o) => o.x === x && o.y === y) || Object.values(s.banners ?? {}).some((b) => b.state !== 'carried' && b.x === x && b.y === y);
  for (let r = 1; r <= 3; r++) {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) === r && !busy(c.x + dx, c.y + dy)) return { x: c.x + dx, y: c.y + dy };
    }
  }
  return null;
}

/**
 * La livraison : les caisses restées au sol disparaissent, trois caisses tombent sur les trappes annoncées. Un héros
 * sur la trappe perd 1 PV, et sa caisse roule sur la case libre la plus proche. `damage` vient de game.js.
 */
export function dropCrates(s, rng, damage) {
  delete s.stormPending;
  const plan = s.crateTargets?.tdj === s.tdj ? s.crateTargets.cells : s.map.dropZones.map((z) => z[Math.floor(rng() * z.length)]);
  delete s.crateTargets;
  const old = cratesOf(s).length;
  s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => o.kind !== CRATE_KIND) };
  const taken = new Set(), landed = [], hits = [];
  for (const c of plan) {
    const under = s.heroes.find((h) => h.alive && h.placed && h.x === c.x && h.y === c.y);
    const blocked = s.map.obstacles.some((o) => o.x === c.x && o.y === c.y)
      || (s.groundOrbs ?? []).some((o) => o.x === c.x && o.y === c.y)
      || Object.values(s.banners ?? {}).some((b) => b.state !== 'carried' && b.x === c.x && b.y === c.y);
    if (under) hits.push(under);
    const at = under || blocked ? freeNear(s, c, taken) : c;
    if (!at) continue;
    taken.add(key(at));
    landed.push({ ...at, from: c });
    s.map.obstacles.push({ x: at.x, y: at.y, kind: CRATE_KIND });
  }
  emit(s, { type: 'storm', crates: true, zones: plan.map((c) => [c]), cells: landed, hits: hits.map((h) => h.id) });
  log(s, `${CRATE_NAME} : ${landed.length} caisses de matériel tombent${old ? ` (les ${old} oubliées sont reprises)` : ''}${hits.length ? ` ; ${hits.map((h) => h.nom).join(', ')} prend la caisse sur la tête` : ''}.`, 'info');
  for (const h of hits) damage(s, h, CRATE_HIT, 0, null);
}

/** Ce qu'un héros peut ouvrir maintenant : les caisses à son contact (vide s'il ne peut pas). */
export function openableCrates(s, h) {
  if (!h || h.item || h.crateTdj === s.tdj || s.pe[h.team] < CRATE_OPEN_COST) return [];
  return cratesOf(s).filter((o) => diagDistance(h, o) <= 1);
}

/** Ouvre la caisse (x, y) : 1 PE, l'objet tiré devient une compétence de plus du héros. */
export function openCrate(s, h, x, y, rng, { fail, spend }) {
  const crate = crateAt(s, x, y);
  if (!crate) fail('Pas de caisse sur cette case.');
  if (diagDistance(h, crate) > 1) fail(`${h.nom} doit être au contact de la caisse.`);
  if (h.item) fail(`${h.nom} porte déjà un objet : il doit d'abord s'en servir.`);
  if (h.crateTdj === s.tdj) fail(`${h.nom} a déjà ouvert une caisse ce tour-ci.`);
  spend(s, h, CRATE_OPEN_COST, { afterRun: true });
  const item = ITEMS[Math.min(ITEMS.length - 1, Math.floor(rng() * ITEMS.length))];
  s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => o !== crate) };
  h.crateTdj = s.tdj;
  giveItem(h, item);
  emit(s, { type: 'crateOpen', heroId: h.id, x, y, item: item.id });
  log(s, `${h.nom} ouvre une caisse de matériel (${CRATE_OPEN_COST} PE) : ${item.nom} (${FAMILLE[item.famille].toLowerCase()}). ${item.effet}`, 'info', { heroId: h.id });
}

/** Donne l'objet au héros : une compétence de plus, éveillée, gratuite. */
export function giveItem(h, item) {
  h.item = item.id;
  h.competences.push({ nom: item.nom, pe: '0', rang: 1, description: item.effet, stolenFrom: ITEM_OWNER, objet: item.id });
  h.unlocked?.push(h.competences.length - 1);
}

/** L'objet a servi (ou est perdu) : sa compétence disparaît. */
export function dropItem(h) {
  const i = h.competences.findIndex((c) => c.objet);
  if (i >= 0) {
    h.competences.splice(i, 1);
    if (h.unlocked) h.unlocked = h.unlocked.filter((u) => u !== i).map((u) => (u > i ? u - 1 : u));
    h.skillsUsed = (h.skillsUsed ?? []).filter((u) => u !== i).map((u) => (u > i ? u - 1 : u));
  }
  delete h.item;
}
