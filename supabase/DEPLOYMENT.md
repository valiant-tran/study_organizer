# Supabase deployment checklist

This project keeps the browser client limited to the public URL and anon key.
The service-role key belongs only to Supabase Edge Functions and must never be
placed in `.env` as a `VITE_` variable.

## Database and region

1. Select an EU region, preferably Frankfurt (`eu-central-1`) when creating the
   hosted project. The region cannot be changed by this Vue app.
2. Run `supabase/setup.sql` in the Supabase SQL Editor.
3. Confirm that `profiles`, `study_subjects`, and `study_sessions` have RLS
   enabled and that their policies restrict rows to the authenticated user.

## Auth settings

In Authentication settings:

- Set the Site URL and redirect URLs to the production HTTPS origin.
- Require email confirmation before first login.
- Set the minimum password length to 12 characters and enable leaked-password
  protection when available.
- Keep sign-in, sign-up, password-reset, and verification rate limits enabled;
  use stricter limits if the project is exposed to abuse.

## Edge Functions

Deploy both functions with the Supabase CLI after linking the project:

```sh
supabase functions deploy export-account-data
supabase functions deploy delete-account
```

The hosted runtime supplies `SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY`. The functions verify the caller's access token
before using the service role. `delete-account` calls the Auth admin deletion
operation, which removes `auth.users` and cascades the user's profile, subjects,
and sessions.
