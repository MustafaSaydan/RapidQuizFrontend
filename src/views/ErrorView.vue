<script setup lang="ts">
/** S8 — Hata / bulunamadı ekranı. */
import AppIcon from '@/components/AppIcon.vue'
import { useGameStore } from '@/stores/game'

const game = useGameStore()
const message = game.error?.message ?? 'Aradığın sayfa bulunamadı.'
</script>

<template>
  <main class="app-shell items-center justify-center gap-4 text-center">
    <AppIcon name="clock" :size="40" style="color: var(--text-muted)" />
    <p class="card p-5 text-sm">{{ message }}</p>
    <RouterLink class="btn btn-primary" :to="{ name: 'home' }" @click="game.reset()">
      Yeni oyun başlat
    </RouterLink>
  </main>
</template>
