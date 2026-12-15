-- HSK Pocket: security check. READ-ONLY: it changes nothing.
-- Run it any time in Supabase: Dashboard > SQL Editor > New query > paste everything > Run.
-- Every row should say OK. If one says FIX, run setup.sql (or avatars.sql) again.

select 'Row Level Security on study_progress' as check_name,
       case when relrowsecurity then 'OK' else 'FIX: run setup.sql' end as result
from pg_class where oid = 'public.study_progress'::regclass

union all
select 'study_progress has 4 owner-only rules',
       case when count(*) = 4 then 'OK' else 'FIX: run setup.sql (found ' || count(*) || ')' end
from pg_policies where schemaname = 'public' and tablename = 'study_progress'
  and qual is distinct from 'true' and coalesce(with_check, '') <> 'true'

union all
select 'Visitors not signed in cannot read study_progress',
       case when has_table_privilege('anon', 'public.study_progress', 'select') then 'FIX: run setup.sql' else 'OK' end

union all
select 'Photo bucket is private',
       case when exists (select 1 from storage.buckets where id = 'avatars' and public = false) then 'OK'
            when exists (select 1 from storage.buckets where id = 'avatars') then 'FIX: run avatars.sql (bucket is public)'
            else 'FIX: run avatars.sql (no bucket)' end

union all
select 'Photo rules limit students to their own folder',
       case when count(*) >= 4 then 'OK' else 'FIX: run avatars.sql (found ' || count(*) || ')' end
from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname like 'Students % own avatar'

union all
select 'Visitors cannot call delete_my_account',
       case when has_function_privilege('anon', 'public.delete_my_account()', 'execute') then 'FIX: run setup.sql' else 'OK' end;
