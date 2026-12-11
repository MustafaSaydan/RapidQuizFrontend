<script setup lang="ts">
/** Senaryo modu girişi (API §2.13).
 *
 *  Geri sayım yok: 3-2-1 refleks oyununa aittir, burada soru başına 75 saniye
 *  var ve oyuncunun pozisyonu okuyup canlandırması bekleniyor. Oturum "Başla"ya
 *  basılınca açılır, çünkü sorunun saati sunucuda o an damgalanır.
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import AppSpinner from '@/components/AppSpinner.vue'
import { useGameStore } from '@/stores/game'

const router = useRouter()
const game = useGameStore()

const busy = ref(false)
const error = ref('')

async function start(): Promise<void> {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    await game.startScenario('hakem-kurallari')
    await router.replace({ name: 'quiz', params: { sessionId: game.sessionId! } })
  } catch {
    error.value = game.error?.message ?? 'Senaryo başlatılamadı.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <main class="app-shell gap-4">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">← Ana sayfa</RouterLink>
    </header>

    <h1 class="font-display text-2xl font-bold">Senaryo</h1>
    <p class="text-secondary">
      Sınav tarzı pozisyon soruları: olay baştan sona anlatılır, dört şıkkın her biri kararın
      tamamını yazar — kart, ihraç ve oyunun nasıl tekrar başlayacağı dahil.
    </p>

    <ul class="card flex flex-col gap-2 p-4 text-sm text-secondary">
      <li>10 pozisyon</li>
      <li>Soru başına 75 saniye — okumak, canlandırmak ve karar vermek için</li>
      <li>Yanlış cevapta açıklama ekranda kalır, hazır olunca ilerlersin</li>
      <li>Her açıklama dayandığı kural maddesini söyler</li>
    </ul>

    <p v-if="error" class="card p-4 text-sm" role="alert">{{ error }}</p>

    <button type="button" class="btn btn-primary" :disabled="busy" @click="start">
      <AppSpinner v-if="busy" :size="18" />
      <span v-else>Başla</span>
    </button>
  </main>
</template>
