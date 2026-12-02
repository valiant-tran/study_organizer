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

Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` to your Supabase project URL and publishable/anon key.
Apply `supabase/setup.sql` in the Supabase SQL editor. It creates the profile,
subject, and study-session tables with row-level security scoped to the signed-in
user. Do not put a service-role key in the frontend.

The public `/privacy` and `/terms` routes are structured placeholders. Replace
the bracketed controller and contact details, and have the final legal text
reviewed before launch.

### Auth and EU deployment checklist

Hosted Supabase project settings cannot be changed by frontend code. Before
launch, configure the Supabase Dashboard as follows:

- Create or migrate the project in an EU region, such as Frankfurt (`eu-central-1`), where available.
- Set Authentication → Password security to a minimum length of 12 characters and enable leaked-password protection where available.
- Configure Authentication → Rate Limits for sign-in, sign-up, password reset, and email verification; keep the provider defaults or stricter values appropriate for the service.
- Set the Site URL and redirect URLs to the actual HTTPS production origin and `/reset-password` route.
- Deploy the account functions in `supabase/functions/` with the Supabase CLI. They require the platform-provided `SUPABASE_SERVICE_ROLE_KEY`; never expose that key as a `VITE_` variable or commit it.

The app only persists the strictly necessary Supabase authentication session in
browser storage. It includes no analytics, advertising, Sentry, or other
non-essential third-party scripts. If one is added later, load it only after a
separate, explicit consent choice.

For password reset, set the Supabase Site URL to `http://localhost:5173` and
add `http://localhost:5173/reset-password` as a Redirect URL.

Until Supabase is configured, the app uses browser local storage without sample
subjects. Configured Supabase access requires a signed-in user; the Login
The authentication pages are available at `/login`, `/signup`,
`/forgot-password`, and `/reset-password`.

## File layout

    src/components/  Reusable interface pieces and auth controls
    src/data/        Sample data, summary helpers, and persistence adapter
    src/lib/         Supabase client and auth helpers
    src/layouts/     Authentication layout
    src/router/      Auth-aware application routes
    src/views/       Home and authentication views
    supabase/        Profile, study-data SQL, and account Edge Functions
    src/pages/       Main Page workspace
    src/App.vue      App composition
    src/main.js      Vue entry point and global styles
    src/style.css    Tailwind directives and shared visual styles
    index.html       Vite document shell
    vite.config.js   Vue/Vite configuration

The Main Page supports subject overview, navigation, filtering, and adding,
editing, and deleting subjects and study sessions. Subjects and study-session
records persist in Supabase after the SQL setup and authentication are
configured. Signed-in users can download their data or request account deletion
from Account & Privacy.
