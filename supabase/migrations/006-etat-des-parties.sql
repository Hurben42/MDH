-- Medieval Heroes Arena — duel en ligne : la partie suit son état jusqu'au bout.
-- À coller une fois dans le projet, après 005-duel-en-ligne.sql (Lovable Cloud : demander de l'appliquer tel quel).
-- Le script peut être relancé sans dégât.
--
-- Avant ce script, une partie restait « complete » une fois les deux joueurs réunis : elle ne passait ni « en_cours »
-- quand le combat commençait, ni « finie » quand il se terminait. Quitter en plein combat la traitait alors comme une
-- partie pas encore commencée (l'invité rendait sa place, l'hôte annulait).
--
-- avancer_partie(p_id, p_statut) : un joueur de la partie la fait avancer, jamais reculer.
--   complete → en_cours   le combat commence (les deux écrans l'envoient : le second appel ne change rien) ;
--   complete ou en_cours → finie   le combat est terminé (vainqueur sur le plateau).
-- Une partie finie ou annulée ne bouge plus. Un appel qui ne fait pas avancer la partie est ignoré, sans erreur.

create or replace function public.avancer_partie(p_id uuid, p_statut text) returns void
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  row public.parties;
begin
  if p_statut not in ('en_cours', 'finie') then return; end if;
  select * into row from public.parties where id = p_id for update;
  if not found or (row.host <> me and row.guest is distinct from me) then return; end if;
  if p_statut = 'en_cours' and row.status = 'complete' then
    update public.parties set status = 'en_cours', updated_at = now() where id = p_id;
  elsif p_statut = 'finie' and row.status in ('complete', 'en_cours') then
    update public.parties set status = 'finie', updated_at = now() where id = p_id;
  end if;
end $$;

revoke all on function public.avancer_partie(uuid, text) from public, anon;
grant execute on function public.avancer_partie(uuid, text) to authenticated;
