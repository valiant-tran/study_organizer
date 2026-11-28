# Study Organizer

A study companion for setting clear goals, tracking focused study sessions, and reflecting on what you learned.

## Project status

The first implementation is the **Valiant-owned Main Page**: a responsive subject overview with summary cards and a working Add Subject flow. Login and sign-up are assigned to Aflin and have not been implemented here.

## Tech stack

- Vue 3 with Vite (JavaScript)
- Tailwind CSS
- Supabase planned for persistence; the current page uses sample in-memory data

## Run locally

Requires Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Create a production build with npm run build.

## File layout

    src/components/  Reusable interface pieces (SubjectModal)
    src/data/        Temporary sample data and summary helpers
    src/pages/       Page-level views (MainPage)
    src/App.vue      App composition
    src/main.js      Vue entry point and global styles
    src/style.css    Tailwind directives and shared visual styles
    index.html       Vite document shell
    vite.config.js   Vue/Vite configuration

## Working boundaries

- **Valiant — Main Page:** own src/pages/MainPage.vue, its page UI, and Main Page data/helpers. The page currently uses sample subjects.
- **Aflin — Login Page:** build login/sign-up separately and coordinate the route/authentication handoff before integration. Keep the Main Page files intact; discuss shared shell and global styles together.
- **Shared later work:** replace src/data/subjects.js sample records with Supabase. Keep secrets in local environment variables; never commit credentials. The PDF mentions saving account details to CSV; decide secure authentication and storage together before connecting that flow.

New subjects currently live in browser memory and reset on reload. Login, session creation/timing, notes, and persistence remain follow-up work.