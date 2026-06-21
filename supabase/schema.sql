-- ══════════════════════════════════════════════
--  SONDER — Supabase schema
--  Run this once in: Supabase Dashboard → SQL Editor → New query → paste → Run
-- ══════════════════════════════════════════════

-- One row per user. Mirrors exactly what State.js keeps in localStorage today,
-- so "sync" is just: read this row on login, write it back on every change.
create table if not exists public.profiles (
  id                 uuid primary key references auth.users on delete cascade,
  display_name       text,
  travel_style       text,                       -- 'backpacker' | 'midrange' | 'splurge'
  onboarding_done    boolean       default false,
  archetype          text,
  taste_axes         jsonb         default '{}'::jsonb,   -- { energy, familiarity, ... }
  saved_destinations jsonb         default '[]'::jsonb,   -- [ "dest_key", ... ]
  saved_trips        jsonb         default '[]'::jsonb,   -- [ { ...trip }, ... ]
  updated_at         timestamptz   default now()
);

-- ── Table-level grants: RLS (below) restricts WHICH rows; this grants
--    the roles permission to run the statement at all in the first place. ──
grant select, insert, update on public.profiles to anon, authenticated;

-- ── Row Level Security: a user can only ever touch their OWN row ──
alter table public.profiles enable row level security;

drop policy if exists "own profile - select" on public.profiles;
create policy "own profile - select"
  on public.profiles for select
  using ( auth.uid() = id );

drop policy if exists "own profile - insert" on public.profiles;
create policy "own profile - insert"
  on public.profiles for insert
  with check ( auth.uid() = id );

drop policy if exists "own profile - update" on public.profiles;
create policy "own profile - update"
  on public.profiles for update
  using ( auth.uid() = id );

-- ── Auto-create an empty profile row the moment someone signs up ──
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', 'Traveler'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
