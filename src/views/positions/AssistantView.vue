<script setup lang="ts">
/**
 * S18 — "Yan hakem sensin": üç ofsayt sahnesi, iki düğme, üç karar.
 *
 * Karar verilmeden ÜÇ ŞEY GİZLENİR: sahnenin başlığı, brief'i ve saha
 * üstündeki `note` yazıları. Üçü de cevabı tek başına ele verir — "Taç
 * atışından gelen top" başlığı, "topun nereden geldiğine bak" brief'i,
 * "Kaleci kurtarıyor" yazısı. Hepsi karardan sonra açılır; orada öğretici,
 * orada zararsız. Gizlenmezse mod ölçmek istediği şeyi ölçmez.
 */
import { computed, ref } from 'vue'

import AppIcon from '@/components/AppIcon.vue'
import PitchPlayer from '@/components/PitchPlayer.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { ROUND_SIZE, callFor, pickRound, type Call } from '@/assistantCall'

const round = ref(pickRound())
const index = ref(0)
const picked = ref<Call | null>(null)
const correct = ref(0)

const scene = computed(() => round.value[index.value])
const truth = computed(() => callFor(scene.value))
const isRight = computed(() => picked.value !== null && picked.value === truth.value)
const finished = computed(() => index.value >= round.value.length)

function decide(call: Call) {
  if (picked.value !== null) return
  picked.value = call
  if (call === truth.value) correct.value++
}

function next() {
  picked.value = null
  index.value++
}

function again() {
  round.value = pickRound()
  index.value = 0
  picked.value = null
  correct.value = 0
}

/** Açıklamadaki **kalın** işaretleri — v-html açmadan (bkz. PositionView). */
const explanationParts = computed(() =>
  (scene.value?.explanation ?? '')
    .split(/\*\*(.+?)\*\*/g)
    .map((text, i) => ({ text, bold: i % 2 === 1 })),
)

const verdict = computed(() => {
  if (correct.value === ROUND_SIZE) return 'Üçü de doğru. Yan hakem olarak iyi bir gün.'
  if (correct.value === 0) return 'Üçü de yanlış. Gerekçeleri okumaya değer.'
  return 'Fena değil — kaçırdığın pozisyonun gerekçesini bir daha oku.'
})
</script>

<template>
  <main class="app-shell gap-3">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'positions' }">Pozisyonlar</RouterLink>
    </header>

    <template v-if="!finished">
      <div class="flex items-baseline justify-between">
        <h1 class="font-display text-2xl font-bold">Yan hakem sensin</h1>
        <span class="tabular text-sm text-muted">{{ index + 1 }} / {{ round.length }}</span>
      </div>
      <p class="text-sm text-secondary">
        Pozisyonu izle ve karar ver: bayrağı kaldırır mısın?
      </p>

      <!-- hideHints: saha üstündeki YAZI, OFSAYT ÇİZGİSİ ve VURGULARIN
           hepsi karar verilene kadar kapalı. Üçü de ele veriyor: yazı
           doğrudan söylüyor, çizgi "şuraya bak" diyor, vurgu belirleyici
           oyuncuyu gösteriyor. Kararı tamamen izleyen vermeli. Karardan
           sonra hepsi açılıyor; orada öğretici, orada zararsız. -->
      <!-- Bayrak yalnızca SEN bayrak dedikten sonra kalkar: kendi kararını
           sahada görürsün. Karar öncesinde kalkık olsaydı cevabı söylerdi. -->
      <PitchPlayer
        :key="scene.id"
        :scene="scene"
        autoplay
        :hide-hints="picked === null"
        :flag-up="picked === 'flag'"
      />

      <!-- Karar düğmeleri. Cevaptan sonra seçilen ve doğru olan işaretlenir;
           yanlış seçim gri kalmaz, kırmızı görünür ki ne dediğin belli olsun. -->
      <div class="grid grid-cols-2 gap-3">
        <button
          type="button"
          class="btn btn-secondary"
          :class="
            picked === null
              ? ''
              : truth === 'flag'
                ? 'ring-2 ring-[var(--success)]'
                : picked === 'flag'
                  ? 'ring-2 ring-[var(--danger)]'
                  : 'opacity-60'
          "
          :disabled="picked !== null"
          @click="decide('flag')"
        >
          🚩 Bayrak
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          :class="
            picked === null
              ? ''
              : truth === 'play'
                ? 'ring-2 ring-[var(--success)]'
                : picked === 'play'
                  ? 'ring-2 ring-[var(--danger)]'
                  : 'opacity-60'
          "
          :disabled="picked !== null"
          @click="decide('play')"
        >
          Devam
        </button>
      </div>

      <div v-if="picked !== null" class="card flex flex-col gap-2 p-4">
        <span
          class="font-display flex items-center gap-2 font-semibold"
          :style="{ color: isRight ? 'var(--success)' : 'var(--danger)' }"
        >
          <AppIcon :name="isRight ? 'check' : 'x'" :size="20" />
          {{ isRight ? 'Doğru karar' : 'Yanlış karar' }}
        </span>
        <span class="text-xs text-muted">Kural {{ scene.law }}</span>
        <strong class="font-display">{{ scene.title }}</strong>
        <p class="text-sm text-secondary">
          <template v-for="(part, i) in explanationParts" :key="i">
            <strong v-if="part.bold">{{ part.text }}</strong>
            <template v-else>{{ part.text }}</template>
          </template>
        </p>
      </div>

      <button v-if="picked !== null" type="button" class="btn btn-primary" @click="next">
        {{ index + 1 < round.length ? 'Sıradaki pozisyon →' : 'Sonucu gör →' }}
      </button>
    </template>

    <template v-else>
      <h1 class="font-display text-2xl font-bold">
        <span class="accent-text">{{ correct }} / {{ round.length }}</span>
      </h1>
      <p class="text-sm text-secondary">{{ verdict }}</p>

      <!-- 2002 Dünya Kupası çalışması: 337 ofsayt kararının yaklaşık dörtte
           birinin hatalı çıktığı ölçüldü. Rakam, modu bitiren kullanıcıya
           teselli değil bağlam veriyor: hata burada kuralın değil, bakışın
           sınırı. -->
      <p class="card p-4 text-sm text-secondary">
        Yanıldıysan yalnız değilsin: 2002 Dünya Kupası'nda yan hakemlerin ofsayt
        kararları tek tek incelendiğinde her dört karardan birinin hatalı olduğu
        görüldü. Sebebi bilgi eksikliği değil — göz, pas anı ile oyuncunun
        konumunu aynı anda göremiyor.
      </p>

      <button type="button" class="btn btn-primary" @click="again">Yeni üç pozisyon</button>
      <RouterLink class="btn btn-secondary" :to="{ name: 'positions' }">
        Bütün pozisyonlar
      </RouterLink>
    </template>

    <SiteFooter />
  </main>
</template>
