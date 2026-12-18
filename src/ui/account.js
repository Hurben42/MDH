/**
 * Compte du joueur (Supabase) : session, profil (pseudo unique, avatar, bilan), et toutes les actions du compte.
 *
 * Économie de requêtes (offre gratuite) :
 *  - au lancement, la session est relue dans le navigateur (pas de requête), puis le profil est chargé UNE fois ;
 *  - le profil est gardé en cache local (`mdh-compte`) : l'accueil et le jeu le lisent sans réseau ;
 *  - on n'écrit qu'à la création du profil, au changement de pseudo ou d'avatar, et une fois par partie terminée ;
 *  - rien en temps réel, aucune boucle, aucune requête quand les comptes ne sont pas configurés.
 */
import { useSyncExternalStore } from 'react';
import { accountsEnabled, getSupabase, restSelect } from '../net/supabase';
import { guestProfile, setRemoteSink } from './profile';
import { pseudoProblem } from './pseudoFilter';

const CACHE = 'mdh-compte';

/** Pseudo : 3 à 20 caractères, lettres (accents compris), chiffres, espace, tiret, souligné. */
export const PSEUDO_RE = /^[\p{L}\p{N} _-]{3,20}$/u;

// --- État partagé, lu par les composants avec useAccount() -----------------------------------------------------
let state = {
  status: accountsEnabled ? 'loading' : 'off', // off | loading | guest | signed
  email: null,
  providers: [], // moyens de connexion du compte : 'email', 'google'
  lastSignIn: null, // date de la dernière connexion (ISO)
  profile: readCache()?.profile ?? null,
  needsPseudo: false, // connecté, mais pas encore de profil (choisir pseudo et avatar)
  recovery: false,
  profileError: null, // connecté, mais le profil n'a pas pu être lu (message affiché dans la fenêtre) // retour d'un lien « mot de passe oublié » : choisir le nouveau mot de passe
};
const listeners = new Set();
function set(patch) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}
export function useAccount() {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => state);
}

function readCache() {
  try { return JSON.parse(localStorage.getItem(CACHE)); } catch { return null; }
}
function writeCache(userId, profile) {
  try {
    if (profile) localStorage.setItem(CACHE, JSON.stringify({ userId, profile }));
    else localStorage.removeItem(CACHE);
  } catch { /* stockage indisponible */ }
}
const PROFILE_COLS = 'pseudo, avatar, games, wins, feats, stats, created_at';
// Base pas encore à jour : sans les statistiques (migration 004), puis sans les hauts faits (migration 003).
const FALLBACK_COLS = ['pseudo, avatar, games, wins, feats, created_at', 'pseudo, avatar, games, wins, created_at'];
/** La colonne des statistiques existe-t-elle ? Sinon on ne l'écrit pas (l'écriture entière serait refusée). */
let statsColumn = true;

// --- Démarrage ----------------------------------------------------------------------------------------------
let started = false;
let userId = null;
let lastSession = null; // pour réessayer la lecture du profil

/** À appeler une fois au lancement du jeu. Sans configuration, ne fait rien. */
export async function initAccount() {
  if (started || !accountsEnabled) return;
  started = true;
  let sb;
  try { sb = await getSupabase(); } catch { set({ status: 'guest' }); return; } // bibliothèque introuvable (hors ligne)
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') set({ recovery: true });
    // Les changements de session après le démarrage (connexion, déconnexion) ; le jeton rafraîchi ne recharge rien.
    if (event === 'SIGNED_IN' && session?.user?.id !== userId) setTimeout(() => onSession(session), 0);
    if (event === 'SIGNED_OUT') onSession(null);
  });
  // Jamais bloqué sur « Chargement… » : sans réponse (réseau, session abîmée dans le navigateur), on passe en invité.
  const giveUp = setTimeout(() => { if (state.status === 'loading') set({ status: 'guest' }); }, 8000);
  try {
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;
    await onSession(data.session);
  } catch {
    if (state.status === 'loading') set({ status: 'guest', email: null, profile: null });
  } finally {
    clearTimeout(giveUp);
  }
}

async function onSession(session) {
  const user = session?.user ?? null;
  userId = user?.id ?? null;
  if (!user) {
    writeCache(null, null);
    set({ status: 'guest', email: null, providers: [], lastSignIn: null, profile: null, needsPseudo: false });
    return;
  }
  const who = { email: user.email, providers: user.app_metadata?.providers ?? [user.app_metadata?.provider].filter(Boolean), lastSignIn: user.last_sign_in_at ?? null };
  const cached = readCache();
  if (cached?.userId === user.id) set({ status: 'signed', ...who, profile: cached.profile, needsPseudo: false });
  // Le profil n'est chargé qu'une fois par lancement (il peut avoir changé sur un autre appareil).
  lastSession = session;
  set({ profileError: null });
  const read = (cols) => restSelect('profiles', `select=${encodeURIComponent(cols.replaceAll(' ', ''))}&id=eq.${user.id}`, session.access_token)
    .then(({ data: rows, error: e }) => ({ data: rows?.[0] ?? null, error: e }));
  let { data, error } = await read(PROFILE_COLS);
  // Base pas encore à jour (colonne absente) : le profil sans elle.
  for (const cols of FALLBACK_COLS) {
    if (error?.code !== '42703') break;
    statsColumn = false;
    ({ data, error } = await read(cols));
  }
  if (error) {
    console.error('Profil : lecture impossible', error);
    set({ status: 'signed', ...who, profileError: `${error.message} (${error.code})` });
    return;
  }
  if (!data) { writeCache(null, null); set({ status: 'signed', ...who, profile: null, needsPseudo: true }); return; }
  writeCache(user.id, data);
  set({ status: 'signed', ...who, profile: data, needsPseudo: false });
}

/** Après un échec de lecture du profil : réessayer avec la même session. */
export function retryProfile() {
  if (lastSession) onSession(lastSession);
}

// --- Écritures du profil ------------------------------------------------------------------------------------
async function updateProfile(patch) {
  if (!userId || !state.profile) return { error: 'Pas connecté.' };
  if (!statsColumn && 'stats' in patch) {
    const { stats, ...rest } = patch; // eslint-disable-line no-unused-vars
    patch = rest;
    if (!Object.keys(patch).length) return {};
  }
  const before = state.profile;
  const next = { ...before, ...patch };
  writeCache(userId, next); set({ profile: next }); // tout de suite à l'écran
  const sb = await getSupabase();
  const { error } = await sb.from('profiles').update(patch).eq('id', userId);
  if (error) {
    writeCache(userId, before); set({ profile: before });
    return { error: error.code === '23505' ? 'Ce pseudo est déjà pris.' : 'Enregistrement impossible, réessayez plus tard.' };
  }
  return {};
}
// Avatar choisi ou duel terminé (profile.js) : une seule écriture.
setRemoteSink((patch) => { updateProfile(patch); });

/** Le pseudo est-il libre ? (une requête ; la base répond aussi « non » pour un pseudo interdit) */
export async function isPseudoFree(pseudo) {
  const sb = await getSupabase();
  const { data, error } = await sb.rpc('pseudo_available', { p: pseudo.trim() });
  return error ? null : data;
}

/** Premier profil du compte : pseudo et avatar ; le bilan d'invité de ce navigateur est repris. */
export async function createProfile(pseudo, avatar) {
  const p = pseudo.trim();
  if (!PSEUDO_RE.test(p)) return { error: 'Pseudo : 3 à 20 caractères (lettres, chiffres, espace, - ou _).' };
  const banned = pseudoProblem(p);
  if (banned) return { error: banned };
  const guest = guestProfile();
  const row = { id: userId, pseudo: p, avatar, games: guest.games, wins: Math.min(guest.wins, guest.games), feats: guest.feats ?? [], stats: guest.stats ?? {} };
  const sb = await getSupabase();
  let { error } = await sb.from('profiles').insert(row);
  // Colonne des statistiques absente (migration 004 pas appliquée) : le profil sans elles.
  if (error && (error.code === '42703' || error.code === 'PGRST204') && /stats/.test(error.message ?? '')) {
    statsColumn = false;
    delete row.stats;
    ({ error } = await sb.from('profiles').insert(row));
  }
  if (error) {
    if (error.code === '23505') return { error: 'Ce pseudo est déjà pris.' };
    if (error.code === 'P0002') return { error: 'Ce pseudo contient un mot interdit.' };
    return { error: 'Création impossible, réessayez plus tard.' };
  }
  const profile = { pseudo: p, avatar, games: row.games, wins: row.wins, feats: row.feats, stats: row.stats ?? null, created_at: new Date().toISOString() };
  writeCache(userId, profile);
  set({ profile, needsPseudo: false });
  return {};
}

export const changeAvatar = (avatar) => updateProfile({ avatar });

// --- Connexion ----------------------------------------------------------------------------------------------
/** Messages d'erreur de Supabase, en clair. */
function explain(error) {
  const m = (error?.message ?? '').toLowerCase();
  if (m.includes('invalid login')) return 'E-mail ou mot de passe incorrect.';
  if (m.includes('email not confirmed')) return 'Adresse pas encore confirmée : cliquez sur le lien reçu par e-mail.';
  if (m.includes('already registered')) return 'Un compte existe déjà avec cette adresse.';
  if (m.includes('password')) return 'Mot de passe trop faible : 8 caractères au moins.';
  if (m.includes('rate limit') || m.includes('too many')) return 'Trop de tentatives : réessayez dans quelques minutes.';
  return 'Une erreur est survenue, réessayez plus tard.';
}
const back = () => window.location.origin + window.location.pathname;

export async function signUp(email, password) {
  const sb = await getSupabase();
  const res = await timed(sb.auth.signUp({ email, password, options: { emailRedirectTo: back() } }));
  if (res.timeout) return SLOW;
  if (res.error) return { error: explain(res.error) };
  return res.data.session ? {} : { sent: true };
}
/** Renvoie l'e-mail de confirmation d'inscription (une requête, à la demande du joueur). */
export async function resendConfirmation(email) {
  const sb = await getSupabase();
  const { error } = await sb.auth.resend({ type: 'signup', email, options: { emailRedirectTo: back() } });
  return error ? { error: explain(error) } : { info: 'E-mail renvoyé. Il peut mettre quelques minutes à arriver : pensez aux indésirables.' };
}
/** Une requête de connexion qui ne répond pas finit quand même : le joueur n'attend jamais sans fin. */
const SLOW = { error: 'Le service des comptes ne répond pas. Vérifiez votre connexion, puis réessayez.' };
function timed(promise, ms = 15000) {
  return Promise.race([promise, new Promise((ok) => { setTimeout(() => ok({ timeout: true }), ms); })]);
}

export async function signIn(email, password) {
  const sb = await getSupabase();
  const res = await timed(sb.auth.signInWithPassword({ email, password }));
  if (res.timeout) return SLOW;
  // Adresse pas encore confirmée : le formulaire propose de renvoyer l'e-mail.
  if (res.error) return { error: explain(res.error), unconfirmed: (res.error.message ?? '').toLowerCase().includes('email not confirmed') };
  // Sans attendre l'événement du client : le profil se charge tout de suite avec la session reçue.
  if (res.data?.session && res.data.session.user.id !== userId) onSession(res.data.session);
  return {};
}
export async function signInWithGoogle() {
  const sb = await getSupabase();
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: back() } });
  return error ? { error: explain(error) } : {};
}
export async function sendPasswordReset(email) {
  const sb = await getSupabase();
  const res = await timed(sb.auth.resetPasswordForEmail(email, { redirectTo: back() }));
  if (res.timeout) return SLOW;
  return res.error ? { error: explain(res.error) } : { info: 'Si un compte existe avec cette adresse, un lien vient de lui être envoyé.' };
}
/** Vérifie le mot de passe actuel (avant d'en changer) : une connexion avec lui, sans rien changer d'autre. */
export async function checkPassword(password) {
  const sb = await getSupabase();
  const res = await timed(sb.auth.signInWithPassword({ email: state.email, password }));
  if (res.timeout) return SLOW;
  return res.error ? { error: 'Mot de passe actuel incorrect.' } : {};
}
export async function setNewPassword(password) {
  const sb = await getSupabase();
  const { error } = await sb.auth.updateUser({ password });
  if (error) return { error: explain(error) };
  set({ recovery: false });
  return { info: 'Mot de passe changé.' };
}
export async function signOut() {
  const sb = await getSupabase();
  await sb?.auth.signOut();
}
/** Supprime le compte et toutes ses données (définitif). */
export async function deleteAccount() {
  const sb = await getSupabase();
  const { error } = await sb.rpc('delete_my_account');
  if (error) return { error: 'Suppression impossible, réessayez plus tard.' };
  await sb.auth.signOut({ scope: 'local' }); // l'utilisateur n'existe plus : on oublie seulement la session ici
  return {};
}
