<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '@/layouts/AuthLayout.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import { signUp, friendlyError } from '@/lib/auth'
import {
  MIN_PASSWORD_LENGTH,
  validateConfirm,
  validateEmail,
  validateName,
  validatePassword,
} from '@/lib/validation'

const router = useRouter()

const form = reactive({ name: '', email: '', password: '', confirm: '' })
const errors = reactive({ name: '', email: '', password: '', confirm: '' })
const formError = ref('')
const loading = ref(false)
const confirmationSentTo = ref('')

async function onSubmit() {
  errors.name = validateName(form.name)
  errors.email = validateEmail(form.email)
  errors.password = validatePassword(form.password)
  errors.confirm = validateConfirm(form.password, form.confirm)
  formError.value = ''
  if (Object.values(errors).some(Boolean)) return

  loading.value = true
  try {
    const email = form.email.trim()
    const { needsConfirmation } = await signUp({ name: form.name.trim(), email, password: form.password })
    if (needsConfirmation) {
      confirmationSentTo.value = email
    } else {
      router.replace('/')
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
        class="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700"
      >
        Go to log in
      </RouterLink>
    </div>

    <form v-else class="space-y-5" novalidate @submit.prevent="onSubmit">
      <AlertMessage v-if="formError">{{ formError }}</AlertMessage>

      <BaseInput v-model="form.name" label="Name" autocomplete="name" placeholder="Your name" :error="errors.name" />
      <BaseInput v-model="form.email" label="Email" type="email" autocomplete="email" placeholder="you@example.com" :error="errors.email" />
      <BaseInput
        v-model="form.password"
        label="Password"
        type="password"
        autocomplete="new-password"
        :hint="`At least ${MIN_PASSWORD_LENGTH} characters.`"
        :error="errors.password"
      />
      <BaseInput v-model="form.confirm" label="Confirm password" type="password" autocomplete="new-password" :error="errors.confirm" />

      <BaseButton :loading="loading">{{ loading ? 'Creating account…' : 'Sign up' }}</BaseButton>

      <p class="text-center text-sm text-gray-600">
        Already have an account?
        <RouterLink to="/login" class="font-semibold text-blue-700 hover:text-blue-900 hover:underline">Log in</RouterLink>
      </p>
    </form>
  </AuthLayout>
</template>
