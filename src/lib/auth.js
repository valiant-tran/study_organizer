import { computed, reactive, readonly } from 'vue'
import { supabase, isSupabaseConfigured } from './supabase'

const state = reactive({
  session: null,
  user: null,
  ready: false,
  // True when the user arrived through a password-reset email link.
  recovering: false,
})

let initPromise = null

function setSession(session) {
  state.session = session
  state.user = session?.user ?? null
}

/** Load the current session once and keep it in sync with Supabase. */
export function initAuth() {
  if (initPromise) return initPromise

  initPromise = (async () => {
    if (!isSupabaseConfigured) {
      state.ready = true
      return
    }

    supabase.auth.onAuthStateChange((event, session) => {
      setSession(session)
      if (event === 'PASSWORD_RECOVERY') state.recovering = true
      if (event === 'SIGNED_OUT') state.recovering = false
    })

    const { data } = await supabase.auth.getSession()
    setSession(data.session)
    state.ready = true
  })()

  return initPromise
}

function requireClient() {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.',
    )
  }
  return supabase
}

/** Turn Supabase error messages into something friendlier for students. */
export function friendlyError(error) {
  const message = error?.message ?? String(error)
  const map = [
    [/invalid login credentials/i, 'That email and password combination is not correct.'],
    [/email not confirmed/i, 'Please confirm your email first. Check your inbox for the link we sent you.'],
    [/user already registered/i, 'An account with this email already exists. Try logging in instead.'],
    [/password should be at least/i, 'Your password is too short.'],
    [/rate limit|too many requests/i, 'Too many attempts. Please wait a minute and try again.'],
    [/same.*password|different from the old/i, 'Your new password must be different from your old one.'],
    [/failed to fetch|network/i, 'Could not reach the server. Check your internet connection.'],
  ]
  for (const [pattern, friendly] of map) {
    if (pattern.test(message)) return friendly
  }
  return message
}

export async function signUp({ email, password }) {
  const client = requireClient()
  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${window.location.origin}/` },
  })
  if (error) throw error
  // With "Confirm email" enabled in Supabase, no session is returned until the
  // user clicks the link in their inbox.
  return { needsConfirmation: !data.session }
}

export async function signIn({ email, password }) {
  const client = requireClient()
  const { error } = await client.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function sendPasswordReset(email) {
  const client = requireClient()
  const { error } = await client.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  if (error) throw error
}

export async function updatePassword(password) {
  const client = requireClient()
  const { error } = await client.auth.updateUser({ password })
  if (error) throw error
  state.recovering = false
}

export async function signOut() {
  const client = requireClient()
  const { error } = await client.auth.signOut()
  if (error) throw error
}

export async function exportAccountData() {
  const client = requireClient()
  const { data, error } = await client.functions.invoke('export-account-data')
  if (error) throw error
  return data
}

export async function deleteAccount() {
  const client = requireClient()
  const { error } = await client.functions.invoke('delete-account')
  if (error) throw error
  state.session = null
  state.user = null
}

export function useAuth() {
  return {
    state: readonly(state),
    isLoggedIn: computed(() => Boolean(state.session)),
    displayName: computed(
      () => state.user?.user_metadata?.full_name || state.user?.email?.split('@')[0] || '',
    ),
  }
}
