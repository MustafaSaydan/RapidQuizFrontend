/**
 * Animasyonlu pozisyonlar — veri biçimi ve sahneler.
 *
 * Sahneler **veridir, çizim değildir.** Her sahne oyuncuların zaman içindeki
 * konumlarını söyler; nasıl çizileceğine oynatıcı karar verir. Böylece aynı
 * dosya web'de SVG, Android'de Compose Canvas ile çizilebiliyor — hazır video
 * ya da GIF tutulsaydı iki platform için iki kez üretmek, barındırmak ve
 * telif sorununu çözmek gerekirdi.
 *
 * Koordinat kutusu statik diyagramlarla **aynıdır** (320×200, hücum soldan
 * sağa). 69 sorudaki diyagramlar bu kutuda çizilmişti; animasyonun onlarla
 * aynı görsel dili konuşması için kutu değiştirilmedi.
 *
 * Sahneler TFF Oyun Kuralları 2026/27 metnine dayanır. Kural metni kopyalanmaz;
 * durum kendi ifademizle kurulur, açıklama hangi maddeye dayandığını söyler.
 */

export interface Keyframe {
  /** Sahne başından beri geçen süre (ms). */
  t: number
  x: number
  y: number
}

export interface Actor {
  id: string
  kind: 'attack' | 'defence' | 'keeper' | 'ball'
  /** Forma numarası ya da rol kısaltması; boş bırakılabilir. */
  label?: string
  /** En az bir kare. Kareler arası doğrusal geçiş yapılır. */
  path: Keyframe[]
}

export interface Mark {
  kind: 'offside-line' | 'highlight' | 'note' | 'restart'
  /** offside-line için x; note ve restart için metnin konumu. */
  x?: number
  y?: number
  /** highlight bu aktörü takip eder. */
  actor?: string
  text?: string
  from: number
  to: number
}

/**
 * O anda saha üstünde görünecek işaretler.
 *
 * `hideHints` yardımcı hakem alıştırmasında açıktır ve İPUÇLARINI gizler:
 * ofsayt çizgisi, vurgu ve "Kalecinin görüş açısı kapalı" gibi yazılar
 * hakemin KARARINI söyler; kararı izleyenin kendisi vermeli.
 *
 * `restart` bunun DIŞINDADIR, alıştırmada da görünür. Oyunun nasıl yeniden
 * başladığı hakemin kararı değil, OYUNUN OLGUSUDUR — sahadaki yardımcı hakem
 * taç atışını kendi gözüyle görür. Gizlenince soru cevaplanamaz hale geliyor:
 * sahnede YÜKSEKLİK YOK, yani havadan gelen taç atışı yerde yuvarlanan pas
 * gibi çiziliyor. Ölçülmüş bir hatadır (02.01.2027, kullanıcının bildirimi:
 * "taçtan gelen topun, taç atışından geldiği belli olmuyor; faulde
 * kullanılıyor olarak değerlendirilebilir"). "Taçtan ofsayt olmaz" kuralını
 * bilen biri bile sahneye bakıp atışın taçtan geldiğini anlayamıyordu.
 */
export function marksAt(scene: Position, t: number, hideHints = false): Mark[] {
  return scene.marks.filter(
    (m) => t >= m.from && t <= m.to && (!hideHints || m.kind === 'restart'),
  )
}

export interface Position {
  id: string
  law: number
  title: string
  /** Oynatmadan önce "neye bak" diyen tek cümle. */
  brief: string
  durationMs: number
  actors: Actor[]
  marks: Mark[]
  question: string
  choices: string[]
  /** choices içindeki doğru şıkkın sırası (0 tabanlı). */
  answer: number
  explanation: string
  keywords: string[]
}

/** Sahne içinde t anındaki konum; kareler arası doğrusal. */
export function positionAt(actor: Actor, t: number): { x: number; y: number } {
  const path = actor.path
  if (path.length === 0) return { x: 0, y: 0 }
  if (t <= path[0].t) return { x: path[0].x, y: path[0].y }
  const last = path[path.length - 1]
  if (t >= last.t) return { x: last.x, y: last.y }

  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i]
    const b = path[i + 1]
    if (t >= a.t && t <= b.t) {
      // b.t === a.t olursa sıfıra bölmeyi önle: ilk kareyi döndür.
      const span = b.t - a.t
      const k = span === 0 ? 0 : (t - a.t) / span
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }
    }
  }
  return { x: last.x, y: last.y }
}

/**
 * Günün animasyonlu pozisyonu.
 *
 * Seçim sunucuda değil, istemcide yapılır: sahneler uygulama paketinin
 * içindedir, sunucuda karşılığı yoktur. Yöntem sunucudaki günlük seçimle
 * birebir aynıdır (`apps/gameplay/services/daily.py`): havuz kimliğin
 * özetine göre sıralanır — eklenme sırasıyla gitmesin diye — ve günün sıra
 * numarasının havuz boyuna göre kalanı alınır. Böylece web ile Android aynı
 * günde aynı pozisyonu gösterir; sunucuya sormaya gerek kalmaz.
 *
 * Gün, sunucunun verdiği ISO tarihtir (Türkiye saatiyle); istemcinin kendi
 * saati kullanılsaydı farklı saat diliminde açan kullanıcı başka bir gün
 * görürdü.
 */
export function dailyPosition(isoDate: string): Position | undefined {
  if (POSITIONS.length === 0) return undefined
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return undefined
  const ordinal = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000)
  const pool = [...POSITIONS].sort((a, b) => hash(a.id) - hash(b.id) || a.id.localeCompare(b.id))
  return pool[((ordinal % pool.length) + pool.length) % pool.length]
}

/**
 * Türkiye saatiyle bugünün ISO tarihi. Sunucu erişilemediğinde kullanılır;
 * Türkiye yıl boyunca UTC+3'tür ve yaz saati yoktur — sunucudaki kabulün
 * aynısı (`apps/gameplay/services/daily.py`).
 */
export function turkeyToday(now: Date = new Date()): string {
  return new Date(now.getTime() + 3 * 3_600_000).toISOString().slice(0, 10)
}

/** FNV-1a: kısa, taşınabilir ve Kotlin'de birebir aynısı yazılabilir. */
function hash(text: string): number {
  let value = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i)
    value = Math.imul(value, 0x01000193) >>> 0
  }
  return value
}

/**
 * Perspektif izdüşümü — "saha içi" görünümü.
 *
 * Kamera **yan çizginin arkasında ve yüksekte** durur, sahaya çaprazdan bakar.
 * Kamerayı kalenin arkasına koymak daha gösterişli olurdu ama işe yaramazdı:
 * orada hücum üçgeni (x 238–298) ekranın en uzak şeridine sıkışır ve 60
 * birimlik alan 20 piksele düşer — pozisyonun geçtiği yer okunmaz hale gelir.
 * Yandan bakınca sıkışan eksen sahanın **genişliği** olur; hücum yönü
 * (soldan sağa) ekranda yatay kalır, yani 69 statik diyagramla ve kuşbakışı
 * görünümle aynı dili konuşur.
 *
 * Derinlik ekrana doğrusal yayılır (`gy`), ölçek ise derinlikle azalır (`s`).
 * Gerçek perspektifte uzaklık da sıkışır; burada sıkıştırılmıyor çünkü
 * sahanın uzak yarısındaki oyuncular da okunabilir kalmalı. Eksenlere paralel
 * her çizgi bu izdüşümde düz çizgi olarak kalır — saha çizgileri, ofsayt
 * çizgisi ve kale bu yüzden poligonla çizilebiliyor.
 */
export const PERSPECTIVE = {
  /** Yakın (y=200) ve uzak (y=0) yan çizginin ekran yüksekliği. */
  groundNear: 198,
  groundFar: 46,
  /** Uzak kenarda ölçek bu kadar küçülür. */
  taper: 0.38,
  /** Yatay yayılma; 1 iken x ekseni birebir eşlenir. */
  spread: 0.97,
  /** Kaybolma noktasının ekran ortası. */
  centerX: 160,
  /** Oyuncunun yerden yüksekliği ve kale yüksekliği (plan birimi). */
  playerLift: 20,
  goalHeight: 30,
} as const

export interface Projected {
  x: number
  y: number
  /** Derinliğe göre ölçek: 1 en yakın, (1 - taper) en uzak. */
  s: number
}

/** Plan koordinatını (0–320, 0–200) perspektif ekran koordinatına çevirir. */
/** Kameranın sahayı çevirebileceği en büyük açı (radyan). */
export const CAMERA_MAX_YAW = (35 * Math.PI) / 180
/** Sahanın döndüğü eksen: saha alanının ortası. */
const PIVOT_X = 160
const PIVOT_Y = 100
/** Ekranda sahanın dikey ortası; uzaklaşma bu noktaya göre yapılır. */
const MID_Y = (PERSPECTIVE.groundNear + PERSPECTIVE.groundFar) / 2

/** Çerçevenin alt sınırı; saha bunun altına taşmamalı. */
const FRAME_BOTTOM = 208

/**
 * Saha dönünce köşeleri çerçeveyi taşıyor; bu oran onları içeride tutuyor.
 *
 * Açıyla orantılı düz bir oran YETMİYOR: taşma açıyla doğrusal artmıyor.
 * Onun yerine o açıda en aşağı düşen köşe hesaplanıp tam sığacak oran
 * bulunuyor — her açıda kendiliğinden doğru, elle ayar gerekmiyor.
 *
 * Üst kenarı ayrıca hesaplamaya gerek yok: alt ve üst taşma simetrik ve
 * üstte daha çok yer var (122 > 208-122).
 */
function fitFactor(yaw: number): number {
  const enAlt =
    PERSPECTIVE.groundFar +
    ((PERSPECTIVE.groundNear - PERSPECTIVE.groundFar) / 200) *
      (PIVOT_Y + 160 * Math.abs(Math.sin(yaw)) + 100 * Math.cos(yaw))
  return Math.min(1, (FRAME_BOTTOM - MID_Y) / (enAlt - MID_Y))
}

/**
 * Plan koordinatını ekrana taşır. `yaw` sahayı dikey eksen etrafında
 * çevirir: 0 iken sonuç eski `project` ile birebir aynıdır.
 *
 * Çevirme izdüşümden ÖNCE, plan düzleminde yapılıyor. Böylece derinlik
 * sıralaması, ölçek ve gölgeler kendiliğinden doğru kalıyor; izdüşüm
 * formülüne dokunmak gerekmedi.
 */
export function projectWith(x: number, y: number, yaw = 0): Projected {
  const p = PERSPECTIVE
  let px = x
  let py = y
  if (yaw !== 0) {
    const dx = x - PIVOT_X
    const dy = y - PIVOT_Y
    const c = Math.cos(yaw)
    const sn = Math.sin(yaw)
    px = PIVOT_X + dx * c - dy * sn
    py = PIVOT_Y + dx * sn + dy * c
  }
  // y=200 kameraya en yakın yan çizgi, y=0 en uzak.
  const d = 1 - py / 200
  let s = 1 - p.taper * d
  let sx = p.centerX + (px - 160) * s * p.spread
  let sy = p.groundNear - (p.groundNear - p.groundFar) * d
  if (yaw !== 0) {
    const k = fitFactor(yaw)
    sx = p.centerX + (sx - p.centerX) * k
    sy = MID_Y + (sy - MID_Y) * k
    s *= k
  }
  return { x: sx, y: sy, s }
}

export function project(x: number, y: number): Projected {
  return projectWith(x, y, 0)
}

/** Eksenlere paralel bir dikdörtgenin perspektifteki dört köşesi. */
export function projectRect(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): Projected[] {
  return [project(x0, y0), project(x1, y0), project(x1, y1), project(x0, y1)]
}

export const POSITIONS: Position[] = [
  {
    id: 'poz-11-1',
    law: 11,
    title: 'Savunmacı topu bilerek oynarsa',
    brief: 'Ofsayt konumundaki 9 numaraya top, savunmacının ayağından geliyor. Savunmacının hareketine bak.',
    durationMs: 3600,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 150, y: 60 },
          { t: 900, x: 168, y: 66 },
          { t: 3600, x: 185, y: 72 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 250, y: 100 },
          { t: 1700, x: 252, y: 102 },
          { t: 2600, x: 262, y: 110 },
          { t: 3600, x: 266, y: 118 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 228, y: 142 },
          { t: 800, x: 226, y: 138 },
          { t: 1700, x: 230, y: 136 },
          { t: 3600, x: 236, y: 132 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 212, y: 44 },
          { t: 3600, x: 220, y: 52 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 2600, x: 288, y: 100 },
          { t: 3600, x: 284, y: 104 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 158, y: 64 },
          { t: 800, x: 224, y: 136 },
          { t: 1100, x: 228, y: 138 },
          { t: 1700, x: 250, y: 104 },
          { t: 2600, x: 264, y: 112 },
          { t: 3600, x: 304, y: 100 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 212, from: 0, to: 900 },
      { kind: 'note', x: 160, y: 20, text: '9 numara ofsayt konumunda', from: 0, to: 900 },
      { kind: 'highlight', actor: 'd1', from: 1000, to: 1800 },
      { kind: 'note', x: 120, y: 20, text: '4 numara topu kontrol edip oynuyor', from: 1000, to: 1800 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Gol geçerli — ofsayt ihlali yok',
      'Ofsayt; endirekt serbest vuruş',
      'Ofsayt; direkt serbest vuruş',
      'Hakem topu hakem atışıyla başlatır',
    ],
    answer: 0,
    explanation:
      'Ofsayt konumundaki bir oyuncu, topla **bilerek oynamış** bir rakipten topu alırsa bulunduğu konumdan avantaj elde etmiş sayılmaz. Burada 4 numara topu görüyor, top hızlı gelmiyor ve vücudunu ayarlayacak zamanı var — bu bir kontrol, yani bilerek oynama. Pasın hatalı çıkmış olması bunu değiştirmez. Gol geçerlidir. (Kural 11, "Oyuna müdahil olma" ve "bilerek oynama" ölçütleri.)',
    keywords: ['ofsayt', 'bilerek oynama', 'kontrol', 'hatalı pas', 'gol geçerli'],
  },

  {
    id: 'poz-11-2',
    law: 11,
    title: 'Kurtarmadan dönen top',
    brief: 'Aynı konum, ama top 9 numaraya kalecinin kurtarışından geliyor. Fark burada.',
    durationMs: 3400,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 196, y: 70 },
          { t: 700, x: 206, y: 74 },
          { t: 3400, x: 216, y: 78 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 250, y: 118 },
          { t: 1500, x: 254, y: 116 },
          { t: 2400, x: 262, y: 120 },
          { t: 3400, x: 268, y: 124 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 232, y: 60 },
          { t: 3400, x: 240, y: 70 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 226, y: 150 },
          { t: 3400, x: 240, y: 146 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 1100, x: 288, y: 96 },
          { t: 1500, x: 284, y: 92 },
          { t: 2400, x: 286, y: 98 },
          { t: 3400, x: 288, y: 100 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 204, y: 74 },
          { t: 1100, x: 282, y: 92 },
          { t: 1500, x: 284, y: 94 },
          { t: 2400, x: 264, y: 122 },
          { t: 3400, x: 302, y: 104 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 232, from: 0, to: 800 },
      { kind: 'note', x: 150, y: 20, text: '9 numara ofsayt konumunda', from: 0, to: 800 },
      { kind: 'highlight', actor: 'gk', from: 1000, to: 1700 },
      { kind: 'note', x: 150, y: 20, text: 'Kaleci kurtarıyor', from: 1000, to: 1700 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli — kaleciden dönen topta ofsayt olmaz',
      'Gol geçerli — 9 numara topa ilk dokunan değil',
      'Köşe vuruşu',
    ],
    answer: 0,
    explanation:
      'Kurtarma, bilerek oynama değildir. Kural, ofsayt konumundaki oyuncunun **kurtarmadan** dönen topla oynaması durumunda bulunduğu konumdan avantaj elde etmiş sayılacağını açıkça söyler. "Kurtarma", kaleye giden ya da kaleye çok yakın geçen bir topun durdurulması veya durdurulmaya çalışılmasıdır. Ofsayt ihlali vardır; ihlalin yapıldığı noktadan **endirekt** serbest vuruş verilir. (Kural 11.)',
    keywords: ['ofsayt', 'kurtarma', 'kaleci', 'avantaj elde etme', 'endirekt'],
  },

  {
    id: 'poz-11-3',
    law: 11,
    title: 'Direkten dönen top',
    brief: 'Şut direğe çarpıyor, top ofsayt konumundaki oyuncuya düşüyor.',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 200, y: 130 },
          { t: 600, x: 210, y: 128 },
          { t: 3200, x: 222, y: 126 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 258, y: 74 },
          { t: 1400, x: 262, y: 78 },
          { t: 2300, x: 268, y: 80 },
          { t: 3200, x: 272, y: 84 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 240, y: 110 },
          { t: 3200, x: 250, y: 104 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 234, y: 150 },
          { t: 3200, x: 246, y: 144 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 1400, x: 292, y: 110 },
          { t: 3200, x: 290, y: 104 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 208, y: 128 },
          { t: 1100, x: 300, y: 80 },
          { t: 1400, x: 298, y: 80 },
          { t: 2300, x: 270, y: 82 },
          { t: 3200, x: 304, y: 104 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 240, from: 0, to: 700 },
      { kind: 'note', x: 150, y: 20, text: '9 numara ofsayt konumunda', from: 0, to: 700 },
      { kind: 'note', x: 160, y: 20, text: 'Top direkten dönüyor', from: 1000, to: 1800 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli — direkten dönen top oyunu yeniden başlatır',
      'Köşe vuruşu',
      'Hakem atışı',
    ],
    answer: 0,
    explanation:
      'Top kale direğinden, üst direkten, bir maç görevlisinden ya da rakipten döndüğünde, ofsayt konumundaki oyuncunun topla oynaması **bulunduğu konumdan avantaj elde etme** sayılır. Direk topu "yeniden başlatmaz"; ofsayt konumu, topun takım arkadaşı tarafından oynandığı andaki konuma göre belirlenmiştir ve geçerliliğini korur. Endirekt serbest vuruş verilir. (Kural 11.)',
    keywords: ['ofsayt', 'direk', 'geri sekme', 'avantaj elde etme', 'üst direk'],
  },

  {
    id: 'poz-11-4',
    law: 11,
    title: 'Taç atışından gelen top',
    brief: 'Top doğrudan taç atışından geliyor. Oyuncunun konumuna değil, topun nereden geldiğine bak.',
    durationMs: 3000,
    actors: [
      {
        // Atışı kullanan: TAÇ ÇİZGİSİNİN ÜSTÜNDE ve atış anına kadar
        // kıpırdamıyor; atıştan sonra sahaya giriyor. Eskiden çizginin 6
        // birim içindeydi ve ayağının dibindeki topla duran bir oyuncu gibi
        // görünüyordu — serbest vuruştan ayırt edilemiyordu.
        //
        // YAKIN çizgi (y=200) seçildi, uzak çizgi (y=0) değil: kuşbakışında
        // figür merkezine çizilir, y=0'da gövdenin yarısı çerçevenin dışında
        // kalıp kesiliyordu (ölçüldü). Aşağıda 12 birimlik pay var, üstte
        // yok. Üstelik yakın kenar perspektifte en büyük ölçekte çizilir,
        // yani atış en okunaklı yerde geçiyor. Kutu sınırı y <= 200 olduğu
        // için çizginin dışına çıkılamıyor (positions.spec.ts); olguyu asıl
        // söyleyen şey `restart` rozetidir.
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 212, y: 200 },
          { t: 500, x: 212, y: 200 },
          { t: 1200, x: 213, y: 192 },
          { t: 3000, x: 218, y: 182 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 264, y: 104 },
          { t: 1200, x: 266, y: 108 },
          { t: 2100, x: 270, y: 114 },
          { t: 3000, x: 276, y: 120 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 244, y: 84 },
          { t: 3000, x: 256, y: 92 },
        ],
      },
      {
        // Atış koridorunun DIŞINA alındı: eski yerinde (238,140) top tam
        // yanından geçiyordu ve dokunmuş gibi duruyordu. Ofsayt çizgisini
        // hâlâ 4 numara belirliyor (x=244 > 236).
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 236, y: 62 },
          { t: 3000, x: 246, y: 68 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 3000, x: 288, y: 102 },
        ],
      },
      {
        // Top atış anına kadar çizginin üstünde, atıcının yanında durur;
        // sahaya DIŞARIDAN girer. Çizgi üstünden başlayan top, sahnede
        // yükseklik olmasa bile "bu bir taç atışı" demenin tek hareketli
        // yoludur.
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 216, y: 200 },
          { t: 500, x: 216, y: 200 },
          { t: 1200, x: 264, y: 106 },
          { t: 2100, x: 272, y: 116 },
          { t: 3000, x: 304, y: 100 },
        ],
      },
    ],
    marks: [
      // Rozet ipucu DEĞİL, olgu: alıştırmada da görünür (marksAt).
      { kind: 'restart', x: 10, y: 17, text: 'Taç atışı', from: 0, to: 1400 },
      { kind: 'offside-line', x: 244, from: 0, to: 800 },
      { kind: 'note', x: 140, y: 36, text: '9 numara ofsayt konumunda', from: 0, to: 1200 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Gol geçerli — taç atışından ofsayt ihlali olmaz',
      'Ofsayt; endirekt serbest vuruş',
      'Ofsayt; atış tekrarlanır',
      'Gol geçerli, ama 9 numaraya ihtar verilir',
    ],
    answer: 0,
    explanation:
      'Oyuncu topu doğrudan **taç atışı**, kale vuruşu veya köşe vuruşu yoluyla alırsa ofsayt ihlali yoktur. Oyuncunun ofsayt konumunda bulunması burada sonucu değiştirmez. Gol geçerlidir. (Kural 11, "İhlal Olmaması".)',
    keywords: ['ofsayt', 'taç atışı', 'kale vuruşu', 'köşe vuruşu', 'ihlal yok'],
  },

  {
    id: 'poz-11-5',
    law: 11,
    title: 'Topa dokunmadan ofsayt',
    brief: 'Şut uzaktan geliyor, 9 numara topa hiç dokunmuyor. Kalecinin görüş açısına bak.',
    durationMs: 3000,
    /**
     * Geometri 02.01.2027'de yeniden kuruldu: 9 numara kalecinin görüş
     * doğrusunun 22 birim DIŞINDA duruyordu, yani hiçbir şeyi kapatmıyordu
     * (kullanıcının bildirimi: "net şekilde açıyı kapattığı belli olmuyor").
     * Alıştırmada yazılar gizlendiği için bunu söyleyen tek şey sahnenin
     * kendisi; şimdi üç şey birlikte söylüyor:
     *   1. 9 numara şutçu ile kaleci arasındaki DOĞRUNUN ÜSTÜNDE duruyor
     *      (204,126 → 291,104 doğrusu x=271'de y≈109; 9 numara 271,108'de).
     *   2. Kaleciye 20 birim kadar yakın — kutu sınırı olan 19'un hemen
     *      üstü (positions.spec.ts oyuncuların üst üste binmesini yasaklar).
     *   3. Kaleci top 9 numarayı GEÇENE KADAR hiç kıpırdamıyor, sonra geç
     *      kalmış bir hamle yapıyor. Eskiden baştan sona topu izliyormuş
     *      gibi süzülüyordu; göremediği anlaşılmıyordu.
     */
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 204, y: 126 },
          { t: 600, x: 212, y: 125 },
          { t: 3000, x: 216, y: 124 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 271, y: 108 },
          { t: 1600, x: 271, y: 108 },
          { t: 3000, x: 270, y: 102 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 244, y: 134 },
          { t: 3000, x: 252, y: 130 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 240, y: 86 },
          { t: 3000, x: 250, y: 92 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 291, y: 104 },
          { t: 1300, x: 291, y: 104 },
          { t: 1700, x: 296, y: 112 },
          { t: 3000, x: 298, y: 114 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 211, y: 125 },
          { t: 1200, x: 262, y: 120 },
          { t: 1500, x: 302, y: 112 },
          { t: 3000, x: 306, y: 110 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 244, from: 0, to: 900 },
      { kind: 'note', x: 120, y: 20, text: '9 numara ofsayt konumunda', from: 0, to: 900 },
      { kind: 'highlight', actor: 'a2', from: 900, to: 1800 },
      { kind: 'note', x: 76, y: 20, text: 'Kalecinin görüş açısı kapalı', from: 900, to: 1800 },
      { kind: 'note', x: 104, y: 20, text: 'Kaleci topu geç gördü', from: 1800, to: 3000 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli — 9 numara topa dokunmadı',
      'Gol geçerli, 9 numaraya ihtar verilir',
      'Kale vuruşu',
    ],
    answer: 0,
    explanation:
      'Oyuna müdahil olmak için topa dokunmak gerekmez. Ofsayt konumundaki oyuncu, **rakibinin görüş açısını açıkça kapatarak** topla oynamasını veya oynayabilmesini engellerse rakip oyuncuya müdahale etmiş olur. Burada kaleci topu göremiyor; ofsayt ihlali vardır ve ihlalin yapıldığı noktadan endirekt serbest vuruş verilir. (Kural 11, "Ofsayt İhlali".)',
    keywords: ['ofsayt', 'rakibe müdahale', 'görüş açısı', 'kaleci', 'endirekt'],
  },

  {
    id: 'poz-11-6',
    law: 11,
    title: 'Önce faul mu, önce ofsayt mı?',
    brief: 'Ofsayt konumundaki 9 numara topa koşuyor. Faulün topla oynamadan önce mi sonra mı olduğuna bak.',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 186, y: 124 },
          { t: 700, x: 196, y: 126 },
          { t: 3200, x: 206, y: 128 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 254, y: 78 },
          { t: 1400, x: 258, y: 86 },
          { t: 1700, x: 258, y: 88 },
          { t: 3200, x: 257, y: 92 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 232, y: 52 },
          { t: 1400, x: 246, y: 70 },
          { t: 1700, x: 246, y: 72 },
          { t: 3200, x: 246, y: 74 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 230, y: 140 },
          { t: 3200, x: 240, y: 136 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 3200, x: 288, y: 102 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 194, y: 126 },
          { t: 1400, x: 262, y: 92 },
          { t: 1700, x: 264, y: 94 },
          { t: 3200, x: 266, y: 96 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 232, from: 0, to: 800 },
      { kind: 'note', x: 118, y: 20, text: '9 numara ofsayt konumunda', from: 0, to: 800 },
      { kind: 'highlight', actor: 'd1', from: 1300, to: 2100 },
      { kind: 'note', x: 64, y: 20, text: 'Topla oynamadan faul yapılıyor', from: 1300, to: 2300 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Penaltı vuruşu',
      'Ofsayt; endirekt serbest vuruş',
      'Direkt serbest vuruş, ceza alanının dışından',
      'Oyun devam eder',
    ],
    answer: 0,
    explanation:
      'Topla oynama niyetiyle topa doğru hareket eden ofsayt konumundaki oyuncuya, **topla oynamadan ya da oynamaya teşebbüs etmeden ve rakibiyle top için mücadeleye girmeden önce** faul yapılırsa, faul ofsayt ihlalinden önce gerçekleştiği için faul ile cezalandırılır. Faul savunma yapan takımın ceza alanı içinde olduğu için penaltı vuruşu verilir. Sıra tersi olsaydı — oyuncu topla oynarken ya da mücadele ederken faul yapılsaydı — karar ofsayt olurdu. (Kural 11.)',
    keywords: ['ofsayt', 'faul', 'sıralama', 'penaltı vuruşu', 'ceza alanı'],
  },

  {
    id: 'poz-11-7',
    law: 11,
    title: 'Pas anındaki konum',
    brief: 'Gözünü topun oynandığı ana dik; 9 numara o anda nerede?',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 196, y: 150 },
          { t: 800, x: 206, y: 148 },
          { t: 3200, x: 216, y: 146 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 238, y: 100 },
          { t: 800, x: 244, y: 100 },
          { t: 1800, x: 266, y: 98 },
          { t: 3200, x: 276, y: 96 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 250, y: 128 },
          { t: 3200, x: 258, y: 124 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 246, y: 72 },
          { t: 3200, x: 254, y: 76 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 1800, x: 291, y: 102 },
          { t: 3200, x: 293, y: 112 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 204, y: 148 },
          { t: 800, x: 206, y: 146 },
          { t: 1800, x: 266, y: 100 },
          { t: 3200, x: 304, y: 98 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 250, from: 600, to: 1300 },
      { kind: 'note', x: 86, y: 20, text: 'Pas anı: 9 numara çizginin gerisinde', from: 600, to: 1400 },
      { kind: 'note', x: 118, y: 20, text: 'Topu önde alıyor', from: 1600, to: 2400 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Gol geçerli — konum pas anına göre belirlenir',
      'Ofsayt; endirekt serbest vuruş',
      'Ofsayt; topu aldığı nokta esas alınır',
      'Hakem atışı',
    ],
    answer: 0,
    explanation:
      'Ofsayt konumu, **takım arkadaşının topla oynadığı veya topa dokunduğu anda** değerlendirilir; oyuncunun topu aldığı an değil. Pas anında 9 numara toptan ve sondan ikinci rakip oyuncudan daha ileride değildir, yani ofsayt konumunda bulunmuyor. Topu sonradan daha ileride alması sonucu değiştirmez; ofsayt ihlali yoktur. (Kural 11, "Ofsayt Pozisyonu".)',
    keywords: ['ofsayt', 'pas anı', 'sondan ikinci rakip', 'konum', 'gol geçerli'],
  },

  {
    id: 'poz-11-8',
    law: 11,
    title: 'Hizada olmak',
    brief: 'Pas anında 9 numara ile 4 numaranın derinliğini karşılaştır.',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 176, y: 120 },
          { t: 900, x: 184, y: 118 },
          { t: 3200, x: 200, y: 114 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 240, y: 70 },
          { t: 900, x: 248, y: 72 },
          { t: 1800, x: 266, y: 80 },
          { t: 3200, x: 278, y: 74 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 242, y: 130 },
          { t: 900, x: 248, y: 128 },
          { t: 1800, x: 258, y: 120 },
          { t: 3200, x: 268, y: 112 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 210, y: 40 },
          { t: 3200, x: 230, y: 50 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 292, y: 100 },
          { t: 3200, x: 294, y: 98 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 180, y: 122 },
          { t: 900, x: 186, y: 120 },
          { t: 1800, x: 266, y: 80 },
          { t: 2600, x: 290, y: 88 },
          { t: 3200, x: 302, y: 96 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 248, from: 700, to: 1500 },
      { kind: 'note', x: 96, y: 20, text: 'Pas anı: 9 numara 4 numarayla tam hizada', from: 700, to: 1600 },
      { kind: 'note', x: 120, y: 20, text: 'Hizada olmak ofsayt değildir', from: 1900, to: 3000 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Gol geçerli — hizada olmak ofsayt konumu değildir',
      'Ofsayt; endirekt serbest vuruş',
      'Ofsayt; 9 numara topu önde aldı',
      'Hakem atışı',
    ],
    answer: 0,
    explanation:
      'Ofsayt konumu için oyuncunun başının, gövdesinin veya ayaklarının herhangi bir kısmı **sondan ikinci rakipten daha ileride** olmalıdır. Hizada olmak "daha ileride" değildir. Pas anında 9 numara ile 4 numara aynı derinlikte olduğuna göre ofsayt konumu yoktur, gol geçerlidir. (Kural 11, "Ofsayt Pozisyonu".)',
    keywords: ['ofsayt', 'hiza', 'sondan ikinci rakip', 'ofsayt konumu', 'gol geçerli'],
  },

  {
    id: 'poz-11-9',
    law: 11,
    title: 'Topu geriden almak',
    brief: 'Pas anında topun nerede olduğuna bak, savunmanın nerede olduğuna değil.',
    durationMs: 3000,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 266, y: 58 },
          { t: 800, x: 272, y: 62 },
          { t: 3000, x: 292, y: 56 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 226, y: 112 },
          { t: 800, x: 230, y: 110 },
          { t: 1700, x: 252, y: 104 },
          { t: 3000, x: 270, y: 82 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 218, y: 150 },
          { t: 3000, x: 236, y: 140 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 200, y: 30 },
          { t: 3000, x: 214, y: 44 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 292, y: 100 },
          { t: 3000, x: 290, y: 96 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 270, y: 60 },
          { t: 800, x: 274, y: 64 },
          { t: 1700, x: 252, y: 104 },
          { t: 2300, x: 268, y: 84 },
          { t: 3000, x: 298, y: 96 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 218, from: 600, to: 1400 },
      { kind: 'note', x: 86, y: 20, text: 'Pas anında top 9 numaranın ÖNÜNDE', from: 600, to: 1500 },
      { kind: 'note', x: 96, y: 20, text: 'Toptan geride olan ofsayt konumunda olamaz', from: 1800, to: 2900 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Gol geçerli — 9 numara pas anında toptan geride',
      'Ofsayt; 9 numara savunmanın önünde',
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli, ama 7 numara ofsayt konumundaydı',
    ],
    answer: 0,
    explanation:
      'Ofsayt konumunda olmak için oyuncunun hem **toptan** hem de **sondan ikinci rakipten** daha ileride olması gerekir. 9 numara savunmacıların önünde olsa da pas anında topun gerisindedir; iki şart birlikte sağlanmadığı için ofsayt konumu yoktur. Geriye oynanan topta ofsayt olmaz. (Kural 11, "Ofsayt Pozisyonu".)',
    keywords: ['ofsayt', 'geri pas', 'toptan geride', 'ofsayt konumu', 'gol geçerli'],
  },

  {
    id: 'poz-11-10',
    law: 11,
    title: 'Savunmacının kurtarışından dönen top',
    brief: 'Topu çizgiden çıkaran savunmacının ne yaptığına dikkat et: kontrol mü, kurtarış mı?',
    durationMs: 3400,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 232, y: 118 },
          { t: 700, x: 240, y: 116 },
          { t: 3400, x: 252, y: 112 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 284, y: 80 },
          { t: 700, x: 286, y: 78 },
          { t: 1600, x: 288, y: 82 },
          { t: 2400, x: 291, y: 86 },
          { t: 3400, x: 293, y: 88 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 296, y: 122 },
          { t: 1400, x: 296, y: 116 },
          { t: 3400, x: 296, y: 120 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 248, y: 150 },
          { t: 3400, x: 262, y: 140 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 270, y: 112 },
          { t: 1400, x: 274, y: 108 },
          { t: 3400, x: 276, y: 106 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 236, y: 118 },
          { t: 700, x: 240, y: 116 },
          { t: 1400, x: 295, y: 116 },
          { t: 2000, x: 291, y: 96 },
          { t: 2400, x: 291, y: 86 },
          { t: 3400, x: 300, y: 94 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 274, from: 500, to: 1300 },
      { kind: 'note', x: 96, y: 20, text: 'Şut anı: 9 numara çizginin önünde', from: 500, to: 1400 },
      { kind: 'highlight', actor: 'd1', from: 1300, to: 2100 },
      { kind: 'note', x: 86, y: 20, text: '4 numara bilinçli KURTARIŞ yapıyor', from: 1400, to: 2300 },
      { kind: 'note', x: 76, y: 20, text: 'Kurtarıştan dönen top ofsaytı silmez', from: 2500, to: 3400 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli — top savunmacıdan döndü',
      'Köşe vuruşu',
      'Gol geçerli; 4 numara topu oynadı, ofsayt silindi',
    ],
    answer: 0,
    explanation:
      'Rakibin topu **bilinçli olarak oynaması** ofsayt konumundaki oyuncunun durumunu sıfırlar; ancak **bilinçli kurtarış** bunun dışındadır. 4 numara şutu çizgi üzerinde kurtarmıştır, topu oynamayı seçmemiştir. Dönen topu ofsayt konumundaki 9 numara oynadığı için ihlal vardır. (Kural 11, "Ofsayt İhlali".)',
    keywords: ['ofsayt', 'bilinçli kurtarış', 'dönen top', 'endirekt serbest vuruş'],
  },

  {
    id: 'poz-11-11',
    law: 11,
    title: 'Rakipten seken top',
    brief: 'Savunmacı topu oynamayı seçti mi, yoksa top ona mı çarptı?',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 188, y: 60 },
          { t: 800, x: 196, y: 64 },
          { t: 3200, x: 214, y: 74 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 262, y: 116 },
          { t: 800, x: 266, y: 114 },
          { t: 2000, x: 272, y: 110 },
          { t: 3200, x: 278, y: 120 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 236, y: 92 },
          { t: 1500, x: 240, y: 96 },
          { t: 3200, x: 246, y: 104 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 222, y: 150 },
          { t: 3200, x: 238, y: 142 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 292, y: 100 },
          { t: 3200, x: 288, y: 102 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 192, y: 62 },
          { t: 800, x: 198, y: 66 },
          { t: 1500, x: 240, y: 94 },
          { t: 2000, x: 272, y: 110 },
          { t: 3200, x: 300, y: 108 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 236, from: 600, to: 1400 },
      { kind: 'note', x: 96, y: 20, text: 'Pas anı: 9 numara çizginin önünde', from: 600, to: 1400 },
      { kind: 'highlight', actor: 'd1', from: 1400, to: 2000 },
      { kind: 'note', x: 86, y: 20, text: 'Top 4 numaraya çarpıp sekiyor — kontrol yok', from: 1500, to: 2400 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli — top savunmacıya değdi, ofsayt silindi',
      'Hakem atışı',
      'Gol geçerli; sekme kasıtsızdı, ihlal oluşmaz',
    ],
    answer: 0,
    explanation:
      'Ofsayt konumundaki oyuncunun durumu yalnızca rakip topu **bilinçli olarak oynarsa** sıfırlanır. Topun savunmacıya çarpıp sekmesi bilinçli oynama değildir; savunmacı topu oynamayı seçmemiş, top ona gelmiştir. Sekme ofsayt konumunu silmez, ihlal vardır. (Kural 11, "Ofsayt İhlali".)',
    keywords: ['ofsayt', 'sekme', 'bilinçli oynama', 'endirekt serbest vuruş'],
  },

  {
    id: 'poz-11-12',
    law: 11,
    title: 'Ofsayt konumunda ama oyuna karışmıyor',
    brief: '9 numara ofsayt konumunda. Topa, rakibe ya da kalecinin görüşüne karışıyor mu?',
    durationMs: 3400,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 214, y: 150 },
          { t: 900, x: 226, y: 148 },
          { t: 2000, x: 262, y: 142 },
          { t: 3400, x: 284, y: 146 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 268, y: 24 },
          { t: 3400, x: 276, y: 20 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 246, y: 96 },
          { t: 3400, x: 258, y: 104 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 236, y: 172 },
          { t: 3400, x: 256, y: 160 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 292, y: 100 },
          { t: 2400, x: 290, y: 112 },
          { t: 3400, x: 288, y: 120 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 218, y: 152 },
          { t: 900, x: 230, y: 150 },
          { t: 2000, x: 262, y: 142 },
          { t: 3400, x: 298, y: 132 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 246, from: 700, to: 1500 },
      { kind: 'note', x: 96, y: 20, text: 'Pas anı: 9 numara ofsayt konumunda', from: 700, to: 1500 },
      { kind: 'highlight', actor: 'a1', from: 1700, to: 2600 },
      { kind: 'note', x: 76, y: 20, text: 'Topu uzak taraftaki 7 numara alıyor', from: 1700, to: 2600 },
      { kind: 'note', x: 66, y: 20, text: '9 numara topa da kaleciye de karışmıyor', from: 2800, to: 3400 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Gol geçerli — ofsayt konumu tek başına ihlal değildir',
      'Ofsayt; 9 numara ofsayt konumundaydı',
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli, ama 9 numara oyundan çıkarılır',
    ],
    answer: 0,
    explanation:
      'Ofsayt konumunda bulunmak **tek başına ihlal değildir**. İhlal ancak oyuncu aktif oyuna karışırsa oluşur: topu oynayarak, bir rakibi etkileyerek ya da o konumdan avantaj sağlayarak. 9 numara topa dokunmuyor, kalecinin görüş açısını kapatmıyor ve hiçbir rakiple mücadele etmiyor. Gol geçerlidir. (Kural 11, "Ofsayt İhlali".)',
    keywords: ['ofsayt', 'aktif oyuna karışmak', 'ofsayt konumu', 'gol geçerli'],
  },

  {
    id: 'poz-11-13',
    law: 11,
    title: 'Topu önde alıp oynamak',
    brief: 'Pas anındaki konuma bak, sonra topa kimin dokunduğuna.',
    durationMs: 3000,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 196, y: 130 },
          { t: 800, x: 204, y: 128 },
          { t: 3000, x: 222, y: 122 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 256, y: 80 },
          { t: 800, x: 262, y: 82 },
          { t: 1800, x: 272, y: 78 },
          { t: 3000, x: 282, y: 70 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 240, y: 118 },
          { t: 800, x: 244, y: 116 },
          { t: 3000, x: 258, y: 110 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 224, y: 46 },
          { t: 3000, x: 240, y: 56 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 292, y: 100 },
          { t: 3000, x: 290, y: 102 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 200, y: 132 },
          { t: 800, x: 206, y: 130 },
          { t: 1800, x: 272, y: 78 },
          { t: 3000, x: 300, y: 92 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 244, from: 600, to: 1400 },
      { kind: 'note', x: 96, y: 20, text: 'Pas anı: 9 numara çizginin önünde', from: 600, to: 1500 },
      { kind: 'note', x: 116, y: 20, text: 'Topu oynayan da o', from: 1900, to: 2900 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Ofsayt; endirekt serbest vuruş',
      'Gol geçerli — 9 numara topu pastan sonra aldı',
      'Gol geçerli; 4 numara geç çıktı',
      'Hakem atışı',
    ],
    answer: 0,
    explanation:
      'Pas anında 9 numara hem toptan hem de sondan ikinci rakipten daha ileridedir, yani **ofsayt konumundadır**. Ardından topu oynayarak aktif oyuna karışmıştır; bu, ofsayt ihlalinin en düz hâlidir. Karar, ihlalin olduğu yerden rakip takım lehine endirekt serbest vuruştur. (Kural 11, "Ofsayt İhlali".)',
    keywords: ['ofsayt', 'ofsayt konumu', 'topu oynamak', 'endirekt serbest vuruş'],
  },

  {
    id: 'poz-13-1',
    law: 13,
    title: 'Endirekt vuruş doğrudan kaleye girerse',
    brief: 'Endirekt serbest vuruş barajı aşıp ağlara gidiyor; top kimseye değmiyor.',
    durationMs: 2600,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 224, y: 100 },
          { t: 400, x: 228, y: 102 },
          { t: 2600, x: 232, y: 104 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [{ t: 0, x: 262, y: 80 }],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [{ t: 0, x: 262, y: 100 }],
      },
      {
        id: 'd3',
        kind: 'defence',
        label: '6',
        path: [{ t: 0, x: 262, y: 120 }],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 1200, x: 288, y: 112 },
          { t: 2600, x: 288, y: 114 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 232, y: 100 },
          { t: 400, x: 234, y: 98 },
          { t: 900, x: 272, y: 62 },
          { t: 1500, x: 304, y: 90 },
          { t: 2600, x: 308, y: 94 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 92, y: 20, text: 'Endirekt serbest vuruş', from: 0, to: 900 },
      { kind: 'note', x: 104, y: 20, text: 'Top kimseye değmedi', from: 1000, to: 2200 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Kale vuruşu',
      'Gol geçerli',
      'Vuruş tekrarlanır',
      'Köşe vuruşu',
    ],
    answer: 0,
    explanation:
      'Endirekt serbest vuruş doğrudan rakip takımın kalesine girerse gol geçerli olmaz; **kale vuruşu** verilir. Direkt serbest vuruşta aynı top gol sayılırdı. Vuruş doğrudan takımın kendi kalesine girerse rakip takım lehine köşe vuruşu verilir. Hakem endirekt işaretini, top başka bir oyuncuya temas edene, oyun dışına çıkana ya da golün doğrudan atılamayacağı anlaşılana kadar sürdürür; işareti yapmaz ve top doğrudan kaleye girerse vuruş tekrarlanır. (Kural 13.)',
    keywords: ['endirekt serbest vuruş', 'kale vuruşu', 'doğrudan gol', 'hakem işareti', 'baraj'],
  },

  {
    id: 'poz-14-1',
    law: 14,
    title: 'Kaleci çizgiden çıktı, top ağlarda',
    brief: 'Topa vurulduğu anda kalecinin ayaklarının nerede olduğuna bak.',
    durationMs: 2800,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '10',
        path: [
          { t: 0, x: 238, y: 100 },
          { t: 900, x: 250, y: 100 },
          { t: 1200, x: 254, y: 100 },
          { t: 2800, x: 256, y: 100 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [{ t: 0, x: 230, y: 60 }],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [{ t: 0, x: 230, y: 140 }],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 296, y: 100 },
          { t: 900, x: 292, y: 98 },
          { t: 1200, x: 288, y: 96 },
          { t: 2800, x: 286, y: 86 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 258, y: 100 },
          { t: 1200, x: 258, y: 100 },
          { t: 1700, x: 304, y: 112 },
          { t: 2800, x: 308, y: 114 },
        ],
      },
    ],
    marks: [
      { kind: 'highlight', actor: 'gk', from: 1000, to: 1700 },
      { kind: 'note', x: 68, y: 20, text: 'Vuruş anında ayağı çizgide değil', from: 1000, to: 1700 },
      { kind: 'note', x: 118, y: 20, text: 'Top kaleye girdi', from: 1800, to: 2800 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Gol geçerli',
      'Penaltı tekrarlanır',
      'Penaltı tekrarlanır ve kaleciye ihtar verilir',
      'Endirekt serbest vuruş',
    ],
    answer: 0,
    explanation:
      'Topa vurulduğu anda savunma yapan kalecinin bir ayağının en azından bir kısmı kale çizgisine temas etmeli, çizgiyle aynı hizada ya da gerisinde olmalıdır; burada bu koşul ihlal edilmiştir. Ama sonuç nettir: **kaleci ihlal yaptığında top kaleye girerse gol geçerli sayılır.** Kalecinin ihlali yalnızca gol olmadığında sonuç doğurur. (Kural 14, özet tablo.)',
    keywords: ['penaltı vuruşu', 'kaleci', 'kale çizgisi', 'gol geçerli', 'özet tablo'],
  },

  {
    id: 'poz-14-2',
    law: 14,
    title: 'Kaleci çizgiden çıktı ve kurtardı',
    brief: 'Aynı ihlal, farklı sonuç: bu kez top kaleye girmiyor.',
    durationMs: 2800,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '10',
        path: [
          { t: 0, x: 238, y: 100 },
          { t: 900, x: 250, y: 100 },
          { t: 1200, x: 254, y: 100 },
          { t: 2800, x: 260, y: 104 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [{ t: 0, x: 230, y: 58 }],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [{ t: 0, x: 230, y: 142 }],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 296, y: 100 },
          { t: 900, x: 292, y: 104 },
          { t: 1200, x: 287, y: 108 },
          { t: 1500, x: 284, y: 112 },
          { t: 2800, x: 286, y: 112 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 258, y: 100 },
          { t: 1200, x: 258, y: 100 },
          { t: 1500, x: 282, y: 114 },
          { t: 2800, x: 268, y: 134 },
        ],
      },
    ],
    marks: [
      { kind: 'highlight', actor: 'gk', from: 1000, to: 1800 },
      { kind: 'note', x: 68, y: 20, text: 'Vuruş anında ayağı çizgide değil', from: 1000, to: 1600 },
      { kind: 'note', x: 108, y: 20, text: 'Kaleci kurtarıyor', from: 1700, to: 2500 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Penaltı tekrarlanır; kaleci uyarılır',
      'Oyun devam eder',
      'Penaltı tekrarlanır; kaleciye ihtar verilir',
      'Endirekt serbest vuruş',
    ],
    answer: 0,
    explanation:
      'Topun kaleye girmesi kalecinin ihlaliyle önlenirse **vuruş tekrarlanır.** Kalecinin ihlali vuruşun tekrarlanmasına yol açtığında kaleci oyundaki ilk ihlali için **uyarılır**; sonraki ihlali ya da ihlalleri için ihtar verilir. Top kaleye girmiş olsaydı aynı ihlalde gol geçerli sayılacaktı. (Kural 14.)',
    keywords: ['penaltı vuruşu', 'kaleci', 'kurtarış', 'vuruş tekrarı', 'uyarı'],
  },

  {
    id: 'poz-14-3',
    law: 14,
    title: 'Direkten dönen topu tekrar oynarsa',
    brief: 'Penaltı direğe çarpıp vuruşu yapan oyuncuya dönüyor. İkinci dokunuşa bak.',
    durationMs: 3400,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '10',
        path: [
          { t: 0, x: 240, y: 100 },
          { t: 900, x: 252, y: 100 },
          { t: 1200, x: 256, y: 100 },
          { t: 1900, x: 262, y: 96 },
          { t: 2400, x: 268, y: 92 },
          { t: 3400, x: 276, y: 92 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [{ t: 0, x: 228, y: 56 }],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [{ t: 0, x: 228, y: 144 }],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 296, y: 100 },
          { t: 1200, x: 294, y: 104 },
          { t: 1900, x: 290, y: 114 },
          { t: 3400, x: 288, y: 112 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 258, y: 100 },
          { t: 1200, x: 258, y: 100 },
          { t: 1500, x: 300, y: 80 },
          { t: 2400, x: 272, y: 90 },
          { t: 3400, x: 304, y: 104 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 112, y: 20, text: 'Top direkten dönüyor', from: 1300, to: 2100 },
      { kind: 'highlight', actor: 'a1', from: 2200, to: 2900 },
      { kind: 'note', x: 70, y: 20, text: 'Vuruşu yapan topa tekrar dokunuyor', from: 2200, to: 3000 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Endirekt serbest vuruş',
      'Gol geçerli',
      'Penaltı tekrarlanır',
      'Oyun devam eder',
    ],
    answer: 0,
    explanation:
      'Penaltı vuruşu yapıldıktan sonra, top **başka bir oyuncuya değmeden** vuruşu yapan oyuncu topa kasten tekrar dokunursa endirekt serbest vuruş verilir. Kale direği "başka bir oyuncu" değildir, bu yüzden ikinci dokunuş ihlaldir ve topun sonradan kaleye girmesi kararı değiştirmez. İkinci dokunuş elle yapılmışsa direkt serbest vuruş verilir. (Kural 14.)',
    keywords: ['penaltı vuruşu', 'çift dokunuş', 'kale direği', 'endirekt serbest vuruş', 'elle oynama'],
  },

  {
    id: 'poz-15-1',
    law: 15,
    title: 'Taç atışı doğrudan kaleye girerse',
    brief: 'Atış rakip kaleye doğru geliyor ve kimse topa dokunmuyor.',
    durationMs: 2600,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          // Atıcı YAKIN taç çizgisinin üstünde; poz-11-4 ile aynı düzeltme.
          { t: 0, x: 236, y: 200 },
          { t: 400, x: 236, y: 200 },
          { t: 2600, x: 239, y: 188 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 264, y: 56 },
          { t: 2600, x: 268, y: 62 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 244, y: 120 },
          { t: 2600, x: 250, y: 116 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 252, y: 142 },
          { t: 2600, x: 258, y: 138 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          // Top aşağıdan geldiği için kaleci yukarı açılıyor: "kimse
          // dokunmuyor" sahnesinde topun yanından geçmemeli.
          { t: 0, x: 290, y: 100 },
          { t: 1400, x: 288, y: 90 },
          { t: 2600, x: 286, y: 88 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 240, y: 200 },
          { t: 400, x: 240, y: 200 },
          { t: 700, x: 276, y: 164 },
          { t: 1400, x: 302, y: 104 },
          { t: 2600, x: 306, y: 100 },
        ],
      },
    ],
    marks: [
      { kind: 'restart', x: 10, y: 17, text: 'Taç atışı', from: 0, to: 1300 },
      { kind: 'note', x: 96, y: 36, text: 'Kimse topa dokunmuyor', from: 0, to: 1300 },
      { kind: 'note', x: 126, y: 20, text: 'Top kaleye girdi', from: 1400, to: 2600 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Kale vuruşu',
      'Gol geçerli',
      'Taç atışı tekrarlanır',
      'Köşe vuruşu',
    ],
    answer: 0,
    explanation:
      'Taç atışından **doğrudan gol atılamaz.** Top rakip takımın kalesine girerse kale vuruşu, atışı yapan takımın kalesine girerse rakip takım lehine köşe vuruşu verilir. Atışın usulüne uygun kullanılmış olması bunu değiştirmez. (Kural 15.)',
    keywords: ['taç atışı', 'doğrudan gol', 'kale vuruşu', 'köşe vuruşu', 'Kural 15'],
  },

  {
    id: 'poz-16-1',
    law: 16,
    title: 'Kale vuruşu kendi kalesine girerse',
    brief: 'Bu kez çizilen kale, vuruşu kullanan takımın kendi kalesi. Top nereye gidiyor?',
    durationMs: 2400,
    actors: [
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 280, y: 112 },
          { t: 900, x: 278, y: 110 },
          { t: 2400, x: 276, y: 106 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 258, y: 142 },
          { t: 2400, x: 254, y: 140 },
        ],
      },
      {
        id: 'a1',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 228, y: 70 },
          { t: 2400, x: 234, y: 76 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '11',
        path: [
          { t: 0, x: 224, y: 120 },
          { t: 2400, x: 230, y: 118 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 282, y: 112 },
          { t: 900, x: 282, y: 112 },
          { t: 1600, x: 304, y: 96 },
          { t: 2400, x: 308, y: 94 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 88, y: 20, text: 'Kale vuruşu — rakipler alan dışında', from: 0, to: 900 },
      { kind: 'highlight', actor: 'gk', from: 900, to: 1500 },
      { kind: 'note', x: 110, y: 20, text: 'Top kendi kalesine gidiyor', from: 1000, to: 2400 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Rakip takım lehine köşe vuruşu',
      'Rakip takım lehine gol',
      'Kale vuruşu tekrarlanır',
      'Hakem atışı',
    ],
    answer: 0,
    explanation:
      'Kale vuruşundan **sadece rakip takıma** doğrudan gol atılabilir. Top doğrudan vuruşu yapanın kendi kalesine girerse gol geçerli olmaz; rakip takım lehine **köşe vuruşu** verilir. Aynı sonuç taç atışında ve serbest vuruşlarda da geçerlidir. (Kural 16.)',
    keywords: ['kale vuruşu', 'kendi kalesi', 'köşe vuruşu', 'doğrudan gol', 'Kural 16'],
  },

  {
    id: 'poz-12-1',
    law: 12,
    title: 'Bariz gol şansı — hamle topa',
    brief: 'Kaleciyle buluşan hücum oyuncusuna ceza alanı içinde müdahale geliyor. Hamlenin nereye yapıldığına bak.',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 228, y: 100 },
          { t: 1200, x: 250, y: 100 },
          { t: 1800, x: 262, y: 102 },
          { t: 2200, x: 266, y: 106 },
          { t: 3200, x: 268, y: 112 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 210, y: 150 },
          { t: 3200, x: 222, y: 148 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 214, y: 122 },
          { t: 1200, x: 236, y: 116 },
          { t: 1800, x: 248, y: 116 },
          { t: 2200, x: 252, y: 120 },
          { t: 3200, x: 254, y: 126 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 236, y: 54 },
          { t: 3200, x: 246, y: 62 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 1800, x: 286, y: 96 },
          { t: 3200, x: 282, y: 92 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 236, y: 100 },
          { t: 1200, x: 258, y: 100 },
          { t: 1800, x: 266, y: 102 },
          { t: 2200, x: 268, y: 104 },
          { t: 3200, x: 272, y: 108 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 58, y: 20, text: 'Kaleciyle karşı karşıya — bariz gol şansı', from: 0, to: 1400 },
      { kind: 'highlight', actor: 'd1', from: 1500, to: 2400 },
      { kind: 'note', x: 74, y: 20, text: 'Müdahale topa yapılıyor', from: 1500, to: 2600 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Penaltı vuruşu; savunmacıya ihtar',
      'Penaltı vuruşu; savunmacı ihraç edilir',
      'Penaltı vuruşu; disiplin cezası yok',
      'Oyun devam eder',
    ],
    answer: 0,
    explanation:
      'Bir oyuncu **kendi ceza alanı içinde** rakibinin bariz gol atma şansını engeller ve hakem penaltı verirse, ihlal **topla oynamaya teşebbüs ya da top için mücadele** şeklindeyse oyuncuya ihtar verilir. Diğer bütün durumlarda — tutma, itme, çekme, topla oynama ihtimalinin olmaması — ihlali yapan ihraç edilmelidir. Buradaki hamle topa yapıldığı için karar penaltı vuruşu ve ihtardır. (Kural 12, "Bir Gole veya Bariz Gol Atma Şansına Engel Olmak".)',
    keywords: ['bariz gol şansı', 'DOGSO', 'penaltı vuruşu', 'ihtar', 'topla oynama teşebbüsü'],
  },

  {
    id: 'poz-12-2',
    law: 12,
    title: 'Bariz gol şansı — tutma',
    brief: 'Aynı durum, ama savunmacı topa değil formaya uzanıyor.',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 230, y: 96 },
          { t: 1200, x: 250, y: 98 },
          { t: 1800, x: 258, y: 100 },
          { t: 2600, x: 260, y: 102 },
          { t: 3200, x: 261, y: 104 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 212, y: 140 },
          { t: 3200, x: 222, y: 142 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 216, y: 82 },
          { t: 1200, x: 236, y: 84 },
          { t: 1800, x: 244, y: 86 },
          { t: 2600, x: 246, y: 88 },
          { t: 3200, x: 247, y: 90 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 240, y: 150 },
          { t: 3200, x: 250, y: 146 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 1800, x: 286, y: 98 },
          { t: 3200, x: 284, y: 96 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 238, y: 96 },
          { t: 1200, x: 256, y: 98 },
          { t: 1800, x: 262, y: 102 },
          { t: 3200, x: 266, y: 110 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 58, y: 20, text: 'Kaleciyle karşı karşıya — bariz gol şansı', from: 0, to: 1300 },
      { kind: 'highlight', actor: 'd1', from: 1400, to: 2400 },
      { kind: 'note', x: 84, y: 20, text: 'Savunmacı formadan tutuyor', from: 1400, to: 2600 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Penaltı vuruşu; savunmacı ihraç edilir',
      'Penaltı vuruşu; savunmacıya ihtar',
      'Direkt serbest vuruş; savunmacıya ihtar',
      'Penaltı vuruşu; disiplin cezası yok',
    ],
    answer: 0,
    explanation:
      'Ceza alanı içinde bariz gol atma şansının engellenmesinde ayrım tek bir soruya dayanır: ihlal **topla oynamaya teşebbüs ya da top için mücadele** midir? Tutma, itme ve çekme bu kapsamda değildir — topla oynama ihtimali yoktur. Bu yüzden karar penaltı vuruşu ve **ihraçtır**. Hamle topa yapılsaydı ihtar yeterdi; bir önceki sahneyle farkı yalnızca budur. (Kural 12.)',
    keywords: ['bariz gol şansı', 'tutma', 'penaltı vuruşu', 'ihraç', 'kırmızı kart'],
  },

  {
    id: 'poz-12-3',
    law: 12,
    title: 'Topu elle çıkaran savunmacı',
    brief: 'Kaleci geçildi, top kaleye gidiyor. Çizgi üstündeki savunmacının koluna bak.',
    durationMs: 3000,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 248, y: 110 },
          { t: 1400, x: 256, y: 112 },
          { t: 3000, x: 262, y: 116 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 236, y: 70 },
          { t: 3000, x: 240, y: 76 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 294, y: 96 },
          { t: 1700, x: 294, y: 94 },
          { t: 3000, x: 293, y: 92 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 254, y: 56 },
          { t: 3000, x: 260, y: 62 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 284, y: 118 },
          { t: 1400, x: 278, y: 128 },
          { t: 3000, x: 274, y: 132 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 252, y: 110 },
          { t: 1200, x: 292, y: 96 },
          { t: 1700, x: 294, y: 94 },
          { t: 3000, x: 300, y: 60 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 94, y: 20, text: 'Kaleci geçildi, top kaleye gidiyor', from: 0, to: 1200 },
      { kind: 'highlight', actor: 'd1', from: 1300, to: 2200 },
      { kind: 'note', x: 94, y: 20, text: 'Savunmacı topu eliyle çıkarıyor', from: 1300, to: 2400 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Penaltı vuruşu; savunmacı ihraç edilir',
      'Penaltı vuruşu; savunmacıya ihtar',
      'Gol verilir',
      'Köşe vuruşu',
    ],
    answer: 0,
    explanation:
      'Rakip takımın golünü ya da bariz gol atma şansını **kasten elle oynayarak** engelleyen oyuncu, ihlal nerede yapılmış olursa olsun ihraç edilir; tek istisna kendi ceza alanındaki kalecidir. İhlal ceza alanı içinde olduğu için oyun penaltı vuruşuyla tekrar başlar. Elle oynama kasıtsız olsaydı ve hakem yine penaltı verseydi, disiplin cezası ihtar olurdu. (Kural 12.)',
    keywords: ['elle oynama', 'bariz gol şansı', 'ihraç', 'penaltı vuruşu', 'kaleci istisnası'],
  },

  {
    id: 'poz-12-4',
    law: 12,
    title: 'Kaleciye ayakla pas',
    brief: 'Savunmacı topu ayağıyla kalecisine gönderiyor. Kalecinin ne yaptığına bak.',
    durationMs: 3000,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 226, y: 96 },
          { t: 3000, x: 240, y: 104 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 222, y: 150 },
          { t: 3000, x: 234, y: 148 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 250, y: 140 },
          { t: 900, x: 254, y: 138 },
          { t: 3000, x: 258, y: 134 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 288, y: 106 },
          { t: 1600, x: 282, y: 110 },
          { t: 3000, x: 280, y: 112 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 252, y: 138 },
          { t: 900, x: 254, y: 136 },
          { t: 1600, x: 280, y: 112 },
          { t: 3000, x: 278, y: 114 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 84, y: 20, text: 'Savunmacı ayağıyla gönderiyor', from: 300, to: 1500 },
      { kind: 'highlight', actor: 'gk', from: 1600, to: 2500 },
      { kind: 'note', x: 92, y: 20, text: 'Kaleci topu eline alıyor', from: 1600, to: 2700 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Endirekt serbest vuruş',
      'Penaltı vuruşu',
      'Direkt serbest vuruş',
      'Oyun devam eder',
    ],
    answer: 0,
    explanation:
      'Takım arkadaşı topu **ayakla bilerek** kalecisine gönderdiğinde kaleci topa eliyle dokunamaz; dokunursa rakip takım lehine **endirekt** serbest vuruş verilir ve disiplin cezası uygulanmaz. Aynı yasak, takım arkadaşının taç atışından doğrudan gelen top için de geçerlidir. Pas kafa, göğüs ya da dizle gelseydi kaleci topu alabilirdi — ama bu, kuralın açığından yararlanmak için bilerek başlatılmış bir hileyse oyuncuya ihtar verilir. (Kural 12.)',
    keywords: ['kaleciye pas', 'elle oynama', 'endirekt serbest vuruş', 'taç atışı', 'hile'],
  },

  {
    id: 'poz-12-5',
    law: 12,
    title: 'Kalecinin elinde sekiz saniye',
    brief: 'Kaleci topu eline aldı ve oyunu başlatmıyor. Süreye bak.',
    durationMs: 4000,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 248, y: 80 },
          { t: 4000, x: 256, y: 86 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 244, y: 128 },
          { t: 4000, x: 252, y: 132 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 258, y: 150 },
          { t: 4000, x: 264, y: 152 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 286, y: 100 },
          { t: 4000, x: 284, y: 104 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 286, y: 100 },
          { t: 4000, x: 284, y: 104 },
        ],
      },
    ],
    marks: [
      { kind: 'highlight', actor: 'gk', from: 0, to: 4000 },
      { kind: 'note', x: 88, y: 20, text: 'Kaleci topu kontrol ediyor', from: 0, to: 1600 },
      { kind: 'note', x: 110, y: 20, text: 'Hakem geri sayıyor', from: 1800, to: 3000 },
      { kind: 'note', x: 96, y: 20, text: 'Sekiz saniye doldu', from: 3200, to: 4000 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Rakip takım lehine köşe vuruşu',
      'Rakip takım lehine endirekt serbest vuruş',
      'Kaleciye ihtar, oyun devam eder',
      'Hakem atışı',
    ],
    answer: 0,
    explanation:
      'Kaleci kendi ceza alanı içinde topu oyuna bırakmadan önce eliyle **sekiz saniyeden uzun** süre kontrol ederse rakip takım lehine **köşe vuruşu** verilir. Kontrolün başladığına hakem karar verir ve son beş saniyeyi elini kaldırarak gözle görülür biçimde geri sayar. Kaleci topa elleriyle sahipken rakip oyuncu onunla mücadele edemez. (Kural 12.)',
    keywords: ['kaleci', 'sekiz saniye', 'köşe vuruşu', 'geri sayım', 'top kontrolü'],
  },

  {
    id: 'poz-12-6',
    law: 12,
    title: 'Tutma dışarıda başlarsa',
    brief: 'Savunmacı rakibini ceza alanının dışında tutmaya başlıyor ve bırakmıyor.',
    durationMs: 3200,
    actors: [
      {
        id: 'a1',
        kind: 'attack',
        label: '9',
        path: [
          { t: 0, x: 224, y: 104 },
          { t: 1000, x: 234, y: 104 },
          { t: 1600, x: 242, y: 104 },
          { t: 3200, x: 256, y: 104 },
        ],
      },
      {
        id: 'a2',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 216, y: 140 },
          { t: 3200, x: 228, y: 142 },
        ],
      },
      {
        id: 'd1',
        kind: 'defence',
        label: '4',
        path: [
          { t: 0, x: 222, y: 84 },
          { t: 1000, x: 232, y: 84 },
          { t: 1600, x: 240, y: 84 },
          { t: 3200, x: 254, y: 84 },
        ],
      },
      {
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 240, y: 146 },
          { t: 3200, x: 250, y: 142 },
        ],
      },
      {
        id: 'gk',
        kind: 'keeper',
        label: 'K',
        path: [
          { t: 0, x: 290, y: 100 },
          { t: 3200, x: 286, y: 104 },
        ],
      },
      {
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 210, y: 104 },
          { t: 1000, x: 240, y: 106 },
          { t: 1600, x: 246, y: 106 },
          { t: 3200, x: 260, y: 106 },
        ],
      },
    ],
    marks: [
      { kind: 'note', x: 74, y: 20, text: 'Tutma ceza alanının dışında başlıyor', from: 400, to: 1500 },
      { kind: 'highlight', actor: 'd1', from: 400, to: 2600 },
      { kind: 'note', x: 94, y: 20, text: 'Alanın içinde sürüyor', from: 1800, to: 3000 },
    ],
    question: 'Hakemin kararı ne olmalı?',
    choices: [
      'Penaltı vuruşu',
      'Direkt serbest vuruş, ceza alanının dışından',
      'Endirekt serbest vuruş',
      'Oyun devam eder',
    ],
    answer: 0,
    explanation:
      'Bir savunma oyuncusu rakibini **ceza alanının dışında tutmaya başlar ve ceza alanı içinde tutmaya devam ederse** hakem penaltı vuruşu kararı vermelidir. Tutma süren bir ihlaldir; belirleyici olan ihlalin başladığı nokta değil, sürdüğü yerdir. (Kural 12.)',
    keywords: ['tutma', 'ceza alanı', 'penaltı vuruşu', 'süren ihlal', 'Kural 12'],
  },
]
