<script setup lang="ts">
/** Seçenek butonu — docs/05-tasarim-sistemi.md §4.4.
 *  Durum yalnızca renkle değil ikonla da anlatılır (erişilebilirlik). */
import { computed } from 'vue'

import AppIcon from './AppIcon.vue'
import type { ChoiceState } from './types'

const props = defineProps<{
  text: string
  hotkey: number
  state: ChoiceState
}>()

const emit = defineEmits<{ pick: [] }>()

const disabled = computed(() => props.state !== 'idle')

const styles = computed(() => {
  switch (props.state) {
    case 'correct':
      return { borderColor: 'var(--success)', background: 'var(--success-bg)' }
    case 'wrong':
      return { borderColor: 'var(--danger)', background: 'var(--danger-bg)' }
    case 'revealed':
      return { borderColor: 'var(--success)', background: 'transparent', borderStyle: 'dashed' }
    case 'selected':
      return {
        borderColor: 'var(--accent)',
        background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
      }
    default:
      return { borderColor: 'var(--border-subtle)', background: 'var(--bg-elevated)' }
  }
})

const icon = computed(() => {
  if (props.state === 'correct' || props.state === 'revealed') return 'check'
  if (props.state === 'wrong') return 'x'
  return null
})
</script>

<template>
  <button
    type="button"
    class="choice"
    :class="{ shake: props.state === 'wrong' }"
    :style="styles"
    :disabled="disabled"
    :aria-pressed="props.state === 'selected'"
    @click="emit('pick')"
  >
    <span class="hotkey tabular" aria-hidden="true">{{ props.hotkey }}</span>
    <span class="flex-1 text-left">{{ props.text }}</span>
    <AppIcon v-if="icon" :name="icon" :size="20" />
  </button>
</template>

<style scoped>
.choice {
  display: flex;
  width: 100%;
  min-height: 56px;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  border-width: 1px;
  border-style: solid;
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 17px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition:
    border-color var(--dur-fast) ease,
    background var(--dur-fast) ease,
    transform var(--dur-fast) var(--ease-out-expo);
}

.choice:disabled {
  cursor: default;
}

.choice:not(:disabled):hover {
  border-color: var(--border-strong);
}

.choice:not(:disabled):active {
  transform: scale(0.99);
}

.hotkey {
  display: grid;
  min-width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 8px;
  background: var(--bg-overlay);
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 600;
}

.shake {
  animation: shake 180ms ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-4px);
  }
  75% {
    transform: translateX(4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .shake {
    animation: none;
  }
}
</style>
