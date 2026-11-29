# Study Organizer

A study companion for setting clear goals, tracking focused study sessions, and reflecting on what you learned.


## Tech stack

- Vue 3 with Vite (JavaScript)
- Tailwind CSS
- Supabase for authenticated persistence, with local demo storage when it is not configured

## Run locally

Requires Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Create a production build with `npm run build`.

## Supabase setup

Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` to your Supabase project URL and publishable/anon key.
Apply both `supabase/schema.sql` and
`supabase/migrations/20261128000000_create_study_data.sql` in the Supabase SQL
editor. They create the user profile, subject, and study-session tables with
row-level security scoped to the signed-in user. Do not put a service-role key
in the frontend.

For password reset, set the Supabase Site URL to `http://localhost:5173` and
add `http://localhost:5173/reset-password` as a Redirect URL.

Until Supabase is configured, the app uses browser local storage seeded with
sample subjects. Configured Supabase access requires a signed-in user; the Login
The authentication pages are available at `/login`, `/signup`,
`/forgot-password`, and `/reset-password`.

## File layout

    src/components/  Reusable interface pieces and auth controls
    src/data/        Sample data, summary helpers, and persistence adapter
    src/lib/         Supabase client and auth helpers
    src/layouts/     Authentication layout
    src/router/      Auth-aware application routes
    src/views/       Home and authentication views
    supabase/        Profile and study-data SQL
    src/pages/       Main Page workspace
    src/App.vue      App composition
    src/main.js      Vue entry point and global styles
    src/style.css    Tailwind directives and shared visual styles
    index.html       Vite document shell
    vite.config.js   Vue/Vite configuration

The Main Page supports subject overview, navigation, filtering, and adding a
subject. Subjects and study-session records persist in Supabase after the
SQL scripts and authentication are configured; local demo data persists in
that browser. The interactive study-session workflow remains follow-up work.
