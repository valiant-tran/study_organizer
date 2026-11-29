<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import SubjectModal from '../components/SubjectModal.vue'
import StudySessionModal from '../components/StudySessionModal.vue'
import { totalMinutes } from '../data/subjects.js'
import { createStudySession, createSubject, isUsingLocalFallback, loadSubjects } from '../data/subjectRepository.js'
import { signOut, useAuth } from '../lib/auth.js'

const subjects = ref([])
const active = ref('all')
const modal = ref(false)
const sessionModal = ref(false)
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
    const subject = await createSubject(data)
    subjects.value.push(subject)
    persistenceNotice.value = isUsingLocalFallback()
    active.value = subject.id
    modal.value = false
  } catch (saveError) {
    error.value = saveError.message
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

async function logout() {
  await signOut()
  router.replace('/login')
}
</script>

<template>
  <div class="page">
    <header class="top">
      <button class="brand" @click="active = 'all'"><b>▥</b> study<span>space</span></button>
      <div class="user">◷ &nbsp;<strong>{{ hours }}</strong> hrs studied <i>{{ displayName.slice(0, 1).toUpperCase() }}</i><b>{{ displayName }}</b><button class="logout" type="button" @click="logout">Log out</button></div>
    </header>
    <aside class="side">
      <p class="eyebrow">WORKSPACE</p>
      <button class="nav" :class="{ on: active === 'all' }" @click="active = 'all'">⌂ &nbsp; Overview</button>
      <p class="eyebrow subjects-label">YOUR SUBJECTS · {{ subjects.length }}</p>
      <button v-for="subject in subjects" :key="subject.id" class="nav" :class="{ on: active === subject.id }" @click="active = subject.id"><i class="dot"></i>{{ subject.name }}<small>{{ subject.sessions.length }}</small></button>
      <button class="add-side" @click="modal = true">＋ &nbsp; Add subject</button>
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
      <div class="cards"><article v-for="subject in (chosen ? [chosen] : subjects)" :key="subject.id" class="card"><div class="card-head"><b class="tile">{{ subject.name.slice(0, 1) }}</b><div class="flex-grow"><button class="subject-name" @click="active = subject.id">{{ subject.name }}</button><p class="muted">{{ subject.description || 'A space for your notes and study sessions.' }}</p></div><button class="link" :aria-label="`Open ${subject.name}`" @click="active = subject.id">↗</button></div><div class="metrics"><span>LAST WORKED<strong>{{ subject.sessions[0]?.date || 'Not started' }}</strong></span><span>TIME SPENT<strong>{{ subjectTime(subject) }}</strong></span></div><p class="eyebrow recent">RECENT TOPICS</p><div v-if="subject.sessions.length" class="chips"><span v-for="session in subject.sessions.slice(0, 3)" :key="session.id || session.topic">{{ session.topic }}</span><span v-if="subject.sessions.length > 3">+{{ subject.sessions.length - 3 }} more</span></div><p v-else class="muted">No sessions yet. Your first one starts here.</p></article></div>
      <footer>Keep showing up. You’re doing great.<span>Study Organizer · 2026</span></footer>
    </main>
    <SubjectModal :open="modal" @close="modal = false" @save="addSubject" />
    <StudySessionModal :open="sessionModal" :subject-name="chosen?.name" @close="sessionModal = false" @save="saveSession" />
  </div>
</template>
