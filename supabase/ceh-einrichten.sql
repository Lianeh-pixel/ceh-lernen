-- CEH Lernen: eigene Tabelle für den Lernfortschritt im Projekt "rezeptbuch".
-- Rezeptbuch- und MedTimer-Tabellen werden NICHT angefasst.
create table if not exists public.ceh_state (
  user_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.ceh_state enable row level security;
drop policy if exists "ceh_state eigene Zeile lesen" on public.ceh_state;
drop policy if exists "ceh_state eigene Zeile anlegen" on public.ceh_state;
drop policy if exists "ceh_state eigene Zeile ändern" on public.ceh_state;
create policy "ceh_state eigene Zeile lesen" on public.ceh_state for select to authenticated using (user_id = (select auth.uid()));
create policy "ceh_state eigene Zeile anlegen" on public.ceh_state for insert to authenticated with check (user_id = (select auth.uid()));
create policy "ceh_state eigene Zeile ändern" on public.ceh_state for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.ceh_state from anon;
grant select, insert, update on public.ceh_state to authenticated;
