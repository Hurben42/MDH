-- Medieval Heroes Arena — hauts faits gardés sur le compte.
-- À coller une fois dans le projet, après 002-pseudo-definitif.sql (Lovable Cloud : demander de l'appliquer tel quel).
--
-- Une liste d'identifiants (src/ui/feats.js, FEATS) : les hauts faits débloqués en duel contre l'IA. Ceux du
-- didacticiel n'y sont pas (ils viennent des leçons terminées). Le jeu l'écrit avec le bilan, une fois par partie.

alter table public.profiles add column if not exists feats text[] not null default '{}';

alter table public.profiles drop constraint if exists profiles_feats_size;
alter table public.profiles add constraint profiles_feats_size
  check (cardinality(feats) <= 200 and array_to_string(feats, '') ~ '^[a-z0-9-]*$');

-- Le joueur peut mettre à jour ses hauts faits (comme son avatar et son bilan), jamais son pseudo.
grant update (avatar, games, wins, feats) on public.profiles to authenticated;
