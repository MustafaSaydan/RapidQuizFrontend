<script setup lang="ts">
/**
 * S19 — "Hiza": paralaks hatasını gözle gösteren karşılaştırma.
 *
 * Aynı donmuş an, iki kamera açısından. Sahnedeki 9 ve 4 numara **tam
 * hizada** (ikisi de x=258), yani ofsayt YOK. Ama kamera hizada değilken
 * 9 numara ekranda 4 numaranın 23 birim önüne düşüyor ve ofsayt görünüyor;
 * kamera hizaya gelince fark 0,4 birime iniyor (ölçüldü, testle kilitli).
 *
 * Sahne buraya ait, `POSITIONS`'a eklenmedi: soru değil, gösteri. Listede
 * görünseydi cevabı olmayan bir "pozisyon" olurdu.
 *
 * Ofsayt çizgisi BİLEREK çizilmiyor. Çizilseydi iki oyuncunun da çizginin
 * üstünde olduğu ilk bakışta görünür ve gösterilmek istenen yanılsama
 * oluşmazdı. Gerçek yardımcı hakemin de çizilmiş çizgisi yok.
 */
import { computed } from 'vue'

import PitchPlayer from '@/components/PitchPlayer.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { alignedYaw, PERSPECTIVE, projectWith, type Position } from '@/positions'

/** Ofsayt çizgisi: sondan ikinci savunmacının bulunduğu derinlik. */
const LINE_X = 258

const scene: Position = {
  id: 'hiza-gosteri',
  law: 11,
  title: 'Hiza',
  brief: '',
  durationMs: 1000,
  actors: [
    // 4 ve 9 aynı x'te: tam hizada, yani ofsayt değil. Biri uzak yanda,
    // biri yakın yanda — paralaksın ortaya çıkması için gereken tek şey.
    { id: 'd4', kind: 'defence', label: '4', path: [{ t: 0, x: LINE_X, y: 40 }] },
    { id: 'a9', kind: 'attack', label: '9', path: [{ t: 0, x: LINE_X, y: 170 }] },
    { id: 'gk', kind: 'keeper', label: 'K', path: [{ t: 0, x: 292, y: 100 }] },
    { id: 'a7', kind: 'attack', label: '7', path: [{ t: 0, x: 186, y: 150 }] },
    { id: 'ball', kind: 'ball', path: [{ t: 0, x: 192, y: 157 }] },
  ],
  marks: [],
  question: '',
  choices: [],
  answer: 0,
  explanation: '',
  keywords: ['ofsayt', 'hiza', 'paralaks'],
}

const hizaAcisi = computed(() => alignedYaw(LINE_X))
const derece = computed(() => Math.round((hizaAcisi.value * 180) / Math.PI))

/**
 * Hizasız kamerada 9 numara kaç METRE önde görünüyor.
 *
 * Ekran birimi kimseye bir şey anlatmıyor, o yüzden geri çevriliyor:
 * savunmacının ekrandaki yatay noktası, hücumcunun derinliğinde hangi
 * saha noktasına denk gelirdi? Aradaki fark görünen öndeliktir.
 *
 * Ölçek `PitchPlayer` ile aynı yerden: ceza sahası derinliği 60 birim =
 * 16,5 m, yani 1 m ≈ 3,64 birim.
 */
const BIRIM_METRE = 60 / 16.5

const gorunenMetre = computed(() => {
  const savunma = projectWith(LINE_X, 40, 0).x
  const hucum = projectWith(LINE_X, 170, 0)
  const olcek = hucum.s * PERSPECTIVE.spread
  const savunmaSahada = 160 + (savunma - PERSPECTIVE.centerX) / olcek
  return ((LINE_X - savunmaSahada) / BIRIM_METRE).toFixed(1).replace('.', ',')
})
</script>

<template>
  <main class="app-shell gap-3">
    <header class="flex items-center justify-between pt-2">
      <RouterLink class="font-display text-xl font-bold" :to="{ name: 'home' }">
        Next<span class="accent-text">Quiz</span>
      </RouterLink>
      <RouterLink class="btn btn-text" :to="{ name: 'positions' }">Pozisyonlar</RouterLink>
    </header>

    <p class="text-sm text-muted">Kural 11</p>
    <h1 class="font-display text-2xl font-bold">Hizayı neden tutarsın</h1>
    <p class="text-sm text-secondary">
      Aşağıdaki iki görüntüde <strong>aynı an</strong> var: aynı oyuncular, aynı
      yerde, aynı saniye. Değişen tek şey nereden bakıldığı.
    </p>

    <section class="flex flex-col gap-2">
      <h2 class="font-display text-lg font-bold">Hizada değilken</h2>
      <PitchPlayer :scene="scene" :freeze-at="0" :lock-yaw="0" />
      <p class="card p-4 text-sm text-secondary">
        9 numara açık biçimde 4 numaranın önünde duruyor. Bayrağı kaldırırdın.
      </p>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="font-display text-lg font-bold">Hizadayken</h2>
      <PitchPlayer :scene="scene" :freeze-at="0" :lock-yaw="hizaAcisi" />
      <p class="card p-4 text-sm text-secondary">
        Aynı iki oyuncu üst üste. 9 numara ofsayt konumunda değil — hiç
        olmamıştı. Yardımcı hakem de tam bu hizada duruyor.
      </p>
    </section>

    <section class="card flex flex-col gap-2 p-4">
      <h2 class="font-display text-lg font-bold">Olan şu</h2>
      <p class="text-sm text-secondary">
        İki oyuncu da kale çizgisinden aynı uzaklıkta. Ama biri uzak yanda, biri
        yakın yanda. Hizadan yalnızca
        <strong>{{ Math.abs(derece) }}°</strong> sapmış bir yerden bakınca 9
        numara, 4 numaranın <strong>yaklaşık {{ gorunenMetre }} metre</strong>
        önündeymiş gibi görünüyor. Hizaya gelince ikisi üst üste düşüyor.
      </p>
      <p class="text-sm text-secondary">
        Gözün hatası değil, geometrinin sonucu. Bu yüzden yardımcı hakemin tek
        bir işi var ve o iş koşmaktan ibaret: sondan ikinci savunmacının
        hizasında kalmak. Hizadayken karar kolaydır; hizadan çıkınca kural
        bilgisi seni kurtarmaz.
      </p>
      <p class="text-sm text-muted">
        Yayınlarda ekrana çizilen ofsayt çizgisi de tam bunun için var: kamera
        hizada olmadığı için çizgi sonradan çiziliyor. Sahada öyle bir çizgi yok.
      </p>
      <p class="text-sm text-muted">
        Yukarıdaki açı ve mesafe bu sahnenin ölçülerinden hesaplanıyor;
        oyuncular başka yerlerde dursa rakamlar değişir. Değişmeyen şey
        yönü: hizadan çıktıkça hata büyür.
      </p>
    </section>

    <RouterLink class="btn btn-primary" :to="{ name: 'assistant' }">
      Yan hakem sensin: dene
    </RouterLink>
    <RouterLink class="btn btn-secondary" :to="{ name: 'positions' }">
      Bütün pozisyonlar
    </RouterLink>

    <SiteFooter />
  </main>
</template>
