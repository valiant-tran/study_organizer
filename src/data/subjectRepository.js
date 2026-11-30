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
    if (saved) {
      const subjects = JSON.parse(saved)
      const withoutSampleSubjects = subjects.filter(subject => !['bio', 'stats', 'history'].includes(subject.id))
      if (withoutSampleSubjects.length !== subjects.length) {
        persistLocal(withoutSampleSubjects)
      }
      return withoutSampleSubjects
    }
    return []
  } catch {
    return []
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

function localUpdateSubject(subjectId, updates) {
  localFallbackActive = true
  const updatedSubjects = localSubjects().map(subject => subject.id === subjectId ? { ...subject, ...updates } : subject)
  persistLocal(updatedSubjects)
  return updatedSubjects.find(subject => subject.id === subjectId) ?? null
}

export async function updateSubject(subjectId, updates) {
  if (!supabase) return localUpdateSubject(subjectId, updates)

  const { data, error } = await supabase
    .from('study_subjects')
    .update({ name: updates.name, description: updates.description ?? '' })
    .eq('id', subjectId)
    .select('id, name, description')
    .single()
  if (isMissingStudyTable(error)) return localUpdateSubject(subjectId, updates)
  throwIfError(error)
  return data
}

export async function deleteSubject(subjectId) {
  if (!supabase) {
    localFallbackActive = true
    persistLocal(localSubjects().filter(subject => subject.id !== subjectId))
    return
  }

  const { error } = await supabase.from('study_subjects').delete().eq('id', subjectId)
  if (isMissingStudyTable(error)) {
    localFallbackActive = true
    persistLocal(localSubjects().filter(subject => subject.id !== subjectId))
    return
  }
  throwIfError(error)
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

function localUpdateSession(subjectId, sessionId, updates) {
  localFallbackActive = true
  const subjects = localSubjects().map(subject => subject.id === subjectId
    ? { ...subject, sessions: subject.sessions.map(session => session.id === sessionId ? { ...session, ...updates } : session) }
    : subject)
  persistLocal(subjects)
  return subjects.find(subject => subject.id === subjectId)?.sessions.find(session => session.id === sessionId) ?? null
}

export async function updateStudySession(subjectId, sessionId, session) {
  if (!supabase) return localUpdateSession(subjectId, sessionId, session)

  const { data, error } = await supabase
    .from('study_sessions')
    .update({
      topic: session.topic,
      description: session.description ?? '',
      duration_minutes: session.minutes,
      notes: session.notes ?? '',
      reflection: session.reflection ?? '',
    })
    .eq('id', sessionId)
    .eq('subject_id', subjectId)
    .select('id, topic, description, started_at, duration_minutes, notes, reflection')
    .single()
  if (isMissingStudyTable(error)) return localUpdateSession(subjectId, sessionId, session)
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

export async function deleteStudySession(subjectId, sessionId) {
  if (!supabase) {
    localFallbackActive = true
    const subjects = localSubjects().map(subject => subject.id === subjectId
      ? { ...subject, sessions: subject.sessions.filter(session => session.id !== sessionId) }
      : subject)
    persistLocal(subjects)
    return
  }

  const { error } = await supabase
    .from('study_sessions')
    .delete()
    .eq('id', sessionId)
    .eq('subject_id', subjectId)
  if (isMissingStudyTable(error)) {
    localFallbackActive = true
    const subjects = localSubjects().map(subject => subject.id === subjectId
      ? { ...subject, sessions: subject.sessions.filter(session => session.id !== sessionId) }
      : subject)
    persistLocal(subjects)
    return
  }
  throwIfError(error)
}
