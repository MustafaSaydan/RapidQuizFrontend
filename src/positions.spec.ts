import { describe, expect, it } from 'vitest'

import {
  CAMERA_MAX_YAW,
  dailyPosition,
  marksAt,
  PERSPECTIVE,
  POSITIONS,
  positionAt,
  project,
  projectWith,
  type Actor,
} from '@/positions'

const actor = (path: Actor['path']): Actor => ({ id: 'x', kind: 'ball', path })

describe('positionAt', () => {
  it('kareler arasında doğrusal geçer', () => {
    const a = actor([
      { t: 0, x: 0, y: 0 },
      { t: 1000, x: 100, y: 50 },
    ])
    expect(positionAt(a, 500)).toEqual({ x: 50, y: 25 })
  })

  it('ilk karenin öncesinde ilk kareyi, son karenin sonrasında son kareyi verir', () => {
    // Sahne bitince oyuncular ekrandan kaybolmamalı: son kare kalır.
    const a = actor([
      { t: 200, x: 10, y: 10 },
      { t: 800, x: 90, y: 90 },
    ])
    expect(positionAt(a, 0)).toEqual({ x: 10, y: 10 })
    expect(positionAt(a, 5000)).toEqual({ x: 90, y: 90 })
  })

  it('aynı anlı iki kare sıfıra bölme yapmaz', () => {
    const a = actor([
      { t: 500, x: 10, y: 10 },
      { t: 500, x: 20, y: 20 },
      { t: 900, x: 30, y: 30 },
    ])
    const at = positionAt(a, 500)
    expect(Number.isFinite(at.x)).toBe(true)
    expect(Number.isFinite(at.y)).toBe(true)
  })

  it('karesiz aktörde çökmez', () => {
    expect(positionAt(actor([]), 100)).toEqual({ x: 0, y: 0 })
  })
})

describe('pozisyon verisi', () => {
  it('kimlikler benzersizdir', () => {
    const ids = POSITIONS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('her pozisyonda top ve en az bir hücum oyuncusu vardır', () => {
    for (const scene of POSITIONS) {
      expect(scene.actors.some((a) => a.kind === 'ball')).toBe(true)
      expect(scene.actors.some((a) => a.kind === 'attack')).toBe(true)
    }
  })

  it('doğru şık sıradadır ve dört şık vardır', () => {
    // Şık sayısı oyunun geri kalanıyla aynı olmalı; cevap indeksi taşarsa
    // ekran sessizce "hepsi yanlış" gösterirdi.
    for (const scene of POSITIONS) {
      expect(scene.choices).toHaveLength(4)
      expect(scene.answer).toBeGreaterThanOrEqual(0)
      expect(scene.answer).toBeLessThan(scene.choices.length)
    }
  })

  it('kareler zaman sırasındadır ve süreyi aşmaz', () => {
    for (const scene of POSITIONS) {
      for (const a of scene.actors) {
        const times = a.path.map((k) => k.t)
        expect(times).toEqual([...times].sort((x, y) => x - y))
        expect(Math.max(...times)).toBeLessThanOrEqual(scene.durationMs)
      }
    }
  })

  it('aktörler saha kutusunun içinde kalır', () => {
    // Kutu 320×200. Dışarı çıkan bir aktör ekranda kaybolur, kimse fark etmez.
    for (const scene of POSITIONS) {
      for (const a of scene.actors) {
        for (const k of a.path) {
          expect(k.x).toBeGreaterThanOrEqual(0)
          expect(k.x).toBeLessThanOrEqual(320)
          expect(k.y).toBeGreaterThanOrEqual(0)
          expect(k.y).toBeLessThanOrEqual(200)
        }
      }
    }
  })

  it('oyuncular birbirinin altında kaybolmaz', () => {
    // İki oyuncu dairesi r=9.5. Merkezleri 19'dan yakınsa biri diğerini
    // tamamen örter ve ekrandan silinmiş gibi görünür — ölçülmüş bir hata:
    // ilk sahnede 9 numara sonda kalecinin altında kaybolmuştu.
    const MIN = 19
    const violations: string[] = []
    for (const scene of POSITIONS) {
      const players = scene.actors.filter((a) => a.kind !== 'ball')
      const times = new Set<number>([0, scene.durationMs])
      for (const a of scene.actors) for (const k of a.path) times.add(k.t)

      for (const t of times) {
        for (let i = 0; i < players.length; i++) {
          for (let j = i + 1; j < players.length; j++) {
            const p = positionAt(players[i], t)
            const q = positionAt(players[j], t)
            const d = Math.hypot(p.x - q.x, p.y - q.y)
            if (d < MIN) {
              violations.push(
                `${scene.id}: ${players[i].id}/${players[j].id} ${t} ms → ${d.toFixed(1)}`,
              )
            }
          }
        }
      }
    }
    // Tek tek değil topluca: ilk çakışmada durmak, kalanları tur tur
    // aratır.
    expect(violations).toEqual([])
  })

  it('işaret pencereleri geçerlidir', () => {
    for (const scene of POSITIONS) {
      for (const m of scene.marks) {
        expect(m.from).toBeLessThan(m.to)
        if (m.kind === 'highlight') {
          expect(scene.actors.some((a) => a.id === m.actor)).toBe(true)
        }
      }
    }
  })

  it('TFF terimleri kullanılır', () => {
    // Bilgi bankasındaki kuralın aynısı: görünen metin resmî terimi kullanır.
    const banned: Array<[RegExp, string]> = [
      [/ceza sahası/i, 'ceza alanı'],
      [/kale sahası/i, 'kale alanı'],
      [/yan çizgi/i, 'taç çizgisi'],
      [/korner/i, 'köşe vuruşu'],
      [/dolaylı serbest/i, 'endirekt serbest vuruş'],
    ]
    for (const scene of POSITIONS) {
      const text = [scene.title, scene.brief, scene.question, scene.explanation, ...scene.choices].join(' ')
      for (const [pattern, correct] of banned) {
        expect(pattern.test(text), `${scene.id}: "${correct}" kullanılmalı`).toBe(false)
      }
    }
  })
})

describe('perspektif izdüşümü', () => {
  it('yakın yan çizgi tam ölçekte, uzak yan çizgi küçülür', () => {
    expect(project(160, 200).s).toBeCloseTo(1)
    expect(project(160, 0).s).toBeCloseTo(1 - PERSPECTIVE.taper)
    expect(project(160, 0).s).toBeLessThan(project(160, 200).s)
  })

  it('derinlik ekranda doğrusal yayılır', () => {
    expect(project(0, 200).y).toBeCloseTo(PERSPECTIVE.groundNear)
    expect(project(0, 0).y).toBeCloseTo(PERSPECTIVE.groundFar)
    // Ortadaki y, iki uç arasının tam ortasına düşer.
    expect(project(0, 100).y).toBeCloseTo((PERSPECTIVE.groundNear + PERSPECTIVE.groundFar) / 2)
  })

  it('saha ortası ekranın ortasında kalır', () => {
    for (const y of [0, 50, 100, 150, 200]) {
      expect(project(160, y).x).toBeCloseTo(PERSPECTIVE.centerX)
    }
  })

  it('her sahnenin her karesi görüntü çerçevesinde kalır', () => {
    // Çerçeve 320×232. Perspektifte oyuncu gövdesi yerden yukarı uzanır;
    // çerçeveyi taşarsa baş kesilir ve kimse fark etmez.
    for (const scene of POSITIONS) {
      for (const a of scene.actors) {
        for (const k of a.path) {
          const p = project(k.x, k.y)
          const head = p.y - PERSPECTIVE.playerLift * p.s - 9.5 * p.s
          expect(p.x, `${scene.id}/${a.id}`).toBeGreaterThanOrEqual(0)
          expect(p.x, `${scene.id}/${a.id}`).toBeLessThanOrEqual(320)
          expect(head, `${scene.id}/${a.id}`).toBeGreaterThanOrEqual(0)
          expect(p.y, `${scene.id}/${a.id}`).toBeLessThanOrEqual(200)
        }
      }
    }
  })
})

describe('perspektifte oyuncular görünür kalır', () => {
  it('hiçbir oyuncu bir başkasının altında tamamen kaybolmaz', () => {
    // Kuşbakışındaki 19 birim kuralı perspektifte YETMEZ: derinlik ekseni
    // 200 birimi ~152 piksele sıkıştırır, üstüne ölçek de küçültür, yani
    // aradaki mesafe yaklaşık 0,6 ile çarpılır.
    //
    // Ama perspektifte kısmi örtüşme hata değil, beklenen görüntüdür:
    // yakındaki oyuncu uzaktakinin önünde durur ve çizim sırası bunu
    // doğru gösterir. Kabul edilemez olan TAM kaybolmadır — uzaktaki
    // dairenin bütünüyle yakındakinin içinde kalması. Ölçüt bu:
    // merkezler arası mesafe, büyük yarıçaptan küçük olmamalı.
    const violations: string[] = []
    for (const scene of POSITIONS) {
      const players = scene.actors.filter((a) => a.kind !== 'ball')
      const times = new Set<number>([0, scene.durationMs])
      for (const a of scene.actors) for (const k of a.path) times.add(k.t)

      for (const t of times) {
        for (let i = 0; i < players.length; i++) {
          for (let j = i + 1; j < players.length; j++) {
            const a = positionAt(players[i], t)
            const b = positionAt(players[j], t)
            const pa = project(a.x, a.y)
            const pb = project(b.x, b.y)
            const ha = { x: pa.x, y: pa.y - PERSPECTIVE.playerLift * pa.s }
            const hb = { x: pb.x, y: pb.y - PERSPECTIVE.playerLift * pb.s }
            const d = Math.hypot(ha.x - hb.x, ha.y - hb.y)
            const bigger = Math.max(9.5 * pa.s, 9.5 * pb.s)
            if (d < bigger) {
              violations.push(
                `${scene.id}: ${players[i].id}/${players[j].id} ${t} ms → ${d.toFixed(1)} < ${bigger.toFixed(1)}`,
              )
            }
          }
        }
      }
    }
    expect(violations).toEqual([])
  })
})

describe('günün animasyonlu pozisyonu', () => {
  it('aynı gün aynı sahneyi verir', () => {
    expect(dailyPosition('2026-12-10')?.id).toBe(dailyPosition('2026-12-10')?.id)
  })

  it('ardışık günler farklı sahne verir', () => {
    expect(dailyPosition('2026-12-10')?.id).not.toBe(dailyPosition('2026-12-11')?.id)
  })

  it('havuz boyu kadar günde bütün sahneler dolaşılır', () => {
    // Sunucudaki günlük seçimle aynı yöntem: sıra numarasının kalanı.
    // Bir sahne atlanırsa hiç gösterilmeyen sahne olurdu.
    const seen = new Set<string>()
    const start = new Date(Date.UTC(2026, 0, 1))
    for (let i = 0; i < POSITIONS.length; i++) {
      const day = new Date(start.getTime() + i * 86_400_000)
      seen.add(dailyPosition(day.toISOString().slice(0, 10))!.id)
    }
    expect(seen.size).toBe(POSITIONS.length)
  })

  it('bozuk tarihte çökmez', () => {
    expect(dailyPosition('')).toBeUndefined()
    expect(dailyPosition('bugün')).toBeUndefined()
  })
})

describe('kamera açısı', () => {
  it('açı sıfırken eski izdüşümle birebir aynı', () => {
    for (const [x, y] of [
      [0, 0],
      [320, 200],
      [160, 100],
      [298, 40],
    ]) {
      expect(projectWith(x, y, 0)).toEqual(project(x, y))
    }
  })

  it('her açıda sahanın dört köşesi çerçevenin içinde kalıyor', () => {
    // Taşma açıyla doğrusal artmadığı için tek bir uç açıya bakmak yetmez;
    // aralık taranıyor.
    const koseler = [
      [0, 0],
      [320, 0],
      [0, 200],
      [320, 200],
    ]
    for (let i = -20; i <= 20; i++) {
      const yaw = (CAMERA_MAX_YAW * i) / 20
      for (const [x, y] of koseler) {
        const p = projectWith(x, y, yaw)
        expect(p.y).toBeGreaterThanOrEqual(0)
        expect(p.y).toBeLessThanOrEqual(212)
        expect(p.x).toBeGreaterThanOrEqual(0)
        expect(p.x).toBeLessThanOrEqual(320)
      }
    }
  })

  it('cevirmek olcegi buyutmuyor: uzaklasma hep iceri dogru', () => {
    expect(projectWith(160, 200, CAMERA_MAX_YAW).s).toBeLessThan(
      project(160, 200).s,
    )
  })
})

describe('işaretlerin görünürlüğü', () => {
  const sahne = (id: string) => POSITIONS.find((p) => p.id === id)!

  it('pencere dışındaki işaret görünmez', () => {
    const s = sahne('poz-11-5')
    expect(marksAt(s, 0).length).toBeGreaterThan(0)
    expect(marksAt(s, s.durationMs).every((m) => m.to >= s.durationMs)).toBe(true)
  })

  it('ipuçları kapalıyken ofsayt çizgisi, vurgu ve yazı düşer', () => {
    const kinds = marksAt(sahne('poz-11-5'), 1000, true).map((m) => m.kind)
    expect(kinds).not.toContain('offside-line')
    expect(kinds).not.toContain('highlight')
    expect(kinds).not.toContain('note')
  })

  it('taçtan başlayan sahnelerde rozet ipuçsuz da durur', () => {
    // Yardımcı hakem alıştırmasında başlık, brief ve ipuçları gizli; atışın
    // taçtan geldiğini söyleyen tek şey bu rozet. Düşerse soru cevaplanamaz
    // hale gelir: sahnede yükseklik yok, taç atışı yerde yuvarlanan pas gibi
    // çiziliyor (ölçülmüş hata, 02.01.2027).
    for (const id of ['poz-11-4', 'poz-15-1']) {
      const marks = marksAt(sahne(id), 0, true)
      expect(marks.map((m) => m.kind), id).toEqual(['restart'])
      expect(marks[0].text, id).toBe('Taç atışı')
    }
  })

  it('taç atışı taç çizgisinin üstünden başlar', () => {
    // Çizginin içinden başlayan top serbest vuruştan ayırt edilemiyordu.
    // Yakın çizgi (200) seçildi; kuşbakışında uzak çizgide (0) figürün
    // yarısı kesiliyor.
    for (const id of ['poz-11-4', 'poz-15-1']) {
      const top = sahne(id).actors.find((a) => a.kind === 'ball')!
      const atici = sahne(id).actors.find((a) => a.id === 'a1')!
      expect(top.path[0].y, id).toBe(200)
      expect(atici.path[0].y, id).toBe(200)
    }
  })
})

describe('görüş açısı sahnesi', () => {
  const sahne = POSITIONS.find((p) => p.id === 'poz-11-5')!
  const konum = (id: string, t: number) =>
    positionAt(sahne.actors.find((a) => a.id === id)!, t)

  it('9 numara şutçu ile kalecinin arasındaki doğrunun üstünde durur', () => {
    // Eskiden doğrunun 22 birim dışındaydı: hiçbir şeyi kapatmıyordu ve
    // kullanıcı "açıyı kapattığı belli olmuyor" dedi (02.01.2027).
    const sut = konum('a1', 600)
    const gk = konum('gk', 600)
    const dokuz = konum('a2', 600)
    const dx = gk.x - sut.x
    const dy = gk.y - sut.y
    const dik =
      Math.abs(dx * (sut.y - dokuz.y) - (sut.x - dokuz.x) * dy) / Math.hypot(dx, dy)
    expect(dik).toBeLessThan(4)
    // Uzaktan durmak görüşü kapatmaz: kaleciye yakın olmalı. Alt sınır 19,
    // oyuncuların üst üste binmemesi için (yukarıdaki ölçüt).
    expect(Math.hypot(gk.x - dokuz.x, gk.y - dokuz.y)).toBeLessThan(26)
  })

  it('kaleci top kendisine yaklaşana kadar kıpırdamaz', () => {
    // Göremediğini anlatan şey bu: baştan sona süzülen kaleci topu izliyor
    // gibi görünüyordu.
    expect(konum('gk', 0)).toEqual(konum('gk', 1200))
  })
})
