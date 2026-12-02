<script setup>
import { ref } from 'vue'
import { deleteAccount, exportAccountData, friendlyError } from '@/lib/auth'
import AlertMessage from '@/components/AlertMessage.vue'

defineProps({ open: { type: Boolean, default: false } })
const emit = defineEmits(['close', 'deleted'])

const busy = ref(false)
const error = ref('')

async function downloadData() {
  busy.value = true
  error.value = ''
  try {
    const data = await exportAccountData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'study-organizer-data.json'
    link.click()
    URL.revokeObjectURL(url)
  } catch (downloadError) {
    error.value = friendlyError(downloadError)
  } finally {
    busy.value = false
  }
}

async function removeAccount() {
  if (!window.confirm('Delete your account and all subjects, sessions, notes, and reflections? This cannot be undone.')) return

  busy.value = true
  error.value = ''
  try {
    await deleteAccount()
    emit('deleted')
  } catch (deleteError) {
    error.value = friendlyError(deleteError)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div v-if="open" class="account-panel" role="dialog" aria-modal="true" aria-labelledby="account-panel-title">
    <div class="account-panel-card">
      <div class="account-panel-heading">
        <div>
          <p class="eyebrow">ACCOUNT &amp; PRIVACY</p>
          <h2 id="account-panel-title">Manage your data</h2>
        </div>
        <button class="close" type="button" aria-label="Close account and privacy panel" @click="emit('close')">×</button>
      </div>
      <p class="muted">Export a copy of your study data or permanently delete your account. Authentication data is handled by Supabase.</p>
      <AlertMessage v-if="error" class="account-panel-alert">{{ error }}</AlertMessage>
      <div class="account-panel-actions">
        <button class="secondary" type="button" :disabled="busy" @click="downloadData">{{ busy ? 'Working…' : 'Download my data' }}</button>
        <button class="danger-action" type="button" :disabled="busy" @click="removeAccount">Delete my account</button>
      </div>
      <p class="account-panel-links">
        <RouterLink to="/privacy" class="link">Privacy Policy</RouterLink>
        <span aria-hidden="true"> · </span>
        <RouterLink to="/terms" class="link">Terms of Service</RouterLink>
      </p>
    </div>
  </div>
</template>
