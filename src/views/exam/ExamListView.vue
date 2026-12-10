<script setup lang="ts">
/** S15 — Sınav formatları (API §2.11, docs/01 "Ek: Sınav formatları"). */
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import AppSpinner from '@/components/AppSpinner.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { fetchExams } from '@/api/endpoints'
import { FOOTBALL_SLUG } from '@/football'
import type { ExamFormat } from '@/api/types'

const router = useRouter()
const formats = ref<ExamFormat[]>([])
const loading = ref(true)
const failed = ref(false)

onMounted(async () => {
  try {
    formats.value = (await fetchExams()).results
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
})

const seconds = (ms: number) => Math.round(ms / 1000)

function open(slug: string) {
  // Geri sayım ekranı yeniden kullanılır; sınav yalnızca bir sorgu alanıdır.
  void router.push({ name: 'countdown', params: { category: FOOTBALL_SLUG }, query: { exam: slug } })
}
</script>

<template>
  <main class="app-shell gap-3">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">Ana sayfa</RouterLink>
    </header>

    <h1 class="font-display text-2xl font-bold">Sınav</h1>
    <p class="text-sm text-secondary">
      Uzunluğu ve geçme notu belli bir deneme çöz. Sorular futbol bankasının tamamından gelir.
    </p>

    <AppSpinner v-if="loading" />
    <p v-else-if="failed" class="text-sm text-danger">
      Sınav formatları alınamadı. Bağlantını kontrol edip tekrar dene.
    </p>

    <button
      v-for="format in formats"
      :key="format.slug"
      type="button"
      class="card flex w-full flex-col gap-1 p-4 text-left"
      @click="open(format.slug)"
    >
      <span class="font-display text-lg font-semibold text-primary">{{ format.name }}</span>
      <span class="text-sm text-secondary">{{ format.description }}</span>
      <span class="text-xs text-muted">
        Soru başına {{ seconds(format.time_limit_ms) }} sn · geçme notu %{{ format.pass_mark }}
      </span>
    </button>

    <p class="text-xs text-secondary">
      Bu sınavlar NextQuiz'in kendi formatlarıdır; resmî bir hakemlik sınavı değildir ve resmî
      sınavların soru sayısını ya da süresini temsil etmez.
    </p>

    <SiteFooter />
  </main>
</template>
