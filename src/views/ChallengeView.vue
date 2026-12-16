<script setup lang="ts">
/** S12 — Meydan okuma (API §2.15, PRD "Ek: Meydan okuma ve odalar").
 *
 *  İki kişi aynı ekranı görür:
 *  - Kodu yeni üreten kişi (`?yeni=1`) → paylaşım kutusu önde.
 *  - Bağlantıyı açan kişi → "Yarışmaya katıl" önde.
 *
 *  Sorular BU ekranda hiç yoktur; uç zaten döndürmez.
 */
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

import { ApiError } from '@/api/client'
import { fetchChallenge } from '@/api/endpoints'
import type { ChallengeDetail } from '@/api/types'
import AppIcon from '@/components/AppIcon.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import { LAWS } from '@/laws'

const route = useRoute()

const code = String(route.params.code).toUpperCase()
const justCreated = route.query.yeni === '1'

const detail = ref<ChallengeDetail | null>(null)
const loading = ref(true)
const problem = ref<ApiError | null>(null)
const copied = ref(false)

const link = computed(() => `${window.location.origin}/meydan/${code}`)

const lawTitle = computed(() => {
  const no = detail.value?.challenge.law
  if (!no) return null
  return LAWS.find((law) => law.no === no)?.title ?? `Kural ${no}`
})

const shareText = computed(() => {
  const challenge = detail.value?.challenge
  if (!challenge) return link.value
  return `${challenge.creator_nickname} NextQuiz'de ${challenge.creator_score} puan yaptı. Aynı ${challenge.total_questions} soruyu sen de çöz: ${link.value}`
})

const whatsappUrl = computed(
  () => `https://wa.me/?text=${encodeURIComponent(shareText.value)}`,
)

/** Süresi dolmuş ya da hiç olmayan bağlantı: ikisinde de oynanacak bir şey
 *  yok, ama sebepleri farklı — yanlış yazılmış kodu "süresi doldu" diye
 *  göstermek kullanıcıyı yanıltırdı. */
const expired = computed(() => problem.value?.code === 'CHALLENGE_EXPIRED')
const missing = computed(() => problem.value?.status === 404)
const gone = computed(() => expired.value || missing.value)

const seconds = (ms: number): string => `${Math.round(ms / 1000)} sn`

async function load(): Promise<void> {
  loading.value = true
  problem.value = null
  try {
    detail.value = await fetchChallenge(code)
  } catch (caught) {
    problem.value =
      caught instanceof ApiError
        ? caught
        : new ApiError({ code: 'ERROR', message: 'Meydan okuma yüklenemedi.', status: 0 })
  } finally {
    loading.value = false
  }
}

async function share(): Promise<void> {
  // Telefonda yerel paylaşım sayfası açılır; masaüstünde panoya kopyalanır.
  if (navigator.share) {
    try {
      await navigator.share({ title: 'NextQuiz meydan okuma', text: shareText.value })
      return
    } catch {
      // Kullanıcı vazgeçti ya da paylaşım reddedildi: kopyalamaya düş.
    }
  }
  try {
    await navigator.clipboard.writeText(link.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    copied.value = false
  }
}

onMounted(load)
</script>

<template>
  <main class="app-shell gap-4">
    <header class="flex items-center gap-2 pt-2">
      <RouterLink class="btn btn-text" :to="{ name: 'home' }" aria-label="Ana ekrana dön">
        <AppIcon name="back" :size="20" />
      </RouterLink>
      <h2 class="font-display text-2xl font-semibold">Meydan okuma</h2>
    </header>

    <div v-if="loading" class="grid flex-1 place-items-center">
      <AppSpinner :size="32" />
    </div>

    <template v-else-if="problem">
      <p class="card p-5 text-center text-sm">
        {{
          expired
            ? 'Bu meydan okumanın süresi dolmuş. Bağlantının ömrü 7 gün.'
            : missing
              ? 'Böyle bir meydan okuma yok. Bağlantıyı kontrol et.'
              : problem.message
        }}
      </p>
      <button v-if="!gone" type="button" class="btn btn-secondary" @click="load">
        Yeniden dene
      </button>
      <RouterLink class="btn btn-primary" :to="{ name: 'compete' }">
        Kendi yarışmanı başlat
      </RouterLink>
    </template>

    <template v-else-if="detail">
      <section class="card flex flex-col items-center gap-1 p-5 text-center">
        <p class="text-xs uppercase tracking-wide text-muted">Yenmen gereken skor</p>
        <p class="font-display text-lg font-semibold">
          {{ detail.challenge.creator_nickname }}
        </p>
        <p class="accent-text font-display text-5xl font-bold tabular">
          {{ detail.challenge.creator_score }}
        </p>
        <p class="text-sm text-secondary">
          {{ detail.challenge.total_questions }} soru ·
          soru başına {{ seconds(detail.challenge.time_limit_ms) }}
          <template v-if="lawTitle"> · Kural {{ detail.challenge.law }}: {{ lawTitle }}</template>
        </p>
      </section>

      <RouterLink
        class="btn btn-primary"
        :to="{ name: 'challengeCountdown', params: { code } }"
      >
        <AppIcon name="zap" :size="20" />
        Yarışmaya katıl
      </RouterLink>

      <p class="text-center text-xs text-muted">
        Aynı sorular, aynı sırayla gelir. Şıkların sırası karışır.
      </p>

      <section class="flex flex-col gap-2" aria-label="Tablo">
        <h3 class="text-sm text-secondary">Tablo ({{ detail.board.total }})</h3>
        <ol class="flex flex-col gap-2">
          <li
            v-for="row in detail.board.entries"
            :key="`${row.rank}-${row.nickname}`"
            class="card flex items-center gap-3 p-3"
          >
            <span class="font-display w-6 text-center text-sm font-semibold tabular">
              {{ row.rank }}
            </span>
            <span class="flex-1 truncate text-sm">
              {{ row.nickname }}
              <span v-if="row.is_creator" class="text-xs text-muted">· meydan okuyan</span>
            </span>
            <span class="font-display text-[16px] font-semibold tabular">{{ row.score }}</span>
          </li>
        </ol>
      </section>

      <section class="card flex flex-col gap-3 p-4" aria-label="Paylaş">
        <p class="text-sm text-secondary">
          {{
            justCreated
              ? 'Bağlantın hazır. Arkadaşına gönder, aynı soruları o da çözsün.'
              : 'Bu meydan okumayı başkalarına da gönderebilirsin.'
          }}
        </p>
        <p class="code-box tabular">{{ link }}</p>
        <div class="flex flex-col gap-2">
          <button type="button" class="btn btn-primary" @click="share">
            <AppIcon name="share" :size="20" />
            {{ copied ? 'Kopyalandı' : 'Bağlantıyı paylaş' }}
          </button>
          <a class="btn btn-secondary" :href="whatsappUrl" target="_blank" rel="noopener">
            WhatsApp'tan gönder
          </a>
        </div>
      </section>
    </template>
  </main>
</template>

<style scoped>
.code-box {
  overflow-wrap: anywhere;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  padding: 10px 12px;
  color: var(--text-secondary);
  font-size: 13px;
  text-align: center;
}
</style>
