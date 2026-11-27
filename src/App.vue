<script setup lang="ts">
import { watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'

import { useGameStore } from '@/stores/game'

const route = useRoute()
const game = useGameStore()

/** Kategori rengi tek yerden uygulanır: tüm bileşenler var(--accent) okur. */
watch(
  () => [route.params.category, game.category?.slug] as const,
  ([routeCategory, gameCategory]) => {
    const slug = (gameCategory ?? routeCategory) as string | undefined
    if (slug) document.documentElement.dataset.category = slug
  },
  { immediate: true },
)
</script>

<template>
  <RouterView v-slot="{ Component }">
    <Transition name="screen" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>

<style>
.screen-enter-active,
.screen-leave-active {
  transition:
    opacity var(--dur-base) var(--ease-out-expo),
    transform var(--dur-base) var(--ease-out-expo);
}

.screen-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.screen-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
