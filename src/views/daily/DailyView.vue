<script setup lang="ts">
/** S12 — Günün Pozisyonu. Süre ve puan yok; bugünkü cevap yalnızca bu cihazda tutulur. */
import { computed, onMounted, ref } from 'vue'

import { ApiError } from '@/api/client'
import { answerDaily, fetchDaily } from '@/api/endpoints'
import type { DailyAnswer, DailyResponse } from '@/api/types'
import AppSpinner from '@/components/AppSpinner.vue'
import ChoiceButton from '@/components/ChoiceButton.vue'
import QuestionDiagram from '@/components/QuestionDiagram.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import type { ChoiceState } from '@/components/types'
import { FOOTBALL_SLUG } from '@/football'
import { readDaily, saveDaily } from './dailyStorage'

const daily = ref<DailyResponse | null>(null)
const answer = ref<DailyAnswer | null>(null)
const picked = ref<string | null>(null)
const busy = ref(false)
const error = ref('')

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
  answer.value = null
  picked.value = null
  try {
    daily.value = await fetchDaily()
    const saved = readDaily(daily.value.date, daily.value.question.id)
    if (saved) {
      answer.value = saved
      picked.value = saved.selected_choice_id
    }
  } catch (caught) {
    daily.value = null
    error.value = caught instanceof ApiError ? caught.message : 'Günün pozisyonu yüklenemedi.'
  }
}

async function pick(choiceId: string): Promise<void> {
  if (busy.value || answer.value || !daily.value) return
  busy.value = true
  picked.value = choiceId
  error.value = ''
  try {
    answer.value = await answerDaily(daily.value.question.id, choiceId)
    saveDaily(daily.value.question.id, answer.value)
  } catch (caught) {
    picked.value = null
    // Gece yarısı geçildiyse yeni günün sorusu yüklenir.
    if (caught instanceof ApiError && caught.status === 400) {
      await load()
      error.value = 'Gün değişti; bugünün pozisyonu yüklendi.'
    } else {
      error.value = caught instanceof ApiError ? caught.message : 'Cevap gönderilemedi.'
    }
  } finally {
    busy.value = false
  }
}

function stateOf(choiceId: string): ChoiceState {
  if (!answer.value) return picked.value === choiceId ? 'selected' : 'idle'
  if (choiceId === answer.value.correct_choice_id) {
    return picked.value === choiceId ? 'correct' : 'revealed'
  }
  return picked.value === choiceId ? 'wrong' : 'idle'
}

onMounted(() => {
  document.documentElement.dataset.category = FOOTBALL_SLUG
  void load()
})
</script>

<template>
  <main class="app-shell gap-4">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">Ana sayfa</RouterLink>
    </header>

    <div>
      <h1 class="font-display text-2xl font-bold">Günün Pozisyonu</h1>
      <p class="text-xs text-secondary">{{ dateLabel }}</p>
    </div>

    <p v-if="error" class="card p-4 text-sm" role="alert">
      {{ error }}
      <button v-if="!daily" type="button" class="btn btn-text ml-1" @click="load">
        Yeniden dene
      </button>
    </p>

    <template v-if="daily">
      <h2 class="font-display text-lg font-semibold">{{ daily.question.text }}</h2>
      <QuestionDiagram
        :key="daily.question.id"
        :svg="daily.question.diagram"
        :label="daily.question.text"
      />
      <div class="flex flex-col gap-3">
        <ChoiceButton
          v-for="(choice, i) in daily.question.choices"
          :key="choice.id"
          :text="choice.text"
          :hotkey="i + 1"
          :state="stateOf(choice.id)"
          @pick="pick(choice.id)"
        />
      </div>

      <template v-if="answer">
        <div class="card flex flex-col gap-2 p-4 text-sm" aria-live="polite">
          <strong :style="{ color: answer.is_correct ? 'var(--success)' : 'var(--danger)' }">
            {{ answer.is_correct ? 'Doğru' : 'Yanlış' }}
          </strong>
          <p v-if="answer.explanation" class="text-secondary">{{ answer.explanation }}</p>
          <RouterLink v-if="answer.law" class="underline" :to="{ name: 'law', params: { no: answer.law } }">
            Kuralı oku (Kural {{ answer.law }})
          </RouterLink>
        </div>
        <p class="text-center text-sm text-secondary">Yeni pozisyon gece yarısı gelir.</p>
        <RouterLink class="btn btn-primary" :to="{ name: 'studyTopics' }">Çalışmaya devam et</RouterLink>
      </template>
    </template>

    <div v-else-if="!error" class="grid place-items-center py-10">
      <AppSpinner :size="32" />
    </div>

    <SiteFooter />
  </main>
</template>
