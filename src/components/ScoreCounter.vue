<script setup lang="ts">
/** Puan sayacı: 0'dan hedefe 800 ms. prefers-reduced-motion'da anında. */
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{ value: number; durationMs?: number }>(), {
  durationMs: 800,
})

const shown = ref(0)
let frame = 0

onMounted(() => {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  if (reduced || props.durationMs <= 0) {
    shown.value = props.value
    return
  }

  const start = performance.now()
  const target = props.value

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / props.durationMs)
    // ease-out: sonlara doğru yavaşlar
    shown.value = Math.round(target * (1 - (1 - t) ** 3))
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
})

onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <span class="tabular font-display font-bold" :aria-label="`${props.value} puan`">
    {{ shown }}
  </span>
</template>
