-- Medieval Heroes Arena — schéma des comptes joueurs (Supabase).
-- À coller une fois dans le projet Supabase : SQL Editor → New query → Run.
--
-- Une ligne par joueur : pseudo unique (sans tenir compte des majuscules), avatar (nom d'un héros), bilan des
-- duels contre l'IA. Chaque joueur ne voit et ne modifie que sa propre ligne (Row Level Security).
-- Le jeu n'écrit qu'à la création du profil, au changement de pseudo ou d'avatar, et une fois en fin de partie.

create extension if not exists citext;

create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  pseudo      citext not null unique
              check (char_length(pseudo) between 3 and 20 and pseudo ~ '^[[:alnum:] _-]+$'),
  avatar      text not null default 'Bawal' check (char_length(avatar) <= 40),
  games       integer not null default 0 check (games >= 0),
  wins        integer not null default 0 check (wins >= 0 and wins <= games),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profil : lecture du sien" on public.profiles;
create policy "profil : lecture du sien" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profil : création du sien" on public.profiles;
create policy "profil : création du sien" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profil : modification du sien" on public.profiles;
create policy "profil : modification du sien" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Date de modification tenue à jour par la base.
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- Un pseudo est-il libre ? (sans révéler à qui appartiennent les autres)
create or replace function public.pseudo_available(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.profiles where pseudo = p::citext);
$$;
grant execute on function public.pseudo_available(text) to anon, authenticated;

-- Suppression de son propre compte : efface l'utilisateur, et son profil avec lui (on delete cascade).
create or replace function public.delete_my_account() returns void
language sql security definer set search_path = public, auth as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
