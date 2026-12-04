<script setup>
import AppLogo from '@/components/AppLogo.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import { isSupabaseConfigured } from '@/lib/supabase'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})

const reasons = [
  {
    title: 'Recall makes it stick',
    body: 'Writing from memory forces your brain to retrieve what you just learned. That effort, called retrieval practice, is one of the most reliable ways to remember things long term.',
  },
  {
    title: 'Find the gaps early',
    body: "If you can't explain a topic in your own words, you don't fully understand it yet. A short write-up shows you exactly what to review next time.",
  },
  {
    title: 'Pick up where you left off',
    body: 'Your notes become a record of every session. Before your next study block, a quick read brings back what you covered and where you stopped.',
  },
]
</script>

<template>
  <div class="min-h-screen bg-[#101211] text-[#182018]">
    <div class="mx-auto grid min-h-screen max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-12">
      <!-- Form -->
      <main class="order-1 lg:order-2">
        <div class="mx-auto w-full max-w-md">
          <AppLogo class="mb-8 lg:hidden" />
          <h1 class="text-2xl font-bold tracking-tight text-[#f4f3ef] sm:text-3xl">{{ title }}</h1>
          <p v-if="subtitle" class="mt-2 text-[#a9aaa9]">{{ subtitle }}</p>

          <AlertMessage v-if="!isSupabaseConfigured" variant="info" class="mt-6">
            Supabase isn't connected yet. Copy <code class="font-mono">.env.example</code> to
            <code class="font-mono">.env</code>, add your project URL and anon key, then restart the dev server.
          </AlertMessage>

          <div class="mt-8">
            <slot />
          </div>
        </div>
      </main>

      <!-- Why write after studying -->
      <aside class="order-2 lg:order-1">
        <div class="rounded-2xl bg-[#d8f56a] p-6 text-[#101211] shadow-lg shadow-[#d8f56a]/20 sm:p-8 lg:p-10">
          <AppLogo light class="hidden lg:flex" />
          <h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:mt-10">
            Study it. Write it.<br />Remember it.
          </h2>
          <p class="mt-3 text-[#31411f]">
            A few minutes of writing at the end of a session is what turns studying into learning.
          </p>

          <ul class="mt-8 space-y-4">
            <li v-for="(reason, i) in reasons" :key="reason.title" class="rounded-xl bg-[#101211]/85 p-4 text-[#f4f3ef] ring-1 ring-black/10">
              <div class="flex gap-3">
                <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#d8f56a] text-sm font-bold text-[#101211]">
                  {{ i + 1 }}
                </span>
                <div>
                  <h3 class="font-semibold">{{ reason.title }}</h3>
                  <p class="mt-1 text-sm leading-relaxed text-[#b8c5a5]">{{ reason.body }}</p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>
