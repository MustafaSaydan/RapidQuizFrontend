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
  kind: 'offside-line' | 'highlight' | 'note'
  /** offside-line için x; note için metnin konumu. */
  x?: number
  y?: number
  /** highlight bu aktörü takip eder. */
  actor?: string
  text?: string
  from: number
  to: number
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
        id: 'a1',
        kind: 'attack',
        label: '7',
        path: [
          { t: 0, x: 214, y: 6 },
          { t: 3000, x: 216, y: 14 },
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
        id: 'd2',
        kind: 'defence',
        label: '5',
        path: [
          { t: 0, x: 238, y: 140 },
          { t: 3000, x: 250, y: 134 },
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
        id: 'ball',
        kind: 'ball',
        path: [
          { t: 0, x: 214, y: 10 },
          { t: 1200, x: 264, y: 106 },
          { t: 2100, x: 272, y: 116 },
          { t: 3000, x: 304, y: 100 },
        ],
      },
    ],
    marks: [
      { kind: 'offside-line', x: 244, from: 0, to: 800 },
      { kind: 'note', x: 140, y: 20, text: 'Taç atışı — 9 numara ofsayt konumunda', from: 0, to: 1200 },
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
]
