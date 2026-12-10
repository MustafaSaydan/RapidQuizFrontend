<script setup lang="ts">
/** S12 — Günün pozisyonları (Kural 11, 12, 14) + günün animasyonlu sahnesi. Süre ve puan yok. */
import { computed, onMounted, ref } from 'vue'

import { ApiError } from '@/api/client'
import { fetchDaily } from '@/api/endpoints'
import type { DailyAnswer, DailyResponse } from '@/api/types'
import AppSpinner from '@/components/AppSpinner.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { FOOTBALL_SLUG } from '@/football'
import { turkeyToday } from '@/positions'
import DailyPosition from './DailyPosition.vue'
import DailyScene from './DailyScene.vue'
import { readDaily } from './dailyStorage'

const daily = ref<DailyResponse | null>(null)
const saved = ref<Record<string, DailyAnswer>>({})
const error = ref('')
const notice = ref('')

const positions = computed(() => daily.value?.positions ?? [])
const dateLabel = computed(() =>
  daily.value
    ? new Date(`${daily.value.date}T12:00:00`).toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '',
)

async function load(): Promise<void> {
  error.value = ''
  daily.value = null
  try {
    const body = await fetchDaily()
    saved.value = readDaily(body.date)
    daily.value = body
  } catch (caught) {
    error.value = caught instanceof ApiError ? caught.message : 'Günün pozisyonu yüklenemedi.'
  }
}

async function reload(): Promise<void> {
  await load()
  notice.value = 'Gün değişti; bugünün pozisyonları yüklendi.'
}

onMounted(() => {
  document.documentElement.dataset.category = FOOTBALL_SLUG
  void load()
})
</script>

<template>
  <main class="app-shell gap-6">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">Ana sayfa</RouterLink>
    </header>

    <div>
      <h1 class="font-display text-2xl font-bold">Günün Pozisyonları</h1>
      <p class="text-xs text-secondary">{{ dateLabel }}</p>
    </div>

    <p v-if="notice" class="card p-4 text-sm">{{ notice }}</p>
    <p v-if="error" class="card p-4 text-sm" role="alert">
      {{ error }}
      <button type="button" class="btn btn-text ml-1" @click="load">Yeniden dene</button>
    </p>

    <template v-if="daily">
      <DailyPosition
        v-for="item in positions"
        :key="item.question.id"
        :law="item.law"
        :question="item.question"
        :saved="saved[item.question.id]"
        @stale="reload"
      />
    </template>

    <div v-else-if="!error" class="grid place-items-center py-10">
      <AppSpinner :size="32" />
    </div>

    <!-- Animasyonlu sahne pakette; sunucu cevap vermese de gösterilir. Kapanış
         cümlesi ve "devam et" düğmesi bu kartın da ALTINDA kalmalı, yoksa
         sayfa bitmiş gibi görünürken altından bir pozisyon daha çıkıyor. -->
    <DailyScene :date="daily?.date ?? turkeyToday()" />

    <template v-if="daily">
      <p class="text-center text-sm text-secondary">Yeni pozisyonlar gece yarısı gelir.</p>
      <RouterLink class="btn btn-primary" :to="{ name: 'studyTopics' }">Çalışmaya devam et</RouterLink>
    </template>

    <SiteFooter />
  </main>
</template>
