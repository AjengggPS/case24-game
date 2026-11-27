-- Jalankan hanya pada project Supabase BARU milik sendiri.
-- Aktifkan Anonymous Sign-ins pada Authentication dahulu.
begin;
create table if not exists public.game_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 65536),
  updated_at timestamptz not null default now()
);
alter table public.game_saves enable row level security;
revoke all on table public.game_saves from anon, authenticated;
grant select, insert, update on table public.game_saves to authenticated;
drop policy if exists "read own save" on public.game_saves;
create policy "read own save" on public.game_saves for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "insert own save" on public.game_saves;
create policy "insert own save" on public.game_saves for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "update own save" on public.game_saves;
create policy "update own save" on public.game_saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
