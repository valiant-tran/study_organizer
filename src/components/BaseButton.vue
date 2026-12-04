<script setup>
defineProps({
  loading: { type: Boolean, default: false },
  type: { type: String, default: 'submit' },
})
</script>

<template>
  <button
    :type="type"
    :disabled="loading"
    class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#d8f56a] px-4 py-2.5 font-semibold text-[#101211] shadow-sm transition hover:bg-[#e8ff9b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8f56a] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
  >
    <svg v-if="loading" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    <slot />
  </button>
</template>
