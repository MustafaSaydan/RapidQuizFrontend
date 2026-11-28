<script setup lang="ts">
/** Kategori kartı — docs/05-tasarim-sistemi.md §4.1. */
import AppIcon from './AppIcon.vue'
import type { Category } from '@/api/types'

const props = defineProps<{ category: Category; questionsPerGame: number }>()
const emit = defineEmits<{ pick: [slug: string] }>()
</script>

<template>
  <button
    type="button"
    class="category"
    :style="{
      '--accent': props.category.accent_color,
      '--accent-end': props.category.accent_color_end,
    }"
    :disabled="!props.category.is_playable"
    @click="emit('pick', props.category.slug)"
  >
    <span class="badge">
      <AppIcon :name="props.category.icon" :size="22" />
    </span>
    <span class="min-w-0 flex-1 text-left">
      <span class="block font-display text-lg font-semibold">{{ props.category.name }}</span>
      <span class="block truncate text-[13px] text-secondary">
        {{ props.category.description }}
      </span>
    </span>
    <!--
      Oyuncuya oyun uzunluğu gösterilir, kategorinin soru havuzu değil:
      etiketsiz "40" rakamı "bu oyunda 40 soru var" diye okunuyordu (docs/04 S1).
    -->
    <span v-if="props.category.is_playable" class="count">
      <span class="tabular">{{ props.questionsPerGame }}</span> soru
    </span>
    <span v-else class="count">yakında</span>
  </button>
</template>

<style scoped>
.category {
  position: relative;
  display: flex;
  width: 100%;
  min-height: 96px;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
  border-radius: var(--radius-lg);
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--accent) 12%, transparent), transparent),
    var(--bg-elevated);
  color: var(--text-primary);
  cursor: pointer;
  transition:
    transform var(--dur-fast) var(--ease-out-expo),
    box-shadow var(--dur-fast) var(--ease-out-expo);
}

.category:not(:disabled):hover,
.category:not(:disabled):focus-visible {
  transform: translateY(-4px);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 35%, transparent);
}

.category:not(:disabled):active {
  transform: scale(0.98);
}

.category:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.badge {
  display: grid;
  width: 40px;
  height: 40px;
  flex: none;
  place-items: center;
  border-radius: 12px;
  background: var(--accent-gradient);
  color: var(--text-on-accent);
}

.count {
  flex: none;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: var(--bg-overlay);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 600;
}
</style>
