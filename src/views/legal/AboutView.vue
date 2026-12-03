<script setup lang="ts">
import LegalPage from '@/components/LegalPage.vue'
import { DISCLAIMER } from '@/legal'
</script>

<template>
  <LegalPage title="Hakkında">
    <h2>Rapid Quiz nedir?</h2>
    <p>
      Süreyle yarışılan bir bilgi oyunu. Bir kategori seçersin, 20 soruyu sırayla yanıtlarsın;
      doğru cevabı ne kadar hızlı verirsen o kadar çok puan alırsın. Hesap açman gerekmez.
    </p>

    <h2>Kategoriler</h2>
    <ul>
      <li>Futbol Oyun Kuralları (bazı sorular saha şemalıdır)</li>
      <li>Yazılım, Yapay Zekâ, Bilgisayar Mühendisliği</li>
      <li>Ülkeler ve Fizik</li>
    </ul>

    <h2>Futbol soruları</h2>
    <p>
      Futbol soruları IFAB Oyun Kuralları 2026/27 esas alınarak, kendi ifadelerimizle hazırlanır.
      Bağlayıcı olan her zaman resmî kural metni ve yetkili kurumların açıklamalarıdır. Bir hata
      görürsen <RouterLink :to="{ name: 'contact' }">bize yaz</RouterLink>.
    </p>

    <h2>Resmî bağlantı yoktur</h2>
    <p>{{ DISCLAIMER }}</p>
  </LegalPage>
</template>
