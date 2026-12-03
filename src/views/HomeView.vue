<script setup lang="ts">
/** S1 — Ana ekran: kategori seçimi. */
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import CategoryCard from '@/components/CategoryCard.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useCatalogStore } from '@/stores/catalog'
import { useGameStore } from '@/stores/game'

const router = useRouter()
const catalog = useCatalogStore()
const game = useGameStore()
const showHelp = ref(false)

onMounted(() => {
  // Yarım kalmış oyun varsa kullanıcıyı boşa düşürmemek için temizlenir.
  if (game.phase === 'error') game.reset()
  void catalog.load()
})

function pick(slug: string): void {
  void router.push({ name: 'countdown', params: { category: slug } })
}
</script>

<template>
  <main class="app-shell gap-6">
    <header class="flex items-center justify-between pt-2">
      <h1 class="font-display text-3xl font-bold">
        Next<span class="accent-text">Quiz</span>
      </h1>
      <button type="button" class="btn btn-text" @click="showHelp = !showHelp">
        Nasıl oynanır?
      </button>
    </header>

    <p v-if="showHelp" class="card p-4 text-sm text-secondary">
      <strong class="text-primary">20 soru · soru başına 15 saniye.</strong><br />
      Her soru ayrı ekranda gelir, geri dönüş yok. Puanın dörtte üçü hızdan gelir:
      ne kadar çabuk doğru cevap verirsen o kadar çok puan. Kayıt gerekmez — oyun
      sonunda sadece takma adını sorarız.
    </p>

    <section class="flex flex-col gap-3" aria-label="Kategoriler">
      <div v-if="catalog.loading && catalog.categories.length === 0" class="grid place-items-center py-10">
        <AppSpinner :size="32" />
      </div>

      <p v-else-if="catalog.error" class="card p-4 text-sm">
        {{ catalog.error.message }}
        <button type="button" class="btn btn-text ml-1" @click="catalog.load(true)">
          Yeniden dene
        </button>
      </p>

      <CategoryCard
        v-for="category in catalog.categories"
        :key="category.slug"
        :category="category"
        :questions-per-game="catalog.questionsPerGame"
        @pick="pick"
      />
    </section>

    <footer class="mt-auto flex flex-wrap justify-center gap-3 pt-4">
      <RouterLink class="btn btn-secondary" :to="{ name: 'laws' }">17 Oyun Kuralı</RouterLink>
      <RouterLink class="btn btn-secondary" :to="{ name: 'studyTopics' }">Çalışma modu</RouterLink>
      <RouterLink class="btn btn-secondary" :to="{ name: 'leaderboard' }">
        <AppIcon name="trophy" :size="20" />
        Skor Tablosu
      </RouterLink>
    </footer>

    <SiteFooter />
  </main>
</template>
