-- Run once in a new Supabase project's SQL Editor. Safe to rerun.
begin;
create table if not exists public.fieldwork_progress (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  rev integer not null check (rev > 0),
  body jsonb not null check (jsonb_typeof(body) = 'object')
);
alter table public.fieldwork_progress enable row level security;
revoke all on public.fieldwork_progress from public, anon, authenticated;
grant select, insert, update on public.fieldwork_progress to authenticated;
drop policy if exists fieldwork_own_progress on public.fieldwork_progress;
create policy fieldwork_own_progress on public.fieldwork_progress
  for all to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
commit;
