<script setup lang="ts">
/** `**vurgu**` işaretlerini <strong> yapar; v-html kullanmaz. */
import { computed } from 'vue'

const props = defineProps<{ text: string }>()
const parts = computed(() => props.text.split('**'))
</script>

<template>
  <span
    ><template v-for="(part, i) in parts" :key="i"
      ><strong v-if="i % 2" class="text-primary">{{ part }}</strong
      ><template v-else>{{ part }}</template></template
    ></span
  >
</template>
