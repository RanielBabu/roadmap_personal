-- Run once in a new Supabase project's SQL Editor. Safe to rerun.
create table public.fieldwork_progress (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  rev integer not null check (rev > 0),
  body jsonb not null check (jsonb_typeof(body) = 'object')
);
alter table public.fieldwork_progress enable row level security;
revoke all on public.fieldwork_progress from public, anon, authenticated;
grant select, insert, update on public.fieldwork_progress to authenticated;
create policy fieldwork_own_progress on public.fieldwork_progress
  for all to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy fieldwork_evidence_read on storage.objects for select to authenticated
 using (bucket_id='evidence' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy fieldwork_evidence_add on storage.objects for insert to authenticated
 with check (bucket_id='evidence' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy fieldwork_evidence_remove on storage.objects for delete to authenticated
 using (bucket_id='evidence' and (storage.foldername(name))[1]=(select auth.uid())::text);
alter publication supabase_realtime add table public.fieldwork_progress;
