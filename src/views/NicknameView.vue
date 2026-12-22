<script setup lang="ts">
/** S6 — Takma ad girişi. Kurallar sunucuda da doğrulanır (422 NICKNAME_REJECTED). */
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { ApiError } from '@/api/client'
import AppSpinner from '@/components/AppSpinner.vue'
import { lawQuery } from '@/lawQuery'
import {
  MAX_LENGTH,
  MIN_LENGTH,
  isValidNickname,
  normalizeNickname,
  rememberNickname,
  storedNickname,
} from '@/nickname'
import { useGameStore } from '@/stores/game'

const route = useRoute()
const router = useRouter()
const game = useGameStore()

const sessionId = String(route.params.sessionId)
/** `?meydan=1` ile gelindiyse ad hem skoru kaydeder hem meydan okumayı üretir.
 *  Tek akış: 16.12.2026'da ölçüldü, boş bir tabloya kimse ad yazmıyor ama
 *  arkadaşına meydan okumak için yazıyor (PRD "Ek: Meydan okuma"). */
const challengeMode = route.query.meydan === '1'
/** `?tablo=KOD` ile gelindiyse oyuncu bir meydan okumayı oynamıştır: adı
 *  kaydedilir ve o meydan okumanın tablosuna dönülür. Genel skor tablosuna
 *  gönderilseydi kendi satırını bulamazdı, kayıt orada görünmüyor. */
const boardCode = typeof route.query.tablo === 'string' ? route.query.tablo : ''
const nickname = ref('')
const saving = ref(false)
const problem = ref<string | null>(null)

const trimmed = computed(() => normalizeNickname(nickname.value))
const valid = computed(() => isValidNickname(nickname.value))

onMounted(async () => {
  nickname.value = storedNickname()
  if (game.sessionId !== sessionId) await game.resume(sessionId)
})

async function save(): Promise<void> {
  if (!valid.value || saving.value) return
  saving.value = true
  problem.value = null
  try {
    const code = challengeMode ? await game.shareChallenge(trimmed.value) : null
    if (!challengeMode) await game.saveScore(trimmed.value)
    rememberNickname(trimmed.value)
    void router.replace(
      code
        ? { name: 'challenge', params: { code }, query: { yeni: '1' } }
        : boardCode
          ? { name: 'challenge', params: { code: boardCode } }
          : {
              name: 'leaderboard',
              params: { category: game.category?.slug ?? '' },
              query: { session: sessionId, ...lawQuery(game.law) },
            },
    )
  } catch (error) {
    problem.value =
      error instanceof ApiError ? error.message : 'Skor kaydedilemedi, tekrar dene.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <main class="app-shell justify-center gap-6">
    <header class="flex flex-col items-center gap-2 text-center">
      <h2 class="font-display text-2xl font-semibold">
        {{ challengeMode ? 'Arkadaşına meydan oku' : 'Skorun hazır' }}
      </h2>
      <p class="accent-text font-display text-5xl font-bold tabular">
        {{ game.result?.score ?? game.score }}
      </p>
      <p class="text-sm text-secondary">
        {{
          challengeMode
            ? 'Rakibinin göreceği adını yaz; skorun da tabloya girer.'
            : boardCode
              ? 'Meydan okuma tablosunda görünecek adını yaz.'
              : 'Skor tablosunda görünecek adını yaz.'
        }}
      </p>
    </header>

    <form class="flex flex-col gap-3" @submit.prevent="save">
      <label class="label" for="nickname">Takma ad</label>
      <input
        id="nickname"
        v-model="nickname"
        class="nickname-input"
        :class="{ invalid: problem }"
        type="text"
        :maxlength="MAX_LENGTH"
        autocomplete="nickname"
        autocapitalize="none"
        spellcheck="false"
        enterkeyhint="done"
        placeholder="ör. hizli_kaplan"
      />
      <div class="flex items-center justify-between text-xs">
        <span :style="{ color: problem ? 'var(--danger)' : 'var(--text-muted)' }">
          {{ problem ?? `En az ${MIN_LENGTH}, en fazla ${MAX_LENGTH} karakter` }}
        </span>
        <span class="tabular text-muted">{{ trimmed.length }}/{{ MAX_LENGTH }}</span>
      </div>

      <button type="submit" class="btn btn-primary" :disabled="!valid || saving">
        <AppSpinner v-if="saving" :size="20" />
        <span v-else>
          {{ challengeMode ? 'Bağlantıyı oluştur' : 'Kaydet ve sıralamayı gör' }}
        </span>
      </button>
    </form>

    <RouterLink
      class="btn btn-text self-center"
      :to="
        boardCode
          ? { name: 'challenge', params: { code: boardCode } }
          : {
              name: 'leaderboard',
              params: { category: game.category?.slug ?? '' },
              query: lawQuery(game.law),
            }
      "
    >
      Şimdilik geç
    </RouterLink>
  </main>
</template>

<style scoped>
.nickname-input {
  min-height: 56px;
  width: 100%;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
}

.nickname-input.invalid {
  border-color: var(--danger);
}
</style>
