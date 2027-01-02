<script setup lang="ts">
/**
 * S1 — Ana sayfa: futbol merkezi (docs/04, 04.12.2026).
 *
 * 02.01.2027'de yeniden düzenlendi. Önceki hâlde sekiz tane birebir aynı
 * boyda kart alt alta duruyordu: her yeni mod sıranın sonuna bir kart daha
 * olarak eklenmiş, sayfa birikerek kalabalıklaşmıştı. Sorun sayı değil
 * HİYERARŞİ yokluğuydu — on üç girişin hepsi aynı ağırlıkta bağırıyor,
 * hiçbiri "önce buraya bas" demiyordu.
 *
 * Şimdi tek bir ana eylem (Yarışmaya başla) ve üç başlık var. Başlık altında
 * her giriş bir SATIR; satırlar tek kartın içinde, aralarında ince çizgi.
 * Sekiz kenarlık yerine üç kenarlık.
 *
 * Vurgu rengi (accent-text) artık yalnızca ana butonda. Eskiden sekiz
 * başlığın hepsi degrade renkliydi; gürültünün asıl kaynağı oydu. Bir şeyi
 * öne çıkarmak, geri kalanı sakinleştirmekle olur.
 *
 * Yeni mod eklenirken: ilgili başlığın altına bir SATIR eklenir, sayfanın
 * sonuna yeni bir kart DEĞİL. Hiçbir başlık altında altıdan fazla satır
 * olmamalı; oluyorsa başlıkları bölmek gerekir.
 */
import { onMounted, ref } from "vue";

import AppIcon from "@/components/AppIcon.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import { PLAY_STORE_URL } from "@/appStore";
import { FOOTBALL_SLUG } from "@/football";
import { useGameStore } from "@/stores/game";

const game = useGameStore();
const showHelp = ref(false);

onMounted(() => {
  document.documentElement.dataset.category = FOOTBALL_SLUG;
  // Yarım kalmış oyun varsa kullanıcıyı boşa düşürmemek için temizlenir.
  if (game.phase === "error") game.reset();
});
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

    <p class="font-display text-xl font-semibold">
      Futbol Oyun Kuralları ve Hakemlik
    </p>

    <!-- İlk gelen kişi iki saniyede ne olduğunu anlasın: üstteki satır bir
         başlık, bu bir vaat. Kart sayısı gibi değişen bir sayı YAZILMAZ —
         bilgi bankası ayrı bir parçada, onu ana sayfaya çekmek paketi büyütür. -->
    <p class="text-sm text-secondary">
      Hakemler, hakem adayları ve futbolseverler için 2026/27 Oyun Kuralları.
      Yarışma, sınav, animasyonlu pozisyonlar ve bilgi bankası — kayıt yok,
      ücretsiz.
    </p>

    <p v-if="showHelp" class="card p-4 text-sm text-secondary">
      <strong class="text-primary"
        >Yarışma: 20 soru, soru başına 15 saniye.</strong
      ><br />
      Ne kadar çabuk doğru cevap verirsen o kadar çok puan. Kayıt gerekmez; oyun
      sonunda yalnızca takma adını sorarız. Süresiz öğrenmek için çalışma modunu
      kullan.
    </p>

    <!-- Sayfanın tek ana eylemi. Yeni gelen biri başka hiçbir şey okumadan
         buraya basabilmeli; geri kalan her şey bunun altında duruyor. -->
    <RouterLink
      class="btn btn-primary mt-1"
      :to="{ name: 'countdown', params: { category: FOOTBALL_SLUG } }"
    >
      Yarışmaya başla
    </RouterLink>

    <section class="grup">
      <p class="label">Yarış</p>
      <nav class="card">
        <RouterLink class="satir" :to="{ name: 'compete' }">
          <span class="satir-ad">Kural seçerek yarış</span>
          <span class="satir-not"
            >Tek bir kuraldan sorular; süre yine işliyor.</span
          >
        </RouterLink>
        <RouterLink class="satir" :to="{ name: 'exams' }">
          <span class="satir-ad">Sınav</span>
          <span class="satir-not">
            Uzunluğu ve geçme notu belli bir deneme: kısa, orta ya da uzun.
          </span>
        </RouterLink>
        <RouterLink class="satir" :to="{ name: 'scenario' }">
          <span class="satir-ad">Senaryo</span>
          <span class="satir-not">
            Dört şıkkın her biri kararın tamamını yazar. Soru başına 75 sn.
          </span>
        </RouterLink>
        <RouterLink class="satir" :to="{ name: 'leaderboard' }">
          <span class="satir-ad">Skor Tablosu</span>
          <span class="satir-not">En yüksek puanlar ve kendi sıran.</span>
        </RouterLink>
      </nav>
    </section>

    <section class="grup">
      <p class="label">Pozisyonlar</p>
      <nav class="card">
        <RouterLink class="satir" :to="{ name: 'daily' }">
          <span class="satir-ad">Günün Pozisyonları</span>
          <span class="satir-not"
            >Her gün üç şemalı pozisyon: ofsayt, faul, penaltı.</span
          >
        </RouterLink>
        <RouterLink class="satir" :to="{ name: 'positions' }">
          <span class="satir-ad">Animasyonlu Pozisyonlar</span>
          <span class="satir-not"
            >Pozisyonu saha içinden izle, kararını ver, gerekçesini oku.</span
          >
        </RouterLink>
        <RouterLink class="satir" :to="{ name: 'assistant' }">
          <span class="satir-ad">Yan hakem sensin</span>
          <span class="satir-not"
            >Üç pozisyon, üç saniye. Bayrağı kaldırır mısın?</span
          >
        </RouterLink>
      </nav>
    </section>

    <section class="grup">
      <p class="label">Öğren</p>
      <nav class="card">
        <RouterLink class="satir" :to="{ name: 'studyTopics' }">
          <span class="satir-ad">Çalışma modu</span>
          <span class="satir-not"
            >Süre ve puan yok. Kural seç, her cevabın açıklamasını oku.</span
          >
        </RouterLink>
        <RouterLink class="satir" :to="{ name: 'knowledge' }">
          <span class="satir-ad">Bilgi Bankası</span>
          <span class="satir-not"
            >Takıldığın durumu ara, cevabını ve sayfasını gör.</span
          >
        </RouterLink>
        <RouterLink class="satir" :to="{ name: 'laws' }">
          <span class="satir-ad">17 Oyun Kuralı</span>
          <span class="satir-not">Sade özetler ve örnek pozisyonlar.</span>
        </RouterLink>
      </nav>
    </section>

    <!-- Android uygulaması 01.01.2027'de yayına girdi. Sayfanın sonunda:
         "telefonunda da var" bir kapanış cümlesidir, karşılama değil.
         Adres tek yerde (@/appStore) — mağaza bağlantısı iki yerde geçiyor. -->
    <a
      class="card flex items-center gap-3 p-4"
      :href="PLAY_STORE_URL"
      target="_blank"
      rel="noopener"
    >
      <AppIcon
        name="phone"
        :size="22"
        class="shrink-0"
        :style="{ color: 'var(--accent)' }"
      />
      <span class="flex flex-col">
        <span class="font-display font-semibold"
          >Android uygulaması Google Play'de →</span
        >
        <span class="text-sm text-secondary"
          >Ücretsiz ve reklamsız; telefonunda aynı sorular.</span
        >
      </span>
    </a>

    <SiteFooter />
  </main>
</template>

<style scoped>
.grup {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.satir {
  display: flex;
  flex-direction: column;
  gap: 2px;
  /* Dokunma hedefi: 44 px'in altına düşmesin diye dikey boşluk cömert. */
  padding: 14px 18px;
}

/* Ayırıcı satırlar ARASINA konur, kenarlara değil: bitişik seçici sayesinde
   ilk satırın üstünde ve son satırın altında çizgi oluşmaz. */
.satir + .satir {
  border-top: 1px solid var(--border-subtle);
}

.satir-ad {
  font-family: "Space Grotesk", system-ui, sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.satir-not {
  font-size: 13px;
  line-height: 1.45;
  color: var(--text-secondary);
}

.satir:hover .satir-ad {
  color: var(--accent);
}

.satir:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
  border-radius: var(--radius-lg);
}
</style>
