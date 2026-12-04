<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AuthLayout from '@/layouts/AuthLayout.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import { signIn, friendlyError } from '@/lib/auth'
import { validateEmail } from '@/lib/validation'

const router = useRouter()
const route = useRoute()

const form = reactive({ email: '', password: '' })
const errors = reactive({ email: '', password: '' })
const formError = ref('')
const loading = ref(false)

// Shown after a successful password reset.
const notice = route.query.reset === '1' ? 'Your password was updated. Log in with your new password.' : ''

async function onSubmit() {
  errors.email = validateEmail(form.email)
  errors.password = form.password ? '' : 'Please enter your password.'
  formError.value = ''
  if (errors.email || errors.password) return

  loading.value = true
  try {
    await signIn({ email: form.email.trim(), password: form.password })
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/app'
    router.replace(redirect)
  } catch (err) {
    formError.value = friendlyError(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Welcome back" subtitle="Log in to continue your study sessions.">
    <form class="space-y-5" novalidate @submit.prevent="onSubmit">
      <AlertMessage v-if="notice" variant="success">{{ notice }}</AlertMessage>
      <AlertMessage v-if="formError" aria-live="assertive">{{ formError }}</AlertMessage>

      <BaseInput v-model="form.email" label="Email" type="email" autocomplete="email" placeholder="you@example.com" :error="errors.email" required />

      <div>
        <BaseInput v-model="form.password" label="Password" type="password" autocomplete="current-password" :error="errors.password" required />
        <div class="mt-2 text-right">
          <RouterLink to="/forgot-password" class="text-sm font-medium text-[#607c35] hover:text-[#182018] hover:underline">
            Forgot password?
          </RouterLink>
        </div>
      </div>

      <BaseButton :loading="loading">{{ loading ? 'Logging in…' : 'Log in' }}</BaseButton>

      <p class="text-center text-sm text-[#a9aaa9]">
        <RouterLink to="/privacy" class="font-medium text-[#607c35] hover:text-[#182018] hover:underline">Privacy Policy</RouterLink>
        <span aria-hidden="true"> · </span>
        <RouterLink to="/terms" class="font-medium text-[#607c35] hover:text-[#182018] hover:underline">Terms of Service</RouterLink>
      </p>

      <p class="text-center text-sm text-[#a9aaa9]">
        New here?
        <RouterLink to="/signup" class="font-semibold text-[#607c35] hover:text-[#182018] hover:underline">Create an account</RouterLink>
      </p>
    </form>
  </AuthLayout>
</template>
