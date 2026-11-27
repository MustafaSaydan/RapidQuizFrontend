import { ref } from 'vue'
import { defineStore } from 'pinia'

import { ApiError } from '@/api/client'
import { fetchLeaderboard } from '@/api/endpoints'
import type { Leaderboard } from '@/api/types'

export const ALL_SCOPE = 'all'

export const useLeaderboardStore = defineStore('leaderboard', () => {
  const board = ref<Leaderboard | null>(null)
  const loading = ref(false)
  const error = ref<ApiError | null>(null)
  const scope = ref<string>(ALL_SCOPE)

  async function load(categorySlug: string = ALL_SCOPE, sessionId?: string): Promise<void> {
    scope.value = categorySlug
    loading.value = true
    error.value = null
    try {
      board.value = await fetchLeaderboard({
        category: categorySlug,
        limit: 10,
        sessionId,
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

  return { board, loading, error, scope, load }
})
