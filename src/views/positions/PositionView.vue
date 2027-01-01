<script setup lang="ts">
/**
 * S16 — Tek pozisyon: animasyon, karar, gerekçe.
 *
 * Soru animasyonun ALTINDA ve cevap verilene kadar gerekçe gizli. Gerekçe
 * baştan görünse kullanıcı pozisyonu izlemeden okur; amaç karar vermeyi
 * çalıştırmak, metin okutmak değil.
 */
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import PitchPlayer from '@/components/PitchPlayer.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { POSITIONS } from '@/positions'
import { seededOrder } from '@/shuffle'

const route = useRoute()
const scene = computed(() => POSITIONS.find((p) => p.id === route.params.id))

const picked = ref<number | null>(null)

// Pozisyon değişince cevap sıfırlanmalı; yoksa yeni pozisyon eskinin
// cevabıyla açılır.
watch(
  () => route.params.id,
  () => {
    picked.value = null
  },
)

/**
 * Şık sırası. Veride her sahnenin cevabı `answer: 0` — sıra karıştırılmazsa
 * doğru cevap hep en üstteki olur ve kullanıcı sahneyi izlemeden bilir.
 * Tohum sahnenin kimliği: geri dönünce sıra değişmesin.
 */
const order = computed(() =>
  scene.value ? seededOrder(scene.value.choices.length, scene.value.id) : [],
)

const index = computed(() => POSITIONS.findIndex((p) => p.id === route.params.id))
const next = computed(() => POSITIONS[index.value + 1])

function pick(i: number) {
  if (picked.value !== null) return
  picked.value = i
}

/**
 * Açıklamadaki **kalın** işaretlerini parçalara ayırır.
 *
 * v-html kullanılmıyor bilerek: içerik şu an bizim statik verimiz olsa da,
 * ileride panelden ya da API'den beslenirse v-html doğrudan bir XSS kapısı
 * olurdu. Parçalara ayırmak aynı görüntüyü kapıyı açmadan verir.
 */
const explanationParts = computed(() =>
  (scene.value?.explanation ?? '')
    .split(/\*\*(.+?)\*\*/g)
    .map((text, i) => ({ text, bold: i % 2 === 1 })),
)
</script>

<template>
  <main class="app-shell gap-3">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'positions' }">Pozisyonlar</RouterLink>
    </header>

    <template v-if="scene">
      <span class="text-xs text-muted">Kural {{ scene.law }}</span>
      <h1 class="font-display text-2xl font-bold">{{ scene.title }}</h1>
      <p class="text-sm text-secondary">{{ scene.brief }}</p>

      <PitchPlayer :scene="scene" />

      <h2 class="font-display mt-2 text-lg font-semibold">{{ scene.question }}</h2>

      <button
        v-for="i in order"
        :key="i"
        type="button"
        class="card w-full p-3 text-left text-sm"
        :class="
          picked === null
            ? ''
            : i === scene.answer
              ? 'ring-2 ring-[var(--success)]'
              : i === picked
                ? 'ring-2 ring-[var(--danger)]'
                : 'opacity-60'
        "
        :disabled="picked !== null"
        @click="pick(i)"
      >
        {{ scene.choices[i] }}
      </button>

      <div v-if="picked !== null" class="card flex flex-col gap-2 p-4">
        <span
          class="font-display font-semibold"
          :style="{ color: picked === scene.answer ? 'var(--success)' : 'var(--danger)' }"
        >
          {{ picked === scene.answer ? 'Doğru' : 'Yanlış' }}
        </span>
        <p class="text-sm text-secondary">
          <template v-for="(part, i) in explanationParts" :key="i">
            <strong v-if="part.bold">{{ part.text }}</strong>
            <template v-else>{{ part.text }}</template>
          </template>
        </p>
      </div>

      <RouterLink
        v-if="picked !== null && next"
        class="btn btn-primary"
        :to="{ name: 'position', params: { id: next.id } }"
      >
        Sıradaki pozisyon →
      </RouterLink>
    </template>

    <p v-else class="text-sm text-danger">Pozisyon bulunamadı.</p>

    <SiteFooter />
  </main>
</template>
