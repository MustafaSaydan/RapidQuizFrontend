<script setup lang="ts">
/** Tek pozisyon: soru, şema, seçenekler ve cevap sonrası açıklama. */
import { ref } from 'vue'

import { ApiError } from '@/api/client'
import { answerDaily } from '@/api/endpoints'
import type { DailyAnswer, DailyQuestion } from '@/api/types'
import ChoiceButton from '@/components/ChoiceButton.vue'
import QuestionDiagram from '@/components/QuestionDiagram.vue'
import type { ChoiceState } from '@/components/types'
import { LAWS } from '@/laws'
import { saveDaily } from './dailyStorage'

const props = defineProps<{ law: number; question: DailyQuestion; saved?: DailyAnswer }>()
/** Gece yarısı geçildiyse liste yeniden yüklenir. */
const emit = defineEmits<{ stale: [] }>()

const answer = ref<DailyAnswer | null>(props.saved ?? null)
const picked = ref<string | null>(props.saved?.selected_choice_id ?? null)
const busy = ref(false)
const error = ref('')

async function pick(choiceId: string): Promise<void> {
  if (busy.value || answer.value) return
  busy.value = true
  picked.value = choiceId
  error.value = ''
  try {
    answer.value = await answerDaily(props.question.id, choiceId)
    saveDaily(props.question.id, answer.value)
  } catch (caught) {
    picked.value = null
    if (caught instanceof ApiError && caught.status === 400) emit('stale')
    else error.value = caught instanceof ApiError ? caught.message : 'Cevap gönderilemedi.'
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
</script>

<template>
  <section class="flex flex-col gap-3">
    <p class="accent-text font-display font-semibold">
      Kural {{ law }} · {{ LAWS[law - 1]?.title }}
    </p>
    <h2 class="font-display text-lg font-semibold">{{ question.text }}</h2>
    <QuestionDiagram :svg="question.diagram" :label="question.text" />
    <ChoiceButton
      v-for="(choice, i) in question.choices"
      :key="choice.id"
      :text="choice.text"
      :hotkey="i + 1"
      :state="stateOf(choice.id)"
      @pick="pick(choice.id)"
    />
    <p v-if="error" class="card p-4 text-sm" role="alert">{{ error }}</p>
    <div v-if="answer" class="card flex flex-col gap-2 p-4 text-sm" aria-live="polite">
      <strong :style="{ color: answer.is_correct ? 'var(--success)' : 'var(--danger)' }">
        {{ answer.is_correct ? 'Doğru' : 'Yanlış' }}
      </strong>
      <p v-if="answer.explanation" class="text-secondary">{{ answer.explanation }}</p>
      <RouterLink class="underline" :to="{ name: 'law', params: { no: law } }">
        Kuralı oku (Kural {{ law }})
      </RouterLink>
    </div>
  </section>
</template>
