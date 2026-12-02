-- Study Organizer complete database setup.
-- Run this entire script in Supabase Dashboard -> SQL Editor.
-- It is safe to run more than once.

-- 1. User profiles. Supabase Auth stores emails and securely hashed passwords
-- in auth.users; this table stores the app-specific display name.
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '',
  email       text not null,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

grant select, update on public.profiles to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Subjects and completed study sessions.
create table if not exists public.study_subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 60),
  description text not null default '' check (char_length(description) <= 240),
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  topic text not null default '',
  description text not null default '',
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_minutes integer not null default 0 check (duration_minutes >= 0),
  notes text not null default '',
  reflection text not null default '',
  created_at timestamptz not null default now(),
  constraint study_sessions_subject_owner_fk
    foreign key (subject_id, user_id)
    references public.study_subjects (id, user_id)
    on delete cascade
);

create index if not exists study_subjects_user_created_idx
  on public.study_subjects (user_id, created_at);
create index if not exists study_sessions_user_started_idx
  on public.study_sessions (user_id, started_at desc);

alter table public.study_subjects enable row level security;
alter table public.study_sessions enable row level security;

grant select, insert, update, delete on public.study_subjects to authenticated;
grant select, insert, update, delete on public.study_sessions to authenticated;

drop policy if exists "Users manage their own subjects" on public.study_subjects;
create policy "Users manage their own subjects"
  on public.study_subjects for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users manage their own study sessions" on public.study_sessions;
create policy "Users manage their own study sessions"
  on public.study_sessions for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
