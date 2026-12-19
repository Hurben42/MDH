/**
 * Qomirs (13e faction) : le quipu. Chaque action d'un Qomir noue un nœud de couleur sur sa cordelette :
 *   R (rouge, Inti) une attaque de base · V (vert, Pachamama) un déplacement · B (bleu, Illapa) une compétence active.
 * Il garde ses trois derniers nœuds (six pour Yupanki), d'un tour à l'autre. Quand les trois derniers forment une
 * offrande qu'il connaît, elle renforce l'action qui vient de nouer le troisième, puis ces trois nœuds se dénouent.
 * Repoussé, tiré ou aspiré par l'ennemi, il perd son dernier nœud (core.js, relocate).
 * Le moteur appelle quipuBefore puis quipuAfter autour de chaque action (game.js, applyAction).
 */
import { getHero, activeHero, onField, enemiesOf, hasPassive, log, emit } from './core.js';
import { diagDistance } from './grid.js';
import { applyEffects, skillDef } from './skills.js';

export const isQomir = (h) => h?.faction === 'qomirs';
export const KNOT_NAME = { R: 'rouge', V: 'vert', B: 'bleu' };
export const KNOT_COLOR = { R: '#e5484d', V: '#3fbf7f', B: '#4aa8ff' };

/** Offrandes communes à tous les Qomirs. */
export const COMMON_OFFERINGS = [
  { id: 'griffe', nom: 'La Griffe de Pachamama', seq: 'VVR', effet: 'l\'attaque blesse aussi chaque ennemi au contact de la cible : -1 PV' },
  { id: 'sang', nom: 'Le Sang d\'Inti', seq: 'RRB', effet: 'la compétence ne coûte aucun PE' },
  { id: 'condor', nom: 'L\'Ombre du condor', seq: 'BVR', effet: 'après l\'attaque, il devient invisible' },
];
/** Offrande propre à chaque héros (son premier passif). */
export const OWN_OFFERING = {
  Yupanki: { id: 'lames', nom: 'Les Lames d\'Inti', seq: 'RBR', effet: 'l\'attaque lance +2D' },
  Rumi: { id: 'mur', nom: 'Mur de Sacsayhuamán', seq: 'RBV', effet: 'à l\'arrivée, lui et les alliés à son contact gagnent +2 d\'armure jusqu\'à la fin du tour' },
  Tuta: { id: 'nuit', nom: 'Nuit sans lune', seq: 'VRV', effet: 'après ce déplacement, sa prochaine attaque lance +2D' },
  Wayra: { id: 'vent', nom: 'Vent des cimes', seq: 'RVR', effet: 'le tir repousse la cible de 2 cases' },
  Willka: { id: 'colere', nom: 'Colère d\'Illapa', seq: 'BBR', effet: 'la foudre saute sur l\'ennemi le plus proche de la cible (3 cases au plus) : -2 PV' },
  Killari: { id: 'faveur', nom: 'Faveur de Mama Killa', seq: 'BRB', effet: 'la compétence ne lui coûte aucun PV' },
  Sinchi: { id: 'sabot', nom: 'Coup de sabot', seq: 'BRV', effet: 'à l\'arrivée, chaque ennemi à son contact perd 1 PV' },
  Samay: { id: 'sommeil', nom: 'Sommeil de la Terre', seq: 'BBB', effet: 'la compétence touche aussi les ennemis au contact de sa cible' },
};
export const offeringsOf = (h) => (isQomir(h) ? [...COMMON_OFFERINGS, ...(OWN_OFFERING[h.nom] ? [OWN_OFFERING[h.nom]] : [])] : []);
export const knotMax = (h) => (hasPassive(h, 'sixPerles') ? 6 : 3);
export const knotsOf = (h) => h?.knots ?? [];

/** L'offrande que ce nœud terminerait (les deux derniers nœuds du héros, puis `color`), ou null. */
export function offeringWith(h, color) {
  const k = knotsOf(h);
  if (k.length < 2) return null;
  const seq = k.slice(-2).join('') + color;
  return offeringsOf(h).find((o) => o.seq === seq) ?? null;
}
/** Offrandes amorcées : celles dont les deux premiers nœuds sont déjà les deux derniers du héros (pour l'écran). */
export const offeringsAhead = (h) => ['R', 'V', 'B'].map((c) => ({ color: c, offering: offeringWith(h, c) })).filter((o) => o.offering);

export function tie(s, h, color, quiet = false) {
  if (!isQomir(h) || !h.alive) return;
  h.knots = [...knotsOf(h), color].slice(-knotMax(h));
  if (!quiet) emit(s, { type: 'text', heroId: h.id, text: `Nœud ${KNOT_NAME[color]}` });
}

const near = (a, b) => diagDistance(a, b) <= 1;
const colorOf = (s, h, action) => {
  if (action.type === 'MOVE') return 'V';
  if (action.type === 'MELEE' || action.type === 'RANGED') return 'R';
  if (action.type === 'USE_SKILL') {
    const def = skillDef(h, action.index, action.variant);
    return def && !def.passive && !def.objet ? 'B' : null;
  }
  return null;
};

/** Avant l'action : l'offrande qu'elle va terminer, et ce qu'il faut préparer pour qu'elle la renforce. */
export function quipuBefore(s, action, rng) {
  const h = s.phase === 'BATTLE' ? activeHero(s) : null;
  if (!isQomir(h)) return null;
  let color = colorOf(s, h, action);
  if (!color) return null;
  const def = action.type === 'USE_SKILL' ? skillDef(h, action.index, action.variant) : null;
  const q = { heroId: h.id, color, def, from: { x: h.x, y: h.y }, attacked: h.attacked, pe: h.peSpent };
  // Fil rouge (Yupanki) : son dernier nœud change de couleur avant que le bleu de la compétence ne se noue.
  if (def?.recolor && knotsOf(h).length) h.knots = [...h.knots.slice(0, -1), def.recolor];
  // Le Compte est bon et Inti Raymi : ce qui est compté l'est avant de nouer.
  if (def?.quipuBurst) q.burst = new Set(knotsOf(h)).size;
  if (def?.sunCount) q.suns = Math.min(3, onField(s).filter((o) => o.team === h.team && isQomir(o)).reduce((n, o) => n + knotsOf(o).filter((c) => c === 'R').length, 0));
  q.offering = def?.quipuBurst ? null : offeringWith(h, color);
  const id = q.offering?.id;
  if (id === 'sang') h.freeSkill = true;
  if (id === 'lames') applyEffects(s, h, h, [{ next: { att: 2 } }], rng);
  // Obsidienne (Tuta) : +1D à l'attaque de base tant qu'il est invisible.
  if (color === 'R' && h.invisible && hasPassive(h, 'obsidienne')) applyEffects(s, h, h, [{ next: { att: 1 } }], rng);
  q.invisible = h.invisible;
  return q;
}

/** Après l'action : le nœud se noue ; l'offrande terminée fait son effet et dénoue ses trois nœuds. */
export function quipuAfter(s, action, q, rng) {
  if (!q) return;
  const h = getHero(s, q.heroId);
  delete h.freeSkill;
  const { def, color, offering } = q;
  const t = action.targetId ? getHero(s, action.targetId) : null;
  const foes = () => enemiesOf(s, h).filter((e) => e.alive);
  const say = (text) => emit(s, { type: 'text', heroId: h.id, text });

  // Le prix du sang (Killari) : des PV en plus des PE, sauf sous la Faveur de Mama Killa.
  if (def?.blood) {
    if (offering?.id === 'faveur') log(s, `${h.nom} : Faveur de Mama Killa, aucun PV versé.`, 'skill', { heroId: h.id });
    else {
      h.pv = Math.max(1, h.pv - def.blood);
      emit(s, { type: 'damage', heroId: h.id, pv: def.blood, arm: 0, lost: { pv: def.blood, arm: 0 } });
      log(s, `${h.nom} verse son sang : -${def.blood} PV.`, 'skill', { heroId: h.id });
      // Sang versé : l'allié visé noue un nœud rouge.
      if (t && t.team === h.team && isQomir(t) && hasPassive(h, 'sangVerse')) { tie(s, t, 'R'); log(s, `Sang versé : ${t.nom} noue un nœud rouge.`, 'skill', { heroId: t.id }); }
    }
  }
  if (def?.refresh && t) { t.moved = false; log(s, `${t.nom} retrouve son déplacement.`, 'skill', { heroId: t.id }); }
  if (def?.capacocha && t) { t.capacocha = s.tdj; emit(s, { type: 'text', heroId: t.id, text: 'Capacocha' }); }
  if (def?.quipuBurst) {
    h.knots = [];
    for (const e of foes().filter((o) => diagDistance(o, h) <= 2)) applyEffects(s, h, e, [{ dmg: q.burst }, { push: 1 }], rng);
    log(s, `${h.nom} dénoue ses six nœuds : -${q.burst} PV autour de lui.`, 'skill', { heroId: h.id });
    return;
  }
  if (def?.sunCount) {
    if (q.suns) for (const e of foes().filter((o) => diagDistance(o, h) <= 6)) applyEffects(s, h, e, [{ dmg: q.suns }], rng);
    log(s, `Inti Raymi : ${q.suns} nœud(s) rouge(s), -${q.suns} PV.`, 'skill', { heroId: h.id });
  }
  if (def?.tieAllies) for (const o of onField(s).filter((a) => a.team === h.team && a.id !== h.id && isQomir(a) && near(a, h))) tie(s, o, def.tieAllies);
  // Tumis jumeaux (Yupanki) : son attaque au corps à corps frappe aussi l'ennemi placé à l'opposé.
  if (action.type === 'MELEE' && t && hasPassive(h, 'tumisJumeaux')) {
    const ox = h.x - Math.sign(t.x - q.from.x), oy = h.y - Math.sign(t.y - q.from.y);
    const opp = foes().find((e) => e.x === ox && e.y === oy && e.id !== t.id);
    if (opp) { log(s, `Tumis jumeaux : l'autre lame frappe ${opp.nom}.`, 'skill', { heroId: h.id, targetId: opp.id }); applyEffects(s, h, opp, [{ strike: { kind: 'melee' } }], rng); }
  }

  tie(s, h, color, true);
  // L'offrande dénoue ses trois nœuds ; Yupanki garde les plus anciens. Le nœud en plus d'une compétence (Demi-lune,
  // Ruade, Pas de velours) se noue ensuite : il reste.
  if (offering) h.knots = knotsOf(h).slice(0, -3);
  if (def?.knot) tie(s, h, def.knot, true);
  if (!offering) return;
  say(offering.nom);
  log(s, `Offrande de ${h.nom} : ${offering.nom}.`, 'skill', { heroId: h.id });
  switch (offering.id) {
    case 'griffe': if (t) for (const e of foes().filter((o) => o.id !== t.id && near(o, t))) applyEffects(s, h, e, [{ dmg: 1 }], rng); break;
    case 'condor': if (!h.banner) applyEffects(s, h, h, [{ invisible: true }], rng); break;
    case 'mur': for (const o of onField(s).filter((a) => a.team === h.team && near(a, h))) applyEffects(s, h, o, [{ tempArm: 2 }], rng); break;
    case 'nuit': applyEffects(s, h, h, [{ next: { att: 2 } }], rng); break;
    case 'vent': if (t?.alive) applyEffects(s, h, t, [{ push: 2 }], rng); break;
    case 'colere': {
      const e = t && foes().filter((o) => o.id !== t.id && diagDistance(o, t) <= 3).sort((a, b) => diagDistance(a, t) - diagDistance(b, t))[0];
      if (e) applyEffects(s, h, e, [{ dmg: 2 }], rng);
      break;
    }
    case 'sabot': for (const e of foes().filter((o) => near(o, h))) applyEffects(s, h, e, [{ dmg: 1 }], rng); break;
    case 'sommeil': if (t && def?.effects) for (const e of foes().filter((o) => o.id !== t.id && near(o, t))) applyEffects(s, h, e, def.effects, rng); break;
    default:
  }
}

/** L'action a-t-elle vraiment eu lieu ? (un déplacement qui n'a pas bougé le héros ne noue rien) */
export const quipuHappened = (s, action, q) => {
  if (!q) return false;
  const h = getHero(s, q.heroId);
  if (!h?.alive) return false;
  return action.type !== 'MOVE' || h.x !== q.from.x || h.y !== q.from.y;
};
