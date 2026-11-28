<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  /** Sunucudan gelen, kendi kendine yeten SVG metni. */
  svg: string
  /** Ekran okuyucu için alternatif metin (soru metninden türetilir). */
  label: string
}>()

/**
 * Şema bilerek `v-html` ile basılmaz, `<img>` içinde data URI olarak gösterilir.
 *
 * `<img>` içindeki SVG betik çalıştıramaz ve dış kaynak çekemez — bu, sunucudaki
 * içerik doğrulamasından (apps/catalog/validators.validate_diagram) bağımsız,
 * tarayıcı seviyesinde ikinci bir kilit. Tek başına ikisinden biri yeterli
 * olurdu; ikisi birden, birinin unutulması hâlinde diğerinin tutması için.
 *
 * encodeURIComponent şart: ham SVG'de `#` karakteri (renk kodları) data URI'yi
 * fragment olarak böler ve görsel sessizce boş çıkar.
 */
const source = computed(() => `data:image/svg+xml,${encodeURIComponent(props.svg)}`)
</script>

<template>
  <figure class="diagram">
    <img :src="source" :alt="label" decoding="async" />
  </figure>
</template>

<style scoped>
.diagram {
  margin: 0;
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  background: var(--bg-elevated);
  padding: 8px;
  /* Şema uzun soru metniyle birlikte ekranı taşırmasın: yükseklik sınırlı,
     en-boy oranı korunur. 360 px genişlikte de okunur kalması ölçüldü. */
  max-height: 34vh;
  display: flex;
  justify-content: center;
}

.diagram img {
  display: block;
  width: 100%;
  max-width: 420px;
  height: auto;
  object-fit: contain;
}

@media (prefers-reduced-motion: no-preference) {
  .diagram {
    animation: diagram-in 220ms ease-out both;
  }
}

@keyframes diagram-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
