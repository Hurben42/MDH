/**
 * Shado, les chats de l'ombre (docs/faction-shado.md).
 *
 * - Nappes d'ombre (`s.shadows` : { id, team, x, y, owner, until, seq }) : la case que quitte un Shado qui marche en
 *   devient une (une par activation) ; quelques compétences en posent d'autres. Elles durent jusqu'à la fin du tour de
 *   jeu suivant (`until`), six au plus par équipe. Un ennemi dans une nappe lance 1D de moins ; un effet de zone
 *   ennemi la dissipe.
 * - D'ombre en ombre : compétence de faction gratuite, une fois par activation (`shadowSteps`), d'une nappe à une
 *   autre nappe libre à 6 cases ou moins. Une nappe où se tient un héros est fermée.
 * - Chats gris (`grey`) : tant qu'il ne s'est pas montré, l'adversaire ne voit qu'un chat gris (affichage). Il se
 *   montre en attaquant, en lançant une compétence qui touche un ennemi ou en perdant des PV ; il redevient gris au
 *   début du tour de jeu s'il se tient dans une nappe ou si aucun ennemi n'est à son contact.
 * - Coup de la nuit : +1D à l'attaque de base depuis une nappe ou en étant encore gris.
 */
import { getHero, activeHero, onField, enemiesOf, hasPassive, log, emit, effStat, isFree } from './core.js';
import { diagDistance, inBounds, isObstacle } from './grid.js';
import { applyEffects, skillDef } from './skills.js';

export const isShado = (h) => h?.faction === 'shado';
export const SHADOW_MAX = 6;
export const SHADOW_STEP_RANGE = 6;
/** Veilleur (Fanous) : portée à laquelle il montre les invisibles à son équipe. */
const WATCH_RANGE = 3;
/** Ombre portée (Fanous) : portée de l'allié sous lequel sa lanterne projette une nappe. */
const CAST_SHADOW_RANGE = 3;

const at = (o, x, y) => o.x === x && o.y === y;
export const shadowsOf = (s, team) => (s.shadows ?? []).filter((o) => o.team === team);
export const shadowAt = (s, team, x, y) => (s.shadows ?? []).find((o) => o.team === team && at(o, x, y));

/** Pose une nappe d'ombre de `team` en (x, y). La septième efface la plus ancienne. */
export function addShadow(s, team, x, y, owner = null, until = s.tdj + 1) {
  if (x == null || !inBounds(s.map, x, y) || isObstacle(s.map, x, y)) return null;
  const old = shadowAt(s, team, x, y);
  if (old) { old.until = Math.max(old.until, until); return old; }
  s.shadowSeq = (s.shadowSeq ?? 0) + 1;
  const pool = { id: `ombre-${team}-${s.shadowSeq}`, team, x, y, owner, until, seq: s.shadowSeq };
  s.shadows = [...(s.shadows ?? []), pool];
  const mine = shadowsOf(s, team).sort((a, b) => a.seq - b.seq);
  if (mine.length > SHADOW_MAX) {
    const gone = new Set(mine.slice(0, mine.length - SHADOW_MAX).map((o) => o.id));
    s.shadows = s.shadows.filter((o) => !gone.has(o.id));
  }
  return pool;
}

/** Fin du tour de jeu : les nappes posées au tour précédent se dissipent. */
export function expireShadows(s) {
  if (s.shadows?.length) s.shadows = s.shadows.filter((o) => o.until > s.tdj);
}

/** Un effet de zone de `h` dissipe les nappes adverses qu'il touche. */
export function dissipateShadows(s, h, cells) {
  if (!s.shadows?.length || !h) return;
  const hit = new Set(cells.map((c) => `${c.x},${c.y}`));
  const gone = s.shadows.filter((o) => o.team !== h.team && hit.has(`${o.x},${o.y}`));
  if (!gone.length) return;
  s.shadows = s.shadows.filter((o) => !gone.includes(o));
  log(s, `${gone.length > 1 ? `${gone.length} nappes d'ombre se dissipent` : 'Une nappe d\'ombre se dissipe'}.`, 'info');
}

/** Grande ombre (Pashmak) : le Pashmak allié au contact de `h`, s'il y en a un. */
const bigShadow = (s, h) => onField(s).find((o) => o.team === h.team && o.id !== h.id && hasPassive(o, 'grandeOmbre') && diagDistance(o, h) <= 1);
/** Le Shado se tient-il dans une nappe de son équipe (ou contre Pashmak) ? */
export const inShadow = (s, h) => !!(h?.placed && isShado(h) && (shadowAt(s, h.team, h.x, h.y) || bigShadow(s, h)));
/** Un ennemi des Shado debout dans une de leurs nappes : il n'y voit rien (-1D). */
export const blindedByShadow = (s, h) => !!(h?.placed && (s.shadows ?? []).some((o) => o.team !== h.team && at(o, h.x, h.y)));

/** Nappes où `h` peut ressortir : celles de son équipe, libres (aucun héros dessus), à 6 cases ou moins. */
export function shadowExits(s, h) {
  if (!inShadow(s, h)) return [];
  return shadowsOf(s, h.team)
    .filter((o) => !at(o, h.x, h.y) && diagDistance(o, h) <= SHADOW_STEP_RANGE && isFree(s, o.x, o.y))
    .map((o) => ({ x: o.x, y: o.y }));
}

/** Pourquoi `h` ne peut pas passer d'ombre en ombre, ou null. */
export function shadowStepBlocker(s, h) {
  if ((h.shadowSteps ?? 0) <= 0) return 'Déjà passé d\'ombre en ombre pendant cette activation.';
  if (!inShadow(s, h)) return 'Il doit se tenir dans une nappe d\'ombre (ou contre Pashmak).';
  if (!shadowExits(s, h).length) return 'Aucune nappe libre à 6 cases ou moins.';
  return null;
}

/** Le Shado se montre : l'adversaire voit qui il est. */
export function showCat(s, h) {
  if (!h?.grey) return;
  h.grey = false;
  emit(s, { type: 'text', heroId: h.id, text: 'Démasqué' });
  log(s, `${h.nom} se montre.`, 'info', { heroId: h.id });
}
/** Le Shado redevient un chat gris pour l'adversaire. */
export function greyCat(s, h) {
  if (!h?.alive || h.grey) return;
  h.grey = true;
  emit(s, { type: 'text', heroId: h.id, text: 'Chat gris' });
  log(s, `${h.nom} redevient un chat gris.`, 'info', { heroId: h.id });
}

/** Dés en plus (ou en moins) d'une attaque de `h` sur `t` dus aux ombres. */
export function shadowDice(s, h, t, basic) {
  let n = 0;
  if (basic && isShado(h) && t && t.team !== h.team) {
    // Coup de la nuit : +1D depuis une nappe ou en étant encore gris (+1D en tout).
    if (inShadow(s, h) || h.grey) n += 1;
    // Griffes de nuit (Nakhoun) : +1D s'il est passé d'ombre en ombre pendant cette activation.
    if (h.shadowStepped && hasPassive(h, 'griffesDeNuit')) n += 1;
  }
  if (blindedByShadow(s, h)) n -= 1;
  return n;
}

/** Faux-semblant (Sayeh) : l'attaque de `h` part sur le héros le plus proche de lui, allié compris. */
export function feintTarget(s, h, t) {
  if (!h.feint || h.feint.tdj < s.tdj - 1) return t;
  delete h.feint;
  const near = onField(s).filter((o) => o.id !== h.id && !o.decoy)
    .sort((a, b) => diagDistance(a, h) - diagDistance(b, h) || (a.team === h.team ? -1 : 1) - (b.team === h.team ? -1 : 1))[0];
  if (!near || near.id === t.id) return t;
  emit(s, { type: 'text', heroId: h.id, text: 'Faux-semblant' });
  log(s, `Faux-semblant : ${h.nom} frappe ${near.nom} au lieu de ${t.nom}.`, 'skill', { heroId: h.id, targetId: near.id });
  return near;
}

/** Regard du léopard (Palang) : le Palang qui retient `h` dans son allonge ce tour de jeu, ou null. */
export function leopardLeash(s, h) {
  if (!h?.leopard || h.leopard.tdj !== s.tdj) return null;
  const p = getHero(s, h.leopard.by);
  return p?.alive && p.placed ? p : null;
}
export const leashAllows = (s, h, c) => { const p = leopardLeash(s, h); return !p || diagDistance(p, c) <= effStat(p, 'CAC'); };

/** L'action vient-elle de lancer une attaque de `heroId` (sur `targetId`) ? */
const struck = (s, heroId, targetId) => s.lastEvent?.type === 'attack' && s.lastEvent.heroId === heroId && (!targetId || s.lastEvent.targetId === targetId);

/** Les Shado placés et vivants. */
const cats = (s) => onField(s).filter(isShado);

/** Début du tour de jeu : chaque Shado dans une nappe, ou sans ennemi au contact, redevient gris. */
export function shadoNewTdj(s) {
  for (const h of cats(s)) {
    if (h.grey) continue;
    if (inShadow(s, h) || !enemiesOf(s, h).some((e) => diagDistance(e, h) <= 1)) greyCat(s, h);
  }
}

/** Début d'activation d'un Shado. */
function onActivate(s, h) {
  h.shadowSteps = 1 + (h.shadowExtra ?? 0);
  h.shadowExtra = 0;
  h.shadowLeft = false;
  h.shadowStepped = false;
  delete h.paumes;
  delete h.persianGuard;
  if (hasPassive(h, 'rosettes')) greyCat(s, h);
}

/** Fin d'activation : Ombre portée (Fanous). */
export function shadoActivationEnd(s, h) {
  if (!h.alive || !h.placed || !hasPassive(h, 'ombrePortee')) return;
  const ally = onField(s).filter((o) => o.team === h.team && o.id !== h.id && !o.decoy && diagDistance(o, h) <= CAST_SHADOW_RANGE)
    .sort((a, b) => diagDistance(a, h) - diagDistance(b, h))[0];
  if (!ally) return;
  // La case derrière l'allié, à l'opposé de la lanterne ; sinon la case libre à son contact la plus éloignée de Fanous.
  const dx = Math.sign(ally.x - h.x), dy = Math.sign(ally.y - h.y);
  const around = [];
  for (let x = ally.x - 1; x <= ally.x + 1; x++) for (let y = ally.y - 1; y <= ally.y + 1; y++) if ((x !== ally.x || y !== ally.y) && inBounds(s.map, x, y) && !isObstacle(s.map, x, y)) around.push({ x, y });
  const behind = around.find((c) => c.x === ally.x + dx && c.y === ally.y + dy && isFree(s, c.x, c.y))
    ?? around.filter((c) => isFree(s, c.x, c.y)).sort((a, b) => diagDistance(b, h) - diagDistance(a, h))[0];
  if (!behind) return;
  addShadow(s, h.team, behind.x, behind.y, h.id);
  emit(s, { type: 'text', heroId: ally.id, text: 'Ombre portée' });
  log(s, `Ombre portée : la lanterne de ${h.nom} projette une nappe d'ombre derrière ${ally.nom}.`, 'skill', { heroId: h.id });
}

/** Veilleur (Fanous) : les invisibles à 3 cases de lui sont vus de son équipe (`watchedBy`, lu par seesInvisible). */
function syncWatch(s) {
  const lamps = cats(s).filter((h) => hasPassive(h, 'veilleur'));
  for (const t of s.heroes) {
    const by = t.alive && t.invisible && lamps.find((f) => f.team !== t.team && diagDistance(f, t) <= WATCH_RANGE);
    if (by) t.watchedBy = by.team; else delete t.watchedBy;
  }
}

/** Une compétence touche-t-elle un ennemi (elle montre alors le Shado qui la lance) ? */
const hitsEnemy = (s, h, def, action) => {
  if (!def || def.shadowStep) return false;
  if (def.target === 'enemy') return true;
  const t = action.targetId ? getHero(s, action.targetId) : null;
  if (t && t.team !== h.team) return true;
  return !!def.area && ['enemies', 'all'].includes(def.area.affects) && !!def.effects?.length;
};

/** Avant l'action : ce qu'il faut savoir pour la suite (qui joue, d'où, PV des Shado, ennemis debout). */
export function shadoBefore(s, action) {
  if (s.phase !== 'BATTLE' || !s.heroes.some(isShado)) return null;
  const h = activeHero(s);
  const def = h && action.type === 'USE_SKILL' ? skillDef(h, action.index, action.variant) : null;
  return {
    logLen: s.log.length,
    heroId: h?.id ?? null,
    from: h ? { x: h.x, y: h.y } : null,
    inShadow: !!h && inShadow(s, h),
    def,
    pv: Object.fromEntries(s.heroes.filter(isShado).map((o) => [o.id, o.pv])),
    foes: h ? enemiesOf(s, h).map((e) => ({ id: e.id, x: e.x, y: e.y })) : [],
  };
}

/**
 * Journal : chaque ligne écrite par l'action retient les Shado encore gris à la fin de l'action (`grey`), pour que
 * l'écran de l'adversaire efface leurs noms et leurs compétences (src/ui/greyCats.js).
 */
export function tagGreyLog(s, q) {
  if (!q) return;
  const grey = s.heroes.filter((o) => isShado(o) && o.alive && o.grey).map((o) => o.id);
  if (!grey.length) return;
  for (let i = q.logLen; i < s.log.length; i++) s.log[i] = { ...s.log[i], grey };
}

/** Après l'action : nappes laissées, chats montrés ou regrisés, effets des compétences Shado. */
export function shadoAfter(s, action, q, rng) {
  if (!q) return;
  // Un Shado qui perd des PV se montre.
  for (const o of s.heroes) if (isShado(o) && o.alive && q.pv[o.id] != null && o.pv < q.pv[o.id]) showCat(s, o);
  const h = q.heroId ? getHero(s, q.heroId) : null;
  // Paumes jointes (Pashmak) : le premier ennemi qui l'attaque au corps à corps perd 1 PV.
  const hit = action.type === 'MELEE' && action.targetId ? getHero(s, action.targetId) : null;
  if (hit?.paumes && h && h.alive && h.team !== hit.team && struck(s, h.id, hit.id)) {
    delete hit.paumes;
    log(s, `Paumes jointes : ${h.nom} se blesse contre ${hit.nom}.`, 'skill', { heroId: hit.id, targetId: h.id });
    applyEffects(s, hit, h, [{ dmg: 1 }], rng);
  }
  if (action.type === 'ACTIVATE') {
    const a = activeHero(s);
    if (isShado(a)) onActivate(s, a);
  } else if (h && isShado(h)) after(s, h, action, q, rng);
  syncWatch(s);
}

function after(s, h, action, q, rng) {
  const t = action.targetId ? getHero(s, action.targetId) : null;
  const say = (text) => emit(s, { type: 'text', heroId: h.id, text });
  // Ombre laissée : la case qu'il quitte en marchant devient une nappe (une par activation).
  if (action.type === 'MOVE' && h.alive && q.from && (h.x !== q.from.x || h.y !== q.from.y) && !h.shadowLeft) {
    h.shadowLeft = true;
    addShadow(s, h.team, q.from.x, q.from.y, h.id);
  }
  if (action.type === 'MELEE' || action.type === 'RANGED') {
    const done = struck(s, h.id, t?.id);
    // Tir de l'ombre (Arash) : un tir depuis une nappe ne le montre pas.
    if (!(action.type === 'RANGED' && q.inShadow && hasPassive(h, 'tirDeLOmbre'))) showCat(s, h);
    if (action.type === 'MELEE' && t && done) {
      // Regard du léopard (Palang) : l'ennemi attaqué ne sort plus de son allonge ce tour de jeu.
      if (hasPassive(h, 'regardDuLeopard') && t.alive) { t.leopard = { by: h.id, tdj: s.tdj }; emit(s, { type: 'text', heroId: t.id, text: 'Regard du léopard' }); }
      // Deux sabres (Shabnam) : un second ennemi à son contact, avec 1D de moins.
      if (hasPassive(h, 'deuxSabres') && h.alive) {
        const other = enemiesOf(s, h).find((e) => e.id !== t.id && e.alive && diagDistance(e, h) <= 1 && !e.decoy);
        if (other) {
          log(s, `Deux sabres : la seconde lame de ${h.nom} frappe ${other.nom}.`, 'skill', { heroId: h.id, targetId: other.id });
          applyEffects(s, h, other, [{ strike: { kind: 'melee', extraDice: -1 } }], rng);
        }
      }
    }
    // Rebond (Shararé) : après son attaque de base, il se replace d'une case sans attaque d'opportunité.
    if (hasPassive(h, 'rebond') && h.alive && h.attacked) {
      h.bonusMove = Math.max(h.bonusMove ?? 0, 1);
      log(s, `${h.nom} : Rebond, il peut se replacer d'une case.`, 'skill', { heroId: h.id });
    }
  }
  if (action.type === 'USE_SKILL' && q.def) skillAfter(s, h, action, q, t, say);
  // Retour à l'ombre (Nakhoun) : sa victime laisse une nappe, il redevient gris et repasse d'ombre en ombre.
  if (hasPassive(h, 'retourALOmbre') && h.alive) {
    for (const f of q.foes) {
      const e = getHero(s, f.id);
      if (e && !e.alive) {
        addShadow(s, h.team, f.x, f.y, h.id);
        greyCat(s, h);
        h.shadowSteps = (h.shadowSteps ?? 0) + 1;
        log(s, `Retour à l'ombre : ${h.nom} replonge dans la nuit.`, 'skill', { heroId: h.id });
      }
    }
  }
}

function skillAfter(s, h, action, q, t, say) {
  const def = q.def;
  if (def.shadowStep) {
    h.shadowSteps = Math.max(0, (h.shadowSteps ?? 1) - 1);
    h.shadowStepped = true;
    return;
  }
  // L'ombre d'abord (Sayeh) : lancée depuis une nappe (la sienne, ou hors de sa propre portée), elle ne se montre pas.
  if (hitsEnemy(s, h, def, action) && !hiddenCast(s, h, def, action, q)) showCat(s, h);
  const ally = (o) => o.alive && o.team === h.team;
  switch (def.shadoFx) {
    case 'grey': if (t) greyCat(s, t); break;
    case 'lantern':
      for (const o of onField(s).filter((a) => ally(a) && a.id !== h.id && diagDistance(a, h) <= 3)) {
        greyCat(s, o);
        addShadow(s, h.team, o.x, o.y, h.id);
        if (!o.banner) applyEffects(s, h, o, [{ invisible: true }]);
      }
      break;
    case 'paumes': h.paumes = true; break;
    case 'stepAgain': h.shadowSteps = (h.shadowSteps ?? 0) + 1; say('Encore une ombre'); break;
    case 'mirage':
      for (const c of action.cells ?? (action.cell ? [action.cell] : [])) addShadow(s, h.team, c.x, c.y, h.id);
      h.shadowSteps = (h.shadowSteps ?? 0) + 1;
      break;
    case 'garde': h.persianGuard = true; say('Garde perse'); break;
    case 'feint':
      if (t?.alive && !hasPassive(t, 'nazar')) { t.feint = { by: h.id, tdj: s.tdj }; emit(s, { type: 'text', heroId: t.id, text: 'Faux-semblant' }); }
      break;
    case 'nightfall':
      for (const o of s.shadows ?? []) if (o.team === h.team) o.until += 1;
      for (const o of cats(s).filter((c) => c.team === h.team)) {
        greyCat(s, o);
        if (o.id === h.id) o.shadowSteps = (o.shadowSteps ?? 0) + 1; else o.shadowExtra = (o.shadowExtra ?? 0) + 1;
      }
      break;
    default:
  }
  // Ombre longue (Sayeh) : chaque compétence pose une nappe sous sa cible.
  if (hasPassive(h, 'ombreLongue') && !def.passive) {
    const spot = t ?? action.cell;
    if (spot?.x != null) addShadow(s, h.team, spot.x, spot.y, h.id);
  }
}

/**
 * L'ombre d'abord (Sayeh) : lancée depuis une nappe, la compétence ne la montre pas. Elle compte comme partie d'une
 * nappe si Sayeh s'y tient, ou si la cible est hors de sa propre portée.
 */
function hiddenCast(s, h, def, action, q) {
  if (!hasPassive(h, 'ombreDAbord')) return false;
  if (q.inShadow) return true;
  const t = action.targetId ? getHero(s, action.targetId) : null;
  const spot = t ?? action.cell;
  if (!spot) return false;
  const r = def.range === 'DIST' ? effStat(h, 'DIST') : typeof def.range === 'number' ? def.range : null;
  return r != null && diagDistance(h, spot) > r;
}

/** Les nappes d'où Sayeh peut lancer ses compétences (L'ombre d'abord). */
export const castOrigins = (s, h) => (hasPassive(h, 'ombreDAbord') ? shadowsOf(s, h.team).map((o) => ({ x: o.x, y: o.y })) : []);
