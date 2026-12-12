/**
 * Accès au service de comptes (Supabase, offre gratuite).
 *
 * L'adresse du projet et sa clé publique « anon » viennent de `.env.local` (jamais commité) :
 *   VITE_SUPABASE_URL=https://xxxx.supabase.co
 *   VITE_SUPABASE_PUBLISHABLE_KEY=…   (ou VITE_SUPABASE_ANON_KEY, l'ancien nom)
 * Sans elles, les comptes restent désactivés et le jeu se joue en invité, sans aucune requête.
 *
 * La bibliothèque n'est chargée qu'à la première utilisation (import dynamique) : l'accueil n'en paie pas le poids.
 */
const URL = import.meta.env?.VITE_SUPABASE_URL;
// Clé publique : « anon » (ancien nom) ou « publishable » (nom actuel chez Supabase et Lovable Cloud).
const KEY = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env?.VITE_SUPABASE_ANON_KEY;

/** Les comptes sont-ils configurés ? */
export const accountsEnabled = Boolean(URL && KEY);
/**
 * Connexion avec Google : seulement une fois le fournisseur configuré avec ses propres identifiants Google
 * (docs/comptes.md, étape 4). Sur Lovable Cloud, les identifiants « gérés par Lovable » ne servent qu'aux applis
 * hébergées par Lovable : le bouton reste caché tant que `VITE_AUTH_GOOGLE=on` n'est pas mis dans `.env.local`.
 */
export const googleEnabled = accountsEnabled && import.meta.env?.VITE_AUTH_GOOGLE === 'on';

let clientPromise = null;

/** Le client Supabase (créé une seule fois), ou null si les comptes ne sont pas configurés. */
export function getSupabase() {
  if (!accountsEnabled) return Promise.resolve(null);
  clientPromise ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(URL, KEY, {
    auth: {
      persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce',
      // Pas de verrou partagé entre onglets : avec le jeu ouvert deux fois, l'attente de ce verrou pouvait laisser
      // le compte bloqué sur « Chargement… ». Une seule session par navigateur, peu d'écritures : il n'apporte rien ici.
      lock: (_name, _timeout, fn) => fn(),
    },
  }));
  return clientPromise;
}

/**
 * Lecture directe d'une table, avec le jeton de la session : une simple requête, sans passer par le client (dont
 * l'attente interne de session a pu bloquer le chargement du profil juste après la connexion). 10 s au plus.
 * Renvoie { data } (un tableau) ou { error: { code, message } }.
 */
export async function restSelect(table, query, accessToken) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 10000);
  try {
    const res = await fetch(`${URL}/rest/v1/${table}?${query}`, {
      headers: { apikey: KEY, Authorization: `Bearer ${accessToken}`, Accept: 'application/json' },
      signal: ctl.signal,
    });
    const body = await res.json().catch(() => null);
    if (!res.ok) return { error: { code: body?.code ?? String(res.status), message: body?.message ?? res.statusText } };
    return { data: body };
  } catch (e) {
    return { error: { code: e.name === 'AbortError' ? 'timeout' : 'network', message: e.name === 'AbortError' ? 'pas de réponse en 10 s' : e.message } };
  } finally {
    clearTimeout(timer);
  }
}
