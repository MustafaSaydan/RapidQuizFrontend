import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { ApiError } from '@/api/client'
import { fetchCategories } from '@/api/endpoints'
import type { Category } from '@/api/types'

const CACHE_MS = 5 * 60 * 1000

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  /** Bir oyundaki soru sayısı; sunucudan gelir (oyun kuralları ayardır). */
  const questionsPerGame = ref(20)
  const loading = ref(false)
  const error = ref<ApiError | null>(null)
  const loadedAt = ref(0)

  const playable = computed(() => categories.value.filter((item) => item.is_playable))

  function bySlug(slug: string): Category | undefined {
    return categories.value.find((item) => item.slug === slug)
  }

  async function load(force = false): Promise<void> {
    const fresh = Date.now() - loadedAt.value < CACHE_MS
    if (!force && fresh && categories.value.length > 0) return

    loading.value = true
    error.value = null
    try {
      const body = await fetchCategories()
      categories.value = body.results
      // Alan eksikse (henüz güncellenmemiş sunucu) varsayılanda kalınır:
      // doğrudan atasaydık kartta "undefined soru" yazardı. Sözleşme
      // istemcinin eksik/bilinmeyen alanlara dayanıklı olmasını şart koşar.
      if (typeof body.questions_per_game === 'number') {
        questionsPerGame.value = body.questions_per_game
      }
      loadedAt.value = Date.now()
    } catch (caught) {
      error.value =
        caught instanceof ApiError
          ? caught
          : new ApiError({ code: 'ERROR', message: 'Kategoriler yüklenemedi.', status: 0 })
    } finally {
      loading.value = false
    }
  }

  return { categories, questionsPerGame, loading, error, playable, bySlug, load }
})
