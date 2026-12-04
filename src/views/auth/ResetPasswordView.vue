<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '@/layouts/AuthLayout.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import { useAuth, updatePassword, signOut, friendlyError } from '@/lib/auth'
import { MIN_PASSWORD_LENGTH, validateConfirm, validatePassword } from '@/lib/validation'

// Users land here from the link in the reset email. Supabase reads the token
// from the URL and signs them in temporarily so the password can be changed.
const router = useRouter()
const { isLoggedIn } = useAuth()

const form = reactive({ password: '', confirm: '' })
const errors = reactive({ password: '', confirm: '' })
const formError = ref('')
const loading = ref(false)

async function onSubmit() {
  errors.password = validatePassword(form.password)
  errors.confirm = validateConfirm(form.password, form.confirm)
  formError.value = ''
  if (errors.password || errors.confirm) return

  loading.value = true
  try {
    await updatePassword(form.password)
    await signOut()
    router.replace({ path: '/login', query: { reset: '1' } })
  } catch (err) {
    formError.value = friendlyError(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Set a new password" :subtitle="isLoggedIn ? 'Choose a new password for your account.' : ''">
    <div v-if="!isLoggedIn" class="space-y-6">
      <AlertMessage>This reset link is invalid or has expired. Please request a new one.</AlertMessage>
      <RouterLink
        to="/forgot-password"
        class="inline-flex w-full items-center justify-center rounded-lg bg-[#d8f56a] px-4 py-2.5 font-semibold text-[#101211] hover:bg-[#e8ff9b]"
      >
        Request a new link
      </RouterLink>
    </div>

    <form v-else class="space-y-5" novalidate @submit.prevent="onSubmit">
      <AlertMessage v-if="formError">{{ formError }}</AlertMessage>
      <BaseInput
        v-model="form.password"
        label="New password"
        type="password"
        autocomplete="new-password"
        :hint="`At least ${MIN_PASSWORD_LENGTH} characters.`"
        :error="errors.password"
      />
      <BaseInput v-model="form.confirm" label="Confirm new password" type="password" autocomplete="new-password" :error="errors.confirm" />
      <BaseButton :loading="loading">{{ loading ? 'Saving…' : 'Update password' }}</BaseButton>
    </form>
  </AuthLayout>
</template>
