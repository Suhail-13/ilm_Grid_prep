-- ilm Grid prep: Supabase Schema & Row Level Security (RLS)
-- Run this in Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

-- 1. Accounts table (linked strictly to auth.users by id; no blocking unique constraint on email)
create table if not exists public.accounts (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  manual_uploads_used integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.accounts add column if not exists manual_uploads_used integer not null default 0;

alter table public.accounts enable row level security;

create policy "accounts_select_own" on public.accounts
  for select using (auth.uid() = id);

create policy "accounts_insert_own" on public.accounts
  for insert with check (auth.uid() = id);

create policy "accounts_update_own" on public.accounts
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- 2. Child profiles table (multiple children per email account, across any class)
create table if not exists public.child_profiles (
  id text not null,
  account_id uuid not null references public.accounts(id) on delete cascade,
  child_name text not null,
  class_id text not null check (class_id in ('class8', 'class10', 'ug')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (account_id, class_id, id)
);

alter table public.child_profiles enable row level security;

create policy "child_profiles_select_own" on public.child_profiles
  for select using (auth.uid() = account_id);

create policy "child_profiles_insert_own" on public.child_profiles
  for insert with check (auth.uid() = account_id);

create policy "child_profiles_update_own" on public.child_profiles
  for update using (auth.uid() = account_id) with check (auth.uid() = account_id);

create policy "child_profiles_delete_own" on public.child_profiles
  for delete using (auth.uid() = account_id);

-- 3. Progress reports table (stores app_data_[classId]_[studentId] JSON)
create table if not exists public.progress_reports (
  id text not null,
  child_id text not null,
  account_id uuid not null references public.accounts(id) on delete cascade,
  class_id text not null check (class_id in ('class8', 'class10', 'ug')),
  progress_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (account_id, class_id, child_id)
);

alter table public.progress_reports enable row level security;

create policy "progress_reports_select_own" on public.progress_reports
  for select using (auth.uid() = account_id);

create policy "progress_reports_insert_own" on public.progress_reports
  for insert with check (auth.uid() = account_id);

create policy "progress_reports_update_own" on public.progress_reports
  for update using (auth.uid() = account_id) with check (auth.uid() = account_id);

create policy "progress_reports_delete_own" on public.progress_reports
  for delete using (auth.uid() = account_id);

-- 4. Daily sync logs table (tracks 20/24h manual upload limit & daily auto-sync)
create table if not exists public.daily_sync_logs (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  sync_date date not null default current_date,
  manual_sync_count integer not null default 0,
  last_auto_sync_at timestamptz,
  unique (account_id, sync_date)
);

alter table public.daily_sync_logs enable row level security;

create policy "daily_sync_logs_select_own" on public.daily_sync_logs
  for select using (auth.uid() = account_id);

create policy "daily_sync_logs_insert_own" on public.daily_sync_logs
  for insert with check (auth.uid() = account_id);

create policy "daily_sync_logs_update_own" on public.daily_sync_logs
  for update using (auth.uid() = account_id) with check (auth.uid() = account_id);

-- Helpful indexes
create index if not exists idx_child_profiles_account on public.child_profiles(account_id);
create index if not exists idx_progress_reports_account on public.progress_reports(account_id);
create index if not exists idx_daily_sync_logs_account_date on public.daily_sync_logs(account_id, sync_date);

-- 5. Completed registration check for Register (only returns true once OTP confirmed AND public.accounts row completed)
drop function if exists public.is_email_linked(text);

create or replace function public.check_auth_user_exists_by_email(p_email text)
returns boolean
language sql
security definer
set search_path = public, auth, pg_temp
as $$
  SELECT EXISTS (
    SELECT 1
    FROM auth.users u
    INNER JOIN public.accounts a ON a.id = u.id
    WHERE lower(u.email) = lower(trim(p_email))
      AND u.email_confirmed_at IS NOT NULL
  );
$$;

revoke all on function public.check_auth_user_exists_by_email(text) from public;
grant execute on function public.check_auth_user_exists_by_email(text) to anon, authenticated;

-- 6. Remove any blocking UNIQUE(email) constraint so deleted/re-registered auth.uid() never collides with orphaned rows
alter table public.accounts drop constraint if exists accounts_email_key;
drop index if exists public.accounts_email_key;

-- 7. Unlimited device tracking & remote session management (strictly isolated to user_id = auth.uid())
create table if not exists public.user_devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id text not null,
  device_name text not null,
  platform text not null,
  is_active boolean not null default true,
  last_active_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  logged_out_at timestamptz,
  unique (user_id, device_id)
);

create index if not exists idx_user_devices_user on public.user_devices(user_id);

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.accounts, public.child_profiles, public.progress_reports, public.daily_sync_logs, public.user_devices to authenticated;

alter table public.user_devices enable row level security;

drop policy if exists "user_devices_select_own" on public.user_devices;
create policy "user_devices_select_own" on public.user_devices
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "user_devices_insert_own" on public.user_devices;
create policy "user_devices_insert_own" on public.user_devices
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "user_devices_update_own" on public.user_devices;
create policy "user_devices_update_own" on public.user_devices
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "user_devices_delete_own" on public.user_devices;
create policy "user_devices_delete_own" on public.user_devices
  for delete to authenticated using (auth.uid() = user_id);
