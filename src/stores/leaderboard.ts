import { ref } from 'vue'
import { defineStore } from 'pinia'

import { ApiError } from '@/api/client'
import { fetchLeaderboard } from '@/api/endpoints'
import type { Leaderboard, LeaderboardPeriod } from '@/api/types'

export const ALL_SCOPE = 'all'

/** Varsayılan pencere: yeni oyuncu için Top 10 ulaşılabilir olsun (docs/04 S7). */
export const DEFAULT_PERIOD: LeaderboardPeriod = 'hour'

export const useLeaderboardStore = defineStore('leaderboard', () => {
  const board = ref<Leaderboard | null>(null)
  const loading = ref(false)
  const error = ref<ApiError | null>(null)
  const scope = ref<string>(ALL_SCOPE)
  const period = ref<LeaderboardPeriod>(DEFAULT_PERIOD)

  async function load(
    categorySlug: string = ALL_SCOPE,
    sessionId?: string,
    selectedPeriod: LeaderboardPeriod = DEFAULT_PERIOD,
    law?: number,
  ): Promise<void> {
    scope.value = categorySlug
    period.value = selectedPeriod
    loading.value = true
    error.value = null
    try {
      board.value = await fetchLeaderboard({
        category: categorySlug,
        limit: 10,
        sessionId,
        period: selectedPeriod,
        law,
      })
    } catch (caught) {
      board.value = null
      error.value =
        caught instanceof ApiError
          ? caught
          : new ApiError({ code: 'ERROR', message: 'Skor tablosu yüklenemedi.', status: 0 })
    } finally {
      loading.value = false
    }
  }

  return { board, loading, error, scope, period, load }
})
