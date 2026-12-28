-- Run this entire script in Supabase SQL Editor.
create table if not exists public.saved_events (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  event_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, event_id)
);

alter table public.saved_events enable row level security;

-- Remove old versions of these policies before recreating them.
drop policy if exists "Users can view their own saved events" on public.saved_events;
drop policy if exists "Users can add their own saved events" on public.saved_events;
drop policy if exists "Users can delete their own saved events" on public.saved_events;

create policy "Users can view their own saved events"
on public.saved_events for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can add their own saved events"
on public.saved_events for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can delete their own saved events"
on public.saved_events for delete
to authenticated
using (auth.uid() = user_id);

-- RLS is the security boundary: a user can only read, insert, or delete
-- rows whose user_id matches the authenticated Supabase user.
