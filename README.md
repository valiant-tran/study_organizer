# Study Organizer

A study companion for setting clear goals, tracking focused study sessions, and reflecting on what you learned.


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

New subjects currently live in browser memory and reset on reload. Login, session creation/timing, notes, and persistence remain follow-up work.
