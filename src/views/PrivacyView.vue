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
      <h1 class="mt-8 text-3xl font-bold tracking-tight text-[#182018]">Privacy Policy</h1>
      <p class="mt-3 text-[#667069]">This placeholder explains how Study Space handles account and study data. Replace the controller details with your organization’s legal information before launch.</p>

      <div class="mt-8 space-y-8 leading-7 text-[#39463b]">
        <section><h2 class="text-xl font-semibold text-slate-900">1. Data controller</h2><p class="mt-2">The data controller is <strong>[Study Space]</strong>. Contact us at <strong>[valiant.d.tran@gmail.com]</strong> for privacy questions or requests.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">2. Data we collect</h2><p class="mt-2">We collect the email address and password needed to create and secure your account. Passwords are processed by Supabase Auth and are not stored by Study Organizer in readable form. We also store the subjects, study sessions, notes, reflections, and timestamps that you choose to enter. Supabase authentication and security logs may include technical information such as IP address, device, and event time.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">3. Purpose and legal basis</h2><p class="mt-2">We process account data because it is necessary to perform the contract with you: authenticating you and saving your study workspace. Security logs are processed for legitimate interests in protecting the service. We do not run advertising, analytics, or optional tracking in this application.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">4. Service providers and transfers</h2><p class="mt-2">Supabase provides authentication, database hosting, and related infrastructure as our data processor. The current app does not offer social login. If Google, GitHub, or another identity provider is enabled later, authentication tokens and profile information will be shared with that chosen provider and this policy will be updated.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">5. Retention and security</h2><p class="mt-2">We retain account and study data while your account is active, unless a shorter period is required by law. Authentication sessions are stored only as necessary to keep you signed in. We use Supabase Row Level Security so authenticated users can access only their own rows. No non-essential cookies or third-party scripts are loaded before consent; this app currently has no optional tracking to consent to.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">6. Your rights</h2><p class="mt-2">Subject to applicable law, you may request access, a JSON copy, correction, restriction, or deletion of your personal data, and you may object to or limit certain processing. Use the Account &amp; Privacy controls in the app to export or delete your account, or contact the controller above. You may also complain to your local data protection authority.</p></section>
        <section><h2 class="text-xl font-semibold text-slate-900">7. Updates</h2><p class="mt-2">We will update this notice when the service, providers, or processing purposes change. The effective date above identifies the current version.</p></section>
      </div>
    </article>
  </main>
</template>
