<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  open: Boolean,
  subjectName: { type: String, default: '' },
})
const emit = defineEmits(['close', 'save'])

const phase = ref('setup')
const topic = ref('')
const description = ref('')
const notes = ref('')
const reflection = ref('')
const minutes = ref(0)
const error = ref('')
const startedAt = ref('')
const elapsedSeconds = ref(0)
let timerId

const timerLabel = computed(() => {
  const hours = Math.floor(elapsedSeconds.value / 3600)
  const mins = Math.floor((elapsedSeconds.value % 3600) / 60)
  const seconds = elapsedSeconds.value % 60
  return [hours, mins, seconds].map((part, index) => index === 0 ? String(part).padStart(2, '0') : String(part).padStart(2, '0')).join(':')
})

function reset() {
  clearInterval(timerId)
  phase.value = 'setup'
  topic.value = ''
  description.value = ''
  notes.value = ''
  reflection.value = ''
  minutes.value = 0
  elapsedSeconds.value = 0
  startedAt.value = ''
  error.value = ''
}

watch(() => props.open, open => {
  if (open) reset()
  else clearInterval(timerId)
})

function startSession() {
  if (!topic.value.trim()) {
    error.value = 'Add a topic before starting your session.'
    return
  }
  error.value = ''
  startedAt.value = new Date().toISOString()
  phase.value = 'active'
  timerId = window.setInterval(() => { elapsedSeconds.value += 1 }, 1000)
}

function endSession() {
  clearInterval(timerId)
  minutes.value = Math.max(1, Math.round(elapsedSeconds.value / 60))
  phase.value = 'review'
}

function saveSession() {
  if (!topic.value.trim()) {
    error.value = 'Add a topic before saving your session.'
    return
  }
  const duration = Number(minutes.value)
  if (!Number.isFinite(duration) || duration < 1) {
    error.value = 'Enter at least 1 minute for this session.'
    return
  }
  emit('save', {
    topic: topic.value.trim(),
    description: description.value.trim(),
    minutes: Math.round(duration),
    startedAt: startedAt.value || new Date().toISOString(),
    endedAt: new Date().toISOString(),
    notes: notes.value.trim(),
    reflection: reflection.value.trim(),
    date: new Date().toLocaleDateString(),
  })
  reset()
}

function close() {
  reset()
  emit('close')
}

onBeforeUnmount(() => clearInterval(timerId))
</script>

<template>
  <div v-if="open" class="backdrop" @click.self="close">
    <section class="modal session-modal" role="dialog" aria-modal="true" aria-labelledby="session-title">
      <div class="modal-header">
        <div>
          <p class="eyebrow">{{ subjectName }}</p>
          <h2 id="session-title">{{ phase === 'setup' ? 'Start a study session' : phase === 'active' ? 'Session in progress' : 'Reflect on your session' }}</h2>
          <p class="muted">{{ phase === 'setup' ? 'Choose what you are working on.' : phase === 'active' ? 'Stay focused, then add notes as you go.' : 'Edit the details and save what you learned.' }}</p>
        </div>
        <button class="close" aria-label="Close" @click="close">✕</button>
      </div>

      <form v-if="phase === 'setup'" class="session-form" @submit.prevent="startSession">
        <label>Topic<input v-model="topic" autofocus maxlength="120" placeholder="e.g. Photosynthesis"></label>
        <label>Description <span class="muted">(optional)</span><textarea v-model="description" maxlength="500" placeholder="What will you focus on?"></textarea></label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <div class="actions"><button type="button" class="secondary" @click="close">Cancel</button><button class="primary">Start session</button></div>
      </form>

      <form v-else-if="phase === 'active'" class="session-form" @submit.prevent="endSession">
        <div class="timer" aria-live="polite">{{ timerLabel }}</div>
        <label>Notes <span class="muted">(optional)</span><textarea v-model="notes" class="notes-input" placeholder="Capture ideas, questions, and examples while you study."></textarea></label>
        <div class="actions"><button type="button" class="secondary" @click="close">Discard</button><button class="primary">End session</button></div>
      </form>

      <form v-else class="session-form" @submit.prevent="saveSession">
        <label>Topic<input v-model="topic" maxlength="120"></label>
        <label>Minutes studied<input v-model="minutes" type="number" min="1" step="1"></label>
        <label>Session summary <span class="muted">(optional)</span><textarea v-model="reflection" maxlength="2000" placeholder="What did you learn or understand better?"></textarea></label>
        <label>Notes <span class="muted">(optional)</span><textarea v-model="notes" maxlength="2000"></textarea></label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <div class="actions"><button type="button" class="secondary" @click="close">Discard</button><button class="primary">Save session</button></div>
      </form>
    </section>
  </div>
</template>
