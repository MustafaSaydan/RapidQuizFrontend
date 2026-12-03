<script setup lang="ts">
/** Yasal sayfaların ortak iskeleti. */
import SiteFooter from '@/components/SiteFooter.vue'

defineProps<{ title: string }>()
</script>

<template>
  <main class="app-shell gap-4">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Rapid<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'home' }">Ana sayfa</RouterLink>
    </header>

    <h1 class="font-display text-2xl font-bold">{{ title }}</h1>

    <article class="card legal p-5 text-sm text-secondary">
      <slot />
    </article>

    <SiteFooter />
  </main>
</template>

<style scoped>
.legal :deep(h2) {
  margin: 20px 0 8px;
  font-size: 16px;
  color: var(--text-primary);
}
.legal :deep(h2:first-child) {
  margin-top: 0;
}
.legal :deep(p) {
  margin: 0 0 10px;
  line-height: 1.6;
}
.legal :deep(ul) {
  margin: 0 0 10px;
  padding-left: 18px;
  list-style: disc;
  line-height: 1.6;
}
.legal :deep(a) {
  color: var(--accent);
  text-decoration: underline;
  overflow-wrap: anywhere;
}
</style>
