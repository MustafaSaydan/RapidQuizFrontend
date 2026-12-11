<script setup lang="ts">
/** S3 + S4 — Soru ve cevap geri bildirimi.
 *
 *  Kurallar:
 *  - Doğruluk istemcide hesaplanmaz; sunucunun `answer` yanıtı boyar.
 *  - Süre dolunca otomatik boş cevap gönderilir (useQuestionTimer).
 *  - Klavye: 1-4 ve A-D tuşları seçenekleri seçer.
 */
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppSpinner from '@/components/AppSpinner.vue'
import ChoiceButton from '@/components/ChoiceButton.vue'
import ProgressDots from '@/components/ProgressDots.vue'
import QuestionDiagram from '@/components/QuestionDiagram.vue'
import TimerRing from '@/components/TimerRing.vue'
import type { ChoiceState } from '@/components/types'
import { useQuestionTimer } from '@/composables/useQuestionTimer'
import { useGameStore } from '@/stores/game'

const route = useRoute()
const router = useRouter()
const game = useGameStore()

const sessionId = String(route.params.sessionId)

const active = computed(() => game.isAnswerable)
const deadlineAt = computed(() => game.deadlineAt)
const timeLimitMs = computed(() => game.timeLimitMs)

const { progress, seconds, remainingMs } = useQuestionTimer({
  deadlineAt,
  timeLimitMs,
  active,
  onTimeout: () => void game.timeout(),
})

const questionTextClass = computed(() => {
  const length = game.question?.text.length ?? 0
  // Senaryo soruları 250 karaktere çıkıyor; 18 px'te gövde tek başına ekranın
  // yarısını yiyor ve 4. seçenek katlanın altında kalıyordu (ölçüldü: 375x812
  // ekranda sayfa 948 px). 16 px bunu toparlıyor.
  //
  // `text-base` YAZILMAZ: tailwind.config'de `base` bir RENK adıdır
  // (var(--bg-base)), punto değil. `text-base` soruyu sayfa arka planıyla aynı
  // renge boyar ve metin görünmez olur — ölçülmüş bir hata (12.12.2026).
  if (length > 200) return 'text-[16px]'
  if (length > 120) return 'text-lg'
  if (length > 80) return 'text-xl'
  return 'text-[22px]'
})

/** Seçenekler uzunsa hepsi birden küçülür: dördü farklı puntoda durmasın. */
const compactChoices = computed(() =>
  (game.question?.choices ?? []).some((choice) => choice.text.length > 70),
)

function stateFor(choiceId: string): ChoiceState {
  if (game.phase === 'question') return 'idle'
  const answer = game.lastAnswer
  if (!answer) return game.selectedChoiceId === choiceId ? 'selected' : 'disabled'
  if (answer.correct_choice_id === choiceId) {
    return answer.selected_choice_id === choiceId ? 'correct' : 'revealed'
  }
  if (answer.selected_choice_id === choiceId) return 'wrong'
  return 'disabled'
}

function onKey(event: KeyboardEvent): void {
  // Açıklama okunuyorken Enter ve boşluk "Devam" demektir.
  if (game.phase === 'review' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault()
    void game.continueToNext()
    return
  }
  if (!game.isAnswerable || !game.question) return
  const keys = ['1', '2', '3', '4']
  const letters = ['a', 'b', 'c', 'd']
  const key = event.key.toLowerCase()
  const position = keys.indexOf(key) >= 0 ? keys.indexOf(key) : letters.indexOf(key)
  const choice = position >= 0 ? game.question.choices[position] : undefined
  if (choice) {
    event.preventDefault()
    void game.answer(choice.id)
  }
}

onMounted(async () => {
  if (!game.hasSession || game.sessionId !== sessionId) {
    const resumed = await game.resume(sessionId)
    if (!resumed) {
      void router.replace({ name: 'home' })
      return
    }
  }
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

watch(
  () => game.phase,
  (phase) => {
    if (phase === 'finished') {
      void router.replace({ name: 'result', params: { sessionId: game.sessionId! } })
    }
    if (phase === 'error' && game.error?.isSessionLost) {
      void router.replace({ name: 'home' })
    }
  },
)
</script>

<template>
  <main class="app-shell gap-5">
    <template v-if="game.question">
      <header class="flex items-center gap-4">
        <TimerRing :progress="progress" :seconds="seconds" :remaining-ms="remainingMs" />
        <div class="flex min-w-0 flex-1 flex-col gap-2">
          <div class="flex items-baseline justify-between">
            <span class="label">{{ game.category?.name }}</span>
            <span class="tabular text-sm text-secondary">
              {{ game.question.index }}/{{ game.totalQuestions }}
            </span>
          </div>
          <ProgressDots
            :total="game.totalQuestions"
            :current="game.question.index"
            :outcomes="game.outcomes"
          />
          <span class="tabular font-display text-sm font-semibold text-secondary">
            {{ game.score }} puan
          </span>
        </div>
      </header>

      <h2 class="font-body font-semibold leading-snug" :class="questionTextClass">
        {{ game.question.text }}
      </h2>

      <QuestionDiagram
        v-if="game.question.diagram"
        :svg="game.question.diagram"
        :label="`Soru şeması: ${game.question.text}`"
      />

      <section class="flex flex-col gap-3" aria-label="Seçenekler">
        <ChoiceButton
          v-for="(choice, position) in game.question.choices"
          :key="choice.id"
          :text="choice.text"
          :hotkey="position + 1"
          :state="stateFor(choice.id)"
          :compact="compactChoices"
          @pick="game.answer(choice.id)"
        />
      </section>

      <div class="min-h-12 flex flex-col gap-3" aria-live="polite">
        <p v-if="game.lastAnswer" class="feedback">
          <template v-if="game.lastAnswer.is_correct">
            <span class="font-display font-semibold" style="color: var(--success)">
              Doğru · +{{ game.lastAnswer.points }}
            </span>
          </template>
          <template v-else-if="game.lastAnswer.status === 'timeout'">
            <span class="font-display font-semibold" style="color: var(--warning)">
              Süre doldu
            </span>
          </template>
          <template v-else>
            <span class="font-display font-semibold" style="color: var(--danger)">Yanlış</span>
          </template>
          <span v-if="game.lastAnswer.explanation" class="block text-sm text-secondary">
            {{ game.lastAnswer.explanation }}
          </span>
        </p>

        <!-- Yanlışta süre durur: sıradaki sorunun saati "Devam"a basınca
             sunucuda başlar (API §2.12). Bu yüzden acele ettirmiyoruz. -->
        <button
          v-if="game.phase === 'review'"
          type="button"
          class="btn btn-primary feedback self-stretch"
          autofocus
          @click="game.continueToNext()"
        >
          Devam
        </button>
      </div>

      <button
        type="button"
        class="btn btn-text mt-auto self-center"
        @click="game.finishEarly()"
      >
        Oyunu bitir
      </button>
    </template>

    <div v-else class="grid flex-1 place-items-center">
      <AppSpinner :size="32" />
    </div>
  </main>
</template>

<style scoped>
.feedback {
  animation: rise var(--dur-base) var(--ease-out-expo);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
