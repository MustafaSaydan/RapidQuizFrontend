<script setup lang="ts">
/** S14 — Bilgi bankası: duruma göre arama. */
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import ListenButton from '@/components/ListenButton.vue'
import RichText from '@/components/RichText.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { CARDS } from '@/knowledge'
import { searchCards } from '@/knowledgeSearch'
import { SEASON } from '@/laws'

const route = useRoute()
const router = useRouter()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

watch(query, (value) => {
  void router.replace({ query: value.trim() ? { q: value } : {} })
})

const results = computed(() => searchCards(CARDS, query.value))
const searching = computed(() => query.value.trim() !== '')
const lawCount = new Set(CARDS.map((card) => card.law)).size

/** Arama boşken bölüm başlığı yalnızca bölümün ilk kartının üstünde görünür.
 *  Kartlar 17 kurala yayıldığı için başlık kural numarasını da taşır; yoksa
 *  uzun listede hangi kuralda olunduğu kaybolur. */
const heading = (index: number) => {
  if (searching.value) return ''
  const card = results.value[index]
  const previous = results.value[index - 1]
  if (!card) return ''
  if (previous && previous.law === card.law && previous.section === card.section) return ''
  return `Kural ${card.law} · ${card.section}`
}
</script>

<template>
  <main class="app-shell gap-3">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">Ana sayfa</RouterLink>
    </header>

    <h1 class="font-display text-2xl font-bold">Bilgi Bankası</h1>
    <p class="text-sm text-secondary">
      Takıldığın durumu yaz. {{ lawCount }} oyun kuralının tamamından
      {{ CARDS.length }} kart var.
    </p>

    <label class="flex flex-col gap-1">
      <span class="sr-only">Kural bilgisinde ara</span>
      <input
        v-model="query"
        type="search"
        class="card w-full p-4 text-[16px] text-primary"
        placeholder="Örn. kaleci geri pas, 8 saniye, elle gol"
        autocomplete="off"
        enterkeyhint="search"
      />
    </label>

    <p v-if="searching" class="text-xs text-secondary" aria-live="polite">
      {{ results.length ? `${results.length} sonuç` : 'Sonuç bulunamadı. Daha az ya da farklı kelime dene.' }}
    </p>

    <template v-for="(card, index) in results" :key="card.id">
      <h2 v-if="heading(index)" class="accent-text pt-2 font-display font-semibold">
        {{ heading(index) }}
      </h2>
      <article class="card flex flex-col gap-2 p-4 text-sm leading-relaxed text-secondary">
        <h3 class="text-[16px] font-semibold text-primary">{{ card.question }}</h3>
        <p><RichText :text="card.answer" /></p>
        <ListenButton small :text="`${card.question} ${card.answer}`" />
        <p class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span>Kural {{ card.law }} · sayfa {{ card.pages }}</span>
          <RouterLink class="accent-text font-semibold" :to="{ name: 'law', params: { no: card.law } }">
            Kural özeti →
          </RouterLink>
        </p>
      </article>
    </template>

    <p class="text-xs text-secondary">
      Cevaplar TFF Oyun Kuralları {{ SEASON }} esas alınarak kendi ifadelerimizle yazılmıştır; sayfa
      numaraları o kitaba aittir. Bağlayıcı olan resmî metindir.
    </p>

    <SiteFooter />
  </main>
</template>
