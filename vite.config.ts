import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
// vitest/config, Vite'ın defineConfig'ini `test` alanı tipli olarak yeniden sunar.
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // Yerelde backend 8000'de; üretimde API aynı origin altında (/api/v1) olduğu
    // için vekil gerekmez. Vekil sayesinde yerelde de CORS'suz çalışılabilir.
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.spec.ts'],
  },
})
