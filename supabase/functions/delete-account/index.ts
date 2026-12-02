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

  const { error } = await admin.auth.admin.deleteUser(user.id)
  if (error) return json({ error: 'Could not delete the account.' }, 500)

  return json({ deleted: true })
})
