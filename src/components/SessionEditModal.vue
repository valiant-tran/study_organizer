<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  open: Boolean,
  session: { type: Object, default: null },
})
const emit = defineEmits(['close', 'save'])
const topic = ref('')
const minutes = ref(1)
const description = ref('')
const notes = ref('')
const reflection = ref('')
const error = ref('')

function fillForm() {
  topic.value = props.session?.topic ?? ''
  minutes.value = props.session?.minutes ?? 1
  description.value = props.session?.description ?? ''
  notes.value = props.session?.notes ?? ''
  reflection.value = props.session?.reflection ?? ''
  error.value = ''
}

watch(() => [props.open, props.session], ([open]) => {
  if (open) fillForm()
}, { deep: true })

function submit() {
  const duration = Number(minutes.value)
  if (!topic.value.trim()) {
    error.value = 'Add a topic before saving.'
    return
  }
  if (!Number.isFinite(duration) || duration < 1) {
    error.value = 'Enter at least 1 minute.'
    return
  }
  emit('save', {
    id: props.session.id,
    topic: topic.value.trim(),
    minutes: Math.round(duration),
    description: description.value.trim(),
    notes: notes.value.trim(),
    reflection: reflection.value.trim(),
  })
}
</script>

<template>
  <div v-if="open" class="backdrop" @click.self="emit('close')">
    <section class="modal session-modal" role="dialog" aria-modal="true" aria-labelledby="edit-session-title">
      <div class="modal-header"><div><p class="eyebrow">EDIT STUDY SESSION</p><h2 id="edit-session-title">Update session</h2><p class="muted">Correct the details or improve your reflection.</p></div><button class="close" aria-label="Close" @click="emit('close')">✕</button></div>
      <form class="session-form" @submit.prevent="submit">
        <label>Topic<input v-model="topic" autofocus maxlength="120"></label>
        <label>Minutes studied<input v-model="minutes" type="number" min="1" step="1"></label>
        <label>Description <span class="muted">(optional)</span><textarea v-model="description" maxlength="500"></textarea></label>
        <label>Summary <span class="muted">(optional)</span><textarea v-model="reflection" maxlength="2000"></textarea></label>
        <label>Notes <span class="muted">(optional)</span><textarea v-model="notes" maxlength="2000"></textarea></label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <div class="actions"><button type="button" class="secondary" @click="emit('close')">Cancel</button><button class="primary">Save changes</button></div>
      </form>
    </section>
  </div>
</template>
