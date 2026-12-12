/**
 * Profil du joueur : pseudo, avatar et bilan des duels contre l'IA. L'expérience vient des leçons du didacticiel
 * terminées et des duels joués : 100 XP par niveau.
 *
 * En invité, tout est gardé dans le navigateur (`mdh-profil`). Connecté, c'est le profil du compte, mis en cache
 * localement par src/ui/account.js (`mdh-compte`) : on le lit ici sans requête, et les changements (avatar, duel
 * terminé) sont confiés au compte, qui les envoie en une seule écriture.
 */
import { LESSONS } from '../tutorial/lessons.js';
import { doneLessons } from '../tutorial/runner.js';

const STORE = 'mdh-profil';
const XP_PER_LEVEL = 100;
const XP_GAME = 10, XP_WIN = 25; // par duel contre l'IA joué, en plus pour une victoire

/** Portrait du profil : un héros choisi par le joueur (pour l'instant, celui par défaut). */
export const DEFAULT_AVATAR = 'Bawal';
const BLANK = { name: 'Joueur', games: 0, wins: 0, avatar: DEFAULT_AVATAR };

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
  if (r) return { ...BLANK, name: r.pseudo, avatar: r.avatar, games: r.games, wins: r.wins, account: true };
  return guestProfile();
}
function save(p) {
  try { localStorage.setItem(STORE, JSON.stringify({ name: p.name, games: p.games, wins: p.wins, avatar: p.avatar })); } catch { /* stockage indisponible */ }
}

/** Change le héros du portrait. */
export function setAvatar(nom) {
  if (remote() && remoteSink) remoteSink({ avatar: nom });
  else save({ ...guestProfile(), avatar: nom });
}

/** Le profil, avec son expérience et son niveau calculés. */
export function profile() {
  const p = load();
  const done = doneLessons();
  const lessonXp = LESSONS.filter((l) => done.includes(l.id)).reduce((n, l) => n + (l.reward?.xp ?? 0), 0);
  const xp = lessonXp + p.games * XP_GAME + p.wins * XP_WIN;
  return { ...p, xp, level: Math.floor(xp / XP_PER_LEVEL) + 1, progress: (xp % XP_PER_LEVEL) / XP_PER_LEVEL };
}

export function setName(name) {
  save({ ...guestProfile(), name: name.trim().slice(0, 20) || 'Joueur' });
}

/** Un duel contre l'IA terminé : une seule écriture pour un compte, en fin de partie. */
export function recordDuel(won) {
  const r = remote();
  if (r && remoteSink) { remoteSink({ games: r.games + 1, wins: r.wins + (won ? 1 : 0) }); return; }
  const p = guestProfile();
  save({ ...p, games: p.games + 1, wins: p.wins + (won ? 1 : 0) });
}
