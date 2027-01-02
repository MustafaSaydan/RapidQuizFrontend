<script setup lang="ts">
/** Tek çizgi, 24px ızgara, currentColor — docs/05-tasarim-sistemi.md §6. */
const paths: Record<string, string> = {
  code: 'M8 6 2 12l6 6M16 6l6 6-6 6',
  sparkles: 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z',
  cpu: 'M9 9h6v6H9zM4 9h1m-1 6h1m14-6h1m-1 6h1M9 4v1m6-1v1M9 19v1m6-1v1M6 6h12v12H6z',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.3 3.8 5.3 3.8 9S14.5 20 12 21c-2.5-2.3-3.8-5.3-3.8-9S9.5 4 12 3z',
  atom: 'M12 12a9 4.5 0 100 .01M12 12a4.5 9 0 100 .01M12 12a4.5 9 0 100 .01',
  check: 'M4 12l5 5L20 6',
  x: 'M6 6l12 12M18 6L6 18',
  clock: 'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z',
  trophy: 'M8 4h8v5a4 4 0 11-8 0zM6 6H4v2a3 3 0 003 3M18 6h2v2a3 3 0 01-3 3M10 17h4M9 20h6',
  zap: 'M13 3L5 14h5l-1 7 8-11h-5z',
  cards: 'M4.5 7.5h7v12h-7zM12.5 4.5h7v12h-7z',
  refresh: 'M3 12a9 9 0 0115.3-6.4M21 12a9 9 0 01-15.3 6.4M18 3v4h-4M6 21v-4h4',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  share: 'M4 13v6a1 1 0 001 1h14a1 1 0 001-1v-6M12 3v13M8 7l4-4 4 4',
  users: 'M16 19v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 9a3 3 0 100-6 3 3 0 000 6M22 19v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
  copy: 'M9 9h10v12H9zM5 15H3V3h12v2',
  volume: 'M11 5L6 9H3v6h3l5 4zM16 9a4 4 0 010 6M19 6a8 8 0 010 12',
  phone: 'M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zM10 18.5h4',
  // 02.01.2027: ana sayfanın satır ikonları. Futbola özgü olanlar bilerek
  // çizildi — genel bir "oynat" ikonu neyin içine girildiğini anlatmaz.
  target: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',
  clipboard: 'M9 3h6v3H9zM9 4.5H6a1 1 0 00-1 1V20a1 1 0 001 1h12a1 1 0 001-1V5.5a1 1 0 00-1-1h-3M8.5 12h7M8.5 16h4',
  calendar: 'M4 6h16v15H4zM4 11h16M8 3v5M16 3v5',
  // Kuşbakışı saha: dış çizgi, orta saha çizgisi, santra dairesi.
  pitch: 'M3 5h18v14H3zM12 5v14M12 9a3 3 0 100 6 3 3 0 000-6z',
  // Yardımcı hakem bayrağı: sopa + dört haneye bölünmüş damalı kumaş.
  flag: 'M6 21V3M6 4h12v8H6M6 8h12M12 4v8',
  book: 'M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-7a2 2 0 00-2 2v14a2 2 0 012-2h7z',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16.5 16.5l4.5 4.5',
  list: 'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01',
}

const props = withDefaults(
  defineProps<{ name: keyof typeof paths | string; size?: number }>(),
  { size: 24 },
)
</script>

<template>
  <svg
    :width="props.size"
    :height="props.size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="paths[props.name] ?? paths.zap" />
  </svg>
</template>
