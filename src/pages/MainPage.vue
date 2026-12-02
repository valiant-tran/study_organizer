<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import SubjectModal from '../components/SubjectModal.vue'
import StudySessionModal from '../components/StudySessionModal.vue'
import SessionEditModal from '../components/SessionEditModal.vue'
import AccountPrivacyPanel from '../components/AccountPrivacyPanel.vue'
import { totalMinutes } from '../data/subjects.js'
import { createStudySession, createSubject, deleteStudySession, deleteSubject, isUsingLocalFallback, loadSubjects, updateStudySession, updateSubject } from '../data/subjectRepository.js'
import { signOut, useAuth } from '../lib/auth.js'

const subjects = ref([])
const active = ref('all')
const modal = ref(false)
const editingSubject = ref(null)
const sessionModal = ref(false)
const editingSession = ref(null)
const sessionEditModal = ref(false)
const accountPanel = ref(false)
const loading = ref(true)
const error = ref('')
const persistenceNotice = ref(false)
const router = useRouter()
const auth = useAuth()

const chosen = computed(() => subjects.value.find(subject => subject.id === active.value))
const hours = computed(() => (totalMinutes(subjects.value) / 60).toFixed(1))
const count = computed(() => subjects.value.reduce((total, subject) => total + subject.sessions.length, 0))
const displayName = computed(() => auth.displayName.value || 'Student')
const formatMinutes = minutes => minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} hr${minutes % 60 ? ` ${minutes % 60} min` : ''}`
const subjectTime = subject => formatMinutes(subject.sessions.reduce((total, session) => total + session.minutes, 0))

onMounted(async () => {
  try {
    subjects.value = await loadSubjects()
    persistenceNotice.value = isUsingLocalFallback()
  } catch (loadError) {
    error.value = loadError.message
  } finally {
    loading.value = false
  }
})

async function addSubject(data) {
  try {
    error.value = ''
    if (data.id) {
      const subject = subjects.value.find(item => item.id === data.id)
      const updated = await updateSubject(data.id, data)
      Object.assign(subject, updated)
    } else {
      const subject = await createSubject(data)
      subjects.value.push(subject)
      active.value = subject.id
    }
    persistenceNotice.value = isUsingLocalFallback()
    modal.value = false
    editingSubject.value = null
  } catch (saveError) {
    error.value = saveError.message
  }
}

function editSubject(subject) {
  editingSubject.value = subject
  modal.value = true
}

async function removeSubject(subject) {
  if (!window.confirm(`Delete ${subject.name} and all of its study sessions?`)) return
  try {
    error.value = ''
    await deleteSubject(subject.id)
    subjects.value = subjects.value.filter(item => item.id !== subject.id)
    if (active.value === subject.id) active.value = 'all'
  } catch (deleteError) {
    error.value = deleteError.message
  }
}

function startSession() {
  if (chosen.value) sessionModal.value = true
}

async function saveSession(session) {
  try {
    error.value = ''
    const savedSession = await createStudySession(chosen.value.id, session)
    chosen.value.sessions.unshift(savedSession)
    persistenceNotice.value = isUsingLocalFallback()
    sessionModal.value = false
  } catch (saveError) {
    error.value = saveError.message
  }
}

function editSession(session) {
  editingSession.value = session
  sessionEditModal.value = true
}

async function saveEditedSession(session) {
  try {
    error.value = ''
    const updated = await updateStudySession(chosen.value.id, session.id, session)
    const index = chosen.value.sessions.findIndex(item => item.id === session.id)
    chosen.value.sessions[index] = updated
    sessionEditModal.value = false
    editingSession.value = null
  } catch (saveError) {
    error.value = saveError.message
  }
}

async function removeSession(session) {
  if (!window.confirm(`Delete the study session “${session.topic}”?`)) return
  try {
    error.value = ''
    await deleteStudySession(chosen.value.id, session.id)
    chosen.value.sessions = chosen.value.sessions.filter(item => item.id !== session.id)
  } catch (deleteError) {
    error.value = deleteError.message
  }
}

async function logout() {
  await signOut()
  router.replace('/login')
}

function accountDeleted() {
  router.replace('/login')
}
</script>

<template>
  <div class="page">
    <header class="top">
      <button class="brand" @click="active = 'all'"><b>▥</b> study<span>space</span></button>
      <div class="user">◷ &nbsp;<strong>{{ hours }}</strong> hrs studied <i>{{ displayName.slice(0, 1).toUpperCase() }}</i><b>{{ displayName }}</b><button class="account-button" type="button" @click="accountPanel = true">Account &amp; privacy</button><button class="logout" type="button" @click="logout">Log out</button></div>
    </header>
    <aside class="side">
      <p class="eyebrow">WORKSPACE</p>
      <button class="nav" :class="{ on: active === 'all' }" @click="active = 'all'">⌂ &nbsp; Overview</button>
      <p class="eyebrow subjects-label">YOUR SUBJECTS · {{ subjects.length }}</p>
      <button v-for="subject in subjects" :key="subject.id" class="nav" :class="{ on: active === subject.id }" @click="active = subject.id"><i class="dot"></i>{{ subject.name }}<small>{{ subject.sessions.length }}</small></button>
      <button class="add-side" @click="editingSubject = null; modal = true">＋ &nbsp; Add subject</button>
      <div class="note"><b>✳ &nbsp; Small steps add up.</b><p>Every session is progress worth remembering.</p></div>
    </aside>
    <main class="main">
      <p v-if="persistenceNotice" class="persistence-notice" role="status">Supabase study tables are not set up yet. Subjects are being saved in this browser for now. Run the SQL files in <code>supabase/</code> to enable account-backed storage.</p>
      <p v-if="loading" class="muted" role="status">Loading your study space…</p>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="intro">
        <div>
          <p class="eyebrow">{{ chosen ? 'SUBJECT SPACE' : 'YOUR STUDY SPACE' }}</p>
          <h1>{{ chosen ? chosen.name : 'Your learning, in one place' }}</h1>
          <p class="muted">{{ chosen ? (chosen.description || 'A space for study sessions and topics.') : 'Add a subject to begin tracking what you learn.' }}</p>
        </div>
        <button v-if="chosen" class="primary" type="button" @click="startSession">Start study session</button>
      </div>
      <div class="stats"><article><i>◷</i>Time invested<strong>{{ formatMinutes(totalMinutes(subjects)) }}</strong></article><article><i>▤</i>Study sessions<strong>{{ count }}</strong></article><article><i>✳</i>Subjects in focus<strong>{{ subjects.length }}</strong></article></div>
      <div class="section"><div><h2>{{ chosen ? 'Study overview' : 'Your subjects' }}</h2><p class="muted">{{ chosen ? 'A look at what you’ve covered so far.' : 'Add your first subject to get started.' }}</p></div><button v-if="chosen" class="link" @click="active = 'all'">View all subjects →</button></div>
      <div class="cards"><article v-for="subject in (chosen ? [chosen] : subjects)" :key="subject.id" class="card"><div class="card-head"><b class="tile">{{ subject.name.slice(0, 1) }}</b><div class="flex-grow"><button class="subject-name" @click="active = subject.id">{{ subject.name }}</button><p class="muted">{{ subject.description || 'A space for your notes and study sessions.' }}</p></div><div class="card-actions"><button class="icon-button" :aria-label="`Edit ${subject.name}`" @click="editSubject(subject)">✎</button><button class="icon-button danger" :aria-label="`Delete ${subject.name}`" @click="removeSubject(subject)">⌫</button></div></div><div class="metrics"><span>LAST WORKED<strong>{{ subject.sessions[0]?.date || 'Not started' }}</strong></span><span>TIME SPENT<strong>{{ subjectTime(subject) }}</strong></span></div><p class="eyebrow recent">RECENT TOPICS</p><div v-if="subject.sessions.length" class="chips"><span v-for="session in subject.sessions.slice(0, 3)" :key="session.id || session.topic">{{ session.topic }}</span><span v-if="subject.sessions.length > 3">+{{ subject.sessions.length - 3 }} more</span></div><p v-else class="muted">No sessions yet. Your first one starts here.</p></article></div>
      <section v-if="chosen" class="session-list"><div class="section session-list-heading"><div><h2>Completed sessions</h2><p class="muted">Edit or remove a reflection whenever you need.</p></div></div><p v-if="!chosen.sessions.length" class="muted">No completed sessions yet.</p><article v-for="session in chosen.sessions" :key="session.id" class="session-row"><div><b>{{ session.topic }}</b><p class="muted">{{ session.date }} · {{ formatMinutes(session.minutes) }}</p><p v-if="session.reflection" class="session-reflection">{{ session.reflection }}</p></div><div class="session-actions"><button class="icon-button" :aria-label="`Edit ${session.topic}`" @click="editSession(session)">✎</button><button class="icon-button danger" :aria-label="`Delete ${session.topic}`" @click="removeSession(session)">⌫</button></div></article></section>
      <footer>Keep showing up. You’re doing great.<span>Study Organizer · 2026</span></footer>
    </main>
    <SubjectModal :open="modal" :subject="editingSubject" @close="modal = false; editingSubject = null" @save="addSubject" />
    <StudySessionModal :open="sessionModal" :subject-name="chosen?.name" @close="sessionModal = false" @save="saveSession" />
    <SessionEditModal :open="sessionEditModal" :session="editingSession" @close="sessionEditModal = false; editingSession = null" @save="saveEditedSession" />
    <AccountPrivacyPanel :open="accountPanel" @close="accountPanel = false" @deleted="accountDeleted" />
  </div>
</template>
