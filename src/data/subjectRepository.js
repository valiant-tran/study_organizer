import { initialSubjects } from './subjects.js'
import { supabase } from '../lib/supabase.js'

const storageKey = 'study-organizer-data-v1'
let localFallbackActive = false

function isMissingStudyTable(error) {
  return error?.code === 'PGRST205'
    || error?.message?.includes("Could not find the table 'public.study_subjects'")
    || error?.message?.includes("Could not find the table 'public.study_sessions'")
}

export function isUsingLocalFallback() {
  return localFallbackActive
}

function createLocalSubject(subject) {
  localFallbackActive = true
  const subjects = localSubjects()
  const created = { ...subject, id: crypto.randomUUID(), sessions: [] }
  persistLocal([...subjects, created])
  return created
}

function localSubjects() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) return JSON.parse(saved)
    const seeded = initialSubjects.map(subject => ({
      ...subject,
      sessions: subject.sessions.map((session, index) => ({
        ...session,
        id: `${subject.id}-sample-${index}`,
      })),
    }))
    localStorage.setItem(storageKey, JSON.stringify(seeded))
    return seeded
  } catch {
    return initialSubjects
  }
}

function persistLocal(subjects) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(subjects))
  } catch {
    throw new Error('Your browser could not save this data locally.')
  }
}

function throwIfError(error) {
  if (error) throw new Error(error.message)
}

export async function loadSubjects() {
  if (!supabase) return localSubjects()

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  throwIfError(userError)
  if (!user) throw new Error('Sign in to load your Supabase study data.')

  const { data: subjectRows, error: subjectError } = await supabase
    .from('study_subjects')
    .select('id, name, description, created_at')
    .order('created_at', { ascending: true })
  if (isMissingStudyTable(subjectError)) {
    localFallbackActive = true
    return localSubjects()
  }
  throwIfError(subjectError)

  const ids = subjectRows.map(subject => subject.id)
  let sessionRows = []
  if (ids.length) {
    const { data, error } = await supabase
      .from('study_sessions')
      .select('id, subject_id, topic, description, started_at, duration_minutes, notes, reflection')
      .in('subject_id', ids)
      .order('started_at', { ascending: false })
    if (isMissingStudyTable(error)) {
      localFallbackActive = true
      return localSubjects()
    }
    throwIfError(error)
    sessionRows = data
  }

  return subjectRows.map(subject => ({
    ...subject,
    sessions: sessionRows
      .filter(session => session.subject_id === subject.id)
      .map(session => ({
        id: session.id,
        topic: session.topic,
        description: session.description,
        date: new Date(session.started_at).toLocaleDateString(),
        minutes: session.duration_minutes,
        notes: session.notes,
        reflection: session.reflection,
      })),
  }))
}

export async function createSubject(subject) {
  if (!supabase) {
    return createLocalSubject(subject)
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  throwIfError(userError)
  if (!user) throw new Error('Sign in before saving subjects to Supabase.')

  const { data, error } = await supabase
    .from('study_subjects')
    .insert({ ...subject, user_id: user.id })
    .select('id, name, description')
    .single()
  if (isMissingStudyTable(error)) return createLocalSubject(subject)
  throwIfError(error)
  return { ...data, sessions: [] }
}

export async function createStudySession(subjectId, session) {
  if (!supabase) {
    const subjects = localSubjects()
    const updated = subjects.map(subject => subject.id === subjectId
      ? { ...subject, sessions: [{ ...session, id: crypto.randomUUID() }, ...subject.sessions] }
      : subject)
    persistLocal(updated)
    return updated.find(subject => subject.id === subjectId)?.sessions[0] ?? null
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  throwIfError(userError)
  if (!user) throw new Error('Sign in before saving study sessions to Supabase.')

  const { data, error } = await supabase
    .from('study_sessions')
    .insert({
      subject_id: subjectId,
      user_id: user.id,
      topic: session.topic,
      description: session.description ?? '',
      started_at: session.startedAt ?? new Date().toISOString(),
      ended_at: session.endedAt ?? null,
      duration_minutes: session.minutes ?? 0,
      notes: session.notes ?? '',
      reflection: session.reflection ?? '',
    })
    .select('id, subject_id, topic, description, started_at, duration_minutes, notes, reflection')
    .single()
  if (isMissingStudyTable(error)) {
    localFallbackActive = true
    const subjects = localSubjects()
    const updated = subjects.map(subject => subject.id === subjectId
      ? { ...subject, sessions: [{ ...session, id: crypto.randomUUID() }, ...subject.sessions] }
      : subject)
    persistLocal(updated)
    return updated.find(subject => subject.id === subjectId)?.sessions[0] ?? null
  }
  throwIfError(error)
  return {
    id: data.id,
    topic: data.topic,
    description: data.description,
    date: new Date(data.started_at).toLocaleDateString(),
    minutes: data.duration_minutes,
    notes: data.notes,
    reflection: data.reflection,
  }
}
