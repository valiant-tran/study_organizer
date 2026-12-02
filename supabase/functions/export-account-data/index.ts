import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { getBearerToken, handleOptions, json } from '../_shared/cors.ts'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })

Deno.serve(async (request) => {
  const options = handleOptions(request)
  if (options) return options
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  const token = getBearerToken(request)
  if (!token) return json({ error: 'Authentication required' }, 401)

  const { data: { user }, error: userError } = await admin.auth.getUser(token)
  if (userError || !user) return json({ error: 'Authentication required' }, 401)

  const [profileResult, subjectsResult, sessionsResult] = await Promise.all([
    admin.from('profiles').select('id, full_name, email, created_at').eq('id', user.id).maybeSingle(),
    admin.from('study_subjects').select('id, name, description, created_at').eq('user_id', user.id).order('created_at'),
    admin.from('study_sessions').select('id, subject_id, topic, description, started_at, ended_at, duration_minutes, notes, reflection, created_at').eq('user_id', user.id).order('started_at'),
  ])

  const firstError = profileResult.error || subjectsResult.error || sessionsResult.error
  if (firstError) return json({ error: 'Could not export account data.' }, 500)

  return json({
    exported_at: new Date().toISOString(),
    account: {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
    },
    profile: profileResult.data,
    subjects: subjectsResult.data,
    sessions: sessionsResult.data,
  }, 200, { 'Content-Disposition': 'attachment; filename="study-organizer-data.json"' })
})
