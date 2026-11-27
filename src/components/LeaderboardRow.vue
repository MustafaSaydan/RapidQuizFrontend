<script setup lang="ts">
/** Skor tablosu satırı — docs/05-tasarim-sistemi.md §4.6. */
import { computed } from 'vue'

import type { LeaderboardRow } from '@/api/types'

const props = defineProps<{ row: LeaderboardRow }>()

const medal = computed(() => {
  if (props.row.rank === 1) return 'var(--gold)'
  if (props.row.rank === 2) return 'var(--silver)'
  if (props.row.rank === 3) return 'var(--bronze)'
  return null
})
</script>

<template>
  <li class="row" :class="{ mine: props.row.is_you }">
    <span
      class="tabular rank"
      :style="medal ? { background: medal, color: 'var(--text-on-accent)' } : undefined"
      >{{ props.row.rank }}</span
    >
    <span class="min-w-0 flex-1">
      <span class="block truncate font-semibold">{{ props.row.nickname }}</span>
      <span class="tabular block text-xs text-muted">
        {{ props.row.correct_count }} doğru · {{ Math.round(props.row.total_time_ms / 1000) }} sn
      </span>
    </span>
    <span v-if="props.row.is_you" class="you">sen</span>
    <span class="tabular font-display text-lg font-semibold">{{ props.row.score }}</span>
  </li>
</template>

<style scoped>
.row {
  display: flex;
  min-height: 56px;
  align-items: center;
  gap: 12px;
  padding: 8px 14px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
}

.row.mine {
  border-color: color-mix(in srgb, var(--accent) 60%, transparent);
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--accent) 14%, transparent), transparent),
    var(--bg-elevated);
}

.rank {
  display: grid;
  width: 28px;
  height: 28px;
  flex: none;
  place-items: center;
  border-radius: var(--radius-pill);
  background: var(--bg-overlay);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 700;
}

.you {
  flex: none;
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: var(--accent-gradient);
  color: var(--text-on-accent);
  font-size: 11px;
  font-weight: 700;
}
</style>
