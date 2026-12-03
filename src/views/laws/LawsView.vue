<script setup lang="ts">
/** S10 — 17 Oyun Kuralı listesi. */
import SiteFooter from '@/components/SiteFooter.vue'
import { LAWS, SEASON } from '@/laws'
</script>

<template>
  <main class="app-shell gap-3">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">Ana sayfa</RouterLink>
    </header>

    <h1 class="font-display text-2xl font-bold">17 Oyun Kuralı</h1>
    <p class="text-sm text-secondary">Sezon {{ SEASON }} · sade özetler ve örnek pozisyonlar</p>

    <RouterLink
      v-for="law in LAWS"
      :key="law.no"
      class="card flex items-center gap-4 p-4"
      :to="{ name: 'law', params: { no: law.no } }"
    >
      <span class="accent-text tabular w-8 font-display text-xl font-bold">{{ law.no }}</span>
      <span class="font-semibold">{{ law.title }}</span>
    </RouterLink>

    <SiteFooter />
  </main>
</template>
