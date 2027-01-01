<script setup lang="ts">
/** S1 — Ana sayfa: futbol merkezi (docs/04, 04.12.2026). */
import { onMounted, ref } from 'vue'

import AppIcon from '@/components/AppIcon.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { PLAY_STORE_URL } from '@/appStore'
import { FOOTBALL_SLUG } from '@/football'
import { useGameStore } from '@/stores/game'

const game = useGameStore()
const showHelp = ref(false)

onMounted(() => {
  document.documentElement.dataset.category = FOOTBALL_SLUG
  // Yarım kalmış oyun varsa kullanıcıyı boşa düşürmemek için temizlenir.
  if (game.phase === 'error') game.reset()
})
</script>

<template>
  <main class="app-shell gap-4">
    <header class="flex items-center justify-between pt-2">
      <h1 class="font-display text-3xl font-bold">
        Next<span class="accent-text">Quiz</span>
      </h1>
      <button type="button" class="btn btn-text" @click="showHelp = !showHelp">
        Nasıl oynanır?
      </button>
    </header>

    <p class="font-display text-xl font-semibold">Futbol Oyun Kuralları ve Hakemlik</p>

    <!-- İlk gelen kişi iki saniyede ne olduğunu anlasın: üstteki satır bir
         başlık, bu bir vaat. Kart sayısı gibi değişen bir sayı YAZILMAZ —
         bilgi bankası ayrı bir parçada, onu ana sayfaya çekmek paketi büyütür. -->
    <p class="text-sm text-secondary">
      Hakemler, hakem adayları ve futbolseverler için 2026/27 Oyun Kuralları. Yarışma, sınav,
      animasyonlu pozisyonlar ve bilgi bankası — kayıt yok, ücretsiz.
    </p>

    <p v-if="showHelp" class="card p-4 text-sm text-secondary">
      <strong class="text-primary">Yarışma: 20 soru, soru başına 15 saniye.</strong><br />
      Ne kadar çabuk doğru cevap verirsen o kadar çok puan. Kayıt gerekmez; oyun sonunda
      yalnızca takma adını sorarız. Süresiz öğrenmek için çalışma modunu kullan.
    </p>

    <!-- Android uygulaması 01.01.2027'de yayına girdi. Oyun kartlarından
         bilerek daha hafif durur: amacı sayfayı bölmek değil, bilgiyi vermek.
         Adres tek yerde (@/appStore) — mağaza bağlantısı iki yerde geçiyor. -->
    <a class="card flex items-center gap-3 p-4" :href="PLAY_STORE_URL" target="_blank" rel="noopener">
      <AppIcon name="phone" :size="22" class="shrink-0" :style="{ color: 'var(--accent)' }" />
      <span class="flex flex-col">
        <span class="font-display font-semibold">Android uygulaması Google Play'de →</span>
        <span class="text-sm text-secondary">Ücretsiz ve reklamsız; telefonunda aynı sorular.</span>
      </span>
    </a>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'daily' }">
      <span class="accent-text font-display text-lg font-semibold">Günün Pozisyonları →</span>
      <span class="text-sm text-secondary">Her gün üç şemalı pozisyon: ofsayt, faul, penaltı.</span>
    </RouterLink>

    <section class="card flex flex-col gap-3 p-5">
      <h2 class="font-display text-lg font-semibold">Yarışma</h2>
      <p class="text-sm text-secondary">
        Kural bilgini süreye karşı dene; bazı pozisyonlar saha şemasıyla gelir.
      </p>
      <RouterLink class="btn btn-primary" :to="{ name: 'countdown', params: { category: FOOTBALL_SLUG } }">
        Yarışmaya başla
      </RouterLink>
      <RouterLink class="btn btn-secondary" :to="{ name: 'compete' }">
        Kural seçerek yarış
      </RouterLink>
      <RouterLink class="btn btn-secondary" :to="{ name: 'leaderboard' }">
        <AppIcon name="trophy" :size="20" />
        Skor Tablosu
      </RouterLink>
    </section>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'exams' }">
      <span class="accent-text font-display text-lg font-semibold">Sınav →</span>
      <span class="text-sm text-secondary">
        Uzunluğu ve geçme notu belli bir deneme çöz: kısa, orta ya da uzun.
      </span>
    </RouterLink>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'scenario' }">
      <span class="accent-text font-display text-lg font-semibold">Senaryo →</span>
      <span class="text-sm text-secondary">
        Sınav tarzı pozisyonlar: dört şıkkın her biri kararın tamamını yazar. Soru başına 75 sn.
      </span>
    </RouterLink>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'assistant' }">
      <span class="accent-text font-display text-lg font-semibold">Yan hakem sensin →</span>
      <span class="text-sm text-secondary">
        Üç pozisyon, üç saniye. Bayrağı kaldırır mısın?
      </span>
    </RouterLink>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'parallax' }">
      <span class="accent-text font-display text-lg font-semibold">
        Hizayı neden tutarsın →
      </span>
      <span class="text-sm text-secondary">
        Aynı an, iki açı: hizadan çıkınca ofsayt olmayan pozisyon ofsayt görünür.
      </span>
    </RouterLink>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'positions' }">
      <span class="accent-text font-display text-lg font-semibold">Animasyonlu Pozisyonlar →</span>
      <span class="text-sm text-secondary">
        Pozisyonu saha içinden izle, kararını ver, gerekçesini oku.
      </span>
    </RouterLink>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'studyTopics' }">
      <span class="accent-text font-display text-lg font-semibold">Çalışma modu →</span>
      <span class="text-sm text-secondary">
        Süre ve puan yok. Kural seç, her cevabın açıklamasını oku.
      </span>
    </RouterLink>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'knowledge' }">
      <span class="accent-text font-display text-lg font-semibold">Bilgi Bankası →</span>
      <span class="text-sm text-secondary">Takıldığın durumu ara, cevabını ve sayfasını gör.</span>
    </RouterLink>

    <RouterLink class="card flex flex-col gap-1 p-5" :to="{ name: 'laws' }">
      <span class="accent-text font-display text-lg font-semibold">17 Oyun Kuralı →</span>
      <span class="text-sm text-secondary">Sade özetler ve örnek pozisyonlar.</span>
    </RouterLink>

    <SiteFooter />
  </main>
</template>
