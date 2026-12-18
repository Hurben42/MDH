/** Aides d'affichage des héros : catégories de compétences (couleur des icônes) et liste des états actifs. */
import { CONDITION_STYLE, CRATE_STYLE, POLARITY_COLOR } from './constants';
import { COUNTED_CONDITIONS, COND_RESIST_AFTER, CONDITIONS, dotOf } from '../engine/core.js';
import { BISON_NAME, HANDS_NAME, OMENS, STORM_NAME, TIDE } from '../engine/game';

/** États venus d'un événement d'arène : leur icône (src/assets/icons/arenes/). */
const ARENA_SRC_ICON = { [BISON_NAME]: 'arenes/bison', [HANDS_NAME]: 'arenes/mains', [TIDE.souffle.nom]: 'arenes/souffle', [STORM_NAME]: 'arenes/tempete', [OMENS.aigle.nom]: 'arenes/aigle' };

/** Code couleur des icônes (même code que docs/prompts-icones.md). */
/** Couleur du symbole de chaque étoile des Kosmo (docs/prompts-kosmo.md) : son bout du trait, son nom dans les infobulles. */
export const STAR_RGB = {
  Vega: '240, 240, 255', Altaïr: '70, 220, 140', Rigel: '255, 80, 80', Sirius: '255, 214, 64',
  Mira: '110, 225, 255', Deneb: '255, 150, 50', Algol: '90, 150, 255', Wezen: '14, 8, 22',
};

/** Ciel étoilé des Kosmo : bonus (alliés) et malus (ennemis) selon le nombre d'étoiles en jeu. */
const STAR_UP = ['+1 MOUV', '+1 MOUV, +1D SORT', '+1 MOUV, +1D SORT, +1D ATT'];
const STAR_DOWN = ['−1 MOUV', '−1 MOUV, −1D SORT', '−1 MOUV, −1D SORT, −1D ATT'];

export const CATEGORY_STYLE = {
  damage: { bg: '#8f1d2c', glyph: '⚔️', label: 'Dégâts' },
  magic: { bg: '#6d28b8', glyph: '✨', label: 'Magie' },
  fire: { bg: '#b4440f', glyph: '🔥', label: 'Feu' },
  poison: { bg: '#3d4a16', glyph: '🧪', label: 'Poison / saignement' },
  control: { bg: '#2e2a78', glyph: '⛓️', label: 'Contrôle' },
  buff: { bg: '#946a0c', glyph: '✊', label: 'Bonus' },
  move: { bg: '#0f6b66', glyph: '👣', label: 'Mouvement' },
  support: { bg: '#0b6b4c', glyph: '💚', label: 'Soutien' },
  stealth: { bg: '#4a1f86', glyph: '👻', label: 'Furtivité' },
  passive: { bg: '#232a36', glyph: '✦', label: 'Passif', framed: true },
};

export const ACTION_CATEGORY = { move: 'move', melee: 'damage', ranged: 'damage', magic: 'magic', run: 'move', disengage: 'control', heal: 'support' };

/**
 * Catégorie d'une compétence pas encore codée (héros « bientôt ») : devinée d'après le texte de sa carte, pour que
 * l'arbre des talents ne la range pas parmi les passifs.
 */
function guessCategory(comp) {
  if (!comp || comp.pe === 'Passif') return 'passive';
  const t = `${comp.nom} ${comp.description ?? ''}`.toLowerCase();
  if (/invisible|furtiv/.test(t)) return 'stealth';
  if (/brûlure|feu\b|flamme/.test(t)) return 'fire';
  if (/allié|soign|\+\d+ pv|récupère/.test(t)) return 'support';
  if (/poison|saignement/.test(t)) return 'poison';
  if (/immobilis|aveugl|déplace|recule|attire|repousse/.test(t)) return 'control';
  if (/-\d+ pv|attaque|dégâts/.test(t)) return 'damage';
  if (/mouv|vole|saut|téléport/.test(t)) return 'move';
  return 'buff';
}

/** Catégorie d'une compétence à partir de sa définition de jeu (src/engine/skillDefs.js). */
export function skillCategory(def) {
  if (def?.pending) return guessCategory(def.comp);
  if (!def || def.manual || (def.passive && !def.activePassive)) return 'passive';
  const eff = [...(def.effects ?? []), ...(def.variants ?? []).flatMap((v) => v.effects ?? [])];
  const self = def.self ?? [];
  const has = (pred) => eff.some(pred);
  if (self.some((e) => e.invisible) || has((e) => e.invisible)) return 'stealth';
  if (has((e) => e.cond === 'Brûlure')) return 'fire';
  if (['ally', 'allyOrSelf'].includes(def.target) || def.area?.affects === 'allies' || has((e) => e.heal || e.cleanse)) return 'support';
  if (has((e) => e.cond === 'Poison' || e.cond === 'Saignement')) return 'poison';
  if (has((e) => e.dmg || e.strike || e.ko)) return 'damage';
  if (has((e) => e.cond || e.push || e.pull) || def.moveTarget) return 'control';
  if (def.leap || def.escape || self.some((e) => e.bonusMove || e.mod?.stat === 'MOUV')) return 'move';
  return 'buff';
}

/**
 * Couleurs des cases au sol (portées, zones, cibles) : le déplacement en jaune, les attaques en rouge, la magie en
 * violet, le soin et le soutien en vert ; une compétence qui inflige un état prend la couleur du badge de cet état
 * (aveuglement violet, immobilisation bleu ciel pâle, brûlure orange, poison vert…).
 */
export const GROUND_COLOR = {
  move: '#facc15', attack: '#ef4444', magic: '#a855f7', support: '#22c55e', buff: '#f59e0b', stealth: '#8b5cf6',
};
const CATEGORY_GROUND = {
  damage: 'attack', fire: 'attack', poison: 'support', control: 'move', buff: 'buff', move: 'move', support: 'support',
  stealth: 'stealth', passive: 'buff',
};

/** Couleur au sol d'une compétence (hex) : l'état qu'elle inflige, sinon sa catégorie. */
export function skillGroundColor(def) {
  const eff = [...(def?.effects ?? []), ...(def?.variants ?? []).flatMap((v) => v.effects ?? [])];
  // Soin et soutien d'abord : un soin qui endort l'allié (Sommeil réparateur) reste vert.
  if (eff.some((e) => e.heal || e.cleanse) || ['ally', 'allyOrSelf'].includes(def?.target)) return GROUND_COLOR.support;
  const cond = eff.find((e) => e.cond && CONDITION_STYLE[e.cond])?.cond;
  if (cond) return CONDITION_STYLE[cond].color;
  const cat = skillCategory(def);
  // Un contrôle sans état (repousser, attirer, déplacer la cible) : bleu ciel pâle, comme l'immobilisation.
  if (cat === 'control') return CONDITION_STYLE.Immobilisation.color;
  return GROUND_COLOR[CATEGORY_GROUND[cat] ?? 'attack'];
}

/** « #rrggbb » → « r, g, b » (pour composer des rgba). */
export const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');

export const STAT_LABEL = { DMG_ONCE: 'DMG', DMG_EACH: 'DMG/dé', CRIT_DMG: 'DMG/critique', ATTACKER_ATT: 'ATT adverse', REROLL: 'relance', CAC: 'CàC', SORT_ONCE: 'aux sorts' };
export const UNTIL = { tdj: 'jusqu\'à la fin du tour', next: 'jusqu\'à la fin de sa prochaine activation', activation: 'pendant cette activation', partie: 'jusqu\'à la fin de la partie' };
/** Durées courtes (lignes d'état de la fiche). */
export const UNTIL_SHORT = { tdj: 'fin du tour', next: 'prochaine activation', activation: 'cette activation', partie: 'toute la partie' };

const nextLabel = (n) => [n.att && `+${n.att}D ATT`, n.dmgOnce && `+${n.dmgOnce} DMG`, n.dmgEach && `+${n.dmgEach} DMG/dé`, n.critBonus && `+${n.critBonus} DMG/critique`, n.critMin && n.critMin < 6 && `critique sur ${n.critMin}+`, n.conds?.length && n.conds.join(', ')]
  .filter(Boolean).join(' · ');

/** Effet court d'une condition (affiché sous son icône). */
const CONDITION_LABEL = { Immobilisation: 'Immobilisation', Aveuglement: 'Aveuglement', Epuisement: 'Épuisement' };
const CONDITION_SHORT = {
  Poison: '−1 PV/tour', Saignement: '−1 PV/tour', 'Brûlure': '−1 PV/tour',
  Immobilisation: 'MOUV 0', Aveuglement: 'Portée 0', Epuisement: '−1 PE',
};
const CONDITION_EFFECT = {
  Poison: 'Perd 1 PV à la fin de chaque tour. Supprimable pour 1 PE en fin de tour.',
  Saignement: 'Perd 1 PV à la fin de chaque tour. Supprimable pour 1 PE en fin de tour.',
  'Brûlure': 'Perd 1 PV à la fin de chaque tour. Supprimable pour 1 PE en fin de tour.',
  Immobilisation: 'Ne peut plus se déplacer.',
  Aveuglement: 'Ne peut plus tirer ni viser à distance. Au corps à corps : allonge de 1 case, et 1D6 avant d\'attaquer (il frappe sur 4+).',
  Epuisement: 'Son équipe perd 1 PE.',
};

/**
 * États actifs d'un héros : [{ key, icon, label, short, detail, tone, stat?, turns? }] ;
 * tone : 'cond' | 'buff' | 'debuff' | 'info' ; `short` = effet en quelques caractères (sous l'icône) ;
 * `ring` = couleur du cercle (POLARITY_COLOR : vert bonus, rouge malus) ; `color` = couleur propre de l'état ;
 * `stat` = statistique modifiée (icône de stat) ; `turns` = tours restants.
 */
/**
 * Icône d'un bonus ou malus de statistique : src/assets/icons/states/<stat>-bonus|malus (docs/prompts-icones.md,
 * « Icônes d'états v2 »). Les dés de tir comptent comme l'attaque, les dégâts (une fois ou par dé) partagent la leur.
 */
const MOD_ICON = {
  ATT: 'att', TIR: 'att', REROLL: 'relance', DEF: 'def', ATTACKER_ATT: 'def', MOUV: 'mouv', CAC: 'cac', DIST: 'dist',
  SORT: 'sort', SORT_ONCE: 'sort', DMG_ONCE: 'dmg', DMG_EACH: 'dmg', CRIT: 'crit', ARM: 'armure', ARMURE: 'armure', VEIL: 'veil',
};
/** Icône (icons/<faction>/<héros>-<n>) de la compétence du héros qui est la seule source d'un bonus, ou undefined. */
const plain = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ownSkillIcon = (h, srcs) => {
  const i = srcs.length === 1 ? (h.competences ?? []).findIndex((c) => c.nom === srcs[0]) : -1;
  return i < 0 ? undefined : `${plain(h.faction)}/${plain(h.nom)}-${i + 1}`;
};
export const modIconKey = (stat, v) => {
  const name = MOD_ICON[stat];
  if (!name) return undefined;
  return name === 'relance' ? 'states/relance' : `states/${name}-${v > 0 ? 'bonus' : 'malus'}`;
};

/** Accoutumance d'un état en cours (« 1 fois sur 3… »), pour sa bulle d'aide. */
function accoutumance(h, nom) {
  const n = h.condCount?.[nom] ?? 0;
  if (!COUNTED_CONDITIONS.includes(nom) || !n || n >= COND_RESIST_AFTER) return '';
  return `Déjà subi ${n} fois sur ${COND_RESIST_AFTER} : à la ${COND_RESIST_AFTER}e, il y résiste jusqu'à la fin de la partie.`;
}

export function heroStatuses(h) {
  // Un héros K.O. n'a plus aucun état : ni entrave, ni bonus, ni malus.
  if (!h.alive) return [];
  const out = h.conditions.map((c) => ({
    key: `c-${c.nom}`, icon: CONDITION_STYLE[c.nom]?.icon ?? '●', iconKey: ARENA_SRC_ICON[c.src] ?? CONDITION_STYLE[c.nom]?.iconKey, tone: 'cond', name: c.nom, turns: c.turns,
    color: CONDITION_STYLE[c.nom]?.color, ring: POLARITY_COLOR.malus,
    label: `${c.nom}${c.stacks > 1 ? ` ×${c.stacks}` : ''}${c.turns ? ` (${c.turns})` : ''}`, short: dotOf(h, c.nom) ? `−${dotOf(h, c.nom) * (c.stacks ?? 1)} PV/tour` : CONDITION_SHORT[c.nom] ?? c.nom,
    count: c.stacks > 1 ? c.stacks : undefined,
    detail: [...(c.stacks > 1 ? [`Malédiction : ${c.stacks} charges, ${dotOf(h, c.nom) * c.stacks} PV perdus à la fin du tour. 1 PE les retire toutes.`] : []), dotOf(h, c.nom) > (CONDITIONS[c.nom]?.dot ?? 0) ? CONDITION_EFFECT[c.nom].replace('Perd 1 PV', `Perd ${dotOf(h, c.nom)} PV (Bois sec)`) : CONDITION_EFFECT[c.nom], c.turns ? `${c.turns} tour(s) restant(s)` : 'Jusqu\'à suppression', accoutumance(h, c.nom)].filter(Boolean).join(' '),
  }));
  // Accoutumance : seule la résistance acquise (3/3) est un état ; elle reste jusqu'à la fin de la partie. Les
  // entraves déjà subies (1/3, 2/3) ne s'affichent pas quand elles ne sont plus actives : leur compte se lit dans la
  // bulle de l'entrave, tant qu'elle est en cours.
  for (const nom of COUNTED_CONDITIONS) {
    const n = h.condCount?.[nom] ?? 0;
    if (n < COND_RESIST_AFTER || !h.alive) continue;
    const done = n >= COND_RESIST_AFTER, label = CONDITION_LABEL[nom] ?? nom;
    out.push({
      key: `r-${nom}`, icon: done ? '🛡' : CONDITION_STYLE[nom]?.icon ?? '●', iconKey: CONDITION_STYLE[nom]?.iconKey, tone: 'info',
      ring: done ? POLARITY_COLOR.bonus : POLARITY_COLOR.neutral, color: done ? POLARITY_COLOR.bonus : POLARITY_COLOR.neutral,
      label: done ? `Résistant : ${label}` : `${label} ${n}/${COND_RESIST_AFTER}`, short: done ? 'Résistant' : `${n}/${COND_RESIST_AFTER}`,
      detail: done ? `A subi ${label} ${COND_RESIST_AFTER} fois : il n'y est plus sensible jusqu'à la fin de la partie.`
        : `${label} : ${n} fois sur ${COND_RESIST_AFTER}. À la ${COND_RESIST_AFTER}e, il y résiste jusqu'à la fin de la partie.`,
    });
  }
  if (h.exposed) out.push({ key: 'exposed', icon: '👁', iconKey: 'states/debusque', tone: 'debuff', ring: POLARITY_COLOR.malus, color: '#fecaca', label: 'Débusqué', short: 'Débusqué', detail: 'Pris dans un effet de zone ou blessé par le terrain alors qu\'il était invisible : il ne peut pas redevenir invisible avant la fin de sa prochaine activation.' });
  // Tambour de guerre (Zamba) : déjà visé ce tour de jeu par une attaque de base adverse.
  // États « porteurs » (rien n'est encore gagné ni perdu : l'effet viendra d'une attaque) : en jaune, comme l'engagement.
  if (h.drumBy && h.alive) out.push({ key: 'drum', icon: '🥁', iconKey: 'zamba/tambour-de-guerre', tone: 'info', ring: POLARITY_COLOR.neutral, color: POLARITY_COLOR.neutral, label: 'Tambour de guerre', short: '+1D adverse', detail: 'Déjà visé ce tour de jeu : chaque Zamba adverse lance **+1D** à son attaque de base contre lui · Jusqu\'à la fin du tour de jeu' });
  // Rancune (passif d'armée des Nains) : marqué jusqu'à ce qu'il tombe.
  if (h.alive && Object.values(h.grudge ?? {}).some(Boolean)) out.push({ key: 'grudge', icon: 'R', iconKey: 'nain/rancune', tone: 'debuff', ring: POLARITY_COLOR.malus, color: '#fecaca', label: 'Rancune', short: '+1 DMG par critique nain', detail: 'Il a fait un **critique** sur un Nain : chaque **critique** d\'un Nain contre lui fait **+1 DMG** · Jusqu\'à ce qu\'il tombe' });
  if (h.rosee && h.alive) out.push({ key: 'rosee', icon: '💧', iconKey: 'nain/brenna-2', tone: 'info', ring: POLARITY_COLOR.neutral, color: POLARITY_COLOR.neutral, label: 'Rosée', short: '+1 PV par critique', detail: 'Jusqu\'à la fin du tour de jeu : chaque **critique** réussi en attaquant lui rend **+1 PV**' });
  // Siphon (Zefyn) : jusqu'à la fin de sa prochaine activation.
  if (h.siphonBy && h.alive) out.push({ key: 'siphon', icon: '▼', iconKey: 'gnome/siphon', tone: 'debuff', ring: POLARITY_COLOR.malus, color: '#fecaca', label: 'Siphonné', short: 'Siphonné', detail: 'Jusqu\'à la fin de sa prochaine activation : ses critiques d\'attaque ne sont que des touches normales, et l\'XP de tous ses critiques va à Zefyn.' });
  // Lanterne du veilleur (Oktav) : l'allié à 1 case de lui, tant qu'il y reste.
  // Ohma : le contenu de sa besace, et les héros qu'elle a chargés ou court-circuités.
  if (h.battery?.length) out.push({ key: 'battery', icon: '⚡', iconKey: 'gnome/ohma-1', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#7dd3fc', label: `Besace : ${h.battery.join(', ')}`, short: `Dés gardés : ${h.battery.join(', ')}`, detail: 'Un **6** sert à **Décharge**, un **1** à **Court-circuit** ; **Surtension** les dépense tous.', count: h.battery.length });
  if (h.charge6) out.push({ key: 'charge6', icon: '⚡', iconKey: 'gnome/ohma-3', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#7dd3fc', label: 'Décharge', short: 'Prochain jet : un 6 offert', detail: 'À son **prochain jet d\'attaque**, son plus mauvais dé devient un **6**.' });
  if (h.short1) out.push({ key: 'short1', icon: '⚡', iconKey: 'gnome/ohma-4', tone: 'cond', ring: POLARITY_COLOR.malus, color: '#7dd3fc', label: 'Court-circuit', short: 'Prochain critique annulé', detail: 'Son **prochain critique** devient un **1**.' });
  if (h.glow) out.push({ key: 'glow', icon: '✦', iconKey: 'elfe/lirien-1', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#fef9c3', label: 'Aura étincelante', short: 'Aveuglement ignoré', detail: 'À 1 case de Lirièn : l\'**Aveuglement** est ignoré tant qu\'il reste dans sa lumière' });
  if (h.lantern) out.push({ key: 'lantern', icon: '▲', iconKey: 'necro/oktav-1', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bbf7d0', label: 'Lanterne du veilleur', short: '+3 PV', detail: 'À 1 case d\'Oktav : **+3 PV** au maximum et au compteur, Aveuglement ignoré · Les 3 PV repartent dès qu\'il sort de sa lumière' });
  // Caisses de Zefyn : le bonus porte la couleur de l'aura de sa caisse.
  for (const type of h.alive ? h.crateAura ?? [] : []) {
    const c = CRATE_STYLE[type];
    out.push({ key: `caisse-${type}`, icon: '▲', iconKey: c.iconKey, tone: 'buff', ring: c.color, color: c.color, label: c.label, short: c.short, detail: `${c.short}, tant qu'il reste à 2 cases ou moins de la caisse.` });
  }
  // Kosmo : ce que les étoiles donnent au héros, là où il se tient.
  if (h.starShelter) out.push({ key: 'star-shelter', icon: '✦', iconKey: 'kosmo/vega-2', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bfe0ff', label: 'Abrité', short: '+1D DEF', detail: 'Sur une étoile alliée ou sur un trait entre deux étoiles : 1 dé de défense en plus tant qu\'il y reste.' });
  if (h.starUp) out.push({ key: 'star-up', icon: '✦', iconKey: 'kosmo/vega-2', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bfe0ff', label: 'Ciel étoilé', short: STAR_UP[h.starUp - 1], detail: `Dans la zone des étoiles alliées (3 × 3 autour d'une étoile, une case de chaque côté d'un trait) : ${STAR_UP[h.starUp - 1]}. Une étoile donne le mouvement, deux le sort, trois l'attaque.` });
  if (h.starDown) out.push({ key: 'star-down', icon: '✦', iconKey: 'kosmo/vega-2', tone: 'debuff', ring: POLARITY_COLOR.malus, color: '#fecaca', label: 'Ciel étoilé', short: STAR_DOWN[h.starDown - 1], detail: `Dans la zone des étoiles ennemies (3 × 3 autour d'une étoile, une case de chaque côté d'un trait) : ${STAR_DOWN[h.starDown - 1]}. Il suffit d'en sortir.` });
  if (h.starMoon === 'pleine') out.push({ key: 'star-moon', icon: '●', iconKey: 'kosmo/lune-pleine', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bfe0ff', label: 'Pleine lune', short: '+1D tir / sort', detail: 'Dans la zone de 3 × 3 d\'une étoile alliée pendant la pleine lune : +1D à ses tirs et à ses sorts.' });
  if (h.starShine) out.push({ key: 'star-shine', icon: '✦', iconKey: 'kosmo/vega-5', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#ffe08a', label: 'Constellation', short: '+1D ATT / DEF', detail: 'Dans la zone de 3 × 3 d\'une étoile qui rayonne (Constellation de Vega) : +1D en attaque et en défense.' });
  if (h.starDim) out.push({ key: 'star-dim', icon: '✦', iconKey: 'states/ebloui', tone: 'debuff', ring: POLARITY_COLOR.malus, color: '#fecaca', label: 'Ébloui', short: '−1D DEF', detail: 'Dans la zone de 3 × 3 d\'une étoile ennemie qui rayonne (Constellation de Vega) : 1 dé de défense en moins.' });
  // Cycle de l'oiseau (Scribs) : la phase du tour de jeu, et les ailes ouvertes de Kuntur.
  if (h.bird === 'envolee') out.push({ key: 'bird', icon: '🪶', iconKey: 'scribs/cycle-envolee', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bbf7d0', label: 'Grande envolée', short: '+1 MOUV', detail: 'Cycle de l\'oiseau : +1 MOUV jusqu\'à la fin du tour de jeu.' });
  if (h.bird === 'nid') out.push({ key: 'bird', icon: '🪶', iconKey: 'scribs/cycle-nid', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bbf7d0', label: 'Garde du nid', short: '+1 ARMURE', detail: 'Cycle de l\'oiseau : +1 ARMURE jusqu\'à la fin du tour de jeu.' });
  if (h.hatch) out.push({ key: 'bird', icon: '🪶', iconKey: 'scribs/cycle-naissance', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bbf7d0', label: 'Naissance', short: '+1D', detail: 'Cycle de l\'oiseau : +1D à sa première attaque du tour de jeu.' });
  if (h.wings && h.x === h.wings.x && h.y === h.wings.y) out.push({ key: 'wings', icon: '🪽', iconKey: 'scribs/kuntur-2', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bbf7d0', label: 'Grande envergure', short: 'Protège sa zone', detail: 'Les alliés de la zone choisie (3 cases sur 2, sous le tapis de plumes) sont couverts des tirs et de la magie : sur 3+, il subit l\'attaque à leur place, avec la moitié des dés. Jusqu\'à sa prochaine activation ou son prochain déplacement.' });
  if (h.wingShield) out.push({ key: 'wing-shield', icon: '🪽', iconKey: 'states/couvert', tone: 'buff', ring: POLARITY_COLOR.bonus, color: '#bbf7d0', label: 'Grande envergure', short: 'Couvert', detail: 'Sous les ailes de Kuntur : quand un tir ou une attaque magique le vise, 1D6 ; sur 3+, Kuntur la subit à sa place, avec la moitié des dés.' });
  if (h.invisible) out.push({ key: 'invis', icon: '👻', iconKey: 'states/invisible', tone: 'info', ring: POLARITY_COLOR.bonus, color: '#e5e7eb', label: 'Invisible', short: 'Invisible', detail: 'Ne peut pas être ciblé. Redevient visible à sa prochaine activation ou en attaquant.' });
  // Course : le héros a couru ce tour de jeu (h.ran, remis à zéro au suivant).
  if (h.ran && h.alive) out.push({ key: 'ran', icon: '🏃', iconKey: 'actions/run', tone: 'info', ring: POLARITY_COLOR.neutral, color: POLARITY_COLOR.neutral, label: 'Course', short: 'A couru', detail: 'A couru ce tour-ci : plus d\'attaque ni de tir, ni de compétence qui blesse, attaque ou met un état. Seules les compétences de soutien restent possibles.' });
  // Bannière : le porteur (« Porteur de Grande Bannière ») et celui qui vient de la lâcher (« Ébranlé »).
  if (h.banner) out.push({ key: 'banner', icon: '🚩', iconKey: 'states/banniere', tone: 'info', ring: POLARITY_COLOR.neutral, color: '#ffd54a', label: 'Porteur de Grande Bannière', short: 'Bannière', detail: 'Porte la bannière adverse : ne court pas, se déplace de 5 cases au plus (moins si sa MOUV est plus basse), insensible à l\'immobilisation. La lâche s\'il passe sous la moitié de ses PV. La planter sur sa base (1 PE) donne un bonus à toute l\'équipe jusqu\'à la fin de la partie.' });
  if (h.shaken) out.push({ key: 'shaken', icon: '💫', iconKey: 'states/ebranle', tone: 'cond', ring: POLARITY_COLOR.malus, color: '#ff6b6b', label: 'Ébranlé', short: 'Ébranlé', detail: 'A lâché la bannière, trop blessé : ne peut plus la porter jusqu\'à la fin du tour suivant.' });
  if (h.engagedWith.length) out.push({ key: 'engaged', icon: '⚔️', iconKey: 'states/engage', tone: 'info', ring: POLARITY_COLOR.neutral, color: POLARITY_COLOR.neutral, label: 'Engagé', short: 'Au CàC', detail: 'Au corps à corps : désengagement nécessaire pour marcher.' });
  // Cadence de Komoh : tout ce que son aura a donné à ce héros au début du tour de jeu, en un seul état.
  if (h.cadenceAura && h.alive) {
    const c = h.cadenceAura;
    const short = ['+1 MOUV', c.arm && '+1 ARMURE', c.pv && '+1 PV'].filter(Boolean).join(', ');
    out.push({ key: 'cadence', icon: '♪', iconKey: 'kawap/cadence', tone: 'buff', ring: POLARITY_COLOR.bonus, label: `Cadence de ${c.by}`, short,
      detail: `Dans l'aura de ${c.by} au début du tour de jeu : ${short}${c.pv ? ' (soin déjà reçu)' : ''}. Jusqu'à la fin du tour de jeu.` });
  }
  // Bonus et malus de caractéristique : ceux d'une même caractéristique et de même signe s'additionnent en une seule
  // pastille (« +2 MOUV », pas deux fois « +1 MOUV »). Ceux du ciel étoilé des Kosmo ont déjà la leur, plus haut.
  const groups = new Map();
  h.mods.forEach((m) => {
    if (m.stat === 'CAC_MAX' || m.starAura || (m.src === 'Cadence' && h.cadenceAura) || !m.v) return; // plafond d'allonge (Allonge) : seul le bonus de CAC s'affiche
    // Grande envolée (cycle de l'oiseau des Scribs) : déjà sa propre pastille, plus haut.
    if (m.src === 'Grande envolée' && h.bird === 'envolee') return;
    // Esprit du renard (Elyth) : l'état porte le nom et l'icône de sa face, Jour ou Nuit, et reste à part.
    const faced = m.src === 'Esprit du renard' && h.face ? (h.face === 'nuit' ? 'Nuit' : 'Jour') : null;
    const k = `${m.stat}|${m.scope ?? ''}|${m.v > 0 ? 'up' : 'down'}|${faced ?? ''}`;
    const g = groups.get(k) ?? { stat: m.stat, scope: m.scope, faced, v: 0, mods: [] };
    g.v += m.v; g.mods.push(m);
    groups.set(k, g);
  });
  for (const [k, g] of groups) {
    const { stat, scope, faced, v, mods } = g, first = mods[0];
    const srcs = [...new Set(mods.map((m) => m.src).filter(Boolean))], untils = [...new Set(mods.map((m) => UNTIL[m.until]).filter(Boolean))];
    const label = `${faced ? `${faced} : ` : ''}${v > 0 ? '+' : ''}${v} ${STAT_LABEL[stat] ?? stat}${scope ? (scope === 'ranged' ? ' (dist.)' : ' (CàC)') : ''}`;
    out.push({
      key: `m-${k}`, icon: v > 0 ? '▲' : '▼', tone: v > 0 ? 'buff' : 'debuff', ring: POLARITY_COLOR[v > 0 ? 'bonus' : 'malus'],
      // Sans icône de caractéristique (dégâts par critique…) : celle de la compétence du héros qui donne le bonus.
      iconKey: (srcs.length === 1 && ARENA_SRC_ICON[srcs[0]]) || (faced ? `states/${h.face}` : modIconKey(stat, v) ?? ownSkillIcon(h, srcs)), stat, src: first.src, until: first.until,
      label, short: label.replace(/ \((dist\.|CàC)\)$/, ''),
      detail: [srcs.length && `Source${srcs.length > 1 ? 's' : ''} : ${srcs.join(', ')}`, untils.length === 1 && untils[0]].filter(Boolean).join(' · '),
    });
  }
  if (h.nextAttack) {
    out.push({ key: 'next', icon: '⚡', iconKey: 'states/prepare', tone: 'buff', ring: POLARITY_COLOR.bonus, label: 'Prochaine attaque', sub: 'sur la prochaine attaque', short: nextLabel(h.nextAttack) || 'Préparée', detail: `Bonus préparé pour sa prochaine attaque : ${nextLabel(h.nextAttack)}` });
  }
  return out;
}

/** Icône de statistique pour un bonus/malus (les bonus de dégâts prennent l'icône d'attaque). */
export const MOD_STAT = {
  ATT: 'att', TIR: 'tir', DEF: 'def', MOUV: 'mouv', CAC: 'cac', DIST: 'dist', SORT: 'sort', PE: 'pe',
  DMG_ONCE: 'att', DMG_EACH: 'att', ATTACKER_ATT: 'def', REROLL: 'att', SORT_ONCE: 'sort',
};

/** Héros à deux faces (Elyth) : a-t-il des compétences de jour et de nuit ? */
export const isTwoFaced = (hero) => !!hero?.competences?.some((c) => c.face);
