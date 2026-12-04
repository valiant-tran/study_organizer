<script setup>
import { computed, ref, useId } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  autocomplete: { type: String, default: 'off' },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  required: { type: Boolean, default: false },
})

const model = defineModel({ type: String, default: '' })
const id = useId()
const showPassword = ref(false)
const isPassword = computed(() => props.type === 'password')
const inputType = computed(() => (isPassword.value && showPassword.value ? 'text' : props.type))
</script>

<template>
  <div>
    <label :for="id" class="mb-1.5 block text-sm font-medium text-[#182018]">{{ label }}</label>
    <div class="relative">
      <input
        :id="id"
        v-model="model"
        :type="inputType"
        :autocomplete="autocomplete"
        :placeholder="placeholder"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error || hint ? `${id}-msg` : undefined"
        :required="required"
        class="block w-full rounded-lg border bg-white px-3.5 py-2.5 text-[#182018] placeholder:text-gray-400 focus:outline-none focus:ring-2"
        :class="[
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
            : 'border-gray-300 focus:border-[#78944b] focus:ring-[#e5f7ad]',
          isPassword ? 'pr-16' : '',
        ]"
      />
      <button
        v-if="isPassword"
        type="button"
        class="absolute inset-y-0 right-0 px-3.5 text-sm font-medium text-[#607c35] hover:text-[#182018]"
        :aria-label="showPassword ? 'Hide password' : 'Show password'"
        @click="showPassword = !showPassword"
      >
        {{ showPassword ? 'Hide' : 'Show' }}
      </button>
    </div>
    <p v-if="error" :id="`${id}-msg`" class="mt-1.5 text-sm text-red-600" aria-live="polite">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-msg`" class="mt-1.5 text-sm text-gray-500">{{ hint }}</p>
  </div>
</template>
