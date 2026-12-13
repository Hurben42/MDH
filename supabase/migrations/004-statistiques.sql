-- Medieval Heroes Arena — statistiques du joueur gardées sur le compte.
-- À coller une fois dans le projet, après 003-hauts-faits.sql (Lovable Cloud : demander de l'appliquer tel quel).
--
-- Un objet JSON (src/ui/stats.js) : parties par mode (contre l'IA, entre amis, en ligne), et par faction jouée,
-- gagnée et affrontée, et par héros, le nombre de duels. Le jeu l'écrit avec le bilan, une fois par partie.

alter table public.profiles add column if not exists stats jsonb not null default '{}'::jsonb;

-- Toujours un objet, et petit : quelques dizaines de compteurs (10 factions, une soixantaine de héros).
alter table public.profiles drop constraint if exists profiles_stats_size;
alter table public.profiles add constraint profiles_stats_size
  check (jsonb_typeof(stats) = 'object' and pg_column_size(stats) <= 8192);

-- Le joueur peut mettre à jour ses statistiques (comme son avatar, son bilan et ses hauts faits), jamais son pseudo.
grant update (avatar, games, wins, feats, stats) on public.profiles to authenticated;
