<script setup lang="ts">
/** S5 — Sonuç ekranı. */
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import NicknameCard from '@/components/NicknameCard.vue'
import ScoreCounter from '@/components/ScoreCounter.vue'
import StatTile from '@/components/StatTile.vue'
import { lawQuery } from '@/lawQuery'
import { toneFor } from '@/resultTone'
import { useGameStore } from '@/stores/game'

const route = useRoute()
const router = useRouter()
const game = useGameStore()

const sessionId = String(route.params.sessionId)
const showBreakdown = ref(false)

const result = computed(() => game.result)

/** Geçme kararı doğruluk oranına bakar; ekranda da aynı sayı gösterilir.
 *  Sonuç yükünde toplam soru alanı yok, üç sayaçtan toplanır. */
const accuracyPercent = computed(() => {
  const r = game.result
  if (!r) return 0
  const total = r.correct_count + r.wrong_count + r.timeout_count
  return total ? Math.round((100 * r.correct_count) / total) : 0
})

const seconds = (ms: number | null) =>
  ms === null ? '—' : `${(ms / 1000).toFixed(ms < 1000 ? 2 : 1)} sn`

/** Meydan okuma kartında "aynı N soruyu" demek için. Sonuç yükünde toplam
 *  soru alanı yok, üç sayaçtan toplanır — accuracyPercent ile aynı kaynak. */
const totalQuestions = computed(() => {
  const r = game.result
  if (!r) return 0
  return r.correct_count + r.wrong_count + r.timeout_count
})

onMounted(async () => {
  if (!game.result || game.sessionId !== sessionId) {
    const resumed = await game.resume(sessionId)
    if (!resumed || !game.result) void router.replace({ name: 'home' })
  }
})

/** Ad kaydedilince gidilecek tablo: meydan okuma oyunuysa onun tablosu,
 *  değilse genel skor tablosu (meydan okuma skoru oraya girmez, oyuncu
 *  kendi satırını bulamazdı — API §2.15). */
async function saveAndGo(nickname: string): Promise<void> {
  await game.saveScore(nickname)
  const code = game.challengeCode
  void router.push(
    code
      ? { name: 'challenge', params: { code } }
      : {
          name: 'leaderboard',
          params: { category: result.value?.category.slug ?? '' },
          query: { session: sessionId, ...lawQuery(game.law) },
        },
  )
}

function replay(): void {
  const slug = game.category?.slug
  const query = lawQuery(game.law)
  game.reset()
  void router.push(
    slug ? { name: 'countdown', params: { category: slug }, query } : { name: 'home' },
  )
}
</script>

<template>
  <main v-if="result" class="app-shell gap-5">
    <header class="flex flex-col items-center gap-1 pt-4">
      <span class="label">
        {{ result.category.name }}<template v-if="game.law"> · Kural {{ game.law }}</template>
      </span>
      <p class="flex items-baseline gap-2">
        <ScoreCounter class="accent-text text-6xl" :value="result.score" />
        <span class="tabular text-lg text-muted">/ {{ result.max_score }}</span>
      </p>
      <p
        v-if="result.passed !== null && result.passed !== undefined"
        class="font-display text-lg font-bold"
        :style="{ color: result.passed ? 'var(--success)' : 'var(--danger)' }"
      >
        {{ result.passed ? 'Başarılı' : 'Başarısız' }}
        <span class="font-body text-sm font-normal text-secondary">
          · %{{ accuracyPercent }} doğru, geçme notu %{{ result.pass_mark }}
        </span>
      </p>
      <p v-if="result.provisional_rank && !result.score_submitted" class="text-sm text-secondary">
        Şu an {{ result.provisional_rank }}. sıradasın
      </p>
    </header>

    <section class="grid grid-cols-3 gap-2" aria-label="İstatistikler">
      <StatTile label="doğru" :value="result.correct_count" tone="var(--success)" />
      <StatTile label="yanlış" :value="result.wrong_count" tone="var(--danger)" />
      <StatTile label="boş" :value="result.timeout_count" tone="var(--text-muted)" />
    </section>

    <section class="grid grid-cols-2 gap-2">
      <StatTile label="ortalama süre" :value="seconds(result.average_time_ms)" />
      <StatTile label="en hızlı doğru" :value="seconds(result.fastest_correct_ms)" />
    </section>

    <!-- Ad alanı burada duruyor; ayrı ekrana geçince insanlar yazmıyordu
         (16-22.12.2026 ölçümü, bkz. NicknameCard.vue). -->
    <NicknameCard
      v-if="!result.score_submitted"
      :title="game.challengeCode ? 'Meydan okuma tablosuna gir' : 'Skorunu kaydet'"
      :hint="
        game.challengeCode
          ? 'Meydan okuma tablosunda görünecek adın.'
          : 'Skor tablosunda görünecek adın.'
      "
      :action="game.challengeCode ? 'Kaydet ve tabloya gir' : 'Kaydet ve sıralamayı gör'"
      :save="saveAndGo"
    />

    <!-- Meydan okuma 02.01.2027'ye kadar yalnızca bir ikincil butondu ve
         dört butonun arasında kayboluyordu: ne olduğunu, bir BAĞLANTI
         çıkacağını ve arkadaşın aynı soruları çözeceğini hiçbir yer
         söylemiyordu. Özellik vardı, anlatılmıyordu. Artık kendi kartı var.

         GÖRÜNÜRLÜK KARARI SUNUCUNUN: `can_challenge`. Burada moda BAKILMAZ.
         Kural iki yerde yazılsaydı ayrışırdı; ölçülmüş hata: 02.01.2027'ye
         kadar bu düğme sınav ve senaryo sonuçlarında da çıkıyordu ve basılsa
         400 alınacaktı (API §2.11). Aynı gün sınav meydan okumaya AÇILDI ve
         bu satıra dokunmak gerekmedi — sunucu "evet" demeye başladı, kart da
         kendiliğinden göründü. Kuralı istemciye kopyalamamanın karşılığı. -->
    <section v-if="result.can_challenge" class="card flex flex-col gap-3 p-5">
      <div class="flex items-center gap-2">
        <AppIcon name="share" :size="20" :style="{ color: 'var(--accent)' }" />
        <h2 class="font-display text-lg font-semibold">Arkadaşına meydan oku</h2>
      </div>
      <p class="text-sm text-secondary">
        Sana bir bağlantı veririz; WhatsApp'tan ya da istediğin yerden gönderirsin.
        Açan kişi <strong class="text-primary">aynı {{ totalQuestions }} soruyu</strong>
        çözer, puanlarınız aynı tabloda yan yana görünür.
      </p>
      <!-- Sınavda ölçü sormaya değer: kurucu "arkadaşım daha kolay koşulda
           mı oynayacak" diye düşünmesin. Süre ve geçme notu meydan okumada
           donduruluyor (API §2.15), onu açıkça söylüyoruz. -->
      <p v-if="result.exam" class="text-sm text-secondary">
        Sınavın süresi ve geçme notu onda da aynı olur; aynı ölçüte göre
        karşılaştırılırsınız.
      </p>
      <RouterLink
        class="btn btn-secondary"
        :to="{ name: 'nickname', params: { sessionId }, query: { meydan: '1' } }"
      >
        Bağlantıyı oluştur
      </RouterLink>
      <p class="text-xs text-muted">Bağlantı 7 gün geçerlidir.</p>
    </section>

    <div class="flex flex-col gap-3">
      <!-- Kayıttan sonra tek birincil iş kalır: tabloyu görmek. -->
      <RouterLink
        v-if="result.score_submitted && game.challengeCode"
        class="btn btn-primary"
        :to="{ name: 'challenge', params: { code: game.challengeCode } }"
      >
        <AppIcon name="users" :size="20" />
        Meydan okuma tablosu
      </RouterLink>
      <RouterLink
        v-else-if="result.score_submitted"
        class="btn btn-primary"
        :to="{
          name: 'leaderboard',
          params: { category: result.category.slug },
          query: lawQuery(game.law),
        }"
      >
        <AppIcon name="trophy" :size="20" />
        Skor tablosunu gör
      </RouterLink>

      <!-- Meydan okuma butonu buradaydı; yukarıdaki kendi kartına taşındı.
           Aynı iş iki yerde durmasın. -->
      <button type="button" class="btn btn-secondary" @click="replay">
        <AppIcon name="refresh" :size="20" />
        Tekrar oyna
      </button>
      <!-- Kaydetmek istemeyen de tabloyu görebilsin, ama ikincil kalsın. -->
      <RouterLink
        v-if="!result.score_submitted"
        class="btn btn-text self-center"
        :to="
          game.challengeCode
            ? { name: 'challenge', params: { code: game.challengeCode } }
            : {
                name: 'leaderboard',
                params: { category: result.category.slug },
                query: lawQuery(game.law),
              }
        "
      >
        Kaydetmeden tabloyu gör
      </RouterLink>
      <RouterLink class="btn btn-text self-center" :to="{ name: 'home' }">
        Ana sayfa
      </RouterLink>
    </div>

    <section class="flex flex-col gap-2">
      <button
        type="button"
        class="btn btn-text self-start"
        :aria-expanded="showBreakdown"
        @click="showBreakdown = !showBreakdown"
      >
        {{ showBreakdown ? 'Dökümü gizle' : 'Soru dökümünü gör' }}
      </button>

      <ol v-if="showBreakdown" class="flex flex-col gap-2">
        <li v-for="row in result.breakdown" :key="row.question_id" class="card p-3">
          <div class="flex items-start gap-2">
            <span
              class="tabular mt-0.5 text-xs font-semibold"
              :style="{ color: toneFor(row).color }"
            >
              {{ row.index }}.
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium">{{ row.text }}</p>
              <p class="mt-1 text-xs text-secondary">
                Doğru cevap: <strong class="text-primary">{{ row.correct_choice_text }}</strong>
              </p>
              <!-- Oyun içinde geri bildirim kısa; inceleme acelesiz (API §2.12).
                   Eski sunucu bu alanı göndermiyordu, o yüzden koşullu. -->
              <p v-if="row.explanation" class="mt-1 text-xs text-secondary">
                {{ row.explanation }}
              </p>
              <p
                v-if="row.status === 'timeout'"
                class="tabular mt-0.5 text-xs font-semibold"
                :style="{ color: 'var(--warning)' }"
              >
                Boş bıraktın · {{ row.points }} puan
              </p>
              <p v-else class="tabular mt-0.5 text-xs text-muted">
                {{ seconds(row.elapsed_ms) }} · {{ row.points }} puan
              </p>
            </div>
            <!-- Renk tek başına anlam taşımasın: simge de üç durumu ayırır,
                 metin de ("Boş bıraktın"). -->
            <AppIcon
              :name="toneFor(row).icon"
              :size="18"
              :aria-label="toneFor(row).label"
              :style="{ color: toneFor(row).color }"
            />
          </div>
        </li>
      </ol>
    </section>
  </main>

  <main v-else class="app-shell grid place-items-center">
    <AppSpinner :size="32" />
  </main>
</template>
