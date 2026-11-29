create table public.study_subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 60),
  description text not null default '' check (char_length(description) <= 240),
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table public.study_sessions (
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

create index study_subjects_user_created_idx
  on public.study_subjects (user_id, created_at);
create index study_sessions_user_started_idx
  on public.study_sessions (user_id, started_at desc);

alter table public.study_subjects enable row level security;
alter table public.study_sessions enable row level security;

grant select, insert, update, delete on public.study_subjects to authenticated;
grant select, insert, update, delete on public.study_sessions to authenticated;

create policy "Users manage their own subjects"
  on public.study_subjects for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users manage their own study sessions"
  on public.study_sessions for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
