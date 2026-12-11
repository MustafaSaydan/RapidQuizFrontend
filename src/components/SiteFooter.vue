<script setup lang="ts">
/** Yasal sayfa bağlantıları ve resmî olmadığı notu. */
import { DISCLAIMER } from '@/legal'
</script>

<template>
  <div class="mt-auto flex flex-col items-center gap-2 pt-4 text-center text-xs text-secondary">
    <nav class="flex flex-wrap justify-center gap-4" aria-label="Site bilgileri">
      <RouterLink class="underline" :to="{ name: 'about' }">Hakkında</RouterLink>
      <RouterLink class="underline" :to="{ name: 'contact' }">İletişim</RouterLink>
      <RouterLink class="underline" :to="{ name: 'privacy' }">Gizlilik Politikası</RouterLink>
      <RouterLink class="underline" :to="{ name: 'dataDeletion' }">Veri silme</RouterLink>
    </nav>
    <p>{{ DISCLAIMER }}</p>
  </div>
</template>
