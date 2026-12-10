<script setup lang="ts">
/** S16 — Animasyonlu pozisyonlar listesi (docs/01 "Ek: Animasyonlu pozisyonlar"). */
import SiteFooter from '@/components/SiteFooter.vue'
import { POSITIONS } from '@/positions'
</script>

<template>
  <main class="app-shell gap-3">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">Ana sayfa</RouterLink>
    </header>

    <h1 class="font-display text-2xl font-bold">Animasyonlu Pozisyonlar</h1>
    <p class="text-sm text-secondary">
      Pozisyonu izle, kararını ver, gerekçesini oku. Animasyonlar kodla çizilir — video
      indirilmez, sahne istediğin kadar tekrar oynatılır.
    </p>

    <RouterLink
      v-for="scene in POSITIONS"
      :key="scene.id"
      class="card flex w-full flex-col gap-1 p-4 text-left"
      :to="{ name: 'position', params: { id: scene.id } }"
    >
      <span class="text-xs text-muted">Kural {{ scene.law }}</span>
      <span class="font-display text-lg font-semibold text-primary">{{ scene.title }}</span>
      <span class="text-sm text-secondary">{{ scene.brief }}</span>
    </RouterLink>

    <SiteFooter />
  </main>
</template>
