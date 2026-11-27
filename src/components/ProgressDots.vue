<script setup lang="ts">
/** İlerleme noktaları — docs/05-tasarim-sistemi.md §4.3. */
const props = defineProps<{
  total: number
  current: number
  correct: number
  wrong: number
  timeout: number
}>()

function toneFor(position: number): string {
  // Cevaplananlar sırayla boyanır: doğrular, sonra yanlışlar, sonra boşlar.
  if (position <= props.correct) return 'var(--success)'
  if (position <= props.correct + props.wrong) return 'var(--danger)'
  if (position <= props.correct + props.wrong + props.timeout) return 'var(--text-muted)'
  if (position === props.current) return 'var(--accent)'
  return 'var(--border-subtle)'
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-1.5" aria-hidden="true">
    <span
      v-for="position in props.total"
      :key="position"
      class="h-1.5 w-1.5 rounded-full transition-colors"
      :class="{ 'ring-2 ring-offset-2': position === props.current }"
      :style="{
        background: toneFor(position),
        '--tw-ring-color': 'var(--accent)',
        '--tw-ring-offset-color': 'var(--bg-base)',
      }"
    />
  </div>
</template>
