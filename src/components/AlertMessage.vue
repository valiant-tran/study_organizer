<script setup>
defineProps({
  variant: { type: String, default: 'error' }, // 'error' | 'success' | 'info'
})
const styles = {
  error: 'border-red-200 bg-red-50 text-red-800',
  success: 'border-green-200 bg-green-50 text-green-800',
  info: 'border-lime-300 bg-lime-50 text-lime-950',
}
</script>

<template>
  <div :class="styles[variant]" class="rounded-lg border px-4 py-3 text-sm" :role="variant === 'error' ? 'alert' : 'status'">
    <slot />
  </div>
</template>
