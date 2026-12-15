/**
 * Progression du joueur : rangs (selon le niveau) et livre des hauts faits.
 *
 * Un haut fait est débloqué une fois pour toutes et rapporte de l'XP de compte (en plus des duels et des leçons).
 *  - Les leçons du didacticiel donnent les leurs (src/tutorial/lessons.js, `reward.feat`) : on les lit dans les
 *    leçons terminées, rien à enregistrer ; leur XP est déjà comptée par la leçon.
 *  - Les autres se gagnent en fin de duel contre l'IA (duelFeats) et sont gardés avec le profil : dans le
 *    navigateur en invité, sur le compte une fois connecté (une seule écriture par partie, avec le bilan).
 *  - `soon` : prévus pour des modes à venir (duel en ligne, campagne), affichés verrouillés.
 *
 * Icônes : src/assets/icons/hauts-faits/<id>.png et src/assets/icons/rangs/<id>.png (docs/prompts-progression.md) ;
 * un médaillon dessiné les remplace tant qu'elles manquent.
 */
import { LESSONS } from '../tutorial/lessons.js';
import { roundSummary } from '../engine/game.js';
import { FACTIONS_INFO } from '../data/factionsInfo.js';

/** Rangs : le titre du joueur selon son niveau (100 XP par niveau). */
export const RANKS = [
  { id: 'recrue', name: 'Recrue', from: 1 },
  { id: 'ecuyer', name: 'Écuyer', from: 5 },
  { id: 'chevalier', name: 'Chevalier', from: 10 },
  { id: 'champion', name: 'Champion', from: 20 },
  { id: 'heros', name: 'Héros', from: 35 },
  { id: 'legende', name: 'Légende', from: 50 },
];
export const rankOf = (level) => [...RANKS].reverse().find((r) => level >= r.from) ?? RANKS[0];
/** Le rang suivant et le niveau qui l'ouvre, ou null au dernier rang. */
export const nextRank = (level) => RANKS.find((r) => r.from > level) ?? null;

/** Catégories du livre, dans l'ordre d'affichage. */
export const FEAT_GROUPS = [
  { id: 'apprentissage', name: 'Apprentissage', hint: 'Les leçons du didacticiel.' },
  { id: 'duels', name: 'Duels contre l\'IA', hint: 'Victoires et constance.' },
  { id: 'exploits', name: 'Exploits', hint: 'Les coups d\'éclat d\'une partie.' },
  { id: 'factions', name: 'Factions', hint: 'Une victoire avec chaque faction.' },
  { id: 'bientot', name: 'À venir', hint: 'Avec le duel en ligne et la campagne.' },
];

const FACTION_IDS = Object.keys(FACTIONS_INFO);
const slug = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');

/**
 * Le livre des hauts faits : { id, name, desc, group, xp, soon? }. Les identifiants sont gardés sur les comptes :
 * ne jamais en renommer un.
 */
export const FEATS = [
  ...LESSONS.filter((l) => l.reward?.feat).map((l) => ({
    id: `lecon-${l.id}`, name: l.reward.feat, desc: `Terminer la leçon « ${l.title} ».`, group: 'apprentissage', xp: 0, lesson: l.id, lessonXp: l.reward.xp ?? 0,
  })),
  { id: 'premiere-victoire', name: 'Baptême du feu', desc: 'Gagner un premier duel contre l\'IA.', group: 'duels', xp: 20 },
  { id: 'victoire-facile', name: 'Échauffement', desc: 'Gagner un duel contre l\'IA en Facile.', group: 'duels', xp: 10 },
  { id: 'victoire-normal', name: 'À armes égales', desc: 'Gagner un duel contre l\'IA en Normal.', group: 'duels', xp: 20 },
  { id: 'victoire-difficile', name: 'Briseur de machines', desc: 'Gagner un duel contre l\'IA en Difficile.', group: 'duels', xp: 50 },
  { id: 'duels-10', name: 'Habitué de l\'arène', desc: 'Jouer 10 duels contre l\'IA.', group: 'duels', xp: 20 },
  { id: 'victoires-10', name: 'Vétéran', desc: 'Gagner 10 duels contre l\'IA.', group: 'duels', xp: 30 },
  { id: 'victoires-50', name: 'Champion de l\'arène', desc: 'Gagner 50 duels contre l\'IA.', group: 'duels', xp: 80 },
  { id: 'victoires-100', name: 'Légende vivante', desc: 'Gagner 100 duels contre l\'IA.', group: 'duels', xp: 150 },
  { id: 'sans-egratignure', name: 'Sans une égratignure', desc: 'Gagner sans perdre un seul héros.', group: 'exploits', xp: 40 },
  { id: 'dernier-debout', name: 'Dernier debout', desc: 'Gagner avec un seul héros encore debout.', group: 'exploits', xp: 30 },
  { id: 'tour-de-force', name: 'Tour de force', desc: 'Mettre 3 ennemis hors de combat dans un même tour de jeu.', group: 'exploits', xp: 40 },
  { id: 'massacre', name: 'Fléau de l\'arène', desc: 'Un même héros met 3 ennemis hors de combat dans la partie.', group: 'exploits', xp: 30 },
  { id: 'ange-gardien', name: 'Ange gardien', desc: 'Soigner 30 PV ou plus dans une partie.', group: 'exploits', xp: 20 },
  { id: 'eclair', name: 'Éclair', desc: 'Gagner par K.O. en 3 tours de jeu ou moins.', group: 'exploits', xp: 40 },
  { id: 'aux-points', name: 'Aux points', desc: 'Gagner aux points, à la fin du dernier tour.', group: 'exploits', xp: 20 },
  { id: 'porte-etendard', name: 'Porte-étendard', desc: 'Planter la bannière adverse sur sa base.', group: 'exploits', xp: 30 },
  ...FACTION_IDS.map((f) => ({
    id: `faction-${slug(f)}`, name: `Fierté ${FACTIONS_INFO[f].nom}`, desc: `Gagner un duel avec une équipe ${FACTIONS_INFO[f].nom}.`, group: 'factions', xp: 15, faction: f,
  })),
  { id: 'grand-voyageur', name: 'Grand voyageur', desc: 'Gagner avec chacune des factions.', group: 'factions', xp: 100 },
  { id: 'en-ligne-1', name: 'Premier adversaire', desc: 'Jouer un premier duel en ligne.', group: 'bientot', xp: 20, soon: true },
  { id: 'en-ligne-victoire', name: 'Gloire publique', desc: 'Gagner un duel en ligne.', group: 'bientot', xp: 40, soon: true },
  { id: 'campagne', name: 'Conquérant', desc: 'Terminer la campagne.', group: 'bientot', xp: 150, soon: true },
];
const BY_ID = new Map(FEATS.map((f) => [f.id, f]));
export const featById = (id) => BY_ID.get(id);

/** Hauts faits débloqués : ceux gardés avec le profil, plus ceux des leçons terminées. */
export function unlockedFeats(stored = [], doneLessons = []) {
  const ids = new Set(stored.filter((id) => BY_ID.has(id)));
  for (const f of FEATS) if (f.lesson && doneLessons.includes(f.lesson)) ids.add(f.id);
  return ids;
}

/** XP rapportée par des hauts faits (les leçons comptent déjà la leur). */
export const featsXp = (ids) => [...ids].reduce((n, id) => n + (BY_ID.get(id)?.xp ?? 0), 0);

/**
 * Hauts faits gagnés à la fin d'un duel contre l'IA (s : la partie terminée).
 * `me` : le camp du joueur ; `level` : niveau de l'IA ; `totals` : son bilan après ce duel ({ games, wins }) ;
 * `owned` : ceux qu'il a déjà. Renvoie les identifiants nouvellement gagnés.
 */
export function duelFeats(s, { me, level, totals, owned = new Set() }) {
  const won = s.winner === me;
  const got = new Set();
  const mine = s.heroes.filter((h) => h.team === me && !h.decoy && !h.minion);
  if (totals.games >= 10) got.add('duels-10');
  if (won) {
    got.add('premiere-victoire');
    if (level === 'facile') got.add('victoire-facile');
    if (level === 'normal') got.add('victoire-normal');
    if (level === 'difficile') got.add('victoire-difficile');
    if (totals.wins >= 10) got.add('victoires-10');
    if (totals.wins >= 50) got.add('victoires-50');
    if (totals.wins >= 100) got.add('victoires-100');
    const standing = mine.filter((h) => h.alive).length;
    if (mine.length && standing === mine.length) got.add('sans-egratignure');
    if (standing === 1 && mine.length > 1) got.add('dernier-debout');
    if (s.endReason === 'points') got.add('aux-points');
    else if (s.tdj <= 3) got.add('eclair');
    const factions = new Set(mine.map((h) => h.faction));
    if (factions.size === 1) {
      const f = [...factions][0];
      const id = `faction-${slug(f)}`;
      if (BY_ID.has(id)) got.add(id);
    }
  }
  // Exploits de la partie (gagnée ou non).
  for (const round of Object.values(s.roundStats ?? {})) {
    const kills = mine.reduce((n, h) => n + (round[h.id]?.kills ?? 0), 0);
    if (kills >= 3) got.add('tour-de-force');
  }
  const { heroes } = roundSummary(s);
  const mineStats = heroes.filter((e) => e.hero.team === me);
  if (mineStats.some((e) => e.stats.kills >= 3)) got.add('massacre');
  if (mineStats.reduce((n, e) => n + e.stats.healed, 0) >= 30) got.add('ange-gardien');
  if (Object.values(s.banners ?? {}).some((b) => b.state === 'captured' && b.heldBy === me)) got.add('porte-etendard');
  // Grand voyageur : toutes les factions, en comptant celle de ce duel.
  const all = new Set([...owned, ...got]);
  if (FACTION_IDS.every((f) => all.has(`faction-${slug(f)}`))) got.add('grand-voyageur');
  return [...got].filter((id) => !owned.has(id));
}
