<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AppLogo from '@/components/AppLogo.vue'
import { useAuth, signOut } from '@/lib/auth'

const props = defineProps({
  // Total minutes studied; wired up once study sessions exist.
  minutesStudied: { type: Number, default: 0 },
})

const router = useRouter()
const { displayName } = useAuth()

const hoursLabel = computed(() => {
  const hours = props.minutesStudied / 60
  return `${hours.toFixed(1)} h studied`
})

async function onSignOut() {
  await signOut()
  router.replace('/login')
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-gray-200 bg-white">
    <div class="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
      <AppLogo />
      <div class="flex items-center gap-3 sm:gap-4">
        <span class="hidden rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white sm:inline">
          {{ hoursLabel }}
        </span>
        <span class="max-w-40 truncate font-medium text-gray-900">{{ displayName }}</span>
        <button
          type="button"
          class="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-50"
          @click="onSignOut"
        >
          Log out
        </button>
      </div>
    </div>
  </header>
</template>
