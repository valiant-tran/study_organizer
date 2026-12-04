<script setup>
const lastUpdated = 'December 2, 2026'
</script>

<template>
  <main class="min-h-screen bg-[#101211] px-4 py-10 text-[#f4f3ef] sm:px-6 lg:px-8">
    <article class="mx-auto max-w-3xl rounded-2xl bg-[#e7e8e2] p-6 text-[#182018] shadow-2xl shadow-black/30 ring-1 ring-[#d8f56a]/20 sm:p-10">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <RouterLink to="/login" class="font-semibold text-[#607c35] hover:text-[#182018] hover:underline">← Back to login</RouterLink>
        <span class="text-sm text-[#667069]">Last updated {{ lastUpdated }}</span>
      </div>
      <h1 class="mt-8 text-3xl font-bold tracking-tight text-[#182018]">Terms of Service</h1>
      <p class="mt-3 text-[#667069]">These placeholder terms describe the basic conditions for using Study Space. Replace bracketed details and have the final text reviewed for your organization and jurisdiction before launch.</p>

      <div class="mt-8 space-y-8 leading-7 text-[#39463b]">
        <section><h2 class="text-xl font-semibold text-slate-900">1. Service</h2><p class="mt-2">Study Space helps you organize subjects, study sessions, notes, and reflections. You are responsible for the content you enter and for keeping your login credentials secure.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">2. Eligibility and acceptable use</h2><p class="mt-2">Use the service only in compliance with applicable law. Do not attempt to access another user’s data, interfere with the service, upload malicious content, or use the service to infringe another person’s rights.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">3. Account and privacy</h2><p class="mt-2">You must provide a valid email address and choose a strong password. Account processing is described in our <RouterLink to="/privacy" class="text-[#607c35] underline">Privacy Policy</RouterLink>. You may export or delete your account using the available account controls.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">4. Your content</h2><p class="mt-2">You retain rights to the study content you submit. You grant us only the limited permission needed to store, display, back up, and provide that content as part of the service.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">5. Availability and changes</h2><p class="mt-2">The service is provided on an ongoing basis but may be changed, suspended, or unavailable for maintenance. We may update these terms and will publish the revised version with a new effective date.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">6. Contact</h2><p class="mt-2">Questions about these terms should be sent to <strong>[valiant.d.tran@gmail.com]</strong>. The contracting provider is <strong>[Study Space]</strong>, located in <strong>[The Netherlands]</strong>.</p></section>
      </div>
    </article>
  </main>
</template>
