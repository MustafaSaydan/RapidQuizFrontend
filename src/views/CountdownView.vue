<script setup lang="ts">
/** S2 — Geri sayım. Oturum arka planda açılır, ilk soru önden yüklenir;
 *  böylece "Başla!" anında soru ekranda olur ve ağ beklemesi 5 saniyeden yenmez. */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { parseLaw } from '@/lawQuery'
import { useGameStore } from '@/stores/game'

const route = useRoute()
const router = useRouter()
const game = useGameStore()

const STEP_MS = 300
const steps = ['3', '2', '1', 'Başla!']
const stepIndex = ref(0)
const failed = ref<string | null>(null)

let timer: ReturnType<typeof setInterval> | undefined

async function begin() {
  const category = String(route.params.category)
  // Meydan okuma yolunda kategori yerine kod gelir: sorular sunucuda
  // seçilmez, kaynak oturumdan kopyalanır (API §2.15).
  const challengeCode = typeof route.params.code === 'string' ? route.params.code : ''

  failed.value = null
  stepIndex.value = 0
  clearInterval(timer)
  timer = setInterval(() => {
    if (stepIndex.value < steps.length - 1) stepIndex.value += 1
  }, STEP_MS)

  const [outcome] = await Promise.allSettled([
    challengeCode
      ? game.startChallenge(challengeCode)
      : game.start(
          category,
          parseLaw(route.query.law),
          typeof route.query.exam === 'string' ? route.query.exam : undefined,
        ),
    new Promise((resolve) => setTimeout(resolve, STEP_MS * steps.length)),
  ])

  if (outcome.status === 'rejected') {
    failed.value = game.error?.message ?? 'Oyun başlatılamadı.'
    return
  }

  void router.replace({ name: 'quiz', params: { sessionId: game.sessionId! } })
}

onMounted(begin)

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <main class="app-shell items-center justify-center">
    <!-- Hata çoğunlukla geçicidir (uyanmakta olan sunucu), bu yüzden ilk
         düğme tekrar denemek: ana ekrana dönüp baştan başlamak gerekmesin. -->
    <template v-if="failed">
      <p class="card p-5 text-center text-sm">{{ failed }}</p>
      <button class="btn btn-primary mt-4" type="button" @click="begin">Tekrar dene</button>
      <RouterLink class="btn btn-text mt-2" :to="{ name: 'home' }">Ana ekrana dön</RouterLink>
    </template>

    <p
      v-else
      :key="stepIndex"
      class="count accent-text font-display text-6xl font-bold"
      aria-live="polite"
    >
      {{ steps[stepIndex] }}
    </p>
  </main>
</template>

<style scoped>
.count {
  animation: pop var(--dur-base) var(--ease-out-expo);
}

@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
