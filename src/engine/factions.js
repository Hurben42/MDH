/**
 * Mécaniques d'armée des Elfes, Nains, Kawaps et Gnomes (docs/mecaniques-factions.md) :
 *  - Elfes : Cycle des saisons, une saison par tour de jeu (celle de la Clairière sur cette arène) ;
 *  - Nains : la Forge, une jauge de chaleur de 0 à 5 par armée ;
 *  - Kawaps : Harmonie élémentaire, un élément par tour de jeu ;
 *  - Gnomes : l'Établi, une réserve de 0 à 3 rouages par armée.
 *
 * Repères posés sur les héros au début du tour de jeu (game.js, startTdj) :
 *  h.elfSeason   saison du Cycle des saisons (Elfe)
 *  h.element     élément de l'Harmonie élémentaire (Kawap)
 *  h.sunSpell    Soleil : son armée n'a pas encore lancé de compétence ce tour (1 PE de moins)
 *  h.overdrive   Surrégime (Gnome) : 'die' ou 'range', pour sa prochaine compétence de ce tour
 */
export const isElf = (h) => h?.faction === 'elfe';
export const isDwarf = (h) => h?.faction === 'nain';
export const isKawap = (h) => h?.faction === 'kawap';
export const isGnome = (h) => h?.faction === 'gnome';

// ---------------------------------------------------------------------------
// Elfes : Cycle des saisons
// ---------------------------------------------------------------------------

// `fort` : la partie de l'effet affichée en gras (comme le cycle de l'oiseau).
export const ELF_SEASONS = [
  { id: 'printemps', saison: 'Printemps', nom: 'Éclosion', effet: 'les soins de chaque Elfe rendent +1 PV', fort: '+1 PV' },
  { id: 'ete', saison: 'Été', nom: 'Sève vive', effet: 'désengagement gratuit pour chaque Elfe', fort: 'désengagement gratuit' },
  { id: 'automne', saison: 'Automne', nom: 'Feuilles mortes', effet: 'un ennemi qui attaque un Elfe à plus de 3 cases jette −1D', fort: '−1D' },
  { id: 'hiver', saison: 'Hiver', nom: 'Dormance', effet: 'une attaque ne fait pas passer un Elfe sous 1 PV (une fois par tour)', fort: '1 PV' },
];
/** Saison du cycle au tour de jeu `tdj` ; null sans Elfe. Même ordre que la Clairière : elles tombent ensemble. */
export function elfSeasonOf(s, tdj = s.tdj) {
  if (!(tdj > 0) || !s.heroes.some(isElf)) return null;
  return ELF_SEASONS[(tdj - 1) % ELF_SEASONS.length];
}
/** Feuilles mortes : à plus de 3 cases. */
export const LEAVES_RANGE = 3;

// ---------------------------------------------------------------------------
// Nains : Rancune
// ---------------------------------------------------------------------------

/** Rancune : +1 DMG par critique d'un Nain contre un ennemi marqué par son armée (h.grudge[équipe]). */
export const grudgeBonus = (h, t) => (t.team !== h.team && isDwarf(h) && h.passives?.includes('rancune') && t.grudge?.[h.team] ? 1 : 0);

// ---------------------------------------------------------------------------
// Nains : la Forge (en pause, voir FACTION_PASSIVES)
// ---------------------------------------------------------------------------

export const FORGE_MAX = 5;
/** Chaleur gagnée au plus par activation d'un Nain. */
export const FORGE_PER_ACTIVATION = 2;
export const FORGE_TIERS = [
  { id: 'chaud', at: 2, nom: 'Métal chaud', effet: 'chaque Nain relance 1D de défense raté (une fois par tour)', fort: 'relance 1D' },
  { id: 'rougi', at: 3, nom: 'Métal rougi', effet: 'chaque Nain a +1 DMG sur une attaque au corps à corps réussie (une fois par tour)', fort: '+1 DMG' },
  { id: 'coulee', at: 5, nom: 'Coulée', effet: 'au début de son activation, un Nain trempe : la chaleur retombe à 0, +2 ARMURE à chaque Nain', fort: '+2 ARMURE' },
];
export const QUENCH_ARMOR = 2;
export const forgeHeat = (s, team) => s.forge?.[team] ?? 0;
export const hasForge = (s, team) => s.heroes.some((h) => isDwarf(h) && h.team === team);

// ---------------------------------------------------------------------------
// Kawaps : Harmonie élémentaire
// ---------------------------------------------------------------------------

export const ELEMENTS = [
  { id: 'vent', nom: 'Vent', effet: '+1 MOUV pour chaque Kawap', fort: '+1 MOUV' },
  { id: 'sable', nom: 'Sable', effet: '−1 MOUV à l\'ennemi qui commence son activation au contact d\'un Kawap', fort: '−1 MOUV' },
  { id: 'orage', nom: 'Orage', effet: '+1 portée aux compétences des Kawaps', fort: '+1 portée' },
  { id: 'soleil', nom: 'Soleil', effet: 'la première compétence de l\'armée coûte 1 PE de moins', fort: '1 PE de moins' },
];
/** Compétences renforcées par leur élément (+1 DMG, ou +1 case de poussée, de zone ou de portée). */
export const ELEMENT_SKILLS = {
  vent: ['Vent violent', 'À bout de souffle', 'Bourrasque', 'Esprit du vent', 'Lance des tempêtes'],
  sable: ['Dune', 'Tempête de sable', 'Ensevelissement', 'Bac à sable'],
  orage: ['Foudre', 'Nuage d\'orage', 'Brume', 'Grande brume'],
  soleil: ['Rayon brûlant', 'Illumination', 'Purificateur'],
};
export function elementOf(s, tdj = s.tdj) {
  if (!(tdj > 0) || !s.heroes.some(isKawap)) return null;
  return ELEMENTS[(tdj - 1) % ELEMENTS.length];
}
export const skillElement = (nom) => Object.keys(ELEMENT_SKILLS).find((k) => ELEMENT_SKILLS[k].includes(nom)) ?? null;

/**
 * Renfort d'une compétence (élément du tour, Surrégime) : +1 DMG si elle blesse, sinon +1 case de poussée, de zone,
 * de MOUV donné ou retiré, sinon de portée. Renvoie une copie de la définition, marquée `boosted`.
 */
export function boostSkill(def, label) {
  const effects = def.effects?.map((e) => ({ ...e }));
  const self = def.self?.map((e) => ({ ...e }));
  const out = { ...def, effects, self, boosted: label };
  const dmg = effects?.find((e) => e.dmg);
  if (dmg) { dmg.dmg += 1; return out; }
  const strike = effects?.find((e) => e.strike);
  if (strike) { strike.strike = { ...strike.strike, dmgOnce: (strike.strike.dmgOnce ?? 0) + 1 }; return out; }
  const push = effects?.find((e) => typeof e.push === 'number');
  if (push) { push.push += 1; return out; }
  if (def.area?.r) { out.area = { ...def.area, r: def.area.r + 1 }; return out; }
  if (def.area?.length) { out.area = { ...def.area, length: def.area.length + 1 }; return out; }
  const mouv = [...(effects ?? []), ...(self ?? [])].find((e) => e.mod?.stat === 'MOUV');
  if (mouv) { mouv.mod = { ...mouv.mod, v: mouv.mod.v + Math.sign(mouv.mod.v) }; return out; }
  return { ...out, rangeBonus: (def.rangeBonus ?? 0) + 1 };
}

/** Les compétences qui ont une portée (ni sur soi, ni au corps à corps) : l'Orage et le Surrégime les allongent. */
export const hasReach = (def) => def.target !== 'self' && def.range != null && def.range !== 'CAC';

// ---------------------------------------------------------------------------
// Gnomes : l'Établi
// ---------------------------------------------------------------------------

export const COGS_MAX = 3;
export const BENCH = [
  { id: 'reparation', cogs: 1, nom: 'Réparation', effet: '+2 ARMURE (sans dépasser le maximum) et fin d\'Immobilisation, pour lui ou un Gnome au contact' },
  { id: 'surregime', cogs: 2, nom: 'Surrégime', effet: 'sa prochaine compétence de ce tour a +1D ou +1 case de portée' },
  { id: 'remise', cogs: 3, nom: 'Remise à neuf', effet: 'l\'armée regagne 2 PE pour ce tour de jeu' },
];
export const REPAIR_ARMOR = 2;
export const REFIT_PE = 2;
export const cogsOf = (s, team) => s.cogs?.[team] ?? 0;
export const hasBench = (s, team) => s.heroes.some((h) => isGnome(h) && h.team === team);
/** +n rouages pour l'armée (plafond 3). Renvoie le nombre gagné. */
export function gainCogs(s, team, n) {
  const before = cogsOf(s, team), after = Math.min(COGS_MAX, before + n);
  s.cogs = { A: 0, B: 0, ...s.cogs, [team]: after };
  return after - before;
}
