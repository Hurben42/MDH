/**
 * Noyau partagé du moteur : constantes, accès à l'état, stats effectives,
 * dégâts, conditions, déplacements forcés. Toutes les fonctions « mutantes »
 * travaillent sur la copie de travail créée par applyAction.
 */
import { roll } from './dice.js';
import { ROLE_NEED } from './skillDefs.js';
import { key, distance, diagDistance, reachableCells, DIRS, inBounds } from './grid.js';
import { wallKeys } from './kosmo.js';
import { tiersOf, MASTERY_TIER, tierMaxRank, RANK_LABEL, pointUsable } from './ranks.js';

export const TEAM_PE = 10;
/** Soin de base d'un soigneur (SORT « n/x+ ») : 2 PE, une fois par équipe et par tour. */
export const HEAL_COST = 2;
export const OTHER = { A: 'B', B: 'A' };
export const XP_CRIT = 1;
export const XP_KILL = 3;

/** Conditions : `dot` = -1 PV par TDJ, `turns` = durée en TDJ, `removable` = supprimable pour 1 PE. */
export const CONDITIONS = {
  Poison: { dot: 1, removable: true },
  Saignement: { dot: 1, removable: true },
  'Brûlure': { dot: 1, removable: true },
  Immobilisation: { turns: 1, removable: false },
  Aveuglement: { turns: 1, removable: false },
  Epuisement: { instant: true },
};

/** PV perdus à la fin du tour par un état (poison, saignement, brûlure). Bois sec (Vivécorce) : la brûlure lui coûte 1 PV de plus. */
export const dotOf = (h, nom) => {
  const base = CONDITIONS[nom]?.dot ?? 0;
  return base && nom === 'Brûlure' && h?.passives?.includes('boisSec') ? base + 1 : base;
};

/**
 * Accoutumance : un héros qui a subi 3 fois la même entrave (immobilisation, aveuglement, épuisement) y devient
 * résistant jusqu'à la fin de la partie. Les conditions qui font perdre des PV (poison, saignement, brûlure) n'en font pas partie.
 * `h.condCount` : nombre de fois où chaque entrave a pris sur lui.
 */
export const COND_RESIST_AFTER = 3;
export const COUNTED_CONDITIONS = ['Immobilisation', 'Aveuglement', 'Epuisement'];
export const condResistant = (h, nom) => COUNTED_CONDITIONS.includes(nom) && (h.condCount?.[nom] ?? 0) >= COND_RESIST_AFTER;

export class RuleError extends Error {}
export const fail = (msg) => { throw new RuleError(msg); };

/**
 * Journal de la partie. `data` (facultatif) décrit l'action pour le journal détaillé :
 * { heroId, targetId, action ('melee' | 'ranged' | 'heal' | 'run' | 'disengage' | 'move' | 'skill'),
 *   skill (index de la compétence), roll (jet d'attaque), heal (jet de soin), die (dé unique) }.
 */
export const log = (s, text, kind = 'info', data) => { s.log.push(data ? { tdj: s.tdj, text, kind, data } : { tdj: s.tdj, text, kind }); };
/** Évènements de l'action en cours (dégâts, soins, déplacements…) pour l'affichage. */
export const emit = (s, ev) => { s.events.push(ev); };

export const getHero = (s, id) => s.heroes.find((h) => h.id === id);
export const activeHero = (s) => (s.activeHeroId ? getHero(s, s.activeHeroId) : null);
/**
 * Invocations de Félix : des pièces à part entière sur le plateau (`h.minion` : leur sorte, `h.ownerId` : Félix).
 * `leash` : distance à garder avec Félix (elles le suivent) ; `place` : rayon autour de lui où on la replace ; `MOUV` : déplacement libre (Charnier) ; `burst` : à sa
 * mort, un dé, et sur ce résultat ou plus Félix perd 1 PV ; `pack` : ses dés d'attaque valent le nombre d'invocations de ce genre
 * que son maître a en jeu (trois revenants : 3 dés chacun), qu'elles soient à portée de la cible ou non ; `guard` : à cette distance de Félix, elle prend ses coups.
 */
export const MINIONS = {
  revenant: { nom: 'Revenant', PV: 1, ATT: 1, pack: true, DEF: 0, MOUV: 0, reach: 2, leash: 2, place: 1, max: 3, burst: 5, skins: [null, '2', '3'] },
  goule: { nom: 'Goule', PV: 3, ATT: 4, DEF: 0, MOUV: 0, leash: 2, place: 2, max: 1 },
  charnier: { nom: 'Charnier', PV: 8, ATT: 5, DEF: 0, MOUV: 4, max: 1, guard: 1 },
};
/** Pièce du plateau qui n'est pas un héros de l'équipe : le double de Wyrn (`decoy`) ou une invocation (`minion`). */
export const isPawn = (h) => !!(h?.decoy || h?.minion);
/** Bulles d'air d'Onu (`owner`) en jeu, de la plus ancienne à la plus récente. */
export const bubblesOf = (s, owner) => (s.glyphs ?? []).filter((g) => g.bubble && g.owner === owner?.id);
/** Invocations de `owner` encore debout, dans l'ordre de leur apparition. */
export const minionsOf = (s, owner) => s.heroes.filter((m) => m.minion && m.ownerId === owner?.id && m.alive);
/** Meute (`pack`) : les dés d'attaque de chaque invocation de ce genre valent leur nombre en jeu. À rappeler quand il change. */
export function syncPack(s, owner, kind) {
  if (!MINIONS[kind]?.pack) return;
  const pack = minionsOf(s, owner).filter((m) => m.minion === kind);
  for (const m of pack) m.stats.ATT = pack.length;
}
/** Fait apparaître une invocation de `owner` sur la case `at` : une pièce complète, sans compétence ni PE. */
export function spawnMinion(s, owner, kind, at) {
  const d = MINIONS[kind];
  s.minionSeq = (s.minionSeq ?? 0) + 1;
  // Apparence : la première que ne porte aucune invocation du même genre encore debout (trois revenants différents).
  const worn = s.heroes.filter((o) => o.alive && o.minion === kind && o.ownerId === owner.id).map((o) => o.skin ?? null);
  const skin = (d.skins ?? [null]).find((k) => !worn.includes(k)) ?? null;
  const m = {
    id: `${owner.id}-${kind}-${s.minionSeq}`, nom: d.nom, skin, faction: owner.faction, role: null, team: owner.team,
    minion: kind, ownerId: owner.id, isCaptain: false, isMage: false, rangedCost: 1, heal: null,
    stats: { PV: d.PV, ARM: 0, ATT: d.ATT, TIR: 0, DEF: d.DEF, MOUV: d.MOUV, CAC: d.reach ?? 1, DIST: 0, SORT: 0, PE: 0 },
    competences: [], passives: [], unlocked: [], xpTiers: null, awaken: [], mastery: false,
    pv: d.PV, arm: 0, x: at.x, y: at.y, placed: true, alive: true, xp: 0,
    conditions: [], condCount: {}, engagedWith: [], mods: [], nextAttack: null, stance: null, escape: null, invisible: false,
    passiveUsed: [], skillsUsed: [], bonusMove: 0, lastSkill: null,
    activated: true, moved: false, leapt: false, struck: null, ran: false, attacked: false, peSpent: 0, runRange: null,
  };
  // Une invocation de ce genre a déjà frappé ce tour de jeu : la nouvelle venue n'a pas d'attaque avant le tour suivant.
  if (owner.minionHit?.[kind] === s.tdj) m.hitTdj = s.tdj;
  s.heroes.push(m);
  syncPack(s, owner, kind);
  emit(s, { type: 'summon', heroId: m.id, ownerId: owner.id, x: at.x, y: at.y });
  // La terre se fend sous l'invocation (effet au sol, sans conséquence de règle).
  emit(s, { type: 'area', cells: [{ x: at.x, y: at.y }], heroId: owner.id, name: 'Surgissement' });
  return m;
}
/** Une invocation disparaît sans rien blesser (Renvoi, Charnier, Félix hors de combat). */
export function dispelMinion(s, m, why = 'disparaît') {
  if (!m.alive) return;
  breakEngagements(s, m);
  m.alive = false;
  emit(s, { type: 'ko', heroId: m.id });
  log(s, `${m.nom} ${why}.`, 'skill');
}
export const teamHeroes = (s, team) => s.heroes.filter((h) => h.team === team && !isPawn(h));
// Lanterne du veilleur (Oktav) : un héros dans sa lumière (`h.lantern`) ignore l'Aveuglement.
/**
 * Nombre d'états d'un héros (Prisme de Lirièn) : chaque condition active, plus chaque bonus et chaque malus de
 * caractéristique en cours, comptés une fois par caractéristique et par sens.
 */
/**
 * Feu des lucioles (Hotaru) : états différents de `h` — chaque condition (une fois, même cumulée), plus chaque bonus
 * et chaque malus de caractéristique (un par caractéristique et par sens). Les auras passives de groupe (étoiles,
 * Cadence, totems, saison, cycle de l'oiseau, bannière, orbes) ne comptent pas ; les états d'information
 * (engagement, course…) ne sont pas des états du moteur.
 */
const GROUP_AURAS = /^(Cadence|Printemps|totem|Grande envolée|Ponte|Garde du nid|Naissance|Grande Bannière|Orbes)/i;
export const glowCount = (h) => new Set(h.conditions.map((c) => c.nom)).size
  + new Set((h.mods ?? []).filter((m) => m.v && !m.starAura && !GROUP_AURAS.test(String(m.src ?? ''))).map((m) => `${m.stat}:${m.v > 0}`)).size;
export const stateCount = (h) => h.conditions.length + new Set((h.mods ?? []).filter((m) => m.v).map((m) => `${m.stat}:${m.v > 0}`)).size;
// Aura étincelante (Lirièn) : un allié à 1 case d'elle (`h.glow`) l'ignore aussi.
export const hasCondition = (h, nom) => !(nom === 'Aveuglement' && (h.lantern || h.glow)) && h.conditions.some((c) => c.nom === nom);
export const heroAt = (s, x, y) => s.heroes.find((h) => h.alive && h.placed && h.x === x && h.y === y);
export const isEngaged = (h) => h.engagedWith.length > 0;
/**
 * Engagés l'un contre l'autre et au contact, diagonale comprise : ils peuvent se frapper au corps à corps même si
 * l'allonge (comptée sans diagonale) ne suffirait pas. Arrive quand une cible est tirée en diagonale (Croc de chaîne).
 */
export const inContact = (h, e) => h.engagedWith.includes(e.id) && diagDistance(h, e) <= 1;
export const onField = (s) => s.heroes.filter((h) => h.alive && h.placed);
export const enemiesOf = (s, h) => onField(s).filter((e) => e.team !== h.team);
export const alliesOf = (s, h) => onField(s).filter((e) => e.team === h.team && e.id !== h.id && !isPawn(e));
export const hasPassive = (h, id) => h.passives.includes(id);

/** Défi (Bogo) : le héros qui a défié `h` ce tour de jeu, s'il est encore debout ; sinon null. */
export const defiedBy = (s, h) => {
  if (!h?.defi || h.defi.tdj !== s.tdj) return null;
  const by = s.heroes.find((b) => b.id === h.defi.by);
  return by?.alive && by.placed ? by : null;
};
/** Voit-il cet ennemi invisible ? Écholocation (Tavaké) : à 3 cases ; Oreilles dressées (Kito) : à 2 cases. */
// Langue fourchue (Komoh) : dans toute son aura (sa cadence).
// Veilleur (Fanous) : les invisibles près de lui sont vus de toute son équipe (`watchedBy`, shado.js).
export const seesInvisible = (h, t) => (t.watchedBy && t.watchedBy === h.team)
  || (h.passives.includes('echolocation') && diagDistance(h, t) <= 3)
  || (h.passives.includes('langueFourchue') && diagDistance(h, t) <= (h.cadence ?? 0))
  || (h.passives.includes('oreillesDressees') && diagDistance(h, t) <= 2);

/** Somme des modificateurs actifs d'un héros pour une stat (et une portée éventuelle). */
export function modSum(h, stat, scope) {
  return h.mods.reduce((n, m) => (m.stat === stat && (!m.scope || !scope || m.scope === scope) ? n + m.v : n), 0);
}

/** Face minimale d'un critique : 6, moins les bonus CRIT (Œil du chasseur +1 → 5+, Cornes du bœuf +2 → 4+). */
// Étincelle (Mouza) : un cran de plus, critique sur 5+ en permanence.
// Étincelle (Mouza), Âme de l'ours (Malfuri, une fois éveillée) : critique sur 5+.
export const critFace = (h) => Math.max(2, 6 - modSum(h, 'CRIT') - (hasPassive(h, 'etincelle') ? 1 : 0) - (hasPassive(h, 'ameDeLOurs') ? 1 : 0));

/** Valeur de base d'une stat (celle de la carte). */
export const baseStat = (h, stat) => h.stats[stat] ?? 0;

/**
 * Attaque magique : un mage sans TIR ne tire pas, il frappe à distance avec sa puissance de SORT
 * (même portée DIST, ligne de vue requise). Les soigneurs (SORT « n/x+ ») gardent leur soin.
 */
export const castsMagic = (h) => !!h.isMage && !h.heal && !(baseStat(h, 'TIR') > 0) && baseStat(h, 'SORT') > 0;

/** Stat dont viennent les dés d'une attaque à distance : TIR, ou SORT pour l'attaque magique. */
export const rangedStat = (h) => (castsMagic(h) ? 'SORT' : 'TIR');

/**
 * Saisons de la Clairière (arène elfe, `map.seasons`) : une par tour de jeu, du printemps à l'hiver, puis de nouveau
 * le printemps. Printemps : +2 MOUV pour tous. Été : 5 PE par faction au lieu de 10. Automne : le premier critique
 * de chaque héros rapporte 2 XP au lieu d'1. Hiver : portée des attaques magiques divisée par deux.
 */
export const SEASONS = [
  { id: 'printemps', nom: 'Printemps', effet: '+2 MOUV', bonus: true },
  { id: 'ete', nom: 'Été', effet: '5 PE au lieu de 10', bonus: false },
  { id: 'automne', nom: 'Automne', effet: '1er critique : 2 XP', bonus: true },
  { id: 'hiver', nom: 'Hiver', effet: 'Portée magique ÷ 2', bonus: false },
];
/** Saison du tour de jeu `tdj` (par défaut celui en cours), ou null hors de la Clairière. */
export const seasonOf = (s, tdj = s.tdj) => (s.map?.seasons && tdj > 0 ? SEASONS[(tdj - 1) % SEASONS.length] : null);
export const SUMMER_PE = 5;
export const SPRING_MOUV = 2;

/** Portée de l'attaque à distance (tir, ou attaque magique d'un mage) : en hiver, la magie porte moitié moins loin. */
export function attackDist(s, h) {
  const d = effStat(h, 'DIST');
  return seasonOf(s)?.id === 'hiver' && castsMagic(h) ? Math.ceil(d / 2) : d;
}

/** XP de `n` critiques : en automne, le premier critique d'un héros dans le tour vaut 2 XP. */
export function critXp(s, h, n) {
  if (n <= 0) return 0;
  if (seasonOf(s)?.id !== 'automne' || h.autumnCrit) return n * XP_CRIT;
  h.autumnCrit = true;
  return n * XP_CRIT + 1;
}

/**
 * Stats effectives : base de la carte + bonus/malus en cours, puis conditions (Immobilisation : MOUV 0 ;
 * Aveuglement : DIST 0 et allonge 1).
 * TIR : dés lancés à distance. Un héros sans TIR ne tire pas (il n'attaque qu'au corps à corps) ; pour ceux qui
 * tirent, les bonus d'ATT (bannière, frénésie…) valent pour toute attaque et s'ajoutent aussi au TIR.
 */
// Allonge plafonnée à 2 : au corps à corps les diagonales comptent, une allonge de 2 couvre déjà un carré de 5 × 5.
export const MAX_CAC = 2;

export function effStat(h, stat) {
  if (stat === 'MOUV' && hasCondition(h, 'Immobilisation')) return 0;
  if (stat === 'DIST' && hasCondition(h, 'Aveuglement')) return 0;
  if (stat === 'TIR' && !(baseStat(h, 'TIR') > 0)) return 0;
  // En boule (Wagu) : les malus de MOUV ne le touchent pas (l'Immobilisation, une condition, si).
  const rolled = stat === 'MOUV' && hasPassive(h, 'enBoule');
  const own = rolled ? h.mods.reduce((n, m) => (m.stat === 'MOUV' && m.v > 0 ? n + m.v : n), 0) : modSum(h, stat);
  // (Un bonus d'ATT réservé au corps à corps, `scope: 'melee'`, ne passe pas au TIR.)
  const mods = own + (stat === 'TIR' ? modSum(h, 'ATT', 'ranged') : 0);
  // Âme de l'ours (Malfuri, une fois éveillée) : +1D d'ATT en permanence.
  const soul = stat === 'ATT' && hasPassive(h, 'ameDeLOurs') ? 1 : 0;
  const v = Math.max(0, baseStat(h, stat) + mods + soul);
  // Aveuglé : il ne frappe plus qu'au contact (allonge 1).
  // Allonge (Thorak) relève ce plafond (`CAC_MAX`) le temps du tour de jeu.
  return stat === 'CAC' ? Math.min(hasCondition(h, 'Aveuglement') ? 1 : MAX_CAC + modSum(h, 'CAC_MAX'), v) : v;
}

/**
 * Cases infranchissables : décor, portails (on ne s'y arrête pas), bannières debout (sur leur point de départ ou
 * plantées en trophée) + héros vivants (sauf `exceptId`). Une base sans sa bannière (volée) se traverse.
 */
export function blockedCells(s, exceptId = null) {
  const standing = Object.values(s.banners ?? {}).filter((b) => b.state === 'base' || b.state === 'captured');
  const set = new Set([...s.map.obstacles, ...(s.map.portals ?? []), ...standing].map((o) => key(o.x, o.y)));
  s.heroes.forEach((h) => { if (h.alive && h.placed && h.id !== exceptId) set.add(key(h.x, h.y)); });
  // Trait de lumière (Vega) : un trait changé en mur arrête les héros de l'autre équipe.
  if (s.lightWalls?.length && exceptId != null) {
    const mover = s.heroes.find((h) => h.id === exceptId);
    if (mover) wallKeys(s, mover.team).forEach((k) => set.add(k));
  }
  return set;
}
/**
 * Cases qui coupent la ligne de vue (tir, sorts, soins, compétences) : les héros vivants et le décor, sauf le décor
 * bas (`low` : tas d'os de l'aire des augures…), infranchissable mais par-dessus lequel on voit et on tire.
 * `heroes: false` pour les soins : on soigne par-dessus les héros, alliés ou ennemis ; seul le décor gêne.
 */
/**
 * Cases qui coupent la vue : le décor (sauf obstacles bas), et les héros si `heroes`. Les héros ne gênent que le
 * tir (flèches, carreaux) : un sort (attaque magique, compétence) ou un soin passe par-dessus eux.
 */
/** Héros de taille imposante : il bloque toutes les lignes de vue, comme un pilier, pour les deux camps. */
export const isImposing = (h) => h?.taille === 'imposant';
export function sightBlockers(s, { heroes = true } = {}) {
  const set = new Set(s.map.obstacles.filter((o) => !o.low).map((o) => key(o.x, o.y)));
  // Les héros ne gênent que les tirs (`heroes`) ; un héros imposant bloque aussi la magie et les compétences.
  s.heroes.forEach((h) => { if (h.alive && h.placed && (heroes || isImposing(h))) set.add(key(h.x, h.y)); });
  return set;
}
export const isFree = (s, x, y) => inBounds(s.map, x, y) && !blockedCells(s).has(key(x, y));

/** Compteurs de statistiques par héros et par tour de jeu (fenêtre de début de tour). */
export const STAT_FIELDS = ['dealt', 'taken', 'armor', 'healed', 'kills', 'ko', 'pe', 'skills', 'xp'];
const emptyStats = () => Object.fromEntries(STAT_FIELDS.map((f) => [f, 0]));

/** Ajoute `n` au compteur `field` du héros pour le TDJ en cours (rien hors combat). */
export function track(s, h, field, n = 1) {
  if (!h || !n || !s.tdj || !s.roundStats) return;
  const round = (s.roundStats[s.tdj] ??= {});
  const st = (round[h.id] ??= emptyStats());
  st[field] += n;
}

/** XP gagnée par `h`. `orb: false` : pas d'orbe en retour (XP achetée avec des orbes). */
export function grantXp(s, h, amount, { orb = true } = {}) {
  // Sans gloire (Krimah) : jamais d'XP.
  if (amount <= 0 || !h || h.minion || hasPassive(h, 'sansGloire')) return;
  const before = h.xp;
  h.xp += amount;
  track(s, h, 'xp', amount);
  emit(s, { type: 'xp', heroId: h.id, amount });
  for (const tier of tiersOf(h)) if (before < tier && h.xp >= tier) reachTier(s, h, tier);
  // Une seule orbe par héros et par activation, même s'il gagne plusieurs XP.
  if (orb && !s.orbHeroes.includes(h.id)) {
    s.orbHeroes.push(h.id);
    s.orbs[h.team] += 1;
  }
}

/** Palier d'XP atteint : point d'éveil (si une compétence reste à éveiller) ; Maîtrise au dernier palier. */
function reachTier(s, h, tier) {
  const max = tierMaxRank(tier);
  // Pas de point si aucune compétence verrouillée n'est à sa portée (un héros sans rang II, au palier de 3 XP).
  if (h.unlocked && pointUsable(h, max)) {
    h.awaken = [...(h.awaken ?? []), max];
    log(s, `${h.nom} atteint ${tier} XP : point d'éveil (rang ${max === 3 ? 'II ou III' : RANK_LABEL[1]}).`, 'awaken', { heroId: h.id, action: 'awaken' });
    emit(s, { type: 'awaken', heroId: h.id, text: 'Éveil !' });
  } else if (h.unlocked && h.competences.some((_, i) => !h.unlocked.includes(i))) {
    log(s, `${h.nom} atteint ${tier} XP : aucune compétence de rang ${RANK_LABEL[max - 1]} à éveiller (prochain point au palier de 6 XP).`, 'awaken', { heroId: h.id, action: 'awaken' });
  }
  if (tier === MASTERY_TIER && !h.mastery) {
    h.mastery = true;
    h.stats.PV += 1;
    log(s, `${h.nom} atteint la Maîtrise : +1 PV max.`, 'awaken', { heroId: h.id, action: 'awaken' });
    emit(s, { type: 'awaken', heroId: h.id, text: 'Maîtrise !' });
    healHero(s, h, 2);
  }
}

/** XP de bonus (soin réussi, état infligé) : 1 XP, une fois par activation et par type pour chaque héros. */
export const XP_BONUS = 1;
export function bonusXp(s, h, kind) {
  if (!h?.alive) return;
  const k = `${h.id}:${kind}`;
  s.bonusXp ??= [];
  if (s.bonusXp.includes(k)) return;
  s.bonusXp.push(k);
  grantXp(s, h, XP_BONUS);
}

export function breakEngagements(s, h) {
  h.engagedWith.forEach((id) => {
    const o = getHero(s, id);
    if (o) o.engagedWith = o.engagedWith.filter((x) => x !== h.id);
  });
  h.engagedWith = [];
}

export function checkVictory(s) {
  const aliveA = teamHeroes(s, 'A').some((h) => h.alive);
  const aliveB = teamHeroes(s, 'B').some((h) => h.alive);
  if (!aliveA || !aliveB) {
    s.phase = 'END';
    s.endReason = 'ko';
    s.winner = aliveA ? 'A' : aliveB ? 'B' : null;
    s.activeHeroId = null;
    log(s, s.winner ? `Victoire du joueur ${s.winner} !` : 'Égalité : plus aucun héros debout.', 'end');
  }
}

/**
 * Compteurs du score de fin de partie (voir scoreBoard dans game.js) : bannière plantée, K.O. adverses, bannière
 * rapportée, orbes ramassées, dégâts infligés (PV + armure).
 */
export const emptyScore = () => ({ plant: 0, ko: 0, returned: 0, picked: 0, damage: 0 });
export function scoreAdd(s, team, field, n = 1) {
  if (!team || !n) return;
  const sc = ((s.score ??= {})[team] ??= emptyScore());
  sc[field] += n;
}

/**
 * Un héros invisible pris dans un effet de zone ou blessé par le terrain (pics, bison, vapeur, orage, serpent,
 * monte-charge) est débusqué : il redevient visible et ne pourra pas redevenir invisible avant la fin de sa
 * prochaine activation (`exposed`), sans quoi l'invisibilité serait trop forte.
 */
export function flushOut(s, t) {
  if (!t.invisible || !t.alive) return;
  t.invisible = false; t.exposed = true;
  emit(s, { type: 'text', heroId: t.id, text: 'Débusqué !' });
  log(s, `${t.nom} est débusqué : il redevient visible et ne pourra pas disparaître à sa prochaine activation.`);
}

/** Retire `pvLoss` PV et `armorLoss` armure ; gère la mise hors combat (+3 XP au responsable). */
export function damage(s, target, pvLoss, armorLoss, source) {
  if (!target.alive) return;
  if (target.decoy) { dispelDouble(s, target); return; }
  // Charnier (Félix) : à portée de garde, il prend à sa place les dégâts d'un ennemi. Les états restent à Félix.
  if (source && source.team !== target.team && pvLoss + armorLoss > 0) {
    const guard = minionsOf(s, target).find((m) => MINIONS[m.minion]?.guard && diagDistance(m, target) <= MINIONS[m.minion].guard);
    if (guard) {
      target.guarded = true;
      emit(s, { type: 'text', heroId: guard.id, text: 'Garde du corps' });
      log(s, `${guard.nom} s'interpose : il prend les dégâts à la place de ${target.nom}.`, 'skill', { heroId: guard.id, targetId: target.id });
      damage(s, guard, pvLoss + armorLoss, 0, source);
      return;
    }
  }
  // Une invocation : ni points ni XP ; à sa mort elle éclate (réglé après l'action, voir settleMinions).
  if (target.minion) {
    const done = Math.min(target.pv, pvLoss);
    target.pv = Math.max(0, target.pv - pvLoss);
    if (pvLoss > 0) emit(s, { type: 'damage', heroId: target.id, pv: pvLoss, arm: 0, lost: { pv: done, arm: 0 } });
    if (source && source.team !== target.team) track(s, source, 'dealt', done);
    if (target.pv === 0) {
      target.alive = false;
      breakEngagements(s, target);
      emit(s, { type: 'ko', heroId: target.id });
      log(s, `☠ ${target.nom} tombe.`, 'death');
      if (target.minion) syncPack(s, { id: target.ownerId }, target.minion);
      if (MINIONS[target.minion]?.burst) s.minionBursts = [...(s.minionBursts ?? []), { ownerId: target.ownerId, nom: target.nom, need: MINIONS[target.minion].burst }];
    }
    return;
  }
  const pvDone = Math.min(target.pv, pvLoss), armDone = Math.min(target.arm, armorLoss);
  target.arm = Math.max(0, target.arm - armorLoss);
  target.pv = Math.max(0, target.pv - pvLoss);
  // `lost` : ce que les jauges perdent vraiment (les dégâts peuvent dépasser ce qu'il restait).
  if (pvLoss > 0 || armorLoss > 0) emit(s, { type: 'damage', heroId: target.id, pv: pvLoss, arm: armorLoss, lost: { pv: pvDone, arm: armDone } });
  const byEnemy = source && source.team !== target.team;
  track(s, target, 'taken', pvDone);
  if (byEnemy) { track(s, source, 'dealt', pvDone); track(s, source, 'armor', armDone); scoreAdd(s, source.team, 'damage', pvDone + armDone); }
  if (target.pv === 0) {
    target.alive = false;
    breakEngagements(s, target);
    emit(s, { type: 'ko', heroId: target.id });
    log(s, `☠ ${target.nom} est mis hors de combat.`, 'death');
    track(s, target, 'ko');
    // Le K.O. rapporte des points au camp adverse, quelle qu'en soit la cause (coup, piège, poison, vapeur).
    scoreAdd(s, target.team === 'A' ? 'B' : 'A', 'ko');
    if (byEnemy) track(s, source, 'kills');
    // L'Établi (Gnomes) : un Gnome qui tombe laisse ses pièces, +1 rouage pour son armée (3 au plus).
    if (target.faction === 'gnome' && target.passives.includes('etabli') && s.cogs) {
      const before = s.cogs[target.team] ?? 0;
      s.cogs = { ...s.cogs, [target.team]: Math.min(3, before + 1) };
      if (s.cogs[target.team] > before) log(s, `Établi : les pièces de ${target.nom} donnent un rouage.`, 'info');
    }
    if (byEnemy && !source.minion) grantXp(s, source, XP_KILL);
    // Félix tombe : ses invocations tombent avec lui.
    minionsOf(s, target).forEach((m) => dispelMinion(s, m, 's\'effondre avec son maître'));
    checkVictory(s);
  }
}

/** Soigne `h` ; les PV rendus sont comptés au soigneur (`healer`, par défaut le héros lui-même). */
export function healHero(s, h, amount, healer = h) {
  if (!h.alive || isPawn(h) || amount <= 0) return 0;
  const before = h.pv;
  h.pv = Math.min(h.stats.PV, h.pv + amount);
  if (h.pv > before) emit(s, { type: 'heal', heroId: h.id, amount: h.pv - before });
  track(s, healer, 'healed', h.pv - before);
  return h.pv - before;
}

/** Le double de Wyrn en jeu, ou undefined. */
export const doubleOf = (s, h) => s.heroes.find((d) => d.decoy && d.ownerId === h.id);
/**
 * Les corps d'un héros : lui seul, ou lui et son double (Wyrn). Tant que le double est en jeu, c'est comme si la case
 * du héros s'agrandissait : il attaque et lance ses compétences depuis l'un ou l'autre corps.
 */
export const bodiesOf = (s, h) => { const d = h && doubleOf(s, h); return d && d.alive ? [h, d] : [h]; };
/**
 * Exécute `fn` comme si `h` se tenait sur la case de `origin` (son double), puis le remet à sa place. Toutes les
 * mesures (allonge, vue, poussées, engagement) partent alors de ce corps-là.
 */
export function actFrom(h, origin, fn) {
  if (!origin || (origin.x === h.x && origin.y === h.y)) return fn();
  const { x, y } = h;
  h.x = origin.x; h.y = origin.y;
  try { return fn(); } finally { h.x = x; h.y = y; }
}

/**
 * Reflet sacrifié (Wyrn) : si `t` est protégé et que son double est en jeu, l'attaque ou la compétence de `h`
 * frappe le double, qui disparaît ; renvoie true (l'attaque s'arrête là). La protection ne sert qu'une fois.
 */
export function mirrorAbsorbs(s, h, t) {
  if (!t?.mirrorGuard || !h || h.team === t.team) return false;
  delete t.mirrorGuard;
  const d = doubleOf(s, t);
  if (!d) return false;
  log(s, `${h.nom} vise ${t.nom}, mais frappe son reflet : le double se sacrifie.`, 'attack', { heroId: h.id, targetId: t.id });
  emit(s, { type: 'text', heroId: t.id, text: 'Reflet sacrifié' });
  dispelDouble(s, d, 'se sacrifie');
  return true;
}

/** Le double disparaît : touché par un ennemi, éclaté par Wyrn, ou Wyrn hors de combat. Il ne subit jamais rien. */
export function dispelDouble(s, d, why = 'se dissipe') {
  if (!s.heroes.includes(d)) return;
  breakEngagements(s, d);
  d.alive = false;
  s.heroes = s.heroes.filter((h) => h !== d);
  const owner = getHero(s, d.ownerId);
  if (owner) { owner.double = false; owner.doubleChoice = false; owner.moveBody = null; }
  emit(s, { type: 'area', cells: [{ x: d.x, y: d.y }], heroId: d.ownerId, name: 'Reflet sacrifié' });
  if (owner?.alive) emit(s, { type: 'text', heroId: owner.id, text: 'Double dissipé' });
  log(s, `Le double de ${d.nom} ${why}.`, 'skill');
}

/** Wyrn et son double échangent leurs cases ; Wyrn quitte ses corps à corps. */
export function swapDouble(s, h, d) {
  [h.x, h.y, d.x, d.y] = [d.x, d.y, h.x, h.y];
  breakEngagements(s, h);
}

/**
 * Après chaque action : le double montre les mêmes jauges, états et marques que le vrai Wyrn (rien ne doit les
 * distinguer à l'écran), et disparaît si Wyrn est hors de combat.
 */
export function syncDoubles(s) {
  for (const d of s.heroes.filter((h) => h.decoy)) {
    const o = getHero(s, d.ownerId);
    if (!o?.alive) { dispelDouble(s, d); continue; }
    Object.assign(d, {
      pv: o.pv, arm: o.arm, stats: { ...o.stats }, conditions: structuredClone(o.conditions), mods: structuredClone(o.mods),
      activated: o.activated, xp: o.xp, unlocked: o.unlocked && [...o.unlocked], invisible: o.invisible, exposed: o.exposed, awaken: [],
    });
  }
}

/** Bonus de PV de la Lanterne du veilleur. */
export const LANTERN_PV = 3;
/**
 * Lanterne du veilleur (Oktav) : après chaque action, les alliés à 1 case de lui (diagonales comprises) gagnent
 * +3 PV au maximum et au compteur ; ceux qui ne sont plus dans la zone les reperdent, sans descendre sous 1 PV.
 */
export function syncLanterns(s) {
  const keepers = onField(s).filter((k) => hasPassive(k, 'lanterneVeilleur'));
  // Aura étincelante (Lirièn) : ses alliés à 1 case ignorent l'Aveuglement (`h.glow`, lu par hasCondition).
  const glowers = onField(s).filter((k) => hasPassive(k, 'auraEtincelante'));
  s.heroes.forEach((h) => {
    h.glow = h.alive && h.placed && !isPawn(h) && glowers.some((k) => k.team === h.team && k.id !== h.id && diagDistance(k, h) <= 1);
    const lit = h.alive && h.placed && !isPawn(h) && keepers.some((k) => k.team === h.team && k.id !== h.id && diagDistance(k, h) <= 1);
    if (lit && !h.lantern) {
      h.lantern = true; h.stats.PV += LANTERN_PV; h.pv += LANTERN_PV;
      emit(s, { type: 'text', heroId: h.id, text: 'Lanterne du veilleur', tone: 'gain' });
      log(s, `${h.nom} entre dans la lumière de la lanterne : +${LANTERN_PV} PV.`, 'heal');
    } else if (!lit && h.lantern) {
      h.lantern = false; h.stats.PV -= LANTERN_PV;
      if (h.alive) {
        h.pv = Math.max(1, h.pv - LANTERN_PV);
        emit(s, { type: 'text', heroId: h.id, text: 'Lanterne du veilleur', tone: 'loss' });
        log(s, `${h.nom} quitte la lumière de la lanterne : -${LANTERN_PV} PV.`, 'info');
      }
    }
  });
}

/**
 * Totems de Kaliana (Planté totémique) : chaque allié du totem à `TOTEM_RANGE` cases ou moins (diagonales comprises)
 * reçoit son bonus, tant qu'il y reste. Les bonus sont des mods `until: 'totem'`, recalculés après chaque action.
 */
export const TOTEM_RANGE = 2;
export const TOTEM_BONUS = { feu: 'ATT', eau: 'SORT', foudre: 'CRIT_DMG', terre: 'DEF' };
/** Nom affiché au-dessus du héros quand il entre dans l'aura d'un totem (en vert) ou en sort (en rouge). */
const TOTEM_NAME = { ATT: 'Totem de feu', SORT: 'Totem d\'eau', CRIT_DMG: 'Totem de foudre', DEF: 'Totem de terre' };
export function syncTotems(s) {
  const totems = s.map.obstacles.filter((o) => o.totem);
  s.heroes.forEach((h) => {
    const before = new Set(h.mods.filter((m) => m.until === 'totem').map((m) => m.stat));
    h.mods = h.mods.filter((m) => m.until !== 'totem');
    if (!h.alive || !h.placed || isPawn(h)) return;
    const stats = new Set(totems.filter((t) => t.team === h.team && diagDistance(t, h) <= TOTEM_RANGE).map((t) => TOTEM_BONUS[t.totem]));
    for (const stat of stats) {
      h.mods.push({ stat, v: 1, until: 'totem', src: 'totem' });
      if (!before.has(stat)) emit(s, { type: 'text', heroId: h.id, text: TOTEM_NAME[stat], tone: 'gain' });
    }
    for (const stat of before) if (!stats.has(stat)) emit(s, { type: 'text', heroId: h.id, text: TOTEM_NAME[stat], tone: 'loss' });
  });
}

/**
 * Jet de chance d'une passive (Venin, Regard sournois, Fuite…) : 1D6, réussi sur `need`+.
 * Le jet est joint au dernier évènement (`s.lastEvent.chances`) pour que le panneau de dés l'anime après le jet
 * d'attaque ou le déplacement qui l'a déclenché ; sans évènement en cours, il devient l'évènement (type 'chance').
 * `ok` / `ko` : verdict affiché ({ text, detail }). Renvoie { die, success }.
 */
export function chanceRoll(s, h, { passive, need = 4, targetId = null, ok, ko }, rng) {
  const die = roll(6, rng);
  const success = die >= need;
  const entry = { heroId: h.id, targetId, passive, die, need, success, ok, ko };
  // Repère dans les évènements : ce qui suit (condition, recul…) n'apparaît qu'au verdict du dé.
  emit(s, { type: 'chance', heroId: h.id, index: s.lastEvent?.chances?.length ?? 0 });
  if (s.lastEvent) s.lastEvent = { ...s.lastEvent, chances: [...(s.lastEvent.chances ?? []), entry] };
  else s.lastEvent = { type: 'chance', heroId: h.id, chances: [entry] };
  return { die, success };
}

/** Passif de rôle qui fait résister à une condition (1D6, ROLE_NEED+) : Esprit libre, Regard perçant, Accoutumance. */
const ROLE_RESIST = { Immobilisation: 'roleMage', Aveuglement: 'roleTireur', Poison: 'roleAssassin' };
const COND_LABEL = { Immobilisation: "l'immobilisation", Aveuglement: "l'aveuglement", Poison: 'le poison' };

/**
 * Inflige une condition ; `turns` remplace sa durée par défaut (Téléportation majeure : jusqu'au tour suivant).
 * `self` : le prix d'un effet de son camp (Téléportation majeure, portail) : les passifs de rôle n'y résistent pas.
 */
export function addCondition(s, h, nom, turns, rng, { self = false } = {}) {
  const def = CONDITIONS[nom];
  if (!def) fail(`Condition inconnue : ${nom}`);
  if (!h.alive) return;
  if (h.decoy) { dispelDouble(s, h); return; }
  // Mue (Insecti-cycle des Hexapoda) : aucun état ne prend ce tour de jeu.
  if (h.cycle === 'mue') {
    emit(s, { type: 'text', heroId: h.id, text: 'Mue' });
    log(s, `${h.nom} est en pleine mue : ${nom} ne prend pas.`, 'condition');
    return;
  }
  // Malus jumeau : déjà sous le même état pour au moins aussi longtemps, le second ne prend pas (ni ne compte).
  const twin = !def.instant && h.conditions.find((c) => c.nom === nom);
  const want = turns ?? def.turns;
  // Malédiction (Malkhor) : sur une cible maudite ce tour, l'état maudit qu'on lui inflige de nouveau s'empile au lieu
  // d'être perdu, jusqu'au plafond de la malédiction. Chaque charge coûte 1 PV à la fin du tour (`stacks`).
  if (twin && def.dot && h.curse?.tdj === s.tdj && (h.curse.conds.includes(nom) || h.curse.stack?.includes(nom))) {
    const n = twin.stacks ?? 1;
    if (n >= h.curse.cap) { log(s, `${h.nom} porte déjà ${n} charges de ${nom} : le plafond de la malédiction est atteint.`, 'condition'); return; }
    twin.stacks = n + 1;
    emit(s, { type: 'text', heroId: h.id, text: `${nom} ×${twin.stacks}` });
    log(s, `${h.nom} est maudit : ${nom} passe à ${twin.stacks} charges.`, 'condition');
    return;
  }
  if (twin && (!twin.turns || (want && want <= twin.turns))) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} subit déjà ${nom} : le second ne prend pas.`, 'condition');
    return;
  }
  if (condResistant(h, nom)) {
    emit(s, { type: 'text', heroId: h.id, text: 'Résistant' });
    log(s, `${h.nom} y est habitué : ${nom} ne prend plus (déjà subie ${COND_RESIST_AFTER} fois).`, 'condition');
    return;
  }
  // Aveugle au présent (Grim), ou un allié pris dans son Cercle des Nornes ce tour de jeu.
  if (['Aveuglement', 'Immobilisation'].includes(nom) && (hasPassive(h, 'aveugleAuPresent') || h.norns === s.tdj)) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (${h.norns === s.tdj && !hasPassive(h, 'aveugleAuPresent') ? 'Cercle des Nornes' : 'Aveugle au présent'}).`, 'condition');
    return;
  }
  if (nom === 'Poison' && hasPassive(h, 'immunisePoison')) {
    emit(s, { type: 'text', heroId: h.id, text: 'Immunisé' });
    log(s, `${h.nom} est immunisé contre le poison.`, 'condition');
    return;
  }
  // Point d'eau (Sobek) : dans sa mare, aucun état ne prend sur lui.
  if (!self && (s.glyphs ?? []).some((g) => g.pond && g.owner === h.id && g.cells.some((c) => c.x === h.x && c.y === h.y))) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} est dans sa mare : ${nom} ne prend pas.`, 'condition');
    return;
  }
  // Plumage de l'oracle (Oka) : aucun état pendant qu'on lui tire dessus (`shotGuard`, posé par strike).
  if (h.shotGuard) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (Plumage de l'oracle).`, 'condition');
    return;
  }
  // Âme en paix (Philipp), Cocon de soie (Sono) : aucune condition ne prend.
  const immune = hasPassive(h, 'amePaisible') ? 'Âme en paix' : hasPassive(h, 'coconDeSoie') ? 'Cocon de soie' : null;
  if (immune) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (${immune}).`, 'condition');
    return;
  }
  // Porteur de Grande Bannière : jamais immobilisé tant qu'il la porte.
  if (nom === 'Immobilisation' && h.banner) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (Porteur de Grande Bannière).`, 'condition');
    return;
  }
  // Écholocation (Tavaké), Yeux de nuit (toute l'armée des Kosmo), Paupières closes (Pashmak), Nazar (Arash) : jamais aveuglé.
  const sightless = ['echolocation', 'yeuxDeNuit', 'paupieresCloses', 'nazar'].find((id) => hasPassive(h, id));
  if (nom === 'Aveuglement' && sightless) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (${{ echolocation: 'Écholocation', yeuxDeNuit: 'Yeux de nuit', paupieresCloses: 'Paupières closes', nazar: 'Nazar' }[sightless]}).`, 'condition');
    return;
  }
  // Aura étincelante (Lirièn) : jamais aveuglée.
  if (nom === 'Aveuglement' && hasPassive(h, 'auraEtincelante')) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (Aura étincelante).`, 'condition');
    return;
  }
  // Fille de la forge (Brenna) : ni aveuglée ni immobilisée.
  if ((nom === 'Aveuglement' || nom === 'Immobilisation') && hasPassive(h, 'filleDeLaForge')) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (Fille de la forge).`, 'condition');
    return;
  }
  // Cœur de braise (Frym) : jamais immobilisé.
  if (nom === 'Immobilisation' && hasPassive(h, 'coeurDeBraise')) {
    emit(s, { type: 'text', heroId: h.id, text: 'Insensible' });
    log(s, `${h.nom} ignore ${nom} (Cœur de braise).`, 'condition');
    return;
  }
  // Force des marées (Vanatü) : 1D6, sur 4+ la condition est ignorée.
  if (hasPassive(h, 'forceDesMarees')) {
    const die = roll(6, rng);
    if (die >= 4) {
      emit(s, { type: 'text', heroId: h.id, text: 'Résiste !' });
      log(s, `${h.nom} résiste à ${nom} (${die}).`, 'condition');
      return;
    }
    log(s, `${h.nom} tente de résister à ${nom} (${die}) : raté.`, 'condition');
  }
  // Passif de rôle : le mage, le tireur, l'assassin résistent chacun à un état (1D6, 4+).
  const resist = ROLE_RESIST[nom];
  if (resist && !self && hasPassive(h, resist)) {
    const { die, success } = chanceRoll(s, h, {
      passive: resist,
      ok: { text: 'Résiste !', detail: `${h.nom} ignore ${COND_LABEL[nom]}` }, ko: { text: 'Raté', detail: `il fallait ${ROLE_NEED}+` },
    }, rng);
    if (success) { log(s, `${h.nom} résiste à ${nom} (${die}).`, 'condition'); return; }
    log(s, `${h.nom} tente de résister à ${nom} (${die}) : raté.`, 'condition');
  }
  // Veille (rôle des soutiens) : un soutien allié à 1 case (diagonales comprises) l'en protège sur 4+.
  const keeper = !self && onField(s).find((g) => g.team === h.team && g.id !== h.id && !isPawn(g) && hasPassive(g, 'roleSoutien') && diagDistance(g, h) <= 1);
  if (keeper) {
    // Veille vive (Hotaru) : sur 3+.
    const need = hasPassive(keeper, 'veilleVive') ? 3 : ROLE_NEED;
    const { die, success } = chanceRoll(s, keeper, {
      passive: 'roleSoutien', targetId: h.id, need,
      ok: { text: 'Protégé !', detail: `${h.nom} ne subit pas ${nom}` }, ko: { text: 'Raté', detail: `il fallait ${need}+` },
    }, rng);
    if (success) { log(s, `${keeper.nom} veille sur ${h.nom} : ${nom} ne prend pas (${die}).`, 'condition'); return; }
    log(s, `${keeper.nom} tente de protéger ${h.nom} de ${nom} (${die}) : raté.`, 'condition');
  }
  emit(s, { type: 'cond', heroId: h.id, nom });
  if (COUNTED_CONDITIONS.includes(nom)) {
    h.condCount = { ...h.condCount, [nom]: (h.condCount?.[nom] ?? 0) + 1 };
    if (condResistant(h, nom)) log(s, `${h.nom} a subi ${nom} ${COND_RESIST_AFTER} fois : il y résiste désormais.`, 'condition');
  }
  if (def.instant) {
    // Épuisement : -1 PE immédiat sur la réserve de l'équipe.
    const lost = Math.min(1, s.pe[h.team]);
    s.pe[h.team] -= lost;
    if (lost) emit(s, { type: 'pe', heroId: h.id, amount: -lost });
    log(s, `${h.nom} subit Épuisement (-1 PE pour son équipe).`, 'condition');
    return;
  }
  const n = turns ?? def.turns;
  const existing = h.conditions.find((c) => c.nom === nom);
  if (existing) { if (n) existing.turns = Math.max(existing.turns ?? 0, n); return; }
  h.conditions.push(n ? { nom, turns: n } : { nom });
  log(s, `${h.nom} subit ${nom}.`, 'condition');
}

/** Le héros se tient-il dans une nappe de miel ennemie (Mitsuki) ? Renvoie la nappe, ou undefined. */
export const honeyUnder = (s, h, cells = [h]) => (s.glyphs ?? []).find((g) => g.honey && g.team !== h.team
  && g.cells.some((c) => cells.some((p) => p.x === c.x && p.y === c.y)));

/**
 * Miel (Mitsuki) : l'ennemi qui passe par une nappe (`cells` : son chemin) ou s'y trouve est englué, -2 MOUV
 * jusqu'à la fin de sa prochaine activation. Un seul malus de miel à la fois.
 */
export function stickHoney(s, h, cells = [h]) {
  const g = honeyUnder(s, h, cells);
  if (!g || !h.alive || h.mods.some((m) => m.src === g.name)) return false;
  addMod(s, h, { stat: 'MOUV', v: g.mouv ?? -2, until: 'next', src: g.name });
  emit(s, { type: 'text', heroId: h.id, text: 'Englué' });
  log(s, `${h.nom} s'englue dans ${g.name} (${g.mouv ?? -2} MOUV).`, 'info', { heroId: h.id });
  return true;
}

/**
 * Péage (Sirius) : un ennemi qui entre dans la barrière, ou qui y commence son activation, perd 1 PV (une fois par tour
 * de jeu et par héros) ; la première fois du tour, son équipe subit aussi l'Épuisement (-1 PE), une seule fois même si
 * plusieurs ennemis passent.
 */
export function payToll(s, h, cells = [h], rng = Math.random) {
  if (!h.alive || isPawn(h)) return false;
  const g = (s.glyphs ?? []).find((z) => z.toll && z.team !== h.team && z.cells.some((c) => cells.some((p) => p.x === c.x && p.y === c.y)));
  if (!g || g.paid?.[h.id] === s.tdj) return false;
  g.paid = { ...(g.paid ?? {}), [h.id]: s.tdj };
  const owner = s.heroes.find((o) => o.id === g.owner);
  emit(s, { type: 'text', heroId: h.id, text: 'Péage' });
  log(s, `${h.nom} passe le ${g.name} : -1 PV.`, 'attack', { heroId: h.id });
  damage(s, h, 1, 0, owner);
  if (h.alive && g.peTdj !== s.tdj) { g.peTdj = s.tdj; addCondition(s, h, 'Epuisement', undefined, rng); }
  return true;
}

/**
 * Ajoute un bonus/malus temporaire.
 * until : 'tdj' (fin du tour de jeu), 'activation' (fin de l'activation en cours du héros),
 *         'next' (fin de la prochaine activation du héros — malus infligés aux ennemis).
 */
export function addMod(s, h, { stat, v, scope, until = 'tdj', src }) {
  h.mods.push({ stat, v, scope, until, src });
  // Un bonus (pas un malus) est annoncé à l'interface : son d'amélioration.
  if (v > 0) emit(s, { type: 'buff', heroId: h.id, stat, v });
}

/** Une passive « déclenchée » ne peut servir qu'une fois par tour de jeu. */
export function triggerPassive(h, id) {
  if (!hasPassive(h, id) || h.passiveUsed.includes(id) || !h.alive) return false;
  h.passiveUsed.push(id);
  return true;
}

// ---------------------------------------------------------------------------
// Déplacements forcés
// ---------------------------------------------------------------------------

/** Inébranlable (Brumin) : aucun ennemi ne peut le repousser, l'attirer ni le déplacer. */
// Insensible au charme (Ernest) : même effet.
// À contre-courant (Onu) : même effet.
export const unmovable = (h, by) => (hasPassive(h, 'inebranlable') || hasPassive(h, 'insensibleCharme') || hasPassive(h, 'aContreCourant')) && (!by?.team || by.team !== h.team);

/** Place un héros sur une case (sans contrôle) et casse ses engagements. */
export function relocate(s, h, x, y, kind = 'forced') {
  if (h.x === x && h.y === y) return;
  const from = { x: h.x, y: h.y };
  breakEngagements(s, h);
  h.x = x; h.y = y;
  // Quipu des Qomirs : repoussé, tiré ou aspiré par un autre, il perd son dernier nœud (sauf Rumi tant qu'il a de l'armure).
  if (h.knots?.length && ['push', 'pull', 'forced'].includes(kind) && s.activeHeroId !== h.id && !(hasPassive(h, 'jadeEpais') && h.arm > 0)) {
    h.knots = h.knots.slice(0, -1);
    emit(s, { type: 'text', heroId: h.id, text: 'Nœud défait' });
  }
  emit(s, { type: 'move', heroId: h.id, path: [from, { x, y }], kind });
}

/** Repousse `h` de `n` cases en s'éloignant de `from` (s'arrête sur un obstacle). */
export function push(s, h, from, n) {
  if (unmovable(h, from)) return 0;
  const dx = h.x - from.x, dy = h.y - from.y;
  const [sx, sy] = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx) || 1, 0] : [0, Math.sign(dy) || 1];
  let { x, y } = h, moved = 0;
  const blocked = blockedCells(s, h.id);
  while (moved < n && inBounds(s.map, x + sx, y + sy) && !blocked.has(key(x + sx, y + sy))) {
    x += sx; y += sy; moved++;
  }
  relocate(s, h, x, y, 'push');
  return moved;
}

/** Fait glisser `h` de `n` cases dans la direction (sx, sy). */
export function slide(s, h, sx, sy, n) {
  let { x, y } = h;
  const blocked = blockedCells(s, h.id);
  for (let i = 0; i < n && inBounds(s.map, x + sx, y + sy) && !blocked.has(key(x + sx, y + sy)); i++) { x += sx; y += sy; }
  relocate(s, h, x, y, 'flee');
}

/** Cases libres adjacentes à `c`, triées par proximité avec `near`. */
export function freeAdjacent(s, c, near, exceptId = null) {
  const blocked = blockedCells(s, exceptId);
  return DIRS.map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy }))
    .filter((p) => inBounds(s.map, p.x, p.y) && !blocked.has(key(p.x, p.y)))
    .sort((a, b) => distance(a, near) - distance(b, near));
}

/** Cases libres autour de `c`, diagonales comprises, triées par proximité avec `near` (à égalité, de face d'abord). */
export function freeAround(s, c, near, exceptId = null) {
  const blocked = blockedCells(s, exceptId);
  const far = (p) => (p.x - near.x) ** 2 + (p.y - near.y) ** 2;
  return [...DIRS, [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy }))
    .filter((p) => inBounds(s.map, p.x, p.y) && !blocked.has(key(p.x, p.y)))
    .sort((a, b) => far(a) - far(b) || distance(a, c) - distance(b, c));
}

/** Recul automatique : la case atteignable (≤ n) la plus éloignée des ennemis. */
export function autoRetreat(s, h, n) {
  const reach = reachableCells(s.map, h, n, blockedCells(s, h.id));
  const foes = enemiesOf(s, h);
  let best = null, bestScore = foes.length ? Math.min(...foes.map((f) => distance(f, h))) : 0;
  for (const c of reach.values()) {
    const score = Math.min(...foes.map((f) => distance(f, c)));
    if (score > bestScore) { best = c; bestScore = score; }
  }
  if (best) relocate(s, h, best.x, best.y, 'retreat');
  return !!best;
}
