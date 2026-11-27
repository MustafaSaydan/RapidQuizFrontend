<script setup lang="ts">
const props = defineProps<{ label: string; value: string | number; tone?: string }>()
</script>

<template>
  <div class="card flex flex-col gap-1 p-3">
    <span class="label">{{ props.label }}</span>
    <span
      class="tabular font-display text-xl font-semibold"
      :style="props.tone ? { color: props.tone } : undefined"
      >{{ props.value }}</span
    >
  </div>
</template>
