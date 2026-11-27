<script setup lang="ts">
withDefaults(defineProps<{ size?: number; label?: string }>(), {
  size: 24,
  label: 'Yükleniyor',
})
</script>

<template>
  <span class="inline-grid place-items-center" role="status" :aria-label="label">
    <svg
      class="spin"
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
    >
      <circle cx="12" cy="12" r="9" stroke="var(--border-subtle)" />
      <path d="M21 12a9 9 0 00-9-9" stroke="var(--accent)" />
    </svg>
  </span>
</template>

<style scoped>
.spin {
  animation: spin 800ms linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
