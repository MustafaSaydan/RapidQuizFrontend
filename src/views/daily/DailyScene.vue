<script setup lang="ts">
/**
 * Günün animasyonlu pozisyonu — "Günün Pozisyonları" listesinin son kartı.
 *
 * Diğer kartlar sunucudan gelir, bu kart paketin içindeki sahne verisinden
 * çizilir. Cevap da cihazda tutulur: sunucuda bu sahnenin karşılığı yok,
 * uç noktaya göndermek sözleşmeyi değiştirmek olurdu.
 */
import { computed, ref } from 'vue'

import PitchPlayer from '@/components/PitchPlayer.vue'
import { dailyPosition } from '@/positions'
import { seededOrder } from '@/shuffle'
import { LAWS } from '@/laws'
import { readDailyScene, saveDailyScene } from './dailyStorage'

const props = defineProps<{ date: string }>()

const scene = computed(() => dailyPosition(props.date))
const picked = ref<number | null>(readDailyScene(props.date))

/**
 * Şık sırası — bkz. `shuffle.ts`. Tohum sahnenin kimliği; kayıtlı cevap
 * ÖZGÜN dizinle tutulduğu için sıranın değişmesi kaydı bozmaz.
 */
const order = computed(() =>
  scene.value ? seededOrder(scene.value.choices.length, scene.value.id) : [],
)

function pick(i: number): void {
  if (picked.value !== null) return
  picked.value = i
  saveDailyScene(props.date, i)
}

/** Açıklamadaki **kalın** işaretleri; v-html bilerek kullanılmıyor. */
const explanationParts = computed(() =>
  (scene.value?.explanation ?? '')
    .split(/\*\*(.+?)\*\*/g)
    .map((text, i) => ({ text, bold: i % 2 === 1 })),
)
</script>

<template>
  <section v-if="scene" class="flex flex-col gap-3">
    <p class="accent-text font-display font-semibold">
      Kural {{ scene.law }} · {{ LAWS[scene.law - 1]?.title }} · animasyonlu
    </p>
    <h2 class="font-display text-lg font-semibold">{{ scene.title }}</h2>
    <p class="text-sm text-secondary">{{ scene.brief }}</p>

    <PitchPlayer :scene="scene" />

    <h3 class="font-display text-[16px] font-semibold">{{ scene.question }}</h3>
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

    <div v-if="picked !== null" class="card flex flex-col gap-2 p-4 text-sm" aria-live="polite">
      <strong :style="{ color: picked === scene.answer ? 'var(--success)' : 'var(--danger)' }">
        {{ picked === scene.answer ? 'Doğru' : 'Yanlış' }}
      </strong>
      <p class="text-secondary">
        <template v-for="(part, i) in explanationParts" :key="i">
          <strong v-if="part.bold">{{ part.text }}</strong>
          <template v-else>{{ part.text }}</template>
        </template>
      </p>
      <RouterLink class="underline" :to="{ name: 'positions' }">
        Bütün animasyonlu pozisyonlar
      </RouterLink>
    </div>
  </section>
</template>
