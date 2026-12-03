<script setup lang="ts">
import LegalPage from '@/components/LegalPage.vue'
import { DISCLAIMER } from '@/legal'
</script>

<template>
  <LegalPage title="Hakkında">
    <h2>NextQuiz nedir?</h2>
    <p>
      Futbol Oyun Kuralları ve hakemlik üzerine bir öğrenme ve yarışma sitesi. Hesap açman
      gerekmez.
    </p>

    <h2>Neler var?</h2>
    <ul>
      <li>Yarışma: 20 soru, süreye karşı; bazı pozisyonlar saha şemalıdır</li>
      <li>Çalışma modu: süresiz, açıklamalı, kural kural</li>
      <li>17 Oyun Kuralı: sade özetler ve örnek pozisyonlar</li>
    </ul>

    <h2>İçeriğin kaynağı</h2>
    <p>
      Sorular ve özetler IFAB Oyun Kuralları 2026/27 esas alınarak, kendi ifadelerimizle
      hazırlanır. Bağlayıcı olan her zaman resmî kural metni ve yetkili kurumların
      açıklamalarıdır. Bir hata görürsen <RouterLink :to="{ name: 'contact' }">bize yaz</RouterLink>.
    </p>

    <h2>Resmî bağlantı yoktur</h2>
    <p>{{ DISCLAIMER }}</p>
  </LegalPage>
</template>
