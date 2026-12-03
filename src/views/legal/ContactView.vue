<script setup lang="ts">
import LegalPage from '@/components/LegalPage.vue'
import { CONTACT_EMAIL, OPERATOR_NAME } from '@/legal'
</script>

<template>
  <LegalPage title="İletişim">
    <h2>Bize ulaş</h2>
    <p v-if="CONTACT_EMAIL">
      E-posta: <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
    </p>
    <p v-else>İletişim adresi yakında eklenecek.</p>
    <p v-if="OPERATOR_NAME">Sorumlu: {{ OPERATOR_NAME }}</p>

    <h2>Hangi konularda yazabilirsin?</h2>
    <ul>
      <li>Hatalı ya da güncelliğini yitirmiş bir soru (soru metnini ve kategoriyi ekle)</li>
      <li>Skor tablosundaki takma adının ya da kaydının silinmesi</li>
      <li>Uygunsuz bir takma adın bildirilmesi</li>
      <li>Kişisel verilerinle ilgili talepler</li>
    </ul>
  </LegalPage>
</template>
