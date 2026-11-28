<script setup lang="ts">
/** S7 — Skor tablosu: pencere seçici + kategori sekmeleri + Top 10. */
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import LeaderboardRow from '@/components/LeaderboardRow.vue'
import { useCatalogStore } from '@/stores/catalog'
import { useGameStore } from '@/stores/game'
import { ALL_SCOPE, DEFAULT_PERIOD, useLeaderboardStore } from '@/stores/leaderboard'
import type { LeaderboardPeriod } from '@/api/types'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()
const leaderboard = useLeaderboardStore()
const game = useGameStore()

const activeScope = computed(() => (route.params.category as string) || ALL_SCOPE)
const sessionId = computed(() => (route.query.session as string) || undefined)
// Pencere URL'de tutulur: yenileyince ve bağlantı paylaşılınca korunur.
const activePeriod = computed<LeaderboardPeriod>(() =>
  route.query.period === 'all' ? 'all' : DEFAULT_PERIOD,
)

const board = computed(() => leaderboard.board)
const outsideTop10 = computed(
  () => board.value?.your_rank != null && !board.value.results.some((row) => row.is_you),
)

async function load(): Promise<void> {
  await leaderboard.load(activeScope.value, sessionId.value, activePeriod.value)
}

onMounted(() => {
  void catalog.load()
  void load()
})

watch([activeScope, activePeriod], () => void load())

function select(slug: string): void {
  void router.replace({
    name: 'leaderboard',
    params: { category: slug === ALL_SCOPE ? '' : slug },
    query: route.query,
  })
}

function selectPeriod(next: LeaderboardPeriod): void {
  void router.replace({
    name: 'leaderboard',
    params: route.params,
    query: { ...route.query, period: next },
  })
}

function replay(): void {
  const slug = activeScope.value !== ALL_SCOPE ? activeScope.value : game.category?.slug
  game.reset()
  void router.push(slug ? { name: 'countdown', params: { category: slug } } : { name: 'home' })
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

    <nav class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="Kategori sekmeleri">
      <button
        type="button"
        class="tab"
        :class="{ active: activeScope === ALL_SCOPE }"
        @click="select(ALL_SCOPE)"
      >
        Genel
      </button>
      <button
        v-for="category in catalog.categories"
        :key="category.slug"
        type="button"
        class="tab"
        :class="{ active: activeScope === category.slug }"
        :style="{ '--accent': category.accent_color }"
        @click="select(category.slug)"
      >
        {{ category.name }}
      </button>
    </nav>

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

.tab {
  flex: none;
  padding: 8px 14px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.tab.active {
  border-color: color-mix(in srgb, var(--accent) 60%, transparent);
  background: color-mix(in srgb, var(--accent) 14%, var(--bg-elevated));
  color: var(--text-primary);
}
</style>
