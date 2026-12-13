-- Eigene Konten im CEH-Lerntool: Rezeptbuch absichern
-- Im Supabase-Projekt "rezeptbuch" im SQL-Editor ausführen (NICHT in "pnp-boegen").
-- Danach gilt: Nur Lias Konto darf Rezepte, Lebensmittel, Rezeptfotos und Rezept-Timer
-- lesen, anlegen, ändern oder löschen. Andere Konten können nur das CEH-Lerntool nutzen
-- (Tabelle ceh_state, jeder nur seine eigene Zeile). Gäste-Lesezugriff aufs Rezeptbuch bleibt.

-- Rezepte
drop policy if exists "nur Lia" on public.recipes;
create policy "nur Lia" on public.recipes as restrictive for all to authenticated
  using ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid)
  with check ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid);

-- Lebensmittel (Nährwerte)
drop policy if exists "nur Lia" on public.foods;
create policy "nur Lia" on public.foods as restrictive for all to authenticated
  using ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid)
  with check ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid);

-- Timer-Mitteilungen des Rezeptbuchs
drop policy if exists "nur Lia" on public.push_subs;
create policy "nur Lia" on public.push_subs as restrictive for all to authenticated
  using ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid)
  with check ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid);
drop policy if exists "nur Lia" on public.push_timers;
create policy "nur Lia" on public.push_timers as restrictive for all to authenticated
  using ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid)
  with check ((select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid);

-- Rezeptfotos (Speicher "photos"): fremde Konten dürfen nichts hochladen
drop policy if exists "photos nur Lia" on storage.objects;
create policy "photos nur Lia" on storage.objects as restrictive for all to authenticated
  using (bucket_id <> 'photos' or (select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid)
  with check (bucket_id <> 'photos' or (select auth.uid()) = '9b43ef71-09a5-491e-aa91-b8663c7330fd'::uuid);
