# Keeping HSK Pocket safe

What the app already does, and the few settings to check in Supabase.

## Already built in

- **Each learner sees only their own data.** Row Level Security on `study_progress` and on the
  private `avatars` photo bucket. Visitors who are not signed in get no access.
- **Only the public "publishable" key is in the app.** The secret key is never in the code or in Vercel.
- **Strict browser rules (Content Security Policy)** in `vercel.json`: the page only runs its own
  scripts, only talks to its own server and Supabase, and can't be put inside another site's frame
  (stops click-jacking). Also `nosniff`, a strict referrer policy and a permissions policy
  (microphone only for speaking practice; no camera, location or payments).
- **Input checks:** names up to 40 characters, passwords at least 8, backups are validated before
  they are restored, progress rows are capped at 2 MB, photos at 512 KB and image types only.
- **No inline scripts**, nothing built from user text as HTML.

## Check in Supabase (once)

1. **SQL Editor:** run `supabase/security-check.sql`. Every row should say OK.
2. **Authentication > Sign In / Providers > Email:** minimum password length **8**.
   Keep "Confirm email" as you have it until email sending works.
3. **Authentication > URL Configuration:** Site URL `https://hskpocket.vercel.app`, and only your own
   addresses under Redirect URLs (no `*` wildcards for other sites).
4. **Authentication > Rate Limits:** keep the defaults (they slow down password guessing).
5. **Project Settings > API Keys:** never paste the **secret** key anywhere in the app or Vercel.
   If it was ever shared, press "Roll" to replace it.
6. Turn on **two-factor login** for your own Supabase, Vercel and GitHub accounts. Those logins
   are the real keys to the app.
