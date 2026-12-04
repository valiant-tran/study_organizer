# Study Organizer

> **Study with intention. Remember with evidence.**

Study Organizer turns scattered study time into a calm, repeatable practice.
Choose a subject, run a focused session, and reflect while the material is still
fresh.

[Product](#the-product) · [The method](#the-method) · [Why it works](#why-it-works) · [Run locally](#run-locally)

## The product

Study Organizer gives every subject a dedicated space for the work that matters:

- **Subject spaces** — Keep courses, topics, notes, and reflections together.
- **Focused sessions** — Record what you studied, how long you worked, and what you covered.
- **Useful history** — Revisit completed sessions instead of starting from a blank page.
- **Account-backed storage** — Save your workspace securely with Supabase and access it after signing in.
- **Account controls** — Download your data as JSON or permanently delete your account.

## The method

The workflow is intentionally small:

1. **Choose a subject** — Give every course its own space.
2. **Start a focused session** — Capture the topic and the time.
3. **Reflect while it is fresh** — Save the insight you want to remember.

## Why it works

Good study tools should do more than count minutes. Study Organizer is designed
around three durable learning behaviors:

| Principle | In the app |
| --- | --- |
| **Retrieve, don’t reread** | Finish sessions with a reflection that asks you to bring ideas back from memory. |
| **Make the gaps visible** | Explain topics in your own words so the next review target is easier to spot. |
| **Build a record that compounds** | Keep subjects, topics, and reflections together so the next session has a clear place to start. |

## Run locally

Requires Node.js `20.19+` or `22.12+`.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Routes

- `/` — Public product landing page
- `/login` — Existing login page
- `/signup` — Existing sign-up page
- `/app` — Authenticated study workspace
- `/forgot-password` — Password reset request
- `/reset-password` — Password update flow
- `/privacy` — Privacy Policy placeholder
- `/terms` — Terms of Service placeholder

## Supabase setup

Copy `.env.example` to `.env` and set:

```bash
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Run `supabase/setup.sql` in the Supabase SQL Editor. It creates the profile,
subject, and study-session tables with Row Level Security scoped to the signed-in
user. Never put a service-role key in the frontend.

For deployment guidance, including EU region selection, password policy, rate
limits, redirect URLs, and Edge Functions, see
[`supabase/DEPLOYMENT.md`](supabase/DEPLOYMENT.md).

### Account data functions

Deploy the privacy controls after linking the Supabase project:

```bash
supabase functions deploy export-account-data
supabase functions deploy delete-account
```

The hosted runtime supplies `SUPABASE_SERVICE_ROLE_KEY` to these functions. The
key must never be exposed as a `VITE_` variable or committed to the repository.

### Privacy and tracking

The app persists only the strictly necessary Supabase authentication session in
browser storage. It includes no analytics, advertising, Sentry, or other
non-essential third-party scripts. If optional tracking is added later, load it
only after a separate, explicit consent choice.

The public legal pages are structured placeholders. Replace the bracketed data
controller and contact details, then have the final text reviewed before launch:

- [`/privacy`](src/views/PrivacyView.vue)
- [`/terms`](src/views/TermsView.vue)

## Project map

```text
src/components/  Reusable interface pieces, modals, and account controls
src/data/        Subject and study-session persistence
src/lib/         Supabase client, authentication, and validation
src/layouts/     Authentication layout
src/pages/       Authenticated study workspace
src/views/       Landing, legal, home, and authentication views
supabase/        Database SQL, deployment notes, and account Edge Functions
```

## Tech stack

- Vue 3 with Vite and JavaScript
- Tailwind CSS
- Supabase Auth and Postgres persistence
- Supabase Edge Functions for account export and deletion

## Ownership

The landing page and authenticated Main Page belong to Valiant’s workstream.
Login and sign-up remain separate auth views so the product page can introduce
the experience before asking visitors to create an account.

**Study Organizer · Built for better learning**

[View the project on GitHub](https://github.com/valiant-tran/study_organizer)
