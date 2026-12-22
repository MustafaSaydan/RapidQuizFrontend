<script setup lang="ts">
/** "Dinle" düğmesi. Türkçe ses bulunmayan cihazda hiç çizilmez.
 *
 *  Yalnızca kendi yazdığımız metinler verilir (bkz. `src/speech.ts`
 *  başındaki telif notu). */
import AppIcon from '@/components/AppIcon.vue'
import { useSpeech } from '@/composables/useSpeech'

const props = defineProps<{
  /** Okunacak metin; `**vurgu**` işaretleri temizlenir. */
  text: string
  /** Küçük kartlarda ikincil görünüm. */
  small?: boolean
}>()

const { supported, speaking, toggle } = useSpeech()
</script>

<template>
  <button
    v-if="supported"
    type="button"
    :class="props.small ? 'btn btn-text self-start' : 'btn btn-secondary'"
    :aria-pressed="speaking"
    @click="toggle(props.text)"
  >
    <AppIcon :name="speaking ? 'x' : 'volume'" :size="small ? 16 : 20" />
    {{ speaking ? 'Durdur' : 'Dinle' }}
  </button>
</template>
