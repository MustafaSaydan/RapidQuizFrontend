<script setup lang="ts">
/**
 * Sahne oynatıcı: pozisyon verisini SVG'ye çevirir.
 *
 * Çizim her karede yeniden kurulmaz; aktörlerin yalnızca koordinatları
 * değişir. Zaman `requestAnimationFrame` ile yürür, `setInterval` ile değil —
 * sekme arka plana alındığında rAF durur, sayaç durmaz; sayaçla sahne arka
 * planda akıp biter ve kullanıcı geri döndüğünde pozisyonu kaçırmış olurdu.
 *
 * İki görünüm vardır ve **ikisi de aynı veriden** çizilir: "saha içi"
 * (perspektif, `project`) ve "kuşbakışı" (plan koordinatı birebir). Sahneye
 * yükseklik eklenmedi; gerçek 3D motoru web paketini büyütür ve Android'de
 * karşılığı olmadığı için iki platform ayrışırdı.
 */
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  CAMERA_MAX_YAW,
  marksAt,
  PERSPECTIVE,
  positionAt,
  projectWith,
  type Position,
} from '@/positions'

const props = defineProps<{
  scene: Position
  /** Sahne görünür olur olmaz oynasın — "Yan hakem sensin" modu (docs/04 S18). */
  autoplay?: boolean
  /**
   * Saha üstündeki `note` yazılarını gizler.
   *
   * O yazılar normalde öğretici ("Kaleci kurtarıyor", "Taç atışı"), ama
   * "Yan hakem sensin" modunda doğrudan CEVAP ANAHTARIDIR: havuzdaki altı
   * sahnenin altısında da kararı tek başına ele verirler. Karar verilene
   * kadar gizlenir, sonra açılır — kullanıcı aynı sahneyi bu sefer
   * yazılarıyla bir daha izleyebilsin.
   */
  /**
   * Saha üstündeki ipuçlarını gizler: yazılar, ofsayt çizgisi ve vurgular.
   * Yardımcı hakem alıştırmasında kararı tamamen izleyen vermeli — çizilmiş
   * çizgi de yazı kadar ele veriyor: "şuraya bak" diyor. Gerçek yardımcı
   * hakemin de çizilmiş çizgisi yok.
   *
   * `restart` rozeti bunun DIŞINDADIR ve burada da görünür; sebebi
   * `positions.ts`'teki `marksAt` açıklamasında.
   */
  hideHints?: boolean
  /**
   * Yardımcı hakem bayrağı kaldırsın mı. Yalnızca KARAR VERİLDİKTEN sonra
   * true olur: karar öncesinde kalkan bayrak cevabı söylerdi.
   */
  flagUp?: boolean

}>()

const t = ref(0)
const playing = ref(false)
const speed = ref(1)
const view = ref<'field' | 'plan'>('field')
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

function toggleView() {
  view.value = view.value === 'field' ? 'plan' : 'field'
}

// Sahne değişince oynatma durumu sıfırlanmalı; yoksa yeni sahne eskinin
// zamanıyla açılır. Görünüm seçimi korunur: kullanıcı bir kez seçmişse
// her sahnede yeniden seçmek zorunda kalmasın.
watch(
  () => props.scene.id,
  () => {
    pause()
    t.value = 0
    // autoplay'de ilk sahne de kendiliğinden oynamalı (immediate), yoksa
    // kullanıcı ilk pozisyonu elle başlatır, sonrakiler kendi oynar.
    if (props.autoplay) play()
  },
  { immediate: true },
)

onBeforeUnmount(pause)

/**
 * Forma takımı, şort formadan koyu, çorap forma renginde, ten nötr.
 *
 * Tek renk bir siluet yerine kıyafet parçalarını ayırmak figürü küçük
 * ölçekte bile "oyuncu" yapıyor. Renkler forma renginden türetilmiyor,
 * sabit: `color-mix` SVG niteliğinde çalışmıyor ve her takım için ayrı
 * koyu ton tutmak tabloyu büyütürdü.
 */
const SKIN = '#E7B08A'
/** Hakem forması: iki takımın da rengine karışmayan koyu ton. */
const REF = '#111827'
const FLAG = '#FDE047'
const SHORTS = '#11101F'

const FILL: Record<string, string> = {
  attack: '#FF7A45',
  defence: '#38BDF8',
  keeper: '#FACC15',
  ball: '#F8FAFC',
}

/**
 * Aktörler **uzaktan yakına** sıralanır: yakındaki oyuncu uzaktakinin
 * üstüne çizilmeli, yoksa arkadaki öndekini keser. Perspektifte yakınlık
 * büyük y demektir; kuşbakışında sıra önemsiz ama aynı kod kullanılıyor.
 */
const actors = computed(() =>
  props.scene.actors
    .map((actor) => ({
      ...actor,
      at: positionAt(actor, t.value),
      fig: figureFor(actor, t.value),
    }))
    .sort((a, b) => {
      if (a.kind === 'ball') return 1
      if (b.kind === 'ball') return -1
      return a.at.y - b.at.y
    }),
)

/**
 * İnsan figürü — "saha içi" görünümünde oyuncu çizimi.
 *
 * Eskiden oyuncu bir sap ve üstünde numaralı büyük bir daireydi; harita
 * iğnesi gibi okunuyordu. Baş küçülüp gövde uzayınca insan siluetine
 * benziyor, ama numara başa sığmaz oluyor — bu yüzden numara **formaya**
 * taşındı. Futbolda zaten orada durur, dolayısıyla kayıp değil kazanç.
 *
 * Yön VERİDEN GELMEZ, hareketten türetilir: oyuncu nereye gidiyorsa oraya
 * bakar; duruyorsa topa döner. Böylece 127 sahnenin hiçbirine dokunmadan
 * yön bilgisi kazanılıyor. Hakemlik açısından yön figürden bile önemlidir:
 * oyuncunun nereye baktığı, omzunun ve kolunun duruşu kararın kendisidir.
 *
 * Kamera yan çizginin arkasında olduğu için ekranın yatay ekseni sahanın
 * uzunluğu, derinlik ekseni genişliğidir: x yönüne bakan oyuncu PROFİLDEN,
 * y yönüne bakan KARŞIDAN görünür. Gövde genişliği buna göre değişir.
 */
const FIGURE = {
  /** Toplam boy (plan birimi). 20'den 34'e çıktı: 20'de figür cüce kalıyor,
   * 30'da forma numarası okunmuyordu (ölçüldü, 12.12.2026). */
  height: 34,
  hip: 0.46,
  shoulder: 0.78,
  head: 0.9,
  headR: 0.085,
} as const

/** Aktörün o andaki bakış yönü (plan koordinatında birim vektör). */
function facingAt(actor: Position['actors'][number], time: number): { dx: number; dy: number } {
  const DT = 90
  const a = positionAt(actor, Math.max(0, time - DT))
  const b = positionAt(actor, Math.min(props.scene.durationMs, time + DT))
  const dx = b.x - a.x
  const dy = b.y - a.y
  const hiz = Math.hypot(dx, dy)
  if (hiz > 0.6) return { dx: dx / hiz, dy: dy / hiz }
  // Duruyor: topa dönsün. Top da yoksa hücum yönüne baksın.
  const ball = props.scene.actors.find((x) => x.kind === 'ball')
  if (ball) {
    const bp = positionAt(ball, time)
    const me = positionAt(actor, time)
    const ux = bp.x - me.x
    const uy = bp.y - me.y
    const u = Math.hypot(ux, uy)
    if (u > 0.01) return { dx: ux / u, dy: uy / u }
  }
  return { dx: 1, dy: 0 }
}

/** Adım uzunluğu hıza bağlı: koşan oyuncunun bacakları açılsın. */
function speedAt(actor: Position['actors'][number], time: number): number {
  const DT = 90
  const a = positionAt(actor, Math.max(0, time - DT))
  const b = positionAt(actor, Math.min(props.scene.durationMs, time + DT))
  return Math.min(1, Math.hypot(b.x - a.x, b.y - a.y) / 9)
}

interface Figure {
  govde: string
  /** Kolun formadan çıkan kısmı ve bacağın çorapsız kısmı — ten rengi. */
  uzuvlar: string
  /** Omuzdaki kısa kol ve baldırdaki çorap — forma rengi. */
  formaUzuv: string
  /** Şort: gövdenin altında, formadan koyu. */
  sort: string
  /** Sağ elin ucu. Bayrak buraya takılıyor, sabit bir kaydırmaya değil. */
  elX: number
  elY: number
  bashX: number
  bashY: number
  bashR: number
  etiketX: number
  etiketY: number
  etiketPunto: number
  rozetX: number
  rozetY: number
  rozetR: number
  halkaY: number
  halkaR: number
}

/**
 * @param kolYukari Sağ kolu yukarı kaldırır — yalnızca yardımcı hakemin
 *   bayrak kaldırması için. Kol geometrisi tek yerde kalsın diye burada
 *   duruyor; çağıran taraf elin nereye geldiğini `elX`/`elY`'den okur.
 */
function figureFor(
  actor: Position['actors'][number],
  time: number,
  kolYukari = false,
): Figure {
  const at = positionAt(actor, time)
  const pr = proj(at.x, at.y)
  const s = pr.s
  const F = FIGURE
  const H = F.height * s
  const yon = facingAt(actor, time)
  const hiz = speedAt(actor, time)

  // Karşıdan bakınca gövde geniş, profilden bakınca dar.
  const karsi = Math.abs(yon.dy)
  const en = 0.45 + 0.55 * karsi
  // Ekranda öne doğru kayma: x yönü ekranda yatay kaldığı için doğrudan dx.
  const one = yon.dx

  const yer = pr.y
  const kalca = yer - F.hip * H
  const omuz = yer - F.shoulder * H
  const bas = yer - F.head * H

  const omuzYari = 4.6 * s * en
  const kalcaYari = 3.5 * s * en
  const merkez = pr.x

  const govde = [
    `M ${(merkez - omuzYari).toFixed(1)} ${omuz.toFixed(1)}`,
    `L ${(merkez + omuzYari).toFixed(1)} ${omuz.toFixed(1)}`,
    `L ${(merkez + kalcaYari).toFixed(1)} ${kalca.toFixed(1)}`,
    `L ${(merkez - kalcaYari).toFixed(1)} ${kalca.toFixed(1)}`,
    'Z',
  ].join(' ')

  // Bacaklar: adım hıza göre açılır, öne giden ayak bakış yönünde.
  const adim = (1.2 + 3.2 * hiz) * s
  const bacakArka = merkez - adim * (one >= 0 ? 1 : -1) * 0.8
  const bacakOn = merkez + adim * (one >= 0 ? 1 : -1)
  // Kollar: omuzdan aşağı, öne giden kol bakış yönünde.
  const kolY = kalca + 1.2 * s
  const kolSol = merkez - omuzYari - (1.4 + 1.6 * hiz) * s + one * 1.6 * s
  const kolSag = merkez + omuzYari + (1.4 + 1.6 * hiz) * s + one * 1.6 * s
  const kolSagX = kolYukari ? merkez + omuzYari + 9 * s : kolSag
  const kolSagY = kolYukari ? omuz - 11 * s : kolY

  /** Bir doğru parçasının [k0, k1] aralığındaki kesiti. */
  const kesit = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    k0: number,
    k1: number,
  ) => {
    const ax = x0 + (x1 - x0) * k0
    const ay = y0 + (y1 - y0) * k0
    const bx = x0 + (x1 - x0) * k1
    const by = y0 + (y1 - y0) * k1
    return `M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)}`
  }

  const kolSolBas = { x: merkez - omuzYari * 0.8, y: omuz + 0.6 * s }
  const kolSagBas = { x: merkez + omuzYari * 0.8, y: omuz + 0.6 * s }

  // Ten: bacağın üst üçte ikisi, kolun alt üçte ikisi.
  const uzuvlar = [
    kesit(merkez, kalca, bacakOn, yer, 0, 0.62),
    kesit(merkez, kalca, bacakArka, yer, 0, 0.62),
    kesit(kolSolBas.x, kolSolBas.y, kolSol, kolY, 0.34, 1),
    kesit(kolSagBas.x, kolSagBas.y, kolSagX, kolSagY, 0.34, 1),
  ].join(' ')

  // Forma rengi: baldırdaki çorap ve omuzdaki kısa kol.
  const formaUzuv = [
    kesit(merkez, kalca, bacakOn, yer, 0.62, 1),
    kesit(merkez, kalca, bacakArka, yer, 0.62, 1),
    kesit(kolSolBas.x, kolSolBas.y, kolSol, kolY, 0, 0.34),
    kesit(kolSagBas.x, kolSagBas.y, kolSagX, kolSagY, 0, 0.34),
  ].join(' ')

  // Şort: kalçanın iki yanından aşağı doğru hafif genişleyen kısa parça.
  const sortAlt = kalca + 0.14 * H
  const sortYari = kalcaYari * 1.12
  const sort = [
    `M ${(merkez - kalcaYari).toFixed(1)} ${(kalca - 0.02 * H).toFixed(1)}`,
    `L ${(merkez + kalcaYari).toFixed(1)} ${(kalca - 0.02 * H).toFixed(1)}`,
    `L ${(merkez + sortYari).toFixed(1)} ${sortAlt.toFixed(1)}`,
    `L ${(merkez - sortYari).toFixed(1)} ${sortAlt.toFixed(1)}`,
    'Z',
  ].join(' ')

  return {
    govde,
    uzuvlar,
    formaUzuv,
    sort,
    elX: kolSagX,
    elY: kolSagY,
    // Baş bakış yönüne doğru hafif kayar: profilden bakan oyuncu belli olsun.
    bashX: merkez + one * 1.7 * s,
    bashY: bas,
    bashR: F.headR * H,
    // Numara formada DEĞİL, başın üstünde rozette: 488 px'lik gerçek boyutta
    // forma numarası okunmuyordu (ölçüldü). Yayın grafikleri de böyle yapar.
    etiketX: merkez,
    etiketY: bas - 6.5 * s + 3.2 * s,
    etiketPunto: 9 * s,
    rozetX: merkez,
    rozetY: bas - 6.5 * s,
    rozetR: 8.6 * s,
    halkaY: yer - 0.55 * H,
    halkaR: 0.62 * H,
  }
}

/**
 * Hareket izi: oyuncunun/topun biraz önce bulunduğu noktalarda sönen
 * lekeler. Hızı gösterir; duran oyuncu iz bırakmaz, yoksa saha boydan boya
 * lekelenir ve pozisyon okunmaz olur.
 *
 * İz tamamen mevcut yol verisinden türer (`positionAt`), sahneye yeni alan
 * eklenmedi — Android aynı veriden aynı izi çizebilir.
 */
const TRAIL_STEPS = [130, 260, 390]
const TRAIL_MIN_MOVE = 2.5

interface Trail {
  key: string
  kind: string
  x: number
  y: number
  s: number
  op: number
}

const trails = computed<Trail[]>(() => {
  const out: Trail[] = []
  for (const actor of props.scene.actors) {
    const now = positionAt(actor, t.value)
    for (let i = 0; i < TRAIL_STEPS.length; i++) {
      const past = positionAt(actor, Math.max(0, t.value - TRAIL_STEPS[i]))
      if (Math.hypot(now.x - past.x, now.y - past.y) < TRAIL_MIN_MOVE) continue
      const p = project(past.x, past.y)
      out.push({
        key: `${actor.id}-${i}`,
        kind: actor.kind,
        x: p.x,
        y: p.y,
        s: p.s,
        op: (actor.kind === 'ball' ? 0.42 : 0.3) - i * 0.09,
      })
    }
  }
  return out
})

/**
 * Yardımcı hakem: kenar çizgisinin dışında durur ve **sondan ikinci rakibi**
 * takip eder — gerçek hayatta yaptığı işin ta kendisi. Konumu sahneden
 * hesaplanıyor, veriye yazılmıyor: her sahnede kendiliğinden doğru yerde
 * duruyor ve yeni sahne eklenince bir şey yapmak gerekmiyor.
 *
 * Sondan ikinci rakibe kaleci de dahildir (Kural 11). Savunma oyuncusu
 * ikiden azsa hakem çizilmiyor — hangi hizada duracağı belirsiz olurdu.
 *
 * Uzak kenar çizgisinde: yakın kenarda olsaydı kameranın arkasında kalırdı.
 *
 * Bayrak karar VERİLDİKTEN sonra kalkar (`flagUp`). Karar öncesinde asla:
 * kalkan bayrak cevabı söylerdi — `hideHints` ile aynı gerekçe.
 */
const AR_Y = -5

const assistant = computed(() => {
  const savunma = props.scene.actors.filter(
    (a) => a.kind === 'defence' || a.kind === 'keeper',
  )
  if (savunma.length < 2) return null
  const xler = savunma.map((a) => positionAt(a, t.value).x).sort((a, b) => b - a)
  const x = xler[1]

  // kind yalnızca tipi karşılamak için; figureFor ve facingAt rengi veya
  // türü kullanmıyor, geometri aynı. Hakem kendi renkleriyle çiziliyor.
  const sahte = {
    id: '__ar',
    kind: 'defence' as const,
    path: [{ t: 0, x, y: AR_Y }],
  }
  const yukari = props.flagUp === true
  const fig = figureFor(sahte, t.value, yukari)
  const pr = proj(x, AR_Y)
  const s = pr.s

  // Sap elden çıkar: aşağı indirik, ya da karar verildiyse yukarı.
  const uc = yukari
    ? { x: fig.elX + 7 * s, y: fig.elY - 15 * s }
    : { x: fig.elX + 3.5 * s, y: fig.elY + 13 * s }
  const dx = uc.x - fig.elX
  const dy = uc.y - fig.elY
  const boy = Math.hypot(dx, dy) || 1
  // Kumaşın yönü: sapa dik olan iki yönden SAĞA bakanı — soldakini
  // seçseydi bayrak, kol kalkınca hakemin başının üstüne düşerdi.
  let px = dy / boy
  let py = -dx / boy
  if (px < 0) {
    px = -px
    py = -py
  }
  const boyuna = 10 * s
  const enine = 6.5 * s
  const k = (a: number, b: number) => `${a.toFixed(1)} ${b.toFixed(1)}`

  return {
    fig,
    s,
    sapX1: fig.elX,
    sapY1: fig.elY,
    sapX2: uc.x,
    sapY2: uc.y,
    kumas: [
      `M ${k(fig.elX, fig.elY)}`,
      `L ${k(fig.elX + (dx / boy) * boyuna, fig.elY + (dy / boy) * boyuna)}`,
      `L ${k(
        fig.elX + (dx / boy) * boyuna + px * enine,
        fig.elY + (dy / boy) * boyuna + py * enine,
      )}`,
      `L ${k(fig.elX + px * enine, fig.elY + py * enine)}`,
      'Z',
    ].join(' '),
  }
})

// Süzme mantığı bileşende DEĞİL `positions.ts`'te: kuralı ("restart
// alıştırmada da görünür") test edebilmek için saf bir fonksiyon gerekiyordu.
const visibleMarks = computed(() => marksAt(props.scene, t.value, props.hideHints))

function highlightAt(actorId: string) {
  const actor = props.scene.actors.find((a) => a.id === actorId)
  return actor ? positionAt(actor, t.value) : null
}

/** Perspektif yardımcıları — SVG `points` dizisi için. */
function poly(corners: { x: number; y: number }[]): string {
  return corners.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ')
}

/**
 * Kameranın yatay açısı. Kullanıcı sahayı sürükleyerek çeviriyor.
 *
 * Aşağıdaki BÜTÜN geometri bunun üzerinden hesaplanıyor: yerel `project`
 * sarmalayıcısı `yaw`'ı okuduğu için saha, kale, ağ, panolar, çizgiler ve
 * figürler tek bir değişkenle birlikte dönüyor. Geometri `computed`;
 * modül yüklenirken bir kere hesaplansaydı kamera dönmezdi.
 */
const yaw = ref(0)

function project(x: number, y: number) {
  return projectWith(x, y, yaw.value)
}
function projectRect(x0: number, y0: number, x1: number, y1: number) {
  return [project(x0, y0), project(x1, y0), project(x1, y1), project(x0, y1)]
}

const fieldPitch = computed(() => poly(projectRect(0, 0, 320, 200)))
/**
 * Kenar çizgisinin dışındaki çim şeridi. Gerçek stadyumda da var; burada
 * ayrıca yardımcı hakemin üzerinde DURDUĞU zemin — onsuz hakem sahanın
 * üstündeki boşlukta asılı duruyordu (ölçüldü).
 */
const fieldRunoff = computed(() => poly(projectRect(0, -11, 320, 0)))

/**
 * Çimin dışındaki reklam panoları. İşlevi süs değil: yardımcı hakemin
 * ARKASINDA bir yüzey olmasını sağlıyor. Pano olmadan hakem koyu
 * arka planda havada duruyordu (ölçüldü).
 *
 * Yükseklik 17 birim ≈ 0,9 m (figür 34 birim = 1,8 m). Gerçeğindeki gibi
 * hakemin başı ve omzu panonun üstünde kalıyor.
 */
const BOARD_H = 17
const boards = computed(() => {
  const sol = project(0, -11)
  const sag = project(320, -11)
  const kose = [
    { x: sol.x, y: sol.y },
    { x: sol.x, y: sol.y - BOARD_H * sol.s },
    { x: sag.x, y: sag.y - BOARD_H * sag.s },
    { x: sag.x, y: sag.y },
  ]
  const ek: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let i = 1; i < 9; i++) {
    const k = i / 9
    const alt = project(320 * k, -11)
    ek.push({ x1: alt.x, y1: alt.y, x2: alt.x, y2: alt.y - BOARD_H * alt.s })
  }
  return {
    yuzey: kose.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
    ek,
    ustSolX: kose[1].x,
    ustSolY: kose[1].y,
    ustSagX: kose[2].x,
    ustSagY: kose[2].y,
  }
})
const fieldPenalty = computed(() => poly(projectRect(238, 40, 298, 160)))
const fieldGoalArea = computed(() => poly(projectRect(276, 72, 298, 128)))
/**
 * Plan koordinatındaki bir yayı izdüşümden geçirip polyline noktası yapar.
 *
 * Çember izdüşümde elips olmuyor (ölçek derinlikle değişiyor), bu yüzden
 * tek bir `ellipse` ile çizilemez; yay örneklenip her nokta ayrı ayrı
 * izdüşümden geçiriliyor.
 */
function planArc(cx: number, cy: number, r: number, from: number, to: number, steps = 28): string {
  const out: string[] = []
  for (let i = 0; i <= steps; i++) {
    const a = from + ((to - from) * i) / steps
    const p = project(cx + r * Math.cos(a), cy + r * Math.sin(a))
    out.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`)
  }
  return out.join(' ')
}

/**
 * Ceza sahası işaretleri. Ölçek: ceza sahası derinliği 60 birim = 16,5 m,
 * yani 1 m ≈ 3,64 birim. Penaltı noktası kale çizgisinden 11 m (≈40 birim),
 * yay yarıçapı 9,15 m (≈33 birim).
 */
const PENALTY_SPOT = { x: 258, y: 100 }
const penaltySpot = computed(() => project(PENALTY_SPOT.x, PENALTY_SPOT.y))
/** Yayın yalnızca ceza sahası DIŞINDA kalan parçası çizilir (x < 238). */
const penaltyArc = computed(() => {
  const r = 33
  const kesim = Math.acos((238 - PENALTY_SPOT.x) / r)
  return planArc(PENALTY_SPOT.x, PENALTY_SPOT.y, r, kesim, 2 * Math.PI - kesim)
})

const goalLineFar = computed(() => project(298, 0))
const goalLineNear = computed(() => project(298, 200))

/**
 * Kale bir kutu olarak çizilir: ön çerçeve, arka çerçeve ve ikisini
 * birleştiren kenarlar. Yandan bakan kamerada kale neredeyse profilden
 * görünür; tek bir dikdörtgen çizilseydi ince bir çubuk gibi okunurdu.
 */
const goal = computed(() => {
  const h = PERSPECTIVE.goalHeight
  const post = (x: number, y: number) => {
    const foot = project(x, y)
    return { foot, top: { x: foot.x, y: foot.y - h * foot.s } }
  }
  const frontA = post(298, 78)
  const frontB = post(298, 122)
  // Ağ derinliği: kale çizgisinin 8 birim gerisi.
  const backA = post(306, 78)
  const backB = post(306, 122)
  const net = [frontA.foot, frontA.top, frontB.top, frontB.foot]
  const roof = [frontA.top, backA.top, backB.top, frontB.top]
  return { frontA, frontB, backA, backB, net, roof }
})

/**
 * Çim bantları — gerçek sahalardaki biçme izi.
 *
 * Bantlar plan koordinatında x boyunca kesilir, sonra izdüşümden geçer;
 * böylece perspektifte kendiliğinden daralırlar. Ekranda sabit genişlikte
 * çizilseydi saha düz bir halı gibi görünür, derinlik kaybolurdu.
 */
const GRASS_BANDS = 10
const grassBands = computed(() => {
  const width = 320 / GRASS_BANDS
  const out: string[] = []
  for (let i = 0; i < GRASS_BANDS; i += 2) {
    out.push(poly(projectRect(i * width, 0, (i + 1) * width, 200)))
  }
  return out
})

/**
 * Kale ağının telleri. Ön çerçevenin dört köşesi arasında doğrusal
 * bölünüyor — ağ düz bir yüzey olduğu için bu yeterli, ayrıca izdüşümde
 * doğrular doğru kaldığı için eğri hesabı gerekmiyor.
 */
const netMesh = computed(() => {
  const { frontA, frontB } = goal.value
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = []
  const karisim = (
    a: { x: number; y: number },
    b: { x: number; y: number },
    k: number,
  ) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k })

  for (let i = 1; i < 7; i++) {
    const k = i / 7
    const alt = karisim(frontA.foot, frontB.foot, k)
    const ust = karisim(frontA.top, frontB.top, k)
    lines.push({ x1: alt.x, y1: alt.y, x2: ust.x, y2: ust.y })
  }
  for (let j = 1; j < 4; j++) {
    const k = j / 4
    const sol = karisim(frontA.foot, frontA.top, k)
    const sag = karisim(frontB.foot, frontB.top, k)
    lines.push({ x1: sol.x, y1: sol.y, x2: sag.x, y2: sag.y })
  }
  return lines
})

/** Perspektifte ofsayt çizgisi: x sabit, saha boyunca düz. */
function offsideLine(x: number) {
  return { far: project(x, 0), near: project(x, 200) }
}

/**
 * Ofsayt çizgisinin dikey düzlemi — yayınlardaki VAR perdesi.
 *
 * Yerdeki çizgi tek başına, oyuncunun çizginin önünde mi arkasında mı
 * olduğunu uzak kenarda okutmuyor: çizgi ince, oyuncu ondan yüksek.
 * Perdeyi oyuncu boyunca yükseltince hiza göz hizasında okunur — yayınların
 * bu perdeyi kullanmasının sebebi de bu.
 *
 * Yükseklik kale yüksekliğinin altında tutulur; kaleyi aşarsa sahne
 * düzleminden kopuk bir duvar gibi görünür.
 */
const OFFSIDE_WALL = 24
function offsideWall(x: number) {
  const far = project(x, 0)
  const near = project(x, 200)
  return {
    yuzey: poly([
      far,
      { x: far.x, y: far.y - OFFSIDE_WALL * far.s },
      { x: near.x, y: near.y - OFFSIDE_WALL * near.s },
      near,
    ]),
    tepeFar: { x: far.x, y: far.y - OFFSIDE_WALL * far.s },
    tepeNear: { x: near.x, y: near.y - OFFSIDE_WALL * near.s },
  }
}

function proj(x: number, y: number) {
  return project(x, y)
}

/* ---------- Kamerayı çevirme ---------- */

/**
 * Sahayı sürükleyerek çevirme. Ekran genişliğinin tamamı iki uç açı
 * arasını geziyor; parmağı az oynatmak açıyı az değiştiriyor.
 *
 * Açı sınırlı (±35°) çünkü saha döndükçe köşeleri çerçeveyi taşıyor.
 * Sınır ayrıca işe yarıyor: ofsayt kararı hizadan verilir, kalenin
 * arkasından bakmanın hakemlik açısından bir anlamı yok.
 */
const dragging = ref(false)
let dragStartX = 0
let dragStartYaw = 0
let dragWidth = 1

function yawBasla(e: PointerEvent) {
  if (view.value !== 'field') return
  const el = e.currentTarget as SVGSVGElement
  dragWidth = el.getBoundingClientRect().width || 1
  dragStartX = e.clientX
  dragStartYaw = yaw.value
  dragging.value = true
  el.setPointerCapture(e.pointerId)
}

function yawSurukle(e: PointerEvent) {
  if (!dragging.value) return
  const oran = (e.clientX - dragStartX) / dragWidth
  yaw.value = Math.max(
    -CAMERA_MAX_YAW,
    Math.min(CAMERA_MAX_YAW, dragStartYaw + oran * 2 * CAMERA_MAX_YAW),
  )
}

function yawBitir(e: PointerEvent) {
  if (!dragging.value) return
  dragging.value = false
  ;(e.currentTarget as SVGSVGElement).releasePointerCapture?.(e.pointerId)
}

/** Klavyeyle çevirme: sürükleyemeyen de kamerayı oynatabilsin. */
function yawTus(e: KeyboardEvent) {
  if (view.value !== 'field') return
  const adim = CAMERA_MAX_YAW / 7
  if (e.key === 'ArrowLeft') yaw.value = Math.max(-CAMERA_MAX_YAW, yaw.value - adim)
  else if (e.key === 'ArrowRight')
    yaw.value = Math.min(CAMERA_MAX_YAW, yaw.value + adim)
  else return
  e.preventDefault()
}

/** Çevirme yalnızca saha içi görünümde. */
const cevrilebilir = computed(() => view.value === 'field')

const yawDerece = computed(() => Math.round((yaw.value * 180) / Math.PI))

/**
 * Ekran okuyucuya ve fare balonuna verilen ad.
 *
 * Alıştırmada sahnenin BAŞLIĞI kullanılamaz: "Taç atışından gelen top"
 * kararı tek başına söyler. Ekranda gizlendiği hâlde SVG `<title>` ve
 * `aria-label` içinde duruyordu — ekran okuyucu okuyor, fare üstüne gelince
 * balonda çıkıyordu (02.01.2027'de fark edildi).
 */
const erisimAdi = computed(() =>
  props.hideHints ? 'Ofsayt pozisyonu — kararı sen vereceksin' : props.scene.title,
)

const seconds = computed(() => (t.value / 1000).toFixed(1))
const total = computed(() => (props.scene.durationMs / 1000).toFixed(1))
</script>

<template>
  <div class="player">
    <svg
      viewBox="0 0 320 212"
      width="100%"
      role="img"
      :aria-label="erisimAdi"
      :class="{ cevriliyor: dragging, cevrilebilir: cevrilebilir }"
      :tabindex="cevrilebilir ? 0 : -1"
      @pointerdown="yawBasla"
      @pointermove="yawSurukle"
      @pointerup="yawBitir"
      @pointercancel="yawBitir"
      @keydown="yawTus"
    >
      <title>{{ erisimAdi }}</title>

      <!-- ============== SAHA İÇİ (perspektif) ============== -->
      <template v-if="view === 'field'">
        <defs>
          <linearGradient id="cim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#11351F" />
            <stop offset="1" stop-color="#0B2415" />
          </linearGradient>
          <!-- Stadyum ışığı: ortası aydınlık, kenarları koyu. Sahneyi
               düz bir yeşil dikdörtgen olmaktan çıkaran şey bu. -->
          <!-- VAR perdesi yukarı doğru seyrelir: yayınlardaki perde de
               böyledir ve dipte koyu olması hizayı yerde okutur. Düz tek
               opaklıkta çizilince saha üstüne yapıştırılmış bir dikdörtgen
               gibi duruyordu. -->
          <linearGradient id="perde" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#FBBF24" stop-opacity="0.06" />
            <stop offset="1" stop-color="#FBBF24" stop-opacity="0.42" />
          </linearGradient>
          <radialGradient id="isik" cx="0.5" cy="0.28" r="0.9">
            <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.09" />
            <stop offset="0.55" stop-color="#000000" stop-opacity="0" />
            <stop offset="1" stop-color="#000000" stop-opacity="0.4" />
          </radialGradient>
        </defs>

        <rect width="320" height="200" rx="10" fill="#071A10" />
        <polygon :points="boards.yuzey" fill="#1B1C33" />
        <g stroke="#0B0A1F" stroke-opacity="0.75" stroke-width="0.5">
          <line
            v-for="(e, i) in boards.ek"
            :key="`pano${i}`"
            :x1="e.x1"
            :y1="e.y1"
            :x2="e.x2"
            :y2="e.y2"
          />
        </g>
        <line
          :x1="boards.ustSolX"
          :y1="boards.ustSolY"
          :x2="boards.ustSagX"
          :y2="boards.ustSagY"
          stroke="#2E3052"
          stroke-width="0.7"
        />
        <polygon :points="fieldRunoff" fill="#0C2F1C" />
        <polygon :points="fieldPitch" fill="url(#cim)" />
        <polygon
          v-for="(band, i) in grassBands"
          :key="`cim${i}`"
          :points="band"
          fill="#FFFFFF"
          fill-opacity="0.022"
        />
        <polygon :points="fieldPitch" fill="url(#isik)" />
        <g fill="none" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.6">
          <polygon :points="fieldPitch" />
          <polygon :points="fieldPenalty" />
          <polygon :points="fieldGoalArea" />
          <line
            :x1="goalLineFar.x"
            :y1="goalLineFar.y"
            :x2="goalLineNear.x"
            :y2="goalLineNear.y"
          />
          <polyline :points="penaltyArc" />
        </g>
        <circle
          :cx="penaltySpot.x"
          :cy="penaltySpot.y"
          :r="1.5 * penaltySpot.s"
          fill="#FFFFFF"
          fill-opacity="0.45"
        />

        <!-- Ofsayt perdesi ve çizgisi; ikisi de oyuncuların ALTINDA kalır,
             yoksa perde oyuncunun üstünü boyar ve hiza okunmaz olur. -->
        <template v-for="(mark, i) in visibleMarks" :key="`fw${i}`">
          <template v-if="mark.kind === 'offside-line' && mark.x !== undefined">
            <polygon :points="offsideWall(mark.x).yuzey" fill="url(#perde)" />
            <line
              :x1="offsideWall(mark.x).tepeFar.x"
              :y1="offsideWall(mark.x).tepeFar.y"
              :x2="offsideWall(mark.x).tepeNear.x"
              :y2="offsideWall(mark.x).tepeNear.y"
              stroke="#FBBF24"
              stroke-width="1.3"
              stroke-opacity="0.75"
            />
          </template>
        </template>

        <template v-for="(mark, i) in visibleMarks" :key="`fm${i}`">
          <!-- Çizgi iki kez çizilir: geniş ve sönük olanı hale, dar ve
               parlak olanı çizginin kendisi. Tek ince kesikli çizgi çimin
               üstünde kayboluyordu; yayınlardaki çizginin okunaklı olmasının
               sebebi de kalınlığı ve halesi. -->
          <template v-if="mark.kind === 'offside-line' && mark.x !== undefined">
            <line
              :x1="offsideLine(mark.x).far.x"
              :y1="offsideLine(mark.x).far.y"
              :x2="offsideLine(mark.x).near.x"
              :y2="offsideLine(mark.x).near.y"
              stroke="#FBBF24"
              stroke-width="6"
              stroke-opacity="0.18"
              stroke-linecap="round"
            />
            <line
              :x1="offsideLine(mark.x).far.x"
              :y1="offsideLine(mark.x).far.y"
              :x2="offsideLine(mark.x).near.x"
              :y2="offsideLine(mark.x).near.y"
              stroke="#FDE68A"
              stroke-width="2.2"
              stroke-opacity="0.95"
              stroke-linecap="round"
            />
          </template>
        </template>

        <!-- Kale kutusu: ağ, tavan, arka çerçeve, sonra ön direkler -->
        <polygon :points="poly(goal.net)" fill="#FFFFFF" fill-opacity="0.1" />
        <polygon :points="poly(goal.roof)" fill="#FFFFFF" fill-opacity="0.07" />
        <!-- Ağ telleri: kutunun içinde, çerçevenin altında kalır. -->
        <g stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="0.6">
          <line
            v-for="(tel, i) in netMesh"
            :key="`ag${i}`"
            :x1="tel.x1"
            :y1="tel.y1"
            :x2="tel.x2"
            :y2="tel.y2"
          />
        </g>
        <g stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.4" stroke-linecap="round">
          <line :x1="goal.backA.foot.x" :y1="goal.backA.foot.y" :x2="goal.backA.top.x" :y2="goal.backA.top.y" />
          <line :x1="goal.backB.foot.x" :y1="goal.backB.foot.y" :x2="goal.backB.top.x" :y2="goal.backB.top.y" />
          <line :x1="goal.backA.top.x" :y1="goal.backA.top.y" :x2="goal.backB.top.x" :y2="goal.backB.top.y" />
          <line :x1="goal.frontA.top.x" :y1="goal.frontA.top.y" :x2="goal.backA.top.x" :y2="goal.backA.top.y" />
          <line :x1="goal.frontB.top.x" :y1="goal.frontB.top.y" :x2="goal.backB.top.x" :y2="goal.backB.top.y" />
        </g>
        <g stroke="#FFFFFF" stroke-opacity="0.92" stroke-width="2.6" stroke-linecap="round">
          <line :x1="goal.frontA.foot.x" :y1="goal.frontA.foot.y" :x2="goal.frontA.top.x" :y2="goal.frontA.top.y" />
          <line :x1="goal.frontB.foot.x" :y1="goal.frontB.foot.y" :x2="goal.frontB.top.x" :y2="goal.frontB.top.y" />
          <line :x1="goal.frontA.top.x" :y1="goal.frontA.top.y" :x2="goal.frontB.top.x" :y2="goal.frontB.top.y" />
        </g>

        <!-- Yardımcı hakem oyunculardan ÖNCE: uzak kenar çizgisinin
             dışında, yani hepsinden daha uzakta duruyor. -->
        <g v-if="assistant">
          <path
            :d="assistant.fig.uzuvlar"
            :stroke="SKIN"
            :stroke-width="1.9 * assistant.s"
            stroke-linecap="round"
            fill="none"
          />
          <path
            :d="assistant.fig.formaUzuv"
            :stroke="REF"
            :stroke-width="2.3 * assistant.s"
            stroke-linecap="round"
            fill="none"
          />
          <path :d="assistant.fig.sort" :fill="REF" />
          <path
            :d="assistant.fig.govde"
            :fill="REF"
            stroke="#0B0A1F"
            :stroke-width="0.8 * assistant.s"
            stroke-linejoin="round"
          />
          <circle
            :cx="assistant.fig.bashX"
            :cy="assistant.fig.bashY"
            :r="assistant.fig.bashR"
            :fill="SKIN"
            stroke="#0B0A1F"
            :stroke-width="0.7 * assistant.s"
          />
          <line
            :x1="assistant.sapX1"
            :y1="assistant.sapY1"
            :x2="assistant.sapX2"
            :y2="assistant.sapY2"
            stroke="#E5E7EB"
            :stroke-width="1 * assistant.s"
            stroke-linecap="round"
          />
          <path
            :d="assistant.kumas"
            :fill="FLAG"
            stroke="#0B0A1F"
            :stroke-width="0.5 * assistant.s"
            stroke-linejoin="round"
          />
        </g>

        <!-- Hareket izi aktörlerin ALTINDA: üstte olsaydı oyuncunun
             üzerini boyar ve forma rengi bulanırdı. -->
        <ellipse
          v-for="iz in trails"
          :key="`iz${iz.key}`"
          :cx="iz.x"
          :cy="iz.y"
          :rx="(iz.kind === 'ball' ? 3.6 : 5.5) * iz.s"
          :ry="(iz.kind === 'ball' ? 1.4 : 2.1) * iz.s"
          :fill="FILL[iz.kind]"
          :fill-opacity="iz.op"
        />

        <!-- Aktörler: gölge, bacak/kol, gövde, baş. Numara formada. -->
        <g v-for="actor in actors" :key="`f${actor.id}`">
          <ellipse
            :cx="proj(actor.at.x, actor.at.y).x"
            :cy="proj(actor.at.x, actor.at.y).y"
            :rx="(actor.kind === 'ball' ? 4.5 : 7) * proj(actor.at.x, actor.at.y).s"
            :ry="(actor.kind === 'ball' ? 1.8 : 2.6) * proj(actor.at.x, actor.at.y).s"
            fill="#040D08"
            fill-opacity="0.5"
          />
          <template v-if="actor.kind !== 'ball'">
            <!-- Sıra önemli: ten → çorap/kol (forma rengi) → şort → gövde.
                 Şort gövdeden sonra çizilseydi formanın eteğini örterdi. -->
            <path
              :d="actor.fig.uzuvlar"
              :stroke="SKIN"
              :stroke-width="1.9 * proj(actor.at.x, actor.at.y).s"
              stroke-linecap="round"
              fill="none"
            />
            <path
              :d="actor.fig.formaUzuv"
              :stroke="FILL[actor.kind]"
              :stroke-width="2.3 * proj(actor.at.x, actor.at.y).s"
              stroke-linecap="round"
              fill="none"
            />
            <path
              :d="actor.fig.sort"
              :fill="SHORTS"
              stroke="#0B0A1F"
              :stroke-width="0.6 * proj(actor.at.x, actor.at.y).s"
              stroke-linejoin="round"
            />
            <path
              :d="actor.fig.govde"
              :fill="FILL[actor.kind]"
              stroke="#0B0A1F"
              :stroke-width="0.8 * proj(actor.at.x, actor.at.y).s"
              stroke-linejoin="round"
            />
            <!-- Baş ten renginde: takımı forma ve rozet zaten söylüyor,
                 başın da forma renginde olması figürü tek renk bir leke
                 yapıyordu. -->
            <circle
              :cx="actor.fig.bashX"
              :cy="actor.fig.bashY"
              :r="actor.fig.bashR"
              :fill="SKIN"
              stroke="#0B0A1F"
              :stroke-width="0.7 * proj(actor.at.x, actor.at.y).s"
            />
            <template v-if="actor.label">
              <circle
                :cx="actor.fig.rozetX"
                :cy="actor.fig.rozetY"
                :r="actor.fig.rozetR"
                :fill="FILL[actor.kind]"
                stroke="#0B0A1F"
                :stroke-width="1.6 * proj(actor.at.x, actor.at.y).s"
              />
              <text
                :x="actor.fig.etiketX"
                :y="actor.fig.etiketY"
                text-anchor="middle"
                :font-size="actor.fig.etiketPunto"
                font-weight="700"
                fill="#0B0A1F"
                font-family="system-ui,sans-serif"
              >
                {{ actor.label }}
              </text>
            </template>
          </template>
          <circle
            v-else
            :cx="proj(actor.at.x, actor.at.y).x"
            :cy="proj(actor.at.x, actor.at.y).y - 4 * proj(actor.at.x, actor.at.y).s"
            :r="5 * proj(actor.at.x, actor.at.y).s"
            fill="#F8FAFC"
            stroke="#0B0A1F"
            stroke-width="1.2"
          />
        </g>

        <template v-for="(mark, i) in visibleMarks" :key="`fh${i}`">
          <circle
            v-if="mark.kind === 'highlight' && mark.actor && highlightAt(mark.actor)"
            :cx="proj(highlightAt(mark.actor)!.x, highlightAt(mark.actor)!.y).x"
            :cy="
              proj(highlightAt(mark.actor)!.x, highlightAt(mark.actor)!.y).y -
              PERSPECTIVE.playerLift * proj(highlightAt(mark.actor)!.x, highlightAt(mark.actor)!.y).s
            "
            :r="15 * proj(highlightAt(mark.actor)!.x, highlightAt(mark.actor)!.y).s"
            fill="none"
            stroke="#FBBF24"
            stroke-width="2.2"
          />
        </template>
      </template>

      <!-- ============== KUŞBAKIŞI (plan) ============== -->
      <template v-else>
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
          <!--
            Kuşbakışı oyuncu da insan figürüdür: yukarıdan bakınca görünen
            şey omuzlar ve baştır. Soru bankasındaki statik şemalarla
            BİREBİR aynı ölçüler kullanılır (6.5 x 10 gövde, 3.2 baş) —
            aynı sayfada iki ayrı çizim dili olmasın diye.

            Gövde bilerek dikeydir: oyuncular kalelere doğru bakar ve
            yatay ayak izi dar kalır. Ofsayt çizgisi dikey olduğu için
            hiza ancak böyle okunur; yatay bir gövde onu bulanıklaştırır.
          -->
          <template v-if="actor.kind !== 'ball'">
            <ellipse
              :cx="actor.at.x"
              :cy="actor.at.y"
              rx="6.5"
              ry="10"
              :fill="FILL[actor.kind]"
              stroke="#0B0A1F"
              stroke-width="1.6"
            />
            <circle :cx="actor.at.x" :cy="actor.at.y" r="3.2" fill="#15132B" />
          </template>
          <!-- Numara artık gövdenin içine sığmaz: başın üstünde rozete taşındı -->
          <template v-if="actor.kind !== 'ball' && actor.label">
            <circle
              :cx="actor.at.x"
              :cy="actor.at.y - 15"
              r="6.5"
              fill="#0B0A1F"
              :stroke="FILL[actor.kind]"
              stroke-width="1.5"
            />
            <text
              :x="actor.at.x"
              :y="actor.at.y - 12"
              text-anchor="middle"
              font-size="8.5"
              font-weight="700"
              fill="#F8FAFC"
              font-family="system-ui,sans-serif"
            >
              {{ actor.label }}
            </text>
          </template>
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
      </template>

      <!-- Notlar iki görünümde de izdüşümsüz: verilen yer ekrandaki yerdir -->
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

      <!-- Yeniden başlatma rozeti. Nottan AYRI çizilir çünkü rolü başka:
           ipucu değil, oyunun olgusu — ve alıştırmada da görünür. Genişlik
           harf sayısından kestiriliyor; SVG'de metin ölçmek için DOM'a
           dokunmak gerekirdi, oysa yazı kısa ve tek satır. -->
      <template v-for="(mark, i) in visibleMarks" :key="`rs${i}`">
        <g v-if="mark.kind === 'restart'">
          <rect
            :x="mark.x"
            :y="(mark.y ?? 17) - 11"
            :width="(mark.text?.length ?? 0) * 5.4 + 21"
            height="15"
            rx="7.5"
            fill="#0B0A1F"
            fill-opacity="0.78"
            stroke="#FDE68A"
            stroke-opacity="0.9"
          />
          <circle
            :cx="(mark.x ?? 10) + 8.5"
            :cy="(mark.y ?? 17) - 3.5"
            r="2.7"
            fill="#FDE68A"
          />
          <text
            :x="(mark.x ?? 10) + 15"
            :y="mark.y"
            fill="#FDE68A"
            font-size="10"
            font-weight="700"
            font-family="system-ui,sans-serif"
          >
            {{ mark.text }}
          </text>
        </g>
      </template>

    </svg>

    <!-- Açıklama şeridi SVG'nin DIŞINDA: içindeyken sahanın alt sınırıydı,
         kamera çevrilince saha köşesi üzerine biniyordu (ölçüldü). Dışarı
         alınca saha çerçevenin tamamını kullanabiliyor; yazılar da gerçek
         metin oldu, ekran okuyucu ve yakınlaştırma için daha iyi. -->
    <ul class="legend">
      <li><i style="background: #38bdf8"></i>savunma</li>
      <li><i style="background: #ff7a45"></i>hücum</li>
      <li><i style="background: #facc15"></i>kaleci</li>
      <li><i style="background: #f8fafc"></i>top</li>
    </ul>

    <!-- Çevirme keşfedilmeden kalmasın: kimse sahayı sürüklemeyi kendi
         başına denemez. Çevrildikten sonra gizlenir, çünkü artık biliniyor
         ve yerine "Hizaya dön" düğmesi çıkıyor. -->
    <p v-if="cevrilebilir && yaw === 0" class="hint">
      Sahayı sürükleyerek açıyı değiştirebilirsin.
    </p>

    <div class="controls">
      <button type="button" class="main" @click="playing ? pause() : play()">
        {{ playing ? '❚❚ Duraklat' : '▶ Oynat' }}
      </button>
      <button type="button" @click="replay">↻ Baştan</button>
      <button type="button" @click="toggleSpeed">{{ speed === 1 ? '1×' : '0.5×' }}</button>
      <button type="button" @click="toggleView">
        {{ view === 'field' ? '⬓ Kuşbakışı' : '⬔ Saha içi' }}
      </button>
      <!-- Yalnızca kamera çevrildiğinde görünür: çevirmeyen kullanıcının
           anlamadığı bir düğme durmasın. -->
      <button v-if="cevrilebilir && yaw !== 0" type="button" @click="yaw = 0">
        ⟲ Hizaya dön{{ yawDerece !== 0 ? ` (${yawDerece > 0 ? '+' : ''}${yawDerece}°)` : '' }}
      </button>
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
/* Çevirme yalnızca saha içi görünümde. `pan-y`: dikey kaydırma sayfanın
   kalsın, yatay sürükleme kameraya gelsin — yoksa telefonda sahayı
   çevirmeye çalışırken sayfa kayıyor. */
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.1rem;
  margin: 0.4rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.82rem;
  color: #b9b4d6;
}
.legend li {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.legend i {
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
}

.hint {
  margin: 0.35rem 0 0;
  font-size: 0.78rem;
  color: #8d88ab;
}

svg.cevrilebilir {
  cursor: grab;
  touch-action: pan-y;
}
svg.cevriliyor {
  cursor: grabbing;
}
svg.cevrilebilir:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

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
