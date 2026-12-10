<script setup lang="ts">
/** S16 — Animasyonlu pozisyonlar listesi (docs/01 "Ek: Animasyonlu pozisyonlar"). */
import { computed } from 'vue'

import SiteFooter from '@/components/SiteFooter.vue'
import { LAWS } from '@/laws'
import { POSITIONS } from '@/positions'

/** Kurala göre öbeklenir: liste uzadıkça düz liste aranamaz hale geliyordu. */
const groups = computed(() => {
  const byLaw = new Map<number, typeof POSITIONS>()
  for (const scene of POSITIONS) {
    const bucket = byLaw.get(scene.law) ?? []
    bucket.push(scene)
    byLaw.set(scene.law, bucket)
  }
  return [...byLaw.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([law, scenes]) => ({ law, title: LAWS[law - 1]?.title ?? '', scenes }))
})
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
      Pozisyonu izle, kararını ver, gerekçesini oku. {{ POSITIONS.length }} sahne; animasyonlar
      kodla çizilir — video indirilmez, sahne istediğin kadar tekrar oynatılır. Sahayı istersen
      saha içinden, istersen kuşbakışı izleyebilirsin.
    </p>

    <template v-for="group in groups" :key="group.law">
      <h2 class="accent-text font-display mt-3 text-sm font-semibold">
        Kural {{ group.law }} · {{ group.title }}
      </h2>
      <RouterLink
        v-for="scene in group.scenes"
        :key="scene.id"
        class="card flex w-full flex-col gap-1 p-4 text-left"
        :to="{ name: 'position', params: { id: scene.id } }"
      >
        <span class="font-display text-lg font-semibold text-primary">{{ scene.title }}</span>
        <span class="text-sm text-secondary">{{ scene.brief }}</span>
      </RouterLink>
    </template>

    <SiteFooter />
  </main>
</template>
