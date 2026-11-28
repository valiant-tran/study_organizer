# Study Organizer
Aims to solve inefficient studying by settings clear goals, deadlines and deep analysis after all sessions.

Built with Vue 3 (Vite), Tailwind CSS v4 and Supabase.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Supabase project, then copy `.env.example` to `.env` and fill in
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Dashboard → Project Settings → API).
3. In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql). It creates a
   `profiles` table that stores each user's name and is filled automatically on sign-up.
4. In Supabase → Authentication → URL Configuration, set **Site URL** to `http://localhost:5173`
   and add `http://localhost:5173/reset-password` to **Redirect URLs** (needed for forgot password).
5. Start the dev server:
   ```bash
   npm run dev
   ```

## Project structure

```
src/
  lib/          supabase client, auth helpers, form validation
  router/       routes + auth guards (logged-out users go to /login)
  layouts/      AuthLayout (blue "why write after studying" panel + form)
  components/   shared UI (inputs, buttons, alerts, top taskbar)
  views/auth/   Login, Sign up, Forgot password, Reset password
supabase/       SQL to run in your Supabase project
```

## Auth pages

| Route              | Purpose                                                        |
| ------------------ | -------------------------------------------------------------- |
| `/login`           | Email + password login                                         |
| `/signup`          | Name, email, password; sends a confirmation email if enabled   |
| `/forgot-password` | Sends a password reset link                                    |
| `/reset-password`  | Opened from the reset email; sets a new password               |
