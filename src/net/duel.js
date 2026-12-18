/**
 * Duel en ligne : une partie entre deux joueurs, chacun sur son écran.
 *
 * Une partie a un code d'invitation, deux joueurs (l'hôte qui la crée, l'invité qui la rejoint) et une graine. Les
 * deux écrans appliquent le même journal d'actions, dans l'ordre, avec les dés de la graine (`actionRng`, moteur) :
 * ils restent identiques sans jamais s'envoyer l'état du jeu.
 *
 * Deux relais, même interface :
 *  - `supabase` : les tables `parties` et `partie_actions` (supabase/migrations/005-duel-en-ligne.sql) et leur
 *    temps réel. Il faut un compte, donc un pseudo.
 *  - `local` (développement, `?reseau=local` dans l'adresse) : deux onglets du même navigateur se parlent par
 *    BroadcastChannel, la partie est gardée dans localStorage. Sert à essayer le duel sans compte ni réseau.
 *
 * Une partie, telle que le jeu la voit :
 *   { id, code, seed, status, setup, host: { id, pseudo, avatar }, guest: { … } | null, role: 'host' | 'guest' | null }
 * `status` : attente (l'hôte attend), complete (les deux sont là), en_cours (le combat a commencé : `advanceMatch`),
 * finie (combat terminé, ou un joueur a quitté en plein combat), annulee.
 */
import { accountsEnabled, getSupabase } from './supabase.js';

const LOCAL = Boolean(import.meta.env?.DEV) && typeof window !== 'undefined'
  && new URLSearchParams(window.location.search).get('reseau') === 'local';
/** Le relais utilisé : 'local' (essais), 'supabase', ou 'off' si les comptes ne sont pas configurés. */
export const onlineMode = LOCAL ? 'local' : accountsEnabled ? 'supabase' : 'off';

// --- Code d'invitation -----------------------------------------------------------------------------------------
/** Six caractères sans ambiguïté à la lecture : ni I, ni O, ni 0, ni 1. */
export const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const CODE_LENGTH = 6;
/** Ce que le joueur a tapé ou collé (minuscules, espaces, tirets, lien entier) ramené à un code, ou '' s'il n'y en a pas. */
export function cleanCode(text) {
  const raw = String(text ?? '');
  const fromLink = raw.match(/[?&]partie=([^&#\s]+)/i)?.[1];
  return [...(fromLink ?? raw).toUpperCase()].filter((c) => CODE_ALPHABET.includes(c)).join('').slice(0, CODE_LENGTH);
}
/** Lien d'invitation : l'adresse du jeu avec le code (et le relais d'essai, s'il sert). */
export function inviteLink(code, origin = window.location.origin + window.location.pathname) {
  return `${origin}?partie=${code}${LOCAL ? '&reseau=local' : ''}`;
}
/** Code d'invitation présent dans l'adresse (lien reçu), ou ''. */
export const codeFromAddress = (search = window.location.search) => cleanCode(new URLSearchParams(search).get('partie') ?? '');

// --- Refus ------------------------------------------------------------------------------------------------------
const MESSAGES = {
  non_connecte: 'Connectez-vous pour jouer en ligne.',
  profil_manquant: 'Choisissez d\'abord un pseudo sur votre compte.',
  partie_introuvable: 'Aucune partie ne porte ce code.',
  partie_complete: 'Cette partie a déjà ses deux joueurs.',
  code_indisponible: 'Impossible de créer la partie pour l\'instant. Réessayez.',
  action_hors_ordre: 'Votre adversaire a joué entre-temps.',
  base_pas_a_jour: 'Le duel en ligne n\'est pas à jour sur le serveur (scripts 005-duel-en-ligne.sql et 006-etat-des-parties.sql).',
  reseau: 'Connexion au serveur impossible. Vérifiez votre réseau.',
  off: 'Le jeu en ligne n\'est pas configuré.',
};
export class NetError extends Error {
  constructor(code, detail = '') {
    super(MESSAGES[code] ?? (detail || 'Une erreur est survenue.'));
    this.name = 'NetError';
    this.code = code;
  }
}
/** Erreur renvoyée par Supabase → refus du jeu. */
function refusal(error) {
  const text = `${error?.message ?? ''} ${error?.details ?? ''}`;
  const known = Object.keys(MESSAGES).find((k) => text.includes(k));
  if (known) return new NetError(known);
  if (error?.code === '23505') return new NetError('action_hors_ordre'); // numéro d'action déjà pris
  // Fonction ou table absente : la migration 005 n'a pas été lancée.
  if (['PGRST202', 'PGRST205', '42883', '42P01'].includes(error?.code)) return new NetError('base_pas_a_jour');
  if (/fetch|network/i.test(text)) return new NetError('reseau');
  return new NetError('autre', error?.message);
}

// --- Journal reçu dans l'ordre ------------------------------------------------------------------------------------
/**
 * Remet les actions reçues dans l'ordre de leur numéro avant de les livrer : le temps réel peut en livrer une en
 * double, en retard, ou en sauter une (coupure de réseau). `after` : numéro de la dernière action déjà appliquée.
 * Un trou déclenche `fetchSince(n)` (les actions de numéro > n, relues sur le serveur).
 * Renvoie { push(row), catchUp(), next } ; `row` = { seq, action, by }.
 */
export function actionInbox(after, deliver, fetchSince = null) {
  let next = after + 1;
  const held = new Map();
  let fetching = null;
  const flush = () => {
    while (held.has(next)) {
      const row = held.get(next);
      held.delete(next);
      next += 1;
      deliver(row);
    }
  };
  const take = (row) => { if (row && row.seq >= next) held.set(row.seq, row); };
  const catchUp = () => {
    if (!fetchSince) return Promise.resolve();
    fetching ??= Promise.resolve(fetchSince(next - 1))
      .then((rows) => { (rows ?? []).forEach(take); flush(); })
      .finally(() => { fetching = null; });
    return fetching;
  };
  return {
    push(row) {
      take(row);
      flush();
      if (held.size) catchUp().catch(() => {}); // un trou : on relit ce qui manque
    },
    catchUp,
    get next() { return next; },
  };
}

// --- Relais Supabase -------------------------------------------------------------------------------------------
const fromRow = (r, me) => (r ? {
  id: r.id, code: r.code, seed: Number(r.seed), status: r.status, setup: r.setup ?? {},
  host: { id: r.host, pseudo: r.host_pseudo, avatar: r.host_avatar },
  guest: r.guest ? { id: r.guest, pseudo: r.guest_pseudo, avatar: r.guest_avatar } : null,
  role: r.host === me ? 'host' : r.guest === me ? 'guest' : null, // null : je n'en fais plus partie
} : null);
const fromActionRow = (r) => ({ seq: r.seq, action: r.action, by: r.joueur });

const remote = {
  async session() {
    const sb = await getSupabase();
    if (!sb) throw new NetError('off');
    const { data } = await sb.auth.getSession();
    const me = data?.session?.user?.id;
    if (!me) throw new NetError('non_connecte');
    return { sb, me };
  },
  async create() {
    const { sb, me } = await remote.session();
    const { data, error } = await sb.rpc('creer_partie');
    if (error) throw refusal(error);
    return fromRow(data, me);
  },
  async join(code) {
    const { sb, me } = await remote.session();
    const { data, error } = await sb.rpc('rejoindre_partie', { p_code: code });
    if (error) throw refusal(error);
    return fromRow(data, me);
  },
  async leave(id) {
    const { sb } = await remote.session();
    const { error } = await sb.rpc('quitter_partie', { p_id: id });
    if (error) throw refusal(error);
  },
  async advance(id, status) {
    const { sb } = await remote.session();
    const { error } = await sb.rpc('avancer_partie', { p_id: id, p_statut: status });
    if (error) throw refusal(error);
  },
  async read(id) {
    const { sb, me } = await remote.session();
    const { data, error } = await sb.from('parties').select('*').eq('id', id).maybeSingle();
    if (error) throw refusal(error);
    return fromRow(data, me);
  },
  watch(id, onChange) {
    let channel = null, stopped = false, client = null;
    remote.session().then(({ sb, me }) => {
      if (stopped) return;
      client = sb;
      channel = sb.channel(`partie:${id}`)
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'parties', filter: `id=eq.${id}` }, (p) => onChange(fromRow(p.new, me)))
        // Abonné (ou réabonné après une coupure) : on relit la partie, un changement a pu passer entre-temps.
        .subscribe((status) => { if (status === 'SUBSCRIBED') remote.read(id).then((m) => { if (m && !stopped) onChange(m); }).catch(() => {}); });
    }).catch(() => {});
    return () => { stopped = true; if (channel) client.removeChannel(channel); };
  },
  async send(id, seq, action) {
    const { sb } = await remote.session();
    const { error } = await sb.from('partie_actions').insert({ partie_id: id, seq, action });
    if (error) throw refusal(error);
  },
  async actionsSince(id, after) {
    const { sb } = await remote.session();
    const { data, error } = await sb.from('partie_actions').select('seq, action, joueur').eq('partie_id', id).gt('seq', after).order('seq');
    if (error) throw refusal(error);
    return data.map(fromActionRow);
  },
  watchActions(id, onRow, onReady) {
    let channel = null, stopped = false, client = null;
    remote.session().then(({ sb }) => {
      if (stopped) return;
      client = sb;
      channel = sb.channel(`partie-actions:${id}`)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'partie_actions', filter: `partie_id=eq.${id}` }, (p) => onRow(fromActionRow(p.new)))
        .subscribe((status) => { if (status === 'SUBSCRIBED' && !stopped) onReady?.(); });
    }).catch(() => {});
    return () => { stopped = true; if (channel) client.removeChannel(channel); };
  },
};

// --- Relais local (essais) -------------------------------------------------------------------------------------
const STORE = 'mdh-reseau-local';
const ME = 'mdh-reseau-local-moi';
let bus = null;
const localListeners = new Set();
function localBus() {
  if (!bus) {
    bus = new BroadcastChannel(STORE);
    bus.onmessage = (e) => localListeners.forEach((l) => l(e.data));
  }
  return bus;
}
const localRead = () => { try { return JSON.parse(localStorage.getItem(STORE)) ?? { parties: [], actions: {} }; } catch { return { parties: [], actions: {} }; } };
function localWrite(db, note) {
  localStorage.setItem(STORE, JSON.stringify(db));
  localBus().postMessage(note); // les autres onglets
  localListeners.forEach((l) => l(note)); // celui-ci
}
function localMe() {
  let id = sessionStorage.getItem(ME);
  if (!id) { id = `local-${Math.random().toString(36).slice(2, 10)}`; sessionStorage.setItem(ME, id); }
  return id;
}
const localView = (r) => (r ? { ...structuredClone(r), role: r.host.id === localMe() ? 'host' : r.guest?.id === localMe() ? 'guest' : null } : null);

const local = {
  async create() {
    const db = localRead(), me = localMe();
    db.parties = db.parties.filter((p) => !(p.host.id === me && p.status === 'attente'));
    const code = Array.from({ length: CODE_LENGTH }, () => CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)]).join('');
    const row = {
      id: `partie-${code}`, code, seed: Math.floor(Math.random() * 0x100000000), status: 'attente', setup: {},
      host: { id: me, pseudo: 'Joueur 1', avatar: 'Bawal' }, guest: null,
    };
    db.parties.push(row);
    db.actions[row.id] = [];
    localWrite(db, { type: 'partie', id: row.id });
    return localView(row);
  },
  async join(code) {
    const db = localRead(), me = localMe();
    const row = db.parties.find((p) => p.code === code);
    if (!row) throw new NetError('partie_introuvable');
    if (row.host.id === me || row.guest?.id === me) return localView(row);
    if (row.status !== 'attente' || row.guest) throw new NetError('partie_complete');
    row.guest = { id: me, pseudo: 'Joueur 2', avatar: 'Virgil' };
    row.status = 'complete';
    localWrite(db, { type: 'partie', id: row.id });
    return localView(row);
  },
  async leave(id) {
    const db = localRead(), me = localMe();
    const row = db.parties.find((p) => p.id === id);
    if (!row || ['finie', 'annulee'].includes(row.status)) return;
    if (row.status === 'en_cours') row.status = 'finie';
    else if (row.host.id === me) row.status = 'annulee';
    else if (row.guest?.id === me) { row.guest = null; row.status = 'attente'; } else return;
    localWrite(db, { type: 'partie', id });
  },
  async advance(id, status) {
    const db = localRead(), me = localMe();
    const row = db.parties.find((p) => p.id === id);
    if (!row || (row.host.id !== me && row.guest?.id !== me)) return;
    const next = status === 'en_cours' && row.status === 'complete' ? 'en_cours'
      : status === 'finie' && ['complete', 'en_cours'].includes(row.status) ? 'finie' : null;
    if (!next) return;
    row.status = next;
    localWrite(db, { type: 'partie', id });
  },
  async read(id) { return localView(localRead().parties.find((p) => p.id === id)); },
  watch(id, onChange) {
    localBus();
    const l = (note) => { if (note?.type === 'partie' && note.id === id) local.read(id).then((m) => m && onChange(m)); };
    localListeners.add(l);
    local.read(id).then((m) => m && onChange(m));
    return () => localListeners.delete(l);
  },
  async send(id, seq, action) {
    const db = localRead();
    const log = db.actions[id] ?? (db.actions[id] = []);
    if (seq !== log.length + 1) throw new NetError('action_hors_ordre');
    log.push({ seq, action, by: localMe() });
    localWrite(db, { type: 'action', id, seq });
  },
  async actionsSince(id, after) { return (localRead().actions[id] ?? []).filter((r) => r.seq > after); },
  watchActions(id, onRow, onReady) {
    localBus();
    const l = (note) => {
      if (note?.type !== 'action' || note.id !== id) return;
      const row = (localRead().actions[id] ?? []).find((r) => r.seq === note.seq);
      if (row) onRow(row);
    };
    localListeners.add(l);
    queueMicrotask(() => onReady?.());
    return () => localListeners.delete(l);
  },
};

const relay = () => {
  if (onlineMode === 'off') throw new NetError('off');
  return onlineMode === 'local' ? local : remote;
};

// --- Ce que le jeu appelle --------------------------------------------------------------------------------------
/** Crée une partie et renvoie sa fiche (avec son code). */
export const createMatch = async () => relay().create();
/** Rejoint la partie de ce code (ou y revient) et renvoie sa fiche. */
export async function joinMatch(code) {
  const c = cleanCode(code);
  if (c.length !== CODE_LENGTH) throw new NetError('partie_introuvable');
  return relay().join(c);
}
/** Quitte la partie (l'hôte l'annule, l'invité rend sa place). */
export const leaveMatch = async (id) => relay().leave(id);
/**
 * Fait avancer la partie (jamais reculer) : 'en_cours' quand le combat commence, 'finie' quand il est terminé.
 * Les deux écrans l'envoient ; un appel qui ne fait pas avancer la partie est sans effet (script 006).
 */
export const advanceMatch = async (id, status) => relay().advance(id, status);
/** Suit les changements de la partie (adversaire arrivé, parti…). Renvoie de quoi arrêter. */
export const watchMatch = (id, onChange) => relay().watch(id, onChange);
/** Envoie l'action n° `seq` au journal. Refus `action_hors_ordre` si ce numéro est déjà pris. */
export const sendAction = async (id, seq, action) => relay().send(id, seq, action);
/**
 * Suit le journal de la partie à partir de l'action n° `after` + 1 : `onAction({ seq, action, by })`, dans l'ordre,
 * sans trou ni doublon, y compris les actions déjà jouées avant l'abonnement (page rechargée). Renvoie de quoi arrêter.
 */
export function watchActions(id, after, onAction) {
  const r = relay();
  const inbox = actionInbox(after, onAction, (n) => r.actionsSince(id, n));
  // Abonné (ou réabonné) : on relit ce qui a pu se jouer avant ou pendant une coupure.
  return r.watchActions(id, (row) => inbox.push(row), () => inbox.catchUp().catch(() => {}));
}
