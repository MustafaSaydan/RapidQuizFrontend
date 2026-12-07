<script setup lang="ts">
/** S7 — Skor tablosu: pencere seçici + Top 10 (tek konu: futbol). */
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import LeaderboardRow from '@/components/LeaderboardRow.vue'
import { FOOTBALL_SLUG } from '@/football'
import { lawQuery, parseLaw } from '@/lawQuery'
import { LAWS } from '@/laws'
import { useGameStore } from '@/stores/game'
import { DEFAULT_PERIOD, useLeaderboardStore } from '@/stores/leaderboard'
import type { LeaderboardPeriod } from '@/api/types'

const route = useRoute()
const router = useRouter()
const leaderboard = useLeaderboardStore()
const game = useGameStore()

const sessionId = computed(() => (route.query.session as string) || undefined)
// Pencere URL'de tutulur: yenileyince ve bağlantı paylaşılınca korunur.
const activePeriod = computed<LeaderboardPeriod>(() =>
  route.query.period === 'all' ? 'all' : DEFAULT_PERIOD,
)

const activeLaw = computed(() => parseLaw(route.query.law))
const board = computed(() => leaderboard.board)
const outsideTop10 = computed(
  () => board.value?.your_rank != null && !board.value.results.some((row) => row.is_you),
)

async function load(): Promise<void> {
  await leaderboard.load(FOOTBALL_SLUG, sessionId.value, activePeriod.value, activeLaw.value)
}

onMounted(() => {
  document.documentElement.dataset.category = FOOTBALL_SLUG
  void load()
})

watch([activePeriod, activeLaw], () => void load())

function selectPeriod(next: LeaderboardPeriod): void {
  void router.replace({
    name: 'leaderboard',
    params: route.params,
    query: { ...route.query, period: next },
  })
}

function selectLaw(event: Event): void {
  const law = parseLaw((event.target as HTMLSelectElement).value)
  const { law: _previous, ...rest } = route.query
  void router.replace({
    name: 'leaderboard',
    params: route.params,
    query: { ...rest, ...lawQuery(law) },
  })
}

function replay(): void {
  const query = lawQuery(activeLaw.value)
  game.reset()
  void router.push({ name: 'countdown', params: { category: FOOTBALL_SLUG }, query })
}
</script>

<template>
  <main class="app-shell gap-4">
    <header class="flex items-center gap-2 pt-2">
      <RouterLink class="btn btn-text" :to="{ name: 'home' }" aria-label="Ana ekrana dön">
        <AppIcon name="back" :size="20" />
      </RouterLink>
      <h2 class="font-display text-2xl font-semibold">Skor Tablosu</h2>
    </header>

    <label class="flex flex-col gap-1 text-xs text-secondary">
      Yarışma türü
      <select class="card p-3 text-sm text-primary" :value="activeLaw ?? ''" @change="selectLaw">
        <option value="">Tüm kurallar (20 soru)</option>
        <option v-for="law in LAWS" :key="law.no" :value="law.no">
          Kural {{ law.no }} · {{ law.title }}
        </option>
      </select>
    </label>

    <div class="segmented" role="group" aria-label="Zaman aralığı">
      <button
        type="button"
        :class="{ active: activePeriod === 'hour' }"
        :aria-pressed="activePeriod === 'hour'"
        @click="selectPeriod('hour')"
      >
        Bu saat
      </button>
      <button
        type="button"
        :class="{ active: activePeriod === 'all' }"
        :aria-pressed="activePeriod === 'all'"
        @click="selectPeriod('all')"
      >
        Tüm zamanlar
      </button>
    </div>

    <div v-if="leaderboard.loading" class="grid flex-1 place-items-center">
      <AppSpinner :size="32" />
    </div>

    <p v-else-if="leaderboard.error" class="card p-4 text-sm">
      {{ leaderboard.error.message }}
      <button type="button" class="btn btn-text ml-1" @click="load">Yeniden dene</button>
    </p>

    <template v-else-if="board">
      <ol v-if="board.results.length" class="flex flex-col gap-2">
        <LeaderboardRow v-for="row in board.results" :key="row.rank" :row="row" />
      </ol>

      <p v-else class="card p-5 text-center text-sm text-secondary">
        {{ activePeriod === 'hour' ? 'Bu saat henüz kimse oynamadı.' : 'Henüz kimse oynamadı.' }}
        <strong class="text-primary">İlk skoru sen yaz.</strong>
      </p>

      <p v-if="outsideTop10" class="tabular text-center text-sm text-secondary">
        Sıralaman: <strong class="text-primary">{{ board.your_rank }}</strong> /
        {{ board.total_entries }}
      </p>
    </template>

    <footer class="mt-auto flex flex-col gap-2 pt-4">
      <button type="button" class="btn btn-primary" @click="replay">
        <AppIcon name="refresh" :size="20" />
        Tekrar oyna
      </button>
    </footer>
  </main>
</template>

<style scoped>
.segmented {
  display: flex;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
}

.segmented button {
  flex: 1;
  padding: 8px 12px;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.segmented button.active {
  background: color-mix(in srgb, var(--accent, var(--text-primary)) 16%, transparent);
  color: var(--text-primary);
}
</style>
