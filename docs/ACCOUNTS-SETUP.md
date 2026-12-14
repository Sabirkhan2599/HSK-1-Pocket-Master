# Turning on student accounts (Supabase)

Student accounts are **optional**. Without them, HSK Pocket works exactly as before and saves progress on the device. With them, a student can create an account with an email and password, and their words, streak, points and settings are copied to the cloud and follow them to every phone and computer they sign in on.

Until you finish these steps the app hides the account box, so nothing breaks in the meantime.

It takes about 15 minutes. Everything here is free.

## Which keys are safe to share

Supabase gives you two kinds of key:

- **Publishable key** (starts with `sb_publishable_`, older projects call it the `anon` key). This one is meant to be public: it goes into the website. It only lets people do what the database rules allow, and the rules in `supabase/setup.sql` only let a student read and change their own progress.
- **Secret key** (starts with `sb_secret_`, older projects call it `service_role`). This one can read and delete everything. **Never** put it in Vercel, in the code, or in a chat message. HSK Pocket does not need it.

## Step 1: Create the Supabase project

1. Go to [supabase.com](https://supabase.com) and sign up (signing in with GitHub is easiest).
2. Click **New project**.
3. Name: `hsk-pocket`. Database password: click **Generate a password** and save it in your password manager (you won't need it for the app, but keep it).
4. Region: choose **Southeast Asia (Singapore)**. It is the closest Supabase region to mainland China that is also fast for students abroad.
5. Click **Create new project** and wait a minute or two.

## Step 2: Create the database table

1. In the left menu, open **SQL Editor**, then **New query**.
2. Open [`supabase/setup.sql`](../supabase/setup.sql) in this repository, copy all of it, and paste it in.
3. Click **Run**. You should see "Success. No rows returned".

This makes one table, `study_progress`, with rules so each student can only see their own row, and a function that lets a student delete their own account. It also gives signed-in students permission to use the table, which matters if "Grant API access to new tables automatically" was unticked when you created the project.

## Step 3: Set up email sign-in

1. Open **Authentication** in the left menu, then **Sign In / Providers**, then **Email**.
2. Make sure **Email** is turned on.
3. Turn **off** "Confirm email", then **Save**.

Why turn it off: Supabase's built-in email sender only delivers to members of your own Supabase team, and at most 2 emails an hour. With confirmation on, students would never get the email and could not sign in. With it off, students are signed in as soon as they create an account, and no email is needed.

Then set where the app lives:

1. Open **Authentication**, then **URL Configuration**.
2. **Site URL**: your app's address, for example `https://hsk-1-pocket-master.vercel.app` (or your own domain later).
3. Under **Redirect URLs**, add your Site URL followed by `/**`, and also `https://*-xabir.vercel.app/**` so preview links work. Save.

## Step 4: Copy the two public values

1. Click the **Connect** button at the top of the project page (or open **Project Settings**, then **API Keys** and **Data API**).
2. Copy the **Project URL** (looks like `https://abcdefgh.supabase.co`).
3. Copy the **Publishable key** (starts with `sb_publishable_`). If you only see `anon` and `service_role`, copy `anon`.

## Step 5: Add them to Vercel

1. Open [vercel.com](https://vercel.com), then your HSK Pocket project, then **Settings**, then **Environment Variables**.
2. Add these two, ticking **Production**, **Preview** and **Development** for each:

   | Name | Value |
   |---|---|
   | `VITE_SUPABASE_URL` | the Project URL |
   | `VITE_SUPABASE_PUBLISHABLE_KEY` | the publishable (or anon) key |

3. Open **Deployments**, click the **⋯** menu on the latest deployment, and choose **Redeploy**. The keys are only picked up by a new build.

## Step 6: Try it

1. Open the app and go to **Me**. You should see an **Account** box with **Create account**.
2. Create an account, study a few cards, then open the app on another phone or browser and sign in with the same email. Your progress appears there too.
3. In Supabase, **Table Editor** → `study_progress` shows one row per student.

## Later: "Forgot password" emails (optional)

Password-reset emails need your own email sender, because Supabase's built-in one only emails your team. Free options include [Brevo](https://www.brevo.com) (300 emails a day) and [Resend](https://resend.com) (3,000 a month, needs your own domain).

1. Create an account with the email service and get its SMTP settings.
2. In Supabase: **Authentication** → **Emails** → **SMTP Settings** → turn on custom SMTP and paste them in. For Brevo: host `smtp-relay.brevo.com`, port `587`, username = the **Login** shown in Brevo under **Settings → SMTP & API → SMTP** (copy it exactly), password = an **SMTP key** generated on that same page (not your Brevo password and not an API key). The sender email must exactly match a sender you verified in Brevo, ideally on your own domain; Gmail or QQ addresses as the sender are often rejected or land in spam. If Brevo's **Authorized IPs** protection is on for SMTP keys, turn it off, because Supabase's sending addresses can change.
3. In Vercel, add `VITE_SUPABASE_EMAIL_ENABLED` = `true` and redeploy. The sign-in form then shows "Forgot your password?".
4. You can then turn "Confirm email" back on if you want to check that students own their email address.

Tip for China: QQ Mail and 163 Mail sometimes put emails from new senders in spam. Mention "check your spam folder" to students.

## If something goes wrong

Supabase shows what happened under **Logs** (left menu) → **API** or **Postgres**.

| What you see | Cause | Fix |
|---|---|---|
| Signing in works, but the app says "Sync failed", and the Postgres log says `permission denied for table study_progress` (code 42501) | The table has no permissions for signed-in students (the project was made with automatic API access turned off). | Run `supabase/setup.sql` again (the latest version). It is safe to re-run. |
| Creating an account fails, and the API log shows `POST /auth/v1/signup` with status **500** | Supabase couldn't send the confirmation email: "Confirm email" is on and the custom SMTP settings are wrong, or no custom SMTP is set. | Either turn **off** "Confirm email" (Step 3), or fix the SMTP settings (see below) and send yourself a test sign-up. |
| Status **422** on sign-up | The email already has an account, or the password is too short. | The app shows a message; sign in instead. |
| Status **429** | Too many tries in a short time (rate limit). | Wait a few minutes. |

## Free plan limits to know

- **Pausing:** a free Supabase project is paused after about a week with no activity. Students using the app counts as activity, so this only happens if nobody uses it. While paused the app keeps working on each device; sync resumes after you click **Restore** in the Supabase dashboard. No data is lost.
- **Size:** 500 MB of database, 50,000 monthly active students, 5 GB of data transfer a month. One student's progress is a few KB to around 200 KB, so this is thousands of students.
- **Two free projects** per account.
- If the app grows or starts earning money, the Pro plan (about US$25 a month) removes pausing and adds daily backups.

## Students in mainland China

- `supabase.co` is usually reachable from China but can be slow. The app is built for this: progress is always saved on the device first, sync happens quietly in the background, and if the server can't be reached the app shows "Can't reach the cloud right now" and tries again later. Nothing is lost.
- The sign-in code is only downloaded when a student opens the sign-in form, so students who never make an account never contact Supabase.
- If many students are in China later, options are a custom domain for Supabase (a paid add-on) or a China-hosted backend such as Tencent CloudBase. Phone-number or WeChat login would need a Chinese SMS or WeChat developer account, which usually requires a Chinese business licence.

## How sync works (for the curious)

- Every change is saved on the device first, then uploaded about 4 seconds later.
- When a student opens the app or comes back to it, the cloud copy is downloaded and merged: for each word, the most recent change wins; points earned on different devices are added up; the streak comes from the device that studied most recently; the newest settings win.
- "Reset all progress" and "Restore backup" replace the cloud copy too, when signed in.
- If someone else signs in on a device that held another student's progress, the new student's own cloud progress replaces it, so two students' progress is never mixed.
