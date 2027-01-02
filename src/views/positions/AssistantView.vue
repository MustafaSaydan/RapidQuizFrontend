<script setup lang="ts">
/**
 * S18 — "Yan hakem sensin": üç ofsayt sahnesi, iki düğme, üç karar.
 *
 * **İki faz.** Önce üç karar verilir, SONRA üçü birden VAR gibi tek tek
 * incelenir. Kullanıcının isteği (02.01.2027): "Cevap işaretlensin, tüm
 * sorular bitince VAR sistemi gibi cevaplar görüntülü şekilde tek tek
 * açıklansın."
 *
 * Geri bildirimin faz sonuna ertelenmesi iki şey kazandırıyor:
 *   - ÖLÇÜM: ilk iki sahnede doğru/yanlış görmek üçüncü kararı etkiler.
 *     "İki bayrak kaldırdım, bu da bayrak olamaz" örüntü kovalamaktır,
 *     kural okumak değil.
 *   - GERÇEĞE YAKINLIK: sahadaki yardımcı hakem de kararından hemen sonra
 *     "doğruydu" diye bir ses duymaz.
 *
 * Karar fazında ÜÇ ŞEY GİZLENİR: sahnenin başlığı, brief'i ve saha üstündeki
 * işaretler (yazılar, ofsayt çizgisi, vurgular). Üçü de cevabı tek başına ele
 * verir — "Taç atışından gelen top" başlığı, "topun nereden geldiğine bak"
 * brief'i, çizginin kendisi. Hepsi incelemede açılır; orada öğretici, orada
 * zararsız. Tek istisna `restart` rozeti: o hakemin kararı değil, oyunun
 * olgusu (bkz. `positions.ts: marksAt`).
 */
import { computed, ref } from 'vue'

import AppIcon from '@/components/AppIcon.vue'
import PitchPlayer from '@/components/PitchPlayer.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { ROUND_SIZE, callFor, pickRound, type Call } from '@/assistantCall'

type Phase = 'decide' | 'review' | 'done'

const round = ref(pickRound())
const phase = ref<Phase>('decide')
const index = ref(0)
/** Tur sırasına göre verilen kararlar; eksik dizin = henüz karar verilmedi. */
const decisions = ref<(Call | null)[]>([])

const scene = computed(() => round.value[index.value])
const truth = computed(() => callFor(scene.value))
const picked = computed(() => decisions.value[index.value] ?? null)
const isRight = computed(() => picked.value !== null && picked.value === truth.value)

/**
 * Doğru sayısı kararlardan TÜRETİLİR, ayrı bir sayaçta tutulmaz.
 * Sayaç tutulsaydı iki yerde aynı gerçek yazılmış olurdu ve "yeni tur"
 * sıfırlamayı birinde unutmak sessizce yanlış skor verirdi.
 */
const correct = computed(
  () => round.value.filter((s, i) => decisions.value[i] === callFor(s)).length,
)

const last = computed(() => index.value === round.value.length - 1)

function decide(call: Call) {
  if (phase.value !== 'decide' || picked.value !== null) return
  // Diziyi yerinde değiştirmek yerine yenisi: ref içindeki dizinin eleman
  // ataması Vue 3'te izleniyor ama kopya okunması daha açık ve ucuz.
  const next = [...decisions.value]
  next[index.value] = call
  decisions.value = next
}

function advance() {
  if (!last.value) {
    index.value++
    return
  }
  index.value = 0
  phase.value = phase.value === 'decide' ? 'review' : 'done'
}

function again() {
  round.value = pickRound()
  phase.value = 'decide'
  index.value = 0
  decisions.value = []
}

function labelFor(call: Call | null): string {
  if (call === 'flag') return 'Bayrak'
  if (call === 'play') return 'Devam'
  return '—'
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

    <!-- ============== FAZ 1 — KARAR ============== -->
    <template v-if="phase === 'decide'">
      <div class="flex items-baseline justify-between">
        <h1 class="font-display text-2xl font-bold">Yan hakem sensin</h1>
        <span class="tabular text-sm text-muted">{{ index + 1 }} / {{ round.length }}</span>
      </div>
      <p class="text-sm text-secondary">
        Pozisyonu izle ve karar ver: bayrağı kaldırır mısın? Üçü bittikten sonra
        kararların tek tek incelenecek.
      </p>

      <!-- hide-hints KARAR BOYUNCA AÇIK: yazı, ofsayt çizgisi ve vurguların
           hepsi kapalı. Eskiden karardan hemen sonra açılıyordu; iki sahne
           arasında görünen ofsayt çizgisi sonraki kararı etkiliyordu.
           Bayrak ise SEN bayrak dedikten sonra kalkar: cevabı söylemez,
           kendi kararını sahada gösterir. -->
      <PitchPlayer
        :key="`d-${scene.id}`"
        :scene="scene"
        autoplay
        hide-hints
        :flag-up="picked === 'flag'"
      />

      <!-- Karar düğmeleri. Seçimden sonra YALNIZCA seçilen işaretlenir;
           doğru/yanlış söylenmez, o incelemenin işi. -->
      <div class="grid grid-cols-2 gap-3">
        <button
          type="button"
          class="btn btn-secondary"
          :class="
            picked === null ? '' : picked === 'flag' ? 'ring-2 ring-[var(--accent)]' : 'opacity-50'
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
            picked === null ? '' : picked === 'play' ? 'ring-2 ring-[var(--accent)]' : 'opacity-50'
          "
          :disabled="picked !== null"
          @click="decide('play')"
        >
          Devam
        </button>
      </div>

      <p v-if="picked !== null" class="text-sm text-secondary">
        Kararın alındı: <strong class="text-primary">{{ labelFor(picked) }}</strong
        >. Doğru mu, incelemede göreceksin.
      </p>

      <button v-if="picked !== null" type="button" class="btn btn-primary" @click="advance">
        {{ last ? 'VAR incelemesine geç →' : 'Sıradaki pozisyon →' }}
      </button>
    </template>

    <!-- ============== FAZ 2 — VAR İNCELEMESİ ============== -->
    <template v-else-if="phase === 'review'">
      <div class="flex items-baseline justify-between">
        <h1 class="font-display flex items-center gap-2 text-2xl font-bold">
          <AppIcon name="search" :size="22" />
          VAR incelemesi
        </h1>
        <span class="tabular text-sm text-muted">{{ index + 1 }} / {{ round.length }}</span>
      </div>
      <p class="text-sm text-secondary">
        Aynı pozisyon, bu sefer bütün işaretler açık: ofsayt çizgisi, vurgular ve
        saha üstü notlar.
      </p>

      <!-- İncelemede bayrak DOĞRU karara göre kalkar, senin kararına göre
           değil: inceleme resmî kararın ne olması gerektiğini gösterir. -->
      <PitchPlayer
        :key="`r-${scene.id}`"
        :scene="scene"
        autoplay
        :flag-up="truth === 'flag'"
      />

      <div class="card flex flex-col gap-3 p-4">
        <span
          class="font-display flex items-center gap-2 font-semibold"
          :style="{ color: isRight ? 'var(--success)' : 'var(--danger)' }"
        >
          <AppIcon :name="isRight ? 'check' : 'x'" :size="20" />
          {{ isRight ? 'Doğru karar' : 'Yanlış karar' }}
        </span>

        <div class="grid grid-cols-2 gap-3">
          <div class="flex flex-col">
            <span class="text-xs text-muted">Senin kararın</span>
            <strong
              class="font-display"
              :style="{ color: isRight ? 'var(--success)' : 'var(--danger)' }"
            >
              {{ labelFor(picked) }}
            </strong>
          </div>
          <div class="flex flex-col">
            <span class="text-xs text-muted">Olması gereken</span>
            <strong class="font-display" style="color: var(--success)">
              {{ labelFor(truth ?? null) }}
            </strong>
          </div>
        </div>

        <div class="flex flex-col gap-1">
          <span class="text-xs text-muted">Kural {{ scene.law }}</span>
          <strong class="font-display">{{ scene.title }}</strong>
          <p class="text-sm text-secondary">
            <template v-for="(part, i) in explanationParts" :key="i">
              <strong v-if="part.bold">{{ part.text }}</strong>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
        </div>
      </div>

      <button type="button" class="btn btn-primary" @click="advance">
        {{ last ? 'Sonucu gör →' : 'Sıradaki inceleme →' }}
      </button>
    </template>

    <!-- ============== FAZ 3 — SONUÇ ============== -->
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
