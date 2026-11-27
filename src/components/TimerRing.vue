<script setup lang="ts">
/** Zamanlayıcı halkası — docs/05-tasarim-sistemi.md §4.2.
 *  Yalnızca stroke-dashoffset ve renk değişir; düzen tetiklenmez. */
import { computed } from 'vue'

const props = defineProps<{
  /** 1 → süre tam, 0 → bitti */
  progress: number
  seconds: number
  remainingMs: number
}>()

const SIZE = 72
const STROKE = 6
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const dashOffset = computed(() => CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, props.progress))))

const tone = computed(() => {
  if (props.remainingMs <= 1000) return 'var(--danger)'
  if (props.remainingMs <= 2000) return 'var(--warning)'
  return 'var(--accent)'
})

const urgent = computed(() => props.remainingMs > 0 && props.remainingMs <= 2000)
</script>

<template>
  <div
    class="relative grid place-items-center"
    :class="{ pulse: urgent }"
    :style="{ width: `${SIZE}px`, height: `${SIZE}px` }"
    role="timer"
    :aria-label="`Kalan süre ${props.seconds} saniye`"
  >
    <svg :width="SIZE" :height="SIZE" class="-rotate-90">
      <circle
        :cx="SIZE / 2"
        :cy="SIZE / 2"
        :r="RADIUS"
        fill="none"
        stroke="var(--border-subtle)"
        :stroke-width="STROKE"
      />
      <circle
        :cx="SIZE / 2"
        :cy="SIZE / 2"
        :r="RADIUS"
        fill="none"
        :stroke="tone"
        :stroke-width="STROKE"
        stroke-linecap="round"
        :stroke-dasharray="CIRCUMFERENCE"
        :stroke-dashoffset="dashOffset"
        style="transition: stroke 200ms linear"
      />
    </svg>
    <span
      class="tabular absolute font-display text-xl font-semibold"
      :style="{ color: tone }"
      aria-hidden="true"
      >{{ props.seconds }}</span
    >
  </div>
</template>

<style scoped>
.pulse {
  animation: pulse 500ms var(--ease-out-expo) infinite;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pulse {
    animation: none;
  }
}
</style>
