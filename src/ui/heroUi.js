/** Aides d'affichage des héros : catégories de compétences (couleur des icônes) et liste des états actifs. */
import { CONDITION_STYLE } from './constants';

/** Code couleur des icônes (même code que docs/prompts-icones.md). */
export const CATEGORY_STYLE = {
  damage: { bg: '#8f1d2c', glyph: '⚔️', label: 'Dégâts' },
  fire: { bg: '#b4440f', glyph: '🔥', label: 'Feu' },
  poison: { bg: '#3d4a16', glyph: '🧪', label: 'Poison / saignement' },
  control: { bg: '#2e2a78', glyph: '⛓️', label: 'Contrôle' },
  buff: { bg: '#946a0c', glyph: '✊', label: 'Bonus' },
  move: { bg: '#0f6b66', glyph: '👣', label: 'Mouvement' },
  support: { bg: '#0b6b4c', glyph: '💚', label: 'Soutien' },
  stealth: { bg: '#4a1f86', glyph: '👻', label: 'Furtivité' },
  passive: { bg: '#232a36', glyph: '✦', label: 'Passif', framed: true },
};

export const ACTION_CATEGORY = { melee: 'damage', ranged: 'damage', magic: 'damage', run: 'move', disengage: 'control', heal: 'support' };

/** Catégorie d'une compétence à partir de sa définition de jeu (src/engine/skillDefs.js). */
export function skillCategory(def) {
  if (!def || def.manual || (def.passive && !def.activePassive)) return 'passive';
  const eff = [...(def.effects ?? []), ...(def.variants ?? []).flatMap((v) => v.effects ?? [])];
  const self = def.self ?? [];
  const has = (pred) => eff.some(pred);
  if (self.some((e) => e.invisible) || has((e) => e.invisible)) return 'stealth';
  if (has((e) => e.cond === 'Brûlure')) return 'fire';
  if (['ally', 'allyOrSelf'].includes(def.target) || def.area?.affects === 'allies' || has((e) => e.heal || e.cleanse)) return 'support';
  if (has((e) => e.cond === 'Poison' || e.cond === 'Saignement')) return 'poison';
  if (has((e) => e.dmg || e.strike)) return 'damage';
  if (has((e) => e.cond || e.push || e.pull) || def.moveTarget) return 'control';
  if (def.leap || self.some((e) => e.flee || e.bonusMove || e.mod?.stat === 'MOUV')) return 'move';
  return 'buff';
}

export const STAT_LABEL = { DMG_ONCE: 'DMG', DMG_EACH: 'DMG/dé', ATTACKER_ATT: 'ATT adverse', REROLL: 'relance', CAC: 'CàC', SORT_ONCE: 'aux sorts' };
export const UNTIL = { tdj: 'jusqu\'à la fin du tour', next: 'jusqu\'à la fin de sa prochaine activation', activation: 'pendant cette activation' };
/** Durées courtes (lignes d'état de la fiche). */
export const UNTIL_SHORT = { tdj: 'fin du tour', next: 'prochaine activation', activation: 'cette activation' };

const nextLabel = (n) => [n.att && `+${n.att}D ATT`, n.dmgOnce && `+${n.dmgOnce} DMG`, n.dmgEach && `+${n.dmgEach} DMG/dé`, n.conds?.length && n.conds.join(', ')]
  .filter(Boolean).join(' · ');

/** Effet court d'une condition (affiché sous son icône). */
const CONDITION_SHORT = {
  Poison: '−1 PV/tour', Saignement: '−1 PV/tour', 'Brûlure': '−1 PV/tour',
  Immobilisation: 'MOUV 0', Aveuglement: 'Portée 0', Epuisement: '−1 PE',
};
const CONDITION_EFFECT = {
  Poison: 'Perd 1 PV à la fin de chaque tour. Supprimable pour 1 PE en fin de tour.',
  Saignement: 'Perd 1 PV à la fin de chaque tour. Supprimable pour 1 PE en fin de tour.',
  'Brûlure': 'Perd 1 PV à la fin de chaque tour. Supprimable pour 1 PE en fin de tour.',
  Immobilisation: 'Ne peut plus se déplacer.',
  Aveuglement: 'Ne peut plus tirer ni viser à distance.',
  Epuisement: 'Son équipe perd 1 PE.',
};

/**
 * États actifs d'un héros : [{ key, icon, label, short, detail, tone, stat?, turns? }] ;
 * tone : 'cond' | 'buff' | 'debuff' | 'info' ; `short` = effet en quelques caractères (sous l'icône) ;
 * `stat` = statistique modifiée (icône de stat) ; `turns` = tours restants.
 */
export function heroStatuses(h) {
  const out = h.conditions.map((c) => ({
    key: `c-${c.nom}`, icon: CONDITION_STYLE[c.nom]?.icon ?? '●', iconKey: CONDITION_STYLE[c.nom]?.iconKey, tone: 'cond', name: c.nom, turns: c.turns,
    label: `${c.nom}${c.turns ? ` (${c.turns})` : ''}`, short: CONDITION_SHORT[c.nom] ?? c.nom,
    detail: [CONDITION_EFFECT[c.nom], c.turns ? `${c.turns} tour(s) restant(s)` : 'Jusqu\'à suppression'].filter(Boolean).join(' '),
  }));
  if (h.invisible) out.push({ key: 'invis', icon: '👻', iconKey: 'states/invisible', tone: 'info', label: 'Invisible', short: 'Invisible', detail: 'Ne peut pas être ciblé. Redevient visible à sa prochaine activation ou en attaquant.' });
  if (h.engagedWith.length) out.push({ key: 'engaged', icon: '⚔️', iconKey: 'states/engage', tone: 'info', label: 'Engagé', short: 'Au CàC', detail: 'Au corps à corps : désengagement nécessaire pour marcher.' });
  h.mods.forEach((m, i) => {
    const label = `${m.v > 0 ? '+' : ''}${m.v} ${STAT_LABEL[m.stat] ?? m.stat}${m.scope ? (m.scope === 'ranged' ? ' (dist.)' : ' (CàC)') : ''}`;
    out.push({
      key: `m-${i}`, icon: m.v > 0 ? '▲' : '▼', tone: m.v > 0 ? 'buff' : 'debuff', stat: m.stat, src: m.src, until: m.until,
      label, short: label.replace(/ \((dist\.|CàC)\)$/, ''),
      detail: [m.src && `Source : ${m.src}`, UNTIL[m.until]].filter(Boolean).join(' · '),
    });
  });
  if (h.nextAttack) {
    out.push({ key: 'next', icon: '⚡', iconKey: 'states/prepare', tone: 'buff', label: 'Prochaine attaque', sub: 'sur la prochaine attaque', short: nextLabel(h.nextAttack) || 'Préparée', detail: `Bonus préparé pour sa prochaine attaque : ${nextLabel(h.nextAttack)}` });
  }
  return out;
}
