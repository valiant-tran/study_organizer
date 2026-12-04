<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '@/layouts/AuthLayout.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import { signUp, friendlyError } from '@/lib/auth'
import { MIN_PASSWORD_LENGTH, validateConfirm, validateEmail, validatePassword } from '@/lib/validation'

const router = useRouter()

const form = reactive({ email: '', password: '', confirm: '' })
const errors = reactive({ email: '', password: '', confirm: '' })
const formError = ref('')
const loading = ref(false)
const confirmationSentTo = ref('')

async function onSubmit() {
  errors.email = validateEmail(form.email)
  errors.password = validatePassword(form.password)
  errors.confirm = validateConfirm(form.password, form.confirm)
  formError.value = ''
  if (Object.values(errors).some(Boolean)) return

  loading.value = true
  try {
    const email = form.email.trim()
    const { needsConfirmation } = await signUp({ email, password: form.password })
    if (needsConfirmation) {
      confirmationSentTo.value = email
    } else {
      router.replace('/app')
    }
  } catch (err) {
    formError.value = friendlyError(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout
    :title="confirmationSentTo ? 'Check your email' : 'Create your account'"
    :subtitle="confirmationSentTo ? '' : 'Start tracking your study sessions in under a minute.'"
  >
    <div v-if="confirmationSentTo" class="space-y-6">
      <AlertMessage variant="success">
        We sent a confirmation link to <strong>{{ confirmationSentTo }}</strong>. Click it to activate your account, then log in.
      </AlertMessage>
      <RouterLink
        to="/login"
        class="inline-flex w-full items-center justify-center rounded-lg bg-[#d8f56a] px-4 py-2.5 font-semibold text-[#101211] hover:bg-[#e8ff9b]"
      >
        Go to log in
      </RouterLink>
    </div>

    <form v-else class="space-y-5" novalidate @submit.prevent="onSubmit">
      <AlertMessage v-if="formError" aria-live="assertive">{{ formError }}</AlertMessage>

      <BaseInput v-model="form.email" label="Email" type="email" autocomplete="email" placeholder="you@example.com" :error="errors.email" required />
      <BaseInput
        v-model="form.password"
        label="Password"
        type="password"
        autocomplete="new-password"
        :hint="`At least ${MIN_PASSWORD_LENGTH} characters.`"
        :error="errors.password"
        required
      />
      <BaseInput v-model="form.confirm" label="Confirm password" type="password" autocomplete="new-password" :error="errors.confirm" required />

      <BaseButton :loading="loading">{{ loading ? 'Creating account…' : 'Sign up' }}</BaseButton>

      <p class="text-center text-sm text-[#a9aaa9]">
        <RouterLink to="/privacy" class="font-medium text-[#607c35] hover:text-[#182018] hover:underline">Privacy Policy</RouterLink>
        <span aria-hidden="true"> · </span>
        <RouterLink to="/terms" class="font-medium text-[#607c35] hover:text-[#182018] hover:underline">Terms of Service</RouterLink>
      </p>

      <p class="text-center text-sm leading-6 text-[#a9aaa9]">
        By creating an account, you agree to our Terms of Service and acknowledge our Privacy Policy.
      </p>

      <p class="text-center text-sm text-[#a9aaa9]">
        Already have an account?
        <RouterLink to="/login" class="font-semibold text-[#607c35] hover:text-[#182018] hover:underline">Log in</RouterLink>
      </p>
    </form>
  </AuthLayout>
</template>
