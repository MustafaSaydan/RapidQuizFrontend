<script setup lang="ts">
/** S10 — tek kural sayfası. */
import { computed, onMounted, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import ListenButton from '@/components/ListenButton.vue'
import QuestionDiagram from '@/components/QuestionDiagram.vue'
import RichText from '@/components/RichText.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { CARDS } from '@/knowledge'
import { LAWS, SEASON } from '@/laws'
import { useCatalogStore } from '@/stores/catalog'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()
onMounted(() => void catalog.load())
const studyCount = computed(
  () =>
    catalog.bySlug('hakem-kurallari')?.laws?.find((item) => item.law === law.value?.no)
      ?.question_count ?? 0,
)

const law = computed(() => LAWS.find((item) => String(item.no) === route.params.no))
const hasCards = computed(() => CARDS.some((card) => card.law === law.value?.no))
const previous = computed(() => LAWS.find((item) => item.no === (law.value?.no ?? 0) - 1))
const next = computed(() => LAWS.find((item) => item.no === (law.value?.no ?? 0) + 1))

/** Sesli okunacak metin: sayfadaki kendi özetimiz, sırasıyla.
 *  Resmî kural metni burada yok, olmayacak da (bkz. `src/speech.ts`). */
const spokenText = computed(() => {
  const item = law.value
  if (!item) return ''
  return [
    `Kural ${item.no}. ${item.title}.`,
    item.summary,
    'Bilmen gerekenler.',
    ...item.points,
    'Sık karıştırılanlar.',
    ...item.mixups,
    'Örnek pozisyon.',
    item.example.text,
  ].join(' ')
})

watchEffect(() => {
  if (route.name === 'law' && !law.value) void router.replace({ name: 'laws' })
})
</script>

<template>
  <main v-if="law" class="app-shell gap-4">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'laws' }">Tüm kurallar</RouterLink>
    </header>

    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-xs text-secondary">Kural {{ law.no }} · sezon {{ SEASON }}</p>
        <h1 class="font-display text-2xl font-bold">{{ law.title }}</h1>
      </div>
      <ListenButton :text="spokenText" />
    </div>

    <article class="card flex flex-col gap-3 p-5 text-sm leading-relaxed text-secondary">
      <p class="text-[16px] text-primary">{{ law.summary }}</p>

      <h2 class="accent-text font-semibold">Bilmen gerekenler</h2>
      <ul class="list-disc pl-5">
        <li v-for="point in law.points" :key="point"><RichText :text="point" /></li>
      </ul>

      <h2 class="accent-text font-semibold">Sık karıştırılanlar</h2>
      <ul class="list-disc pl-5">
        <li v-for="item in law.mixups" :key="item"><RichText :text="item" /></li>
      </ul>

      <h2 class="accent-text font-semibold">Örnek pozisyon</h2>
      <QuestionDiagram
        v-if="law.example.diagram"
        :key="law.no"
        :svg="law.example.diagram"
        :label="`Kural ${law.no} örnek pozisyon şeması`"
      />
      <p><RichText :text="law.example.text" /></p>
    </article>

    <RouterLink v-if="hasCards" class="btn btn-secondary" :to="{ name: 'knowledge' }">
      Bilgi bankasında ara
    </RouterLink>

    <RouterLink
      v-if="studyCount > 0"
      class="btn btn-primary"
      :to="{ name: 'study', params: { topic: law.no } }"
    >
      Bu kuraldan çalış ({{ studyCount }} soru)
    </RouterLink>

    <RouterLink
      class="btn btn-secondary"
      :to="{
        name: 'countdown',
        params: { category: 'hakem-kurallari' },
        query: { law: law.no },
      }"
    >
      Bu kuraldan yarış
    </RouterLink>

    <nav class="flex justify-between" aria-label="Kurallar arası gezinme">
      <RouterLink v-if="previous" class="btn btn-text" :to="{ name: 'law', params: { no: previous.no } }">
        ← Kural {{ previous.no }}
      </RouterLink>
      <span v-else />
      <RouterLink v-if="next" class="btn btn-text" :to="{ name: 'law', params: { no: next.no } }">
        Kural {{ next.no }} →
      </RouterLink>
    </nav>

    <p class="text-xs text-secondary">
      Özetler TFF Oyun Kuralları {{ SEASON }} esas alınarak kendi ifadelerimizle yazılmıştır;
      bağlayıcı olan resmî metindir.
    </p>

    <SiteFooter />
  </main>
</template>
