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
  <header class="sticky top-0 z-30 border-b border-[#ffffff1a] bg-[#101211]">
    <div class="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
      <AppLogo />
      <div class="flex items-center gap-3 sm:gap-4">
        <span class="hidden rounded-full bg-[#d8f56a] px-3 py-1 text-sm font-semibold text-[#101211] sm:inline">
          {{ hoursLabel }}
        </span>
        <span class="max-w-40 truncate font-medium text-[#f4f3ef]">{{ displayName }}</span>
        <button
          type="button"
          class="rounded-lg border border-[#ffffff2b] px-3 py-1.5 text-sm font-medium text-[#f4f3ef] hover:border-[#d8f56a] hover:text-[#d8f56a]"
          @click="onSignOut"
        >
          Log out
        </button>
      </div>
    </div>
  </header>
</template>
