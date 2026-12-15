-- HSK Pocket: storage for profile photos.
-- Run this once in Supabase, after setup.sql: Dashboard > SQL Editor > New query > paste everything > Run.
-- It is safe to run again.
--
-- Photos are kept in a PRIVATE bucket called "avatars". Each signed-in student has one file,
-- <their user id>/avatar.jpg. The app shrinks photos to 320 x 320 pixels (about 20-40 KB) before
-- uploading, so even 10,000 students use well under the free plan's 1 GB of storage.

-- 1. The bucket. Private: photos can't be opened by a public link, only by their owner through the app.
--    Files are limited to 512 KB and to JPEG/PNG/WebP pictures.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 524288, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- 2. Rules (Row Level Security): a signed-in student can only see, add, replace and delete files
--    inside their own folder (the folder name is their user id). Visitors who are not signed in
--    get nothing.
drop policy if exists "Students read own avatar" on storage.objects;
create policy "Students read own avatar" on storage.objects
  for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Students add own avatar" on storage.objects;
create policy "Students add own avatar" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Students replace own avatar" on storage.objects;
create policy "Students replace own avatar" on storage.objects
  for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Students delete own avatar" on storage.objects;
create policy "Students delete own avatar" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
