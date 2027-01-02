<script setup lang="ts">
/** S2 — Geri sayım. Oturum arka planda açılır, ilk soru önden yüklenir;
 *  böylece "Başla!" anında soru ekranda olur ve ağ beklemesi 5 saniyeden yenmez. */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { parseLaw } from '@/lawQuery'
import { useGameStore } from '@/stores/game'

const route = useRoute()
const router = useRouter()
const game = useGameStore()

/**
 * Meydan okuma notu: yarışa girerken, oyun bitince paylaşılabilir bir
 * bağlantı çıkacağını önceden söyler.
 *
 * YALNIZCA İKİ KEZ (kullanıcının kararı, 02.01.2027). Her seferinde
 * çıksaydı düzenli oynayan kişi aynı cümleyi onlarca kez görür ve her
 * yarışa girişte bekletilirdi; bir kez gösterilse de kaçıran bir daha
 * göremezdi.
 *
 * YARIŞMADA VE SINAVDA ÇIKAR, MEYDAN OKUMADA ÇIKMAZ. Sınav 02.01.2027'de
 * açıldı (kullanıcının kararı): sınavdan da meydan okuma üretilebiliyor
 * artık ve sınavın soru sayısı, 20 sn'si, geçme notu meydan okumaya
 * taşınıyor (API §2.15). Meydan okuma oyunu `code` parametresiyle geçer ve
 * elenir — zincir yok. Senaryo ve çalışma bu ekrandan hiç geçmez.
 */
const NOTE_KEY = 'nq-meydan-notu'
const NOTE_LIMIT = 2

const SLOW_STEP_MS = 850
const FAST_STEP_MS = 300
const steps = ['3', '2', '1', 'Başla!']
const stepIndex = ref(0)
const failed = ref<string | null>(null)
const showNote = ref(false)

/** Not gösterilirken geri sayım yavaşlar: 4 × 850 = 3400 ms, cümleyi
 *  okumaya yeter. Normalde 4 × 300 = 1200 ms ve hiç uzamaz. */
const stepMs = computed(() => (showNote.value ? SLOW_STEP_MS : FAST_STEP_MS))

/** Notun ilk kelimesi ekrandaki oyuna uymalı: sınav başlarken "Yarışma
 *  bitince" demek, kullanıcının az önce tıkladığı şeyden başka bir şeyden
 *  söz etmektir. Tek kelime ama yanlış olanı güveni aşındırır. */
const gameWord = computed(() => (route.query.exam ? 'Sınav' : 'Yarışma'))

/** localStorage gizli sekmede ya da kapalıyken patlayabilir; notun
 *  görünmemesi oyunu durdurmamalı. */
function noteSeen(): number {
  try {
    return Number(localStorage.getItem(NOTE_KEY)) || 0
  } catch {
    return NOTE_LIMIT
  }
}

function markNoteSeen(): void {
  try {
    localStorage.setItem(NOTE_KEY, String(noteSeen() + 1))
  } catch {
    // Yazılamıyorsa not bu oturumda bir kez daha çıkabilir; zararsız.
  }
}

let timer: ReturnType<typeof setInterval> | undefined

async function begin() {
  const category = String(route.params.category)
  // Meydan okuma yolunda kategori yerine kod gelir: sorular sunucuda
  // seçilmez, kaynak oturumdan kopyalanır (API §2.15).
  const challengeCode = typeof route.params.code === 'string' ? route.params.code : ''

  // Bu ekrandan yalnızca yarışma, sınav ve meydan okuma geçiyor; ilk ikisi
  // meydan okuma üretebiliyor, üçüncüsü üretemiyor (zincir yok).
  showNote.value = !challengeCode && noteSeen() < NOTE_LIMIT
  if (showNote.value) markNoteSeen()

  failed.value = null
  stepIndex.value = 0
  clearInterval(timer)
  timer = setInterval(() => {
    if (stepIndex.value < steps.length - 1) stepIndex.value += 1
  }, stepMs.value)

  const [outcome] = await Promise.allSettled([
    challengeCode
      ? game.startChallenge(challengeCode)
      : game.start(
          category,
          parseLaw(route.query.law),
          typeof route.query.exam === 'string' ? route.query.exam : undefined,
        ),
    new Promise((resolve) => setTimeout(resolve, stepMs.value * steps.length)),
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

    <template v-else>
      <p
        :key="stepIndex"
        class="count accent-text font-display text-6xl font-bold"
        aria-live="polite"
      >
        {{ steps[stepIndex] }}
      </p>

      <!-- Not geri sayımın ALTINDA: sayı hâlâ ilk bakılan şey, ama okuma
           süresi var. Ana sayfadaki kutuyla aynı dili konuşur. -->
      <p v-if="showNote" class="note">
        <AppIcon name="share" :size="18" class="note-icon" />
        <span>
          <strong>{{ gameWord }} bitince arkadaşına bir meydan okuma bağlantısı çıkar.</strong>
          Aynı soruları o da çözer, puanlarınız yan yana görünür.
        </span>
      </p>
    </template>
  </main>
</template>

<style scoped>
.note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  max-width: 340px;
  margin-top: 28px;
  padding: 14px 16px;
  /* Düz karşılıklar önce: color-mix desteklenmezse kutu boyasız ama
     çerçeveli kalır — sessizce kaybolmaz (ana sayfadaki kutuyla aynı). */
  border: 2px solid var(--accent);
  border-color: color-mix(in srgb, var(--accent) 75%, transparent);
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 22%, transparent);
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--text-secondary);
  animation: belir var(--dur-base) var(--ease-out-expo);
}

.note strong {
  color: var(--text-primary);
  font-weight: 600;
}

.note-icon {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--accent);
}

@keyframes belir {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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
