-- Medieval Heroes Arena — duel en ligne : une partie entre deux joueurs, chacun sur son écran.
-- À coller une fois dans le projet, après 004-statistiques.sql (Lovable Cloud : demander de l'appliquer tel quel).
-- Le script peut être relancé sans dégât.
--
-- Deux tables :
--   parties         une ligne par partie : son code d'invitation, ses deux joueurs, sa graine (les dés en dérivent) ;
--   partie_actions  le journal de la partie : chaque action jouée, numérotée. Les deux écrans appliquent ce journal
--                   dans l'ordre et restent ainsi identiques ; un joueur qui recharge la page le rejoue.
-- Seuls les deux joueurs d'une partie la voient. On ne crée, ne rejoint et ne quitte une partie que par les
-- fonctions ci-dessous : le navigateur n'écrit jamais directement dans `parties`.
-- Temps réel : les deux tables sont ajoutées à la publication `supabase_realtime` (fin du script).

-- ---------------------------------------------------------------------------------------------------------------
-- Parties
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.parties (
  id            uuid primary key default gen_random_uuid(),
  -- Code d'invitation : six caractères sans ambiguïté à la lecture (ni I, ni O, ni 0, ni 1).
  code          text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  host          uuid not null references auth.users (id) on delete cascade,
  guest         uuid references auth.users (id) on delete set null,
  -- Pseudo et avatar recopiés du profil à l'entrée : chacun ne peut lire que son propre profil.
  host_pseudo   text not null,
  host_avatar   text not null,
  guest_pseudo  text,
  guest_avatar  text,
  -- attente : l'hôte attend son adversaire ; complete : les deux sont là ; en_cours ; finie ; annulee.
  status        text not null default 'attente' check (status in ('attente', 'complete', 'en_cours', 'finie', 'annulee')),
  seed          bigint not null default floor(random() * 4294967296)::bigint,
  -- Avant-partie (factions, héros, arène) : rempli à l'étape suivante.
  setup         jsonb not null default '{}'::jsonb check (jsonb_typeof(setup) = 'object' and pg_column_size(setup) <= 16384),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists parties_host on public.parties (host);
create index if not exists parties_guest on public.parties (guest);

alter table public.parties enable row level security;
grant select on public.parties to authenticated;

drop policy if exists "partie : lecture par ses deux joueurs" on public.parties;
create policy "partie : lecture par ses deux joueurs" on public.parties
  for select using (auth.uid() = host or auth.uid() = guest);

drop trigger if exists parties_touch on public.parties;
create trigger parties_touch before update on public.parties
  for each row execute function public.touch_updated_at();

-- Créer une partie : renvoie sa ligne, avec son code. Il faut un profil (un pseudo).
-- Les parties que ce joueur attendait encore sont annulées, et les parties de plus de sept jours sont effacées.
create or replace function public.creer_partie() returns public.parties
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  p public.profiles;
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  c text;
  row public.parties;
begin
  if me is null then raise exception 'non_connecte'; end if;
  select * into p from public.profiles where id = me;
  if not found then raise exception 'profil_manquant'; end if;
  delete from public.parties where created_at < now() - interval '7 days';
  update public.parties set status = 'annulee' where host = me and status = 'attente';
  for attempt in 1..20 loop
    select string_agg(substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1), '') into c from generate_series(1, 6);
    begin
      insert into public.parties (code, host, host_pseudo, host_avatar) values (c, me, p.pseudo, p.avatar) returning * into row;
      return row;
    exception when unique_violation then null; -- code déjà pris : on en tire un autre
    end;
  end loop;
  raise exception 'code_indisponible';
end $$;

-- Rejoindre une partie par son code. Y revenir (page rechargée) renvoie simplement sa ligne.
create or replace function public.rejoindre_partie(p_code text) returns public.parties
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  p public.profiles;
  row public.parties;
begin
  if me is null then raise exception 'non_connecte'; end if;
  select * into p from public.profiles where id = me;
  if not found then raise exception 'profil_manquant'; end if;
  select * into row from public.parties where code = upper(trim(p_code)) for update;
  if not found then raise exception 'partie_introuvable'; end if;
  if row.host = me or row.guest = me then return row; end if;
  if row.status <> 'attente' or row.guest is not null then raise exception 'partie_complete'; end if;
  update public.parties set guest = me, guest_pseudo = p.pseudo, guest_avatar = p.avatar, status = 'complete'
    where id = row.id returning * into row;
  return row;
end $$;

-- Quitter : l'hôte annule la partie ; l'invité qui part avant le début rend sa place ; en cours, la partie se termine.
create or replace function public.quitter_partie(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  row public.parties;
begin
  select * into row from public.parties where id = p_id for update;
  if not found or (row.host <> me and row.guest is distinct from me) then return; end if;
  if row.status in ('finie', 'annulee') then return; end if;
  if row.status = 'en_cours' then
    update public.parties set status = 'finie' where id = p_id;
  elsif row.host = me then
    update public.parties set status = 'annulee' where id = p_id;
  else
    update public.parties set guest = null, guest_pseudo = null, guest_avatar = null, status = 'attente' where id = p_id;
  end if;
end $$;

revoke all on function public.creer_partie() from public, anon;
revoke all on function public.rejoindre_partie(text) from public, anon;
revoke all on function public.quitter_partie(uuid) from public, anon;
grant execute on function public.creer_partie() to authenticated;
grant execute on function public.rejoindre_partie(text) to authenticated;
grant execute on function public.quitter_partie(uuid) to authenticated;

-- ---------------------------------------------------------------------------------------------------------------
-- Journal des actions
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.partie_actions (
  partie_id   uuid not null references public.parties (id) on delete cascade,
  seq         integer not null check (seq > 0),
  joueur      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  action      jsonb not null check (jsonb_typeof(action) = 'object' and pg_column_size(action) <= 4096),
  created_at  timestamptz not null default now(),
  primary key (partie_id, seq)
);

alter table public.partie_actions enable row level security;
grant select, insert on public.partie_actions to authenticated;

drop policy if exists "action : lecture par les deux joueurs" on public.partie_actions;
create policy "action : lecture par les deux joueurs" on public.partie_actions
  for select using (exists (
    select 1 from public.parties g where g.id = partie_id and (auth.uid() = g.host or auth.uid() = g.guest)));

drop policy if exists "action : écriture par un joueur de la partie" on public.partie_actions;
create policy "action : écriture par un joueur de la partie" on public.partie_actions
  for insert with check (joueur = auth.uid() and exists (
    select 1 from public.parties g where g.id = partie_id and g.status in ('complete', 'en_cours')
      and (auth.uid() = g.host or auth.uid() = g.guest)));

-- Les actions se suivent sans trou : la n-ième porte le numéro n. Deux actions envoyées en même temps avec le même
-- numéro : la clé primaire n'en garde qu'une, l'autre joueur reçoit un refus et se recale sur le journal.
create or replace function public.partie_action_suivante() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.seq <> coalesce((select max(seq) from public.partie_actions where partie_id = new.partie_id), 0) + 1 then
    raise exception 'action_hors_ordre';
  end if;
  return new;
end $$;
drop trigger if exists partie_actions_ordre on public.partie_actions;
create trigger partie_actions_ordre before insert on public.partie_actions
  for each row execute function public.partie_action_suivante();

-- ---------------------------------------------------------------------------------------------------------------
-- Temps réel : chaque joueur reçoit les changements de sa partie et les actions de son adversaire.
-- ---------------------------------------------------------------------------------------------------------------
do $$ begin
  alter publication supabase_realtime add table public.parties;
exception when duplicate_object then null; when undefined_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.partie_actions;
exception when duplicate_object then null; when undefined_object then null; end $$;
