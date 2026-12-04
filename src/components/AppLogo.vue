<script setup>
defineProps({ light: { type: Boolean, default: false } })
</script>

<template>
  <div class="flex items-center gap-2.5">
    <svg class="size-9" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" :fill="light ? '#ffffff' : '#d8f56a'" />
      <path d="M9 9h10a4 4 0 0 1 4 4v10H13a4 4 0 0 1-4-4z" :fill="light ? '#101211' : '#101211'" />
      <path d="M13 14h6M13 18h4" :stroke="light ? '#d8f56a' : '#d8f56a'" stroke-width="2" stroke-linecap="round" />
    </svg>
    <span class="text-lg font-bold tracking-tight" :class="light ? 'text-white' : 'text-[#f4f3ef]'">Study Organizer</span>
  </div>
</template>
