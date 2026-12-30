-- Contas do Studanti: perfis, aulas concluídas, resultados e apontamentos.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '' check (char_length(name) <= 100),
  birth_date date check (birth_date between date '1900-01-01' and current_date),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_completions (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  course_id text not null,
  lesson_id text not null,
  -- Dia no fuso horário do aluno. Vazio quando o dia não é conhecido.
  completed_on date,
  primary key (user_id, course_id, lesson_id)
);

create table if not exists public.quiz_results (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  course_id text not null,
  score integer not null check (score >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table if not exists public.notes (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null,
  course_id text not null,
  title text not null,
  detail text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- Cada pessoa só consegue ler e alterar os seus próprios dados.
alter table public.profiles enable row level security;
alter table public.lesson_completions enable row level security;
alter table public.quiz_results enable row level security;
alter table public.notes enable row level security;

revoke all on public.profiles, public.lesson_completions, public.quiz_results, public.notes from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (name, birth_date) on public.profiles to authenticated;
grant select, insert, update, delete on public.lesson_completions, public.quiz_results, public.notes to authenticated;

drop policy if exists "Ler o próprio perfil" on public.profiles;
create policy "Ler o próprio perfil" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "Alterar o próprio perfil" on public.profiles;
create policy "Alterar o próprio perfil" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "Gerir as próprias aulas" on public.lesson_completions;
create policy "Gerir as próprias aulas" on public.lesson_completions
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Gerir os próprios resultados" on public.quiz_results;
create policy "Gerir os próprios resultados" on public.quiz_results
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Gerir os próprios apontamentos" on public.notes;
create policy "Gerir os próprios apontamentos" on public.notes
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Cria o perfil automaticamente quando alguém se regista.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name, birth_date)
  values (
    new.id,
    coalesce(trim(new.raw_user_meta_data ->> 'name'), ''),
    nullif(new.raw_user_meta_data ->> 'birth_date', '')::date
  );
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Contas criadas antes de este ficheiro ter sido corrido.
insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;
