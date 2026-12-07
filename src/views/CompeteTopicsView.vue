<script setup lang="ts">
/** S13 — yarışma konusu seçimi. */
import { computed, onMounted } from 'vue'

import AppSpinner from '@/components/AppSpinner.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { FOOTBALL_SLUG } from '@/football'
import { lawQuery } from '@/lawQuery'
import { LAWS } from '@/laws'
import { useCatalogStore } from '@/stores/catalog'

const catalog = useCatalogStore()
onMounted(() => {
  document.documentElement.dataset.category = FOOTBALL_SLUG
  void catalog.load()
})

const category = computed(() => catalog.bySlug(FOOTBALL_SLUG))
/** Kuralda yeterli soru varsa yarışma uzunluğu, yoksa 0. */
function sizeOf(no: number): number {
  const row = category.value?.laws?.find((item) => item.law === no)
  return row?.game_size && row.question_count >= row.game_size ? row.game_size : 0
}
const startTo = (law?: number) => ({
  name: 'countdown',
  params: { category: FOOTBALL_SLUG },
  query: lawQuery(law),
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

    <h1 class="font-display text-2xl font-bold">Yarışma seç</h1>
    <p class="text-sm text-secondary">
      Süreye karşı. Her kuralın kendi skor tablosu vardır.
    </p>

    <div v-if="catalog.loading && !category" class="grid place-items-center py-10">
      <AppSpinner :size="32" />
    </div>
    <p v-else-if="catalog.error" class="card p-4 text-sm">
      {{ catalog.error.message }}
      <button type="button" class="btn btn-text ml-1" @click="catalog.load(true)">
        Yeniden dene
      </button>
    </p>

    <template v-else>
      <RouterLink class="btn btn-primary" :to="startTo()">Tüm kurallar (20 soru)</RouterLink>

      <template v-for="law in LAWS" :key="law.no">
        <RouterLink
          v-if="sizeOf(law.no)"
          class="card flex items-center gap-4 p-4"
          :to="startTo(law.no)"
        >
          <span class="accent-text tabular w-8 font-display text-xl font-bold">{{ law.no }}</span>
          <span class="flex-1 font-semibold">{{ law.title }}</span>
          <span class="tabular text-xs text-secondary">{{ sizeOf(law.no) }} soru</span>
        </RouterLink>
        <div v-else class="card flex items-center gap-4 p-4 opacity-50">
          <span class="tabular w-8 font-display text-xl font-bold">{{ law.no }}</span>
          <span class="flex-1 font-semibold">{{ law.title }}</span>
          <span class="text-xs text-secondary">yakında</span>
        </div>
      </template>
    </template>

    <SiteFooter />
  </main>
</template>
