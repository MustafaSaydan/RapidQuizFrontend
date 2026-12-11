<script setup lang="ts">
/** S11 — süresiz çalışma ekranı. Yarışma store'una dokunmaz; token bellektedir. */
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { ApiError } from '@/api/client'
import { createStudySession, fetchSession, submitAnswer } from '@/api/endpoints'
import type { AnswerResult, ServedQuestion, SessionCounters } from '@/api/types'
import AppSpinner from '@/components/AppSpinner.vue'
import ChoiceButton from '@/components/ChoiceButton.vue'
import QuestionDiagram from '@/components/QuestionDiagram.vue'
import type { ChoiceState } from '@/components/types'
import { LAWS } from '@/laws'

const route = useRoute()
const router = useRouter()

const topic = String(route.params.topic)
const law = topic === 'tum' ? null : Number(topic)
const title = law === null ? 'Tüm futbol kuralları' : `Kural ${law} · ${LAWS[law - 1]?.title}`

const question = ref<ServedQuestion | null>(null)
const upcoming = ref<ServedQuestion | null>(null)
const answer = ref<AnswerResult | null>(null)
const counters = ref<SessionCounters | null>(null)
const picked = ref<string | null>(null)
const total = ref(0)
const busy = ref(false)
const done = ref(false)
/** Geçti/kaldı. Sunucudan alınır: eşik ürün kuralıdır, istemci hesaplamaz. */
const passed = ref<boolean | null>(null)
const passMark = ref(0)
const error = ref('')
let sessionId = ''
let token = ''

async function start(): Promise<void> {
  error.value = ''
  done.value = false
  passed.value = null
  question.value = null
  answer.value = null
  counters.value = null
  picked.value = null
  try {
    const body = await createStudySession('hakem-kurallari', law)
    sessionId = body.session.id
    token = body.session.token
    total.value = body.session.total_questions
    question.value = body.current_question
  } catch (caught) {
    error.value = caught instanceof ApiError ? caught.message : 'Çalışma başlatılamadı.'
  }
}

async function pick(choiceId: string): Promise<void> {
  if (busy.value || answer.value || !question.value) return
  busy.value = true
  picked.value = choiceId
  error.value = ''
  try {
    const body = await submitAnswer(sessionId, token, {
      question_id: question.value.id,
      selected_choice_id: choiceId,
      client_elapsed_ms: 0,
    })
    answer.value = body.answer
    counters.value = body.session
    upcoming.value = body.next_question
  } catch (caught) {
    picked.value = null
    error.value = caught instanceof ApiError ? caught.message : 'Cevap gönderilemedi.'
  } finally {
    busy.value = false
  }
}

/** Oturum bitince sonucu sorar; geçme kararı sunucuda verilir (API §2.14).
 *  Sessizce başarısız olur: çalışma ekranı damga olmadan da tamdır. */
async function loadVerdict(): Promise<void> {
  try {
    const body = await fetchSession(sessionId, token)
    // `?? null`: alan hiç gelmezse (sunucu bu kodun öncesindeyse) undefined
    // gelir ve damga "Başarısız" diye çizilirdi — sıfır doğruyla bile yanlış.
    if (body.result) {
      passed.value = body.result.passed ?? null
      passMark.value = body.result.pass_mark
    }
  } catch {
    passed.value = null
  }
}

function next(): void {
  if (!upcoming.value) {
    done.value = true
    void loadVerdict()
    return
  }
  question.value = upcoming.value
  upcoming.value = null
  answer.value = null
  picked.value = null
  window.scrollTo({ top: 0 })
}

function stateOf(choiceId: string): ChoiceState {
  if (!answer.value) return picked.value === choiceId ? 'selected' : 'idle'
  if (choiceId === answer.value.correct_choice_id) {
    return picked.value === choiceId ? 'correct' : 'revealed'
  }
  return picked.value === choiceId ? 'wrong' : 'idle'
}

const progress = computed(() => `${question.value?.index ?? 0}/${total.value}`)

onMounted(() => {
  if (law !== null && !(Number.isInteger(law) && law >= 1 && law <= 17)) {
    void router.replace({ name: 'studyTopics' })
    return
  }
  document.documentElement.dataset.category = 'hakem-kurallari'
  void start()
})
</script>

<template>
  <main class="app-shell gap-4">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="btn btn-text" :to="{ name: 'studyTopics' }">← Konular</RouterLink>
      <span v-if="question && !done" class="tabular text-sm text-secondary">{{ progress }}</span>
    </header>
    <p class="text-xs text-secondary">{{ title }}</p>

    <p v-if="error" class="card p-4 text-sm" role="alert">
      {{ error }}
      <button v-if="!question" type="button" class="btn btn-text ml-1" @click="start">
        Yeniden dene
      </button>
    </p>

    <section v-if="done && counters" class="card flex flex-col items-center gap-3 p-6 text-center">
      <h1 class="font-display text-2xl font-bold">Çalışma bitti</h1>
      <p class="tabular">
        <strong>{{ counters.correct_count }}</strong> doğru ·
        <strong>{{ counters.wrong_count }}</strong> yanlış
      </p>
      <p
        v-if="passed === true || passed === false"
        class="font-display text-lg font-bold"
        :style="{ color: passed ? 'var(--success)' : 'var(--danger)' }"
      >
        {{ passed ? 'Başarılı' : 'Başarısız' }}
        <span class="font-body text-sm font-normal text-secondary">
          · geçme notu %{{ passMark }}
        </span>
      </p>
      <button type="button" class="btn btn-primary" @click="start">Yeniden çalış</button>
      <RouterLink class="btn btn-secondary" :to="{ name: 'studyTopics' }">Konular</RouterLink>
    </section>

    <template v-else-if="question">
      <h1 class="font-display text-xl font-bold">{{ question.text }}</h1>
      <QuestionDiagram
        v-if="question.diagram"
        :key="question.id"
        :svg="question.diagram"
        :label="question.text"
      />

      <div class="flex flex-col gap-3">
        <ChoiceButton
          v-for="(choice, i) in question.choices"
          :key="choice.id"
          :text="choice.text"
          :hotkey="i + 1"
          :state="stateOf(choice.id)"
          @pick="pick(choice.id)"
        />
      </div>

      <div v-if="answer" class="card flex flex-col gap-2 p-4 text-sm" aria-live="polite">
        <strong :style="{ color: answer.is_correct ? 'var(--success)' : 'var(--danger)' }">
          {{ answer.is_correct ? 'Doğru' : 'Yanlış' }}
        </strong>
        <p v-if="answer.explanation" class="text-secondary">{{ answer.explanation }}</p>
        <RouterLink v-if="law !== null" class="underline" :to="{ name: 'law', params: { no: law } }">
          Kuralı oku
        </RouterLink>
      </div>

      <button v-if="answer" type="button" class="btn btn-primary" @click="next">
        {{ upcoming ? 'Sonraki' : 'Bitir' }}
      </button>
    </template>

    <div v-else-if="!error" class="grid place-items-center py-10">
      <AppSpinner :size="32" />
    </div>
  </main>
</template>
