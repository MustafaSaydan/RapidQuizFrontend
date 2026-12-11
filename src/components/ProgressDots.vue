<script setup lang="ts">
/** İlerleme noktaları — docs/05-tasarim-sistemi.md §4.3.
 *
 *  Her nokta kendi sorusunun sonucunu gösterir. Eskiden sayaçlardan
 *  türetiliyordu (önce bütün doğrular, sonra yanlışlar boyanıyordu); sayaçlar
 *  hangi sorunun ne olduğunu söylemediği için 1. soru yanlış, 2. soru doğru
 *  olduğunda doğru cevap kırmızı görünüyordu.
 */
import type { QuestionOutcome } from '@/stores/game'

const props = defineProps<{
  total: number
  current: number
  /** Soru sırasına göre sonuçlar; eksik dizin = henüz cevaplanmadı. */
  outcomes: QuestionOutcome[]
}>()

function toneFor(position: number): string {
  switch (props.outcomes[position - 1]) {
    case 'correct':
      return 'var(--success)'
    case 'wrong':
      return 'var(--danger)'
    // Sayfa yenilendiğinde sunucu soru soru sonuç vermiyor; boş geçilenle aynı
    // sönük renk, yanlış bir iddiada bulunmamak için.
    case 'timeout':
    case 'unknown':
      return 'var(--text-muted)'
  }
  return position === props.current ? 'var(--accent)' : 'var(--border-subtle)'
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
