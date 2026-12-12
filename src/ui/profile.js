/**
 * Profil local du joueur (en attendant les comptes) : pseudo et bilan des duels contre l'IA, gardés dans le
 * navigateur. L'expérience vient des leçons du didacticiel terminées et des duels joués : 100 XP par niveau.
 */
import { LESSONS } from '../tutorial/lessons.js';
import { doneLessons } from '../tutorial/runner.js';

const STORE = 'mdh-profil';
const XP_PER_LEVEL = 100;
const XP_GAME = 10, XP_WIN = 25; // par duel contre l'IA joué, en plus pour une victoire

/** Portrait du profil : un héros choisi par le joueur (pour l'instant, celui par défaut). */
const DEFAULT_AVATAR = 'Bawal';
const BLANK = { name: 'Joueur', games: 0, wins: 0, avatar: DEFAULT_AVATAR };

function load() {
  try { return { ...BLANK, ...JSON.parse(localStorage.getItem(STORE)) }; } catch { return { ...BLANK }; }
}
function save(p) {
  try { localStorage.setItem(STORE, JSON.stringify({ name: p.name, games: p.games, wins: p.wins, avatar: p.avatar })); } catch { /* stockage indisponible */ }
}

/** Change le héros du portrait. */
export function setAvatar(nom) {
  save({ ...load(), avatar: nom });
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
  const p = load();
  save({ ...p, name: name.trim().slice(0, 20) || 'Joueur' });
}

/** Un duel contre l'IA terminé. */
export function recordDuel(won) {
  const p = load();
  save({ ...p, games: p.games + 1, wins: p.wins + (won ? 1 : 0) });
}
