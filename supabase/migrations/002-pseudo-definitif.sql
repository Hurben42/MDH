-- Medieval Heroes Arena — pseudo définitif et mots interdits.
-- À coller une fois dans le projet (Lovable Cloud : demander de l'appliquer tel quel ; Supabase : SQL Editor → Run).
-- Déjà repris dans supabase/schema.sql pour un projet neuf.
--
-- 1. Le pseudo est acquis à vie : une fois le profil créé, il ne peut plus changer (droits par colonne + garde-fou).
-- 2. Les pseudos grossiers, haineux ou réservés à l'équipe sont refusés par la base elle-même ; la liste est la même
--    que dans le jeu (src/ui/pseudoFilter.js), qui ne fait que répondre plus vite au joueur. Tenir les deux ensemble.

-- Forme simple d'un texte : minuscules, sans accents, chiffres et signes ramenés aux lettres qu'ils imitent.
create or replace function public.pseudo_plain(p text) returns text
language sql immutable set search_path = public as $$
  select translate(
    replace(replace(lower(p), 'œ', 'oe'), 'æ', 'ae'),
    'àâäáãåçéèêëíìîïñóòôöõúùûüýÿ0134578@$€!|+',
    'aaaaaaceeeeiiiinooooouuuuyyoieastbaseiit'
  );
$$;

-- Le pseudo est-il acceptable ? (mêmes règles que pseudoProblem dans le jeu)
create or replace function public.pseudo_allowed(p text) returns boolean
language plpgsql immutable set search_path = public as $$
declare
  -- Interdits partout, même au milieu d'un mot (forme réduite : lettres répétées ramenées à une).
  anywhere text[] := array['merde', 'putain', 'salope', 'conard', 'conase', 'encul', 'enfoire', 'batard', 'couil',
    'branl', 'niquer', 'niquta', 'nikta', 'fdp', 'ntm', 'tagueule', 'poufias', 'pouf', 'trouduc', 'negro', 'negre',
    'bougnoul', 'youpin', 'bicot', 'gouine', 'tapete', 'pedophil', 'pedopor', 'violeur', 'chiase', 'emerdeur', 'sodomi',
    'partouz', 'bordel', 'fuck', 'fck', 'fuk', 'phuck', 'phuk', 'shit', 'bitch', 'biatch', 'cunt', 'niger', 'niga',
    'fag', 'whore', 'slut', 'pusy', 'pusi', 'ashole', 'motherf', 'dildo', 'porn', 'rapist', 'wank', 'jiz', 'blowjob',
    'handjob', 'boner', 'cumshot', 'penis', 'vagin', 'testicul', 'retard', 'twat', 'bolock', 'tits', 'hitler', 'nazi',
    'heilh', 'sieghei', 'jihad', 'terorist', 'genocid', 'pedo'];
  -- Interdits seulement en mot isolé.
  whole_word text[] := array['con', 'cons', 'cone', 'cul', 'pute', 'putes', 'bite', 'bites', 'pd', 'pede', 'chier',
    'chie', 'salaud', 'salo', 'catin', 'nique', 'niqu', 'zob', 'teub', 'chate', 'mongol', 'viol', 'sale', 'tg', 'beauf',
    'ass', 'arse', 'dick', 'dicks', 'cock', 'cocks', 'cum', 'sex', 'sexy', 'xxx', 'rape', 'anal', 'homo', 'hoe', 'hoes',
    'boob', 'boobs', 'damn', 'crap', 'piss', 'nude', 'nudes', 'milf', 'isis', 'ss', 'kkk'];
  reserved text[] := array['admin', 'administrateur', 'administrator', 'moderateur', 'moderator', 'modo', 'suport',
    'staf', 'oficiel', 'oficial', 'systeme', 'system', 'equipemdh', 'teamdh', 'mdh', 'medievalheroes', 'arenamaster',
    'gamemaster', 'gm', 'rot', 'bot', 'ia', 'ai', 'anonyme', 'anonymous', 'joueur', 'player', 'invite', 'guest'];
  joined text;
  w text;
begin
  joined := regexp_replace(regexp_replace(public.pseudo_plain(p), '[^a-z]', '', 'g'), '([a-z])\1+', '\1', 'g');
  if joined = any(reserved) then return false; end if;
  foreach w in array anywhere loop
    if position(w in joined) > 0 then return false; end if;
  end loop;
  -- Mots : coupés aux séparateurs, aux chiffres et aux majuscules (« SaleCon42 » → sale, con).
  foreach w in array regexp_split_to_array(
    public.pseudo_plain(regexp_replace(p, '([[:lower:]])([[:upper:]])', '\1 \2', 'g')), '[^a-z]+') loop
    if w <> '' and (w = any(whole_word) or regexp_replace(w, '([a-z])\1+', '\1', 'g') = any(whole_word)) then
      return false;
    end if;
  end loop;
  return true;
end $$;

-- Garde-fou : pseudo refusé à la création, et définitif ensuite.
create or replace function public.profiles_guard_pseudo() returns trigger
language plpgsql as $$
begin
  if tg_op = 'UPDATE' and new.pseudo is distinct from old.pseudo then
    raise exception 'Le pseudo est définitif.' using errcode = 'P0001';
  end if;
  if tg_op = 'INSERT' and not public.pseudo_allowed(new.pseudo) then
    raise exception 'Pseudo interdit.' using errcode = 'P0002';
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard_pseudo on public.profiles;
create trigger profiles_guard_pseudo before insert or update on public.profiles
  for each row execute function public.profiles_guard_pseudo();

-- Droits : le joueur ne peut plus modifier que son avatar et son bilan.
revoke update on public.profiles from authenticated;
grant update (avatar, games, wins) on public.profiles to authenticated;

-- Un pseudo interdit n'est jamais « libre ».
create or replace function public.pseudo_available(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.pseudo_allowed(trim(p))
     and not exists (select 1 from public.profiles where lower(pseudo) = lower(trim(p)));
$$;
grant execute on function public.pseudo_available(text) to anon, authenticated;
