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
Apply `supabase/migrations/20261128000000_create_study_data.sql` in the Supabase
SQL editor. The tables use row-level security and are scoped to the signed-in
user. Do not put a service-role key in the frontend.

Until Supabase is configured, the app uses browser local storage seeded with
sample subjects. Configured Supabase access requires a signed-in user; the Login
Page/authentication handoff is intentionally left to Aflin.

## File layout

    src/components/  Reusable interface pieces (SubjectModal)
    src/data/        Sample data, summary helpers, and persistence adapter
    src/lib/         Supabase client setup
    supabase/        Database migrations
    src/pages/       Page-level views (MainPage)
    src/App.vue      App composition
    src/main.js      Vue entry point and global styles
    src/style.css    Tailwind directives and shared visual styles
    index.html       Vite document shell
    vite.config.js   Vue/Vite configuration

The Main Page supports subject overview, navigation, filtering, and adding a
subject. Subjects and study-session records persist in Supabase after the
migration and authentication are configured; local demo data persists in that
browser. Login and the interactive study-session workflow remain out of scope
for this handoff.
