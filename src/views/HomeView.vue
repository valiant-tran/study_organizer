<script setup>
import AppTaskbar from '@/components/AppTaskbar.vue'
import { useAuth } from '@/lib/auth'

const { displayName } = useAuth()
</script>

<template>
  <div class="min-h-screen bg-white">
    <AppTaskbar />
    <!-- Placeholder until the Main Page (subjects sidebar + overview) is built. -->
    <main class="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <h1 class="text-3xl font-bold text-gray-900">Hi {{ displayName }} 👋</h1>
      <p class="mt-3 text-gray-600">You're logged in. Subjects and study sessions are coming next.</p>
    </main>
  </div>
</template>
