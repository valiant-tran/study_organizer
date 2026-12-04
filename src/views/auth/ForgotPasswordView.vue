<script setup>
import { ref } from 'vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import { sendPasswordReset, friendlyError } from '@/lib/auth'
import { validateEmail } from '@/lib/validation'

const email = ref('')
const emailError = ref('')
const formError = ref('')
const loading = ref(false)
const sent = ref(false)

async function onSubmit() {
  emailError.value = validateEmail(email.value)
  formError.value = ''
  if (emailError.value) return

  loading.value = true
  try {
    await sendPasswordReset(email.value.trim())
    sent.value = true
  } catch (err) {
    formError.value = friendlyError(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Forgot your password?" subtitle="Enter your email and we'll send you a link to set a new one.">
    <div v-if="sent" class="space-y-6">
      <!-- Same message whether or not the account exists, so emails can't be probed. -->
      <AlertMessage variant="success">
        If an account exists for <strong>{{ email.trim() }}</strong>, a password reset link is on its way. It may take a minute,
        so check your spam folder too.
      </AlertMessage>
      <button type="button" class="text-sm font-medium text-[#607c35] hover:text-[#182018] hover:underline" @click="sent = false">
        Use a different email
      </button>
    </div>

    <form v-else class="space-y-5" novalidate @submit.prevent="onSubmit">
      <AlertMessage v-if="formError">{{ formError }}</AlertMessage>
      <BaseInput v-model="email" label="Email" type="email" autocomplete="email" placeholder="you@example.com" :error="emailError" />
      <BaseButton :loading="loading">{{ loading ? 'Sending…' : 'Send reset link' }}</BaseButton>
    </form>

    <p class="mt-6 text-center text-sm text-[#a9aaa9]">
      Remembered it?
      <RouterLink to="/login" class="font-semibold text-[#607c35] hover:text-[#182018] hover:underline">Back to log in</RouterLink>
    </p>
  </AuthLayout>
</template>
