-- Run once in Supabase SQL Editor (Dashboard → SQL)

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  user_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.items enable row level security;

create policy "items_select_all"
  on public.items
  for select
  to anon, authenticated
  using (true);

create policy "items_insert_authenticated"
  on public.items
  for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "items_insert_anon"
  on public.items
  for insert
  to anon
  with check (user_id is null);
