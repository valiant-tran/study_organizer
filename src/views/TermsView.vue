<script setup>
const lastUpdated = 'December 2, 2026'
</script>

<template>
  <main class="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
    <article class="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <RouterLink to="/login" class="font-semibold text-blue-700 hover:text-blue-900 hover:underline">← Back to login</RouterLink>
        <span class="text-sm text-slate-500">Last updated {{ lastUpdated }}</span>
      </div>
      <h1 class="mt-8 text-3xl font-bold tracking-tight">Terms of Service</h1>
      <p class="mt-3 text-slate-600">These placeholder terms describe the basic conditions for using Study Organizer. Replace bracketed details and have the final text reviewed for your organization and jurisdiction before launch.</p>

      <div class="mt-8 space-y-8 leading-7 text-slate-700">
        <section><h2 class="text-xl font-semibold text-slate-900">1. Service</h2><p class="mt-2">Study Organizer helps you organize subjects, study sessions, notes, and reflections. You are responsible for the content you enter and for keeping your login credentials secure.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">2. Eligibility and acceptable use</h2><p class="mt-2">Use the service only in compliance with applicable law. Do not attempt to access another user’s data, interfere with the service, upload malicious content, or use the service to infringe another person’s rights.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">3. Account and privacy</h2><p class="mt-2">You must provide a valid email address and choose a strong password. Account processing is described in our <RouterLink to="/privacy" class="text-blue-700 underline">Privacy Policy</RouterLink>. You may export or delete your account using the available account controls.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">4. Your content</h2><p class="mt-2">You retain rights to the study content you submit. You grant us only the limited permission needed to store, display, back up, and provide that content as part of the service.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">5. Availability and changes</h2><p class="mt-2">The service is provided on an ongoing basis but may be changed, suspended, or unavailable for maintenance. We may update these terms and will publish the revised version with a new effective date.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">6. Contact</h2><p class="mt-2">Questions about these terms should be sent to <strong>[support@example.com]</strong>. The contracting provider is <strong>[Your organization or name]</strong>, located at <strong>[your address]</strong>.</p></section>
      </div>
    </article>
  </main>
</template>
