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

let clientPromise = null;

/** Le client Supabase (créé une seule fois), ou null si les comptes ne sont pas configurés. */
export function getSupabase() {
  if (!accountsEnabled) return Promise.resolve(null);
  clientPromise ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(URL, KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
  }));
  return clientPromise;
}
