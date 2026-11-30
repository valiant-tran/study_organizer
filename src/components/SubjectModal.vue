<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  open: Boolean,
  subject: { type: Object, default: null },
})
const emit = defineEmits(['close', 'save'])
const name = ref('')
const description = ref('')
const error = ref('')

function fillForm() {
  name.value = props.subject?.name ?? ''
  description.value = props.subject?.description ?? ''
  error.value = ''
}

watch(() => [props.open, props.subject], ([open]) => {
  if (open) fillForm()
}, { deep: true })

function submit() {
  if (!name.value.trim()) {
    error.value = 'Add a subject name to continue.'
    return
  }
  emit('save', { id: props.subject?.id, name: name.value.trim(), description: description.value.trim() })
}
</script>

<template>
  <div v-if="open" class="backdrop" @click.self="emit('close')">
    <section class="modal" role="dialog" aria-modal="true" aria-labelledby="subject-dialog-title">
      <div class="flex justify-between">
        <div><p class="eyebrow">{{ subject ? 'REFINE YOUR SUBJECT' : 'MAKE ROOM TO LEARN' }}</p><h2 id="subject-dialog-title">{{ subject ? 'Edit subject' : 'Add a subject' }}</h2><p class="muted">{{ subject ? 'Keep this study space up to date.' : 'Give your study time a place to live.' }}</p></div>
        <button class="close" aria-label="Close" @click="emit('close')">✕</button>
      </div>
      <form @submit.prevent="submit">
        <label>Subject name<input v-model="name" autofocus maxlength="60" placeholder="e.g. Environmental science"></label>
        <label>Description <span class="muted">(optional)</span><textarea v-model="description" maxlength="240" placeholder="What are you hoping to understand?"></textarea></label>
        <p v-if="error" role="alert" class="error">{{ error }}</p>
        <div class="actions"><button type="button" class="secondary" @click="emit('close')">Cancel</button><button class="primary">{{ subject ? 'Save changes' : 'Create subject' }} ↗</button></div>
      </form>
    </section>
  </div>
</template>
