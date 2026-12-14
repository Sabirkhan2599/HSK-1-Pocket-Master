-- HSK Pocket: database setup for student accounts.
-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste everything > Run.
-- It is safe to run again.

-- One row per student, holding their study progress as JSON.
create table if not exists public.study_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  -- A full HSK 1-4 progress copy is well under 1 MB; this stops misuse filling the free database.
  constraint study_progress_size check (pg_column_size(data) < 2000000)
);

-- Let signed-in students use the table through the app. Needed when "Grant API access to new
-- tables automatically" was turned off when the project was created; harmless otherwise.
-- Row Level Security below still limits each student to their own row. Visitors who are not
-- signed in (the anon role) get no access at all.
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.study_progress to authenticated;
revoke all on table public.study_progress from anon;

-- Row Level Security: each student can only see and change their own row.
alter table public.study_progress enable row level security;

drop policy if exists "Students read own progress" on public.study_progress;
create policy "Students read own progress" on public.study_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Students add own progress" on public.study_progress;
create policy "Students add own progress" on public.study_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Students update own progress" on public.study_progress;
create policy "Students update own progress" on public.study_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Students delete own progress" on public.study_progress;
create policy "Students delete own progress" on public.study_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Lets a signed-in student delete their own account (the "Delete account" button).
-- Their progress row is removed with it (on delete cascade).
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
