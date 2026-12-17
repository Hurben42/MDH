/**
 * Profil du joueur : pseudo, avatar, bilan des duels contre l'IA et statistiques (src/ui/stats.js). L'expérience vient des leçons du didacticiel
 * terminées et des duels joués : 100 XP par niveau.
 *
 * En invité, tout est gardé dans le navigateur (`mdh-profil`). Connecté, c'est le profil du compte, mis en cache
 * localement par src/ui/account.js (`mdh-compte`) : on le lit ici sans requête, et les changements (avatar, duel
 * terminé) sont confiés au compte, qui les envoie en une seule écriture.
 */
import { LESSONS } from '../tutorial/lessons.js';
import { doneLessons } from '../tutorial/runner.js';
import { featsXp, rankOf, unlockedFeats } from './feats.js';
import { addGame, normalizeStats } from './stats.js';

const STORE = 'mdh-profil';
const XP_PER_LEVEL = 100;
const XP_GAME = 10, XP_WIN = 25; // par duel contre l'IA joué, en plus pour une victoire

/** Portrait du profil : un héros choisi par le joueur (pour l'instant, celui par défaut). */
export const DEFAULT_AVATAR = 'Bawal';
const BLANK = { name: 'Joueur', games: 0, wins: 0, avatar: DEFAULT_AVATAR, feats: [], stats: null };

const REMOTE = 'mdh-compte';

/** Profil du compte connecté, depuis le cache local (null en invité). */
function remote() {
  try { return JSON.parse(localStorage.getItem(REMOTE))?.profile ?? null; } catch { return null; }
}

/** Profil d'invité, gardé dans ce navigateur (repris dans le compte à sa création). */
export function guestProfile() {
  try { return { ...BLANK, ...JSON.parse(localStorage.getItem(STORE)) }; } catch { return { ...BLANK }; }
}

/** Où envoyer les changements du profil d'un compte connecté (fixé par account.js). */
let remoteSink = null;
export function setRemoteSink(fn) { remoteSink = fn; }

function load() {
  const r = remote();
  if (r) return { ...BLANK, name: r.pseudo, avatar: r.avatar, games: r.games, wins: r.wins, feats: r.feats ?? [], stats: normalizeStats(r.stats), account: true };
  const g = guestProfile();
  return { ...g, stats: normalizeStats(g.stats) };
}
function save(p) {
  try { localStorage.setItem(STORE, JSON.stringify({ name: p.name, games: p.games, wins: p.wins, avatar: p.avatar, feats: p.feats ?? [], stats: p.stats ?? null })); } catch { /* stockage indisponible */ }
}

/** Change le héros du portrait. */
export function setAvatar(nom) {
  if (remote() && remoteSink) remoteSink({ avatar: nom });
  else save({ ...guestProfile(), avatar: nom });
}

/**
 * Le profil, avec son expérience, son niveau, son rang et ses hauts faits (ensemble d'identifiants, src/ui/feats.js).
 * XP : leçons terminées, duels joués et gagnés, hauts faits.
 */
export function profile() {
  const p = load();
  const done = doneLessons();
  const unlocked = unlockedFeats(p.feats ?? [], done);
  const lessonXp = LESSONS.filter((l) => done.includes(l.id)).reduce((n, l) => n + (l.reward?.xp ?? 0), 0);
  const xp = lessonXp + p.games * XP_GAME + p.wins * XP_WIN + featsXp(unlocked);
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  return { ...p, xp, level, rank: rankOf(level), unlocked, featDates: p.stats?.featDates ?? {}, xpInLevel: xp % XP_PER_LEVEL, xpPerLevel: XP_PER_LEVEL, progress: (xp % XP_PER_LEVEL) / XP_PER_LEVEL };
}

export function setName(name) {
  save({ ...guestProfile(), name: name.trim().slice(0, 20) || 'Joueur' });
}

/**
 * Un duel contre l'IA terminé : bilan, hauts faits et statistiques, en une seule écriture pour un compte.
 * `featsFor(totals, owned)` : les hauts faits gagnés dans ce duel (duelFeats, src/ui/feats.js), d'après le bilan
 * après ce duel et ceux déjà acquis. `game` et `me` (le camp du joueur) : pour les statistiques (src/ui/stats.js).
 * Renvoie les identifiants nouvellement débloqués.
 */
export function recordDuel(won, featsFor = null, { game = null, me = null } = {}) {
  const r = remote();
  const p = r ? { games: r.games, wins: r.wins, feats: r.feats ?? [], stats: r.stats } : guestProfile();
  const totals = { games: p.games + 1, wins: p.wins + (won ? 1 : 0) };
  const owned = unlockedFeats(p.feats ?? [], doneLessons());
  const fresh = featsFor ? featsFor(totals, owned) : [];
  const feats = fresh.length ? [...new Set([...(p.feats ?? []), ...fresh])] : p.feats ?? [];
  let stats = game ? addGame(p.stats, game, { mode: 'ia', me }) : p.stats;
  // Date d'obtention des hauts faits du jour, gardée avec les statistiques (jour local, « AAAA-MM-JJ »).
  if (fresh.length) {
    const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    stats = normalizeStats(stats);
    stats.featDates = { ...stats.featDates, ...Object.fromEntries(fresh.map((id) => [id, day])) };
  }
  if (r && remoteSink) remoteSink({ ...totals, ...(fresh.length ? { feats } : {}), ...(game || fresh.length ? { stats } : {}) });
  else save({ ...p, ...totals, feats, stats });
  return fresh;
}

/**
 * Un duel en ligne terminé (`me` : mon camp) : compté dans les statistiques (mode, factions, héros), une écriture.
 * Le bilan `games`/`wins` reste celui des duels contre l'IA.
 */
export function recordOnline(game, me) {
  const r = remote();
  const stats = addGame(r ? r.stats : guestProfile().stats, game, { mode: 'ligne', me });
  if (r && remoteSink) remoteSink({ stats });
  else save({ ...guestProfile(), stats });
}

/** Un duel entre amis sur le même écran terminé : compté dans les statistiques seulement (une écriture). */
export function recordFriendly(game) {
  const r = remote();
  const stats = addGame(r ? r.stats : guestProfile().stats, game, { mode: 'amis' });
  if (r && remoteSink) remoteSink({ stats });
  else save({ ...guestProfile(), stats });
}
