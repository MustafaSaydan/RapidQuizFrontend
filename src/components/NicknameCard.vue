<script setup lang="ts">
/** Sonuç ekranındaki ad alanı — ayrı ekran yerine burada.
 *
 *  Ölçüm (16-22.12.2026): web'de gerçek puanla biten 18 oyundan yalnızca
 *  1'i skor tablosuna ad yazdı; meydan okumada 7 bitişte 3 ad. Gönderim
 *  uçtan uca çalışıyordu (201), yani arıza değil — ayrı ekrana geçmek
 *  insanları eliyordu. Android'de alan zaten sonuç ekranındaydı
 *  (`ui/result/ResultScreen.kt` → NicknameCard); web geride kalmıştı.
 *
 *  Ad hatırlanıyorsa alan dolu gelir ve kayıt tek dokunuşa iner.
 */
import { computed, ref } from 'vue'

import { ApiError } from '@/api/client'
import AppIcon from '@/components/AppIcon.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import {
  MAX_LENGTH,
  MIN_LENGTH,
  isValidNickname,
  normalizeNickname,
  rememberNickname,
  storedNickname,
} from '@/nickname'

const props = defineProps<{
  /** Kartın başlığı; tabloya göre değişir. */
  title: string
  /** Alanın altındaki açıklama. */
  hint: string
  /** Düğme yazısı. */
  action: string
  /** Kaydı yapan iş; hata fırlatırsa kart gösterir. */
  save: (nickname: string) => Promise<void>
}>()

const nickname = ref(storedNickname())
const saving = ref(false)
const problem = ref<string | null>(null)

const trimmed = computed(() => normalizeNickname(nickname.value))
const valid = computed(() => isValidNickname(nickname.value))

async function submit(): Promise<void> {
  if (!valid.value || saving.value) return
  saving.value = true
  problem.value = null
  try {
    await props.save(trimmed.value)
    rememberNickname(trimmed.value)
  } catch (error) {
    problem.value = error instanceof ApiError ? error.message : 'Skor kaydedilemedi, tekrar dene.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="card flex flex-col gap-3 p-4" @submit.prevent="submit">
    <h3 class="font-display text-lg font-semibold">{{ title }}</h3>

    <label class="label" for="result-nickname">Takma ad</label>
    <input
      id="result-nickname"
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
        {{ problem ?? hint }}
      </span>
      <span class="tabular text-muted">{{ trimmed.length }}/{{ MAX_LENGTH }}</span>
    </div>

    <button type="submit" class="btn btn-primary" :disabled="!valid || saving">
      <AppSpinner v-if="saving" :size="20" />
      <template v-else>
        <AppIcon name="trophy" :size="20" />
        {{ action }}
      </template>
    </button>

    <p v-if="!valid && nickname.length > 0" class="text-xs text-muted">
      En az {{ MIN_LENGTH }}, en fazla {{ MAX_LENGTH }} karakter.
    </p>
  </form>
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
