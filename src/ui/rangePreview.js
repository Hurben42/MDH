/**
 * Aperçu des portées d'un héros depuis une case (la sienne, ou la case de déplacement survolée) :
 * portée du tir ou de l'attaque magique, et de chaque compétence encore jouable ce tour qui a une portée
 * (hors corps à corps et charges à portée de MOUV). Sert à choisir où s'arrêter avant de bouger.
 *
 * Renvoie `{ rings, targets }` :
 * - rings : [{ radius, cells: [{x,y}], color, labels: [string] }], une entrée par rayon (les actions de même
 *   portée sont regroupées), du plus grand au plus petit ;
 * - targets : Map<heroId, color> des ennemis réellement atteignables (portée et ligne de vue) depuis la case.
 */
import { diagDistance, hasLineOfSight, isObstacle } from '../engine/grid.js';
import { sightBlockers, castsMagic, effStat, enemiesOf, getHero, isEngaged, rangedStat, attackDist } from '../engine/core.js';
import { skillDef, skillRangeCells, skillTargets, skillBlocker } from '../engine/skills.js';
import { rangedCost } from '../engine/game.js';

import { GROUND_COLOR, skillGroundColor } from './heroUi.js';

/** Couleurs des contours, celles des cases au sol : tir rouge, attaque magique violette, compétence selon son état. */
const SHOT_COLOR = GROUND_COLOR.attack, SPELL_COLOR = GROUND_COLOR.magic;

/** Le héros pourrait-il encore lancer cette compétence ce tour (sans regarder les cibles) ? */
function skillPlayable(s, h, index, def) {
  if (!def || def.manual || def.target === 'self') return false;
  if (def.passive && !def.activePassive) return false;
  if (def.range === 'CAC' || def.range === 'MOUV') return false;
  if (h.unlocked && !h.unlocked.includes(index)) return false;
  if (def.activePassive ? h.passiveUsed.includes(def.comp.nom) : h.skillsUsed.includes(index)) return false;
  return s.pe[h.team] >= def.cost;
}

export function rangesFrom(s, h, cell) {
  const empty = { rings: [], targets: new Map() };
  if (!h || h.ran) return empty;
  // Le héros posé sur la case visée (les autres héros restent où ils sont pour la ligne de vue).
  const at = { ...h, x: cell.x, y: cell.y };
  const s2 = { ...s, heroes: s.heroes.map((o) => (o.id === h.id ? at : o)) };
  // Les héros gênent le tir, pas l'attaque magique ni les compétences.
  const blockers = sightBlockers(s2, { heroes: !castsMagic(h) });
  const entries = []; // { radius, label, cells, targets: [id] }

  // Tir ou attaque magique : DIST pour la portée, TIR ou SORT pour les dés ; pas si engagé au CàC.
  const dist = attackDist(s, h);
  if (!h.attacked && !isEngaged(h) && dist > 0 && effStat(h, rangedStat(h)) > 0 && s.pe[h.team] >= rangedCost(h)) {
    const cells = [];
    for (let x = Math.max(0, at.x - dist); x <= Math.min(s.map.width - 1, at.x + dist); x++) {
      for (let y = Math.max(0, at.y - dist); y <= Math.min(s.map.height - 1, at.y + dist); y++) {
        if (!isObstacle(s.map, x, y)) cells.push({ x, y });
      }
    }
    const targets = enemiesOf(s2, at)
      .filter((e) => !e.invisible && diagDistance(at, e) <= dist && hasLineOfSight(at, e, blockers))
      .map((e) => e.id);
    const magic = castsMagic(h);
    entries.push({ radius: dist, label: magic ? 'Attaque magique' : 'Tir', color: magic ? SPELL_COLOR : SHOT_COLOR, cells, targets });
  }

  h.competences.forEach((comp, index) => {
    const def = skillDef(h, index);
    if (!skillPlayable(s, h, index, def)) return;
    // Shado : D'ombre en ombre et Bond d'ombre ne partent que d'une nappe, pas de portée à montrer sinon.
    if ((def.shadowStep || def.needsShadow) && skillBlocker(s2, at, index)) return;
    const cells = skillRangeCells(s2, at, index);
    if (!cells.length) return;
    const radius = Math.max(...cells.map((c) => diagDistance(at, c)));
    const found = ['cell', 'freeCell'].includes(def.target) ? [] : skillTargets(s2, at, index);
    const targets = found.filter((id) => getHero(s2, id)?.team !== h.team);
    const color = skillGroundColor(def);
    entries.push({ radius, label: comp.nom, color, skill: true, cells, targets });
  });

  // Regroupement par rayon : un seul contour par portée, avec tous ses libellés.
  const byRadius = new Map();
  for (const e of entries) {
    const r = byRadius.get(e.radius) ?? { radius: e.radius, color: e.color, cells: new Map(), labels: [], targets: [] };
    e.cells.forEach((c) => r.cells.set(`${c.x},${c.y}`, c));
    r.labels.push(e.label);
    r.targets.push(...e.targets);
    byRadius.set(e.radius, r);
  }
  const rings = [...byRadius.values()]
    .sort((a, b) => b.radius - a.radius)
    .map((r) => ({ ...r, cells: [...r.cells.values()] }));
  // Chaque ennemi prend la couleur de la plus petite portée qui l'atteint (la plus contraignante).
  const targets = new Map();
  for (const r of rings) r.targets.forEach((id) => targets.set(id, r.color));
  return { rings, targets };
}
