<script setup lang="ts">
/**
 * Sahne oynatıcı: pozisyon verisini SVG'ye çevirir.
 *
 * Çizim her karede yeniden kurulmaz; aktörlerin yalnızca koordinatları
 * değişir. Zaman `requestAnimationFrame` ile yürür, `setInterval` ile değil —
 * sekme arka plana alındığında rAF durur, sayaç durmaz; sayaçla sahne arka
 * planda akıp biter ve kullanıcı geri döndüğünde pozisyonu kaçırmış olurdu.
 */
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { positionAt, type Position } from '@/positions'

const props = defineProps<{ scene: Position }>()

const t = ref(0)
const playing = ref(false)
const speed = ref(1)
let raf = 0
let lastFrame = 0

function tick(now: number) {
  if (!playing.value) return
  const delta = lastFrame ? now - lastFrame : 0
  lastFrame = now
  t.value = Math.min(props.scene.durationMs, t.value + delta * speed.value)
  if (t.value >= props.scene.durationMs) {
    playing.value = false
    raf = 0
    return
  }
  raf = requestAnimationFrame(tick)
}

function play() {
  if (playing.value) return
  // Sonundaysa baştan al; yoksa "oynat" hiçbir şey yapmıyormuş gibi görünür.
  if (t.value >= props.scene.durationMs) t.value = 0
  playing.value = true
  lastFrame = 0
  raf = requestAnimationFrame(tick)
}

function pause() {
  playing.value = false
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

function replay() {
  pause()
  t.value = 0
  play()
}

function scrub(event: Event) {
  pause()
  t.value = Number((event.target as HTMLInputElement).value)
}

function toggleSpeed() {
  speed.value = speed.value === 1 ? 0.5 : 1
}

// Sahne değişince oynatma durumu sıfırlanmalı; yoksa yeni sahne eskinin
// zamanıyla açılır.
watch(
  () => props.scene.id,
  () => {
    pause()
    t.value = 0
  },
)

onBeforeUnmount(pause)

const actors = computed(() =>
  props.scene.actors.map((actor) => ({
    ...actor,
    at: positionAt(actor, t.value),
  })),
)

const visibleMarks = computed(() =>
  props.scene.marks.filter((mark) => t.value >= mark.from && t.value <= mark.to),
)

function highlightAt(actorId: string) {
  const actor = props.scene.actors.find((a) => a.id === actorId)
  return actor ? positionAt(actor, t.value) : null
}

const FILL: Record<string, string> = {
  attack: '#FF7A45',
  defence: '#38BDF8',
  keeper: '#FACC15',
  ball: '#F8FAFC',
}

const seconds = computed(() => (t.value / 1000).toFixed(1))
const total = computed(() => (props.scene.durationMs / 1000).toFixed(1))
</script>

<template>
  <div class="player">
    <svg viewBox="0 0 320 232" width="100%" role="img" :aria-label="scene.title">
      <title>{{ scene.title }}</title>

      <!-- Saha: statik diyagramlarla aynı renk ve çizgi ağırlığı -->
      <rect width="320" height="200" rx="10" fill="#0E2A1B" />
      <g fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="2">
        <line x1="298" y1="8" x2="298" y2="192" />
        <rect x="238" y="40" width="60" height="120" />
        <rect x="276" y="72" width="22" height="56" />
      </g>
      <rect x="298" y="78" width="9" height="44" fill="#FFFFFF" fill-opacity="0.7" />

      <!-- İşaretler aktörlerin altında: oyuncuyu kapatmasınlar -->
      <template v-for="(mark, i) in visibleMarks" :key="`m${i}`">
        <line
          v-if="mark.kind === 'offside-line'"
          :x1="mark.x"
          y1="4"
          :x2="mark.x"
          y2="196"
          stroke="#FBBF24"
          stroke-width="2"
          stroke-dasharray="6 5"
          stroke-opacity="0.9"
        />
      </template>

      <template v-for="(mark, i) in visibleMarks" :key="`h${i}`">
        <circle
          v-if="mark.kind === 'highlight' && mark.actor && highlightAt(mark.actor)"
          :cx="highlightAt(mark.actor)!.x"
          :cy="highlightAt(mark.actor)!.y"
          r="15"
          fill="none"
          stroke="#FBBF24"
          stroke-width="2.5"
        />
      </template>

      <!-- Aktörler: top en üstte kalsın diye sona bırakılıyor -->
      <g v-for="actor in actors" :key="actor.id">
        <circle
          v-if="actor.kind !== 'ball'"
          :cx="actor.at.x"
          :cy="actor.at.y"
          r="9.5"
          :fill="FILL[actor.kind]"
          stroke="#0B0A1F"
          stroke-width="2"
        />
        <text
          v-if="actor.kind !== 'ball' && actor.label"
          :x="actor.at.x"
          :y="actor.at.y + 3.5"
          text-anchor="middle"
          font-size="9"
          font-weight="700"
          fill="#0B0A1F"
          font-family="system-ui,sans-serif"
        >
          {{ actor.label }}
        </text>
      </g>
      <circle
        v-for="actor in actors.filter((a) => a.kind === 'ball')"
        :key="`b${actor.id}`"
        :cx="actor.at.x"
        :cy="actor.at.y"
        r="5.5"
        fill="#F8FAFC"
        stroke="#0B0A1F"
        stroke-width="1.5"
      />

      <template v-for="(mark, i) in visibleMarks" :key="`n${i}`">
        <text
          v-if="mark.kind === 'note'"
          :x="mark.x"
          :y="mark.y"
          fill="#FDE68A"
          font-size="11"
          font-family="system-ui,sans-serif"
        >
          {{ mark.text }}
        </text>
      </template>

      <!-- Açıklama şeridi -->
      <circle cx="16" cy="218" r="6" fill="#38BDF8" />
      <text x="27" y="222" fill="#B9B4D6" font-size="12" font-family="system-ui,sans-serif">
        savunma
      </text>
      <circle cx="102" cy="218" r="6" fill="#FF7A45" />
      <text x="113" y="222" fill="#B9B4D6" font-size="12" font-family="system-ui,sans-serif">
        hücum
      </text>
      <circle cx="172" cy="218" r="6" fill="#FACC15" />
      <text x="183" y="222" fill="#B9B4D6" font-size="12" font-family="system-ui,sans-serif">
        kaleci
      </text>
      <circle cx="244" cy="218" r="5" fill="#F8FAFC" />
      <text x="255" y="222" fill="#B9B4D6" font-size="12" font-family="system-ui,sans-serif">
        top
      </text>
    </svg>

    <div class="controls">
      <button type="button" class="main" @click="playing ? pause() : play()">
        {{ playing ? '❚❚ Duraklat' : '▶ Oynat' }}
      </button>
      <button type="button" @click="replay">↻ Baştan</button>
      <button type="button" @click="toggleSpeed">{{ speed === 1 ? '1×' : '0.5×' }}</button>
      <span class="time">{{ seconds }} / {{ total }} sn</span>
    </div>

    <input
      class="scrub"
      type="range"
      min="0"
      :max="scene.durationMs"
      step="20"
      :value="t"
      :aria-label="'Sahne zamanı'"
      @input="scrub"
    />
  </div>
</template>

<style scoped>
.player {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.controls button {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 8px 14px;
  font-size: 0.95rem;
  cursor: pointer;
}

.controls button:hover {
  border-color: var(--accent);
}

.controls .main {
  min-width: 120px;
  font-weight: 600;
}

.time {
  margin-left: auto;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
}

.scrub {
  width: 100%;
  accent-color: var(--accent);
}
</style>
