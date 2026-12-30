-- Só aceita contas de quem já fez 13 anos (artigo 16.º da Lei n.º 58/2019).
-- A data pode ficar vazia, para contas criadas à mão no painel do Supabase.
create or replace function public.check_minimum_age()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Não bloqueia quem só muda o nome.
  if tg_op = 'UPDATE' and new.birth_date is not distinct from old.birth_date then
    return new;
  end if;
  if new.birth_date > (now() at time zone 'Europe/Lisbon')::date - interval '13 years' then
    raise exception 'É preciso ter pelo menos 13 anos para ter conta.' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

revoke execute on function public.check_minimum_age() from public, anon, authenticated;

create or replace trigger check_minimum_age
  before insert or update of birth_date on public.profiles
  for each row execute function public.check_minimum_age();
