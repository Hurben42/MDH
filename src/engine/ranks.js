/**
 * Éveil des compétences (progression pendant la partie).
 *
 * - Rang d'une compétence, d'après son coût sur la carte : passive ou 1–2 PE = rang I (acquise d'office),
 *   3 PE = rang II, 4–5 PE = rang III (ultime).
 * - Au départ, le héros possède ses compétences de rang I ; s'il en a moins de deux, ses compétences
 *   les moins chères complètent jusqu'à deux.
 * - Paliers d'XP du héros : 3 XP → 1 point d'éveil (rang II) ; 6 XP → 1 point (rang II ou III) ;
 *   10 XP → 1 point (rang II ou III) et la Maîtrise (+1 PV max, soin de 2 PV).
 * - Les orbes n'éveillent pas directement : 3 orbes achètent +1 XP (boutique d'orbes), qui rapproche du palier.
 * - Un point d'éveil qui n'a qu'une seule compétence possible (ex. un seul rang II) l'éveille tout seul.
 * - Un palier sans compétence à sa portée (ex. 3 XP pour un héros sans rang II) ne donne pas de point.
 */

export const XP_TIERS = [3, 6, 10];
export const MASTERY_TIER = 10;
/**
 * Paliers d'XP d'un héros : ceux de tout le monde, sauf exception inscrite sur sa carte (`xpTiers`). Elyth : 4, 7, 10,
 * parce que son éveil jumelé lui donne deux compétences pour un point.
 */
export const tiersOf = (hero) => hero?.xpTiers ?? hero?.paliersXp ?? XP_TIERS;
export const RANK_LABEL = ['I', 'II', 'III'];

/** Coût en PE inscrit sur la carte (0 pour une passive). */
export const skillCost = (comp) => (comp?.pe === 'Passif' ? 0 : parseInt(comp?.pe, 10) || 0);

/** Rang 1, 2 ou 3 d'une compétence. */
export function skillRank(comp) {
  // `rang` sur la carte : exception au barème (Donnant donnant, 4 PE mais rang II).
  if (comp?.rang) return comp.rang;
  const c = skillCost(comp);
  return c <= 2 ? 1 : c === 3 ? 2 : 3;
}

/** Index des compétences acquises au départ (rang I, complété jusqu'à deux par les moins chères). */
export function initialUnlocked(competences = []) {
  // La compétence de faction (`faction`, rang I) est acquise en plus : elle ne compte pas dans les deux du départ.
  const all = competences.map((_, i) => i).filter((i) => !competences[i]?.faction);
  const unlocked = all.filter((i) => skillRank(competences[i]) === 1);
  const rest = all.filter((i) => !unlocked.includes(i)).sort((a, b) => skillCost(competences[a]) - skillCost(competences[b]));
  while (unlocked.length < 2 && rest.length) unlocked.push(rest.shift());
  competences.forEach((c, i) => { if (c?.faction) unlocked.push(i); });
  return unlocked.sort((a, b) => a - b);
}

/** Rang maximal qu'un point d'éveil gagné au palier `tier` peut débloquer. */
export const tierMaxRank = (tier) => (tier >= 6 ? 3 : 2);

/**
 * Un point d'éveil de rang max `max` sert-il à quelque chose pour ce héros ? Il faut une compétence encore
 * verrouillée de rang <= max (un héros sans rang II ne peut rien faire d'un point du palier de 3 XP).
 */
export const pointUsable = (hero, max) => (hero.competences ?? [])
  .some((c, i) => !hero.unlocked?.includes(i) && skillRank(c) <= max);

/** Comment débloquer une compétence verrouillée (texte pour l'interface). */
export const unlockHint = (rank, hero = null) => (rank === 3 ? `palier de ${tiersOf(hero)[1]} XP du héros` : `palier de ${tiersOf(hero)[0]} XP du héros (3 orbes achètent +1 XP)`);

/** Prochain palier d'XP non atteint (ou null). */
export const nextTier = (xp, hero = null) => tiersOf(hero).find((t) => xp < t) ?? null;

/**
 * Compétences verrouillées que le héros peut éveiller maintenant, avec un de ses points d'éveil :
 * [{ index, rank, byXp }].
 */
export function awakenOptions(hero) {
  if (!hero?.alive || !hero.unlocked) return [];
  return hero.competences
    .map((c, index) => ({ index, rank: skillRank(c) }))
    .filter(({ index }) => !hero.unlocked.includes(index))
    .map((o) => ({ ...o, byXp: (hero.awaken ?? []).some((max) => max >= o.rank) }))
    .filter((o) => o.byXp);
}
